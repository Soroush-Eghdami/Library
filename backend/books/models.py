from datetime import timedelta

from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import MinValueValidator
from django.db import models, transaction
from django.utils import timezone
from django.utils.text import slugify


class Book(models.Model):
    class Genre(models.TextChoices):
        FANTASY = "fantasy", "Fantasy"
        CLASSICS = "classics", "Classics"
        SCIFI = "scifi", "Sci-Fi"

    title = models.CharField(max_length=255)
    author = models.CharField(max_length=255)
    slug = models.SlugField(max_length=255, unique=True, blank=True)
    isbn = models.CharField(max_length=13, unique=True, null=True, blank=True)
    genre = models.CharField(
        max_length=20,
        choices=Genre.choices,
        default=Genre.FANTASY,
    )
    description = models.TextField(blank=True)
    cover_url = models.CharField(
        max_length=500,
        blank=True,
        help_text="Absolute URL or a path served by the frontend.",
    )
    published_year = models.PositiveSmallIntegerField(null=True, blank=True)
    pages = models.PositiveIntegerField(null=True, blank=True)
    rating = models.DecimalField(max_digits=3, decimal_places=1, null=True, blank=True)
    total_copies = models.PositiveIntegerField(
        default=1,
        validators=[MinValueValidator(1)],
    )
    featured = models.BooleanField(
        default=False,
        help_text="Show this book on the home page.",
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["title"]

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if not self.slug:
            base_slug = slugify(self.title)
            slug = base_slug
            counter = 2
            while Book.objects.filter(slug=slug).exclude(pk=self.pk).exists():
                slug = f"{base_slug}-{counter}"
                counter += 1
            self.slug = slug
        super().save(*args, **kwargs)

    @property
    def active_borrows(self):
        return self.borrows.filter(returned_at__isnull=True)

    @property
    def borrowed_copies(self):
        return self.active_borrows.count()

    @property
    def available_copies(self):
        return max(self.total_copies - self.borrowed_copies, 0)

    @property
    def is_available(self):
        return self.available_copies > 0

    @property
    def waitlist_count(self):
        return self.waitlist_entries.count()

    def borrow(self, user, days=None):
        """Borrow this book for `user` and return the resulting Borrow."""
        return Borrow.borrow(user, self, days=days)


class Borrow(models.Model):
    LOAN_PERIOD_DAYS = 14

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="borrows",
    )
    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        related_name="borrows",
    )
    borrowed_at = models.DateTimeField(auto_now_add=True)
    due_at = models.DateTimeField(blank=True)
    returned_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-borrowed_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["user", "book"],
                condition=models.Q(returned_at__isnull=True),
                name="unique_active_borrow_per_user_book",
            ),
        ]

    def __str__(self):
        return f"{self.book.title} -> {self.user.email}"

    def save(self, *args, **kwargs):
        if not self.due_at:
            self.due_at = timezone.now() + timedelta(days=self.LOAN_PERIOD_DAYS)
        super().save(*args, **kwargs)

    def clean(self):
        if self.returned_at and self.borrowed_at and self.returned_at < self.borrowed_at:
            raise ValidationError(
                {"returned_at": "Return date cannot be before the borrow date."}
            )

        if not self.is_active or not self.book_id or not self.user_id:
            return

        active_copies = (
            Borrow.objects.filter(book_id=self.book_id, returned_at__isnull=True)
            .exclude(pk=self.pk)
            .count()
        )
        if active_copies >= self.book.total_copies:
            raise ValidationError(
                {"book": "All copies of this book are currently borrowed."}
            )

        active_for_user = (
            self.user.borrows.filter(returned_at__isnull=True)
            .exclude(pk=self.pk)
            .count()
        )
        if active_for_user >= self.user.borrow_limit:
            raise ValidationError(
                {"user": "This user has reached their borrow limit."}
            )

    @property
    def is_returned(self):
        return self.returned_at is not None

    @property
    def is_active(self):
        return self.returned_at is None

    @property
    def is_overdue(self):
        return self.is_active and timezone.now() > self.due_at

    @property
    def days_overdue(self):
        if not self.is_overdue:
            return 0
        return (timezone.now() - self.due_at).days

    @property
    def status(self):
        if self.is_returned:
            return "returned"
        return "overdue" if self.is_overdue else "borrowed"

    @classmethod
    def borrow(cls, user, book, days=None):
        """Create a validated loan for `user` and `book`."""
        if not user.pk or not book.pk:
            raise ValidationError("Both the user and the book must be saved first.")

        days = cls.LOAN_PERIOD_DAYS if days is None else days
        if days <= 0:
            raise ValidationError({"due_at": "The loan period must be at least one day."})

        with transaction.atomic():
            book = Book.objects.select_for_update().get(pk=book.pk)
            borrow = cls(
                user=user,
                book=book,
                due_at=timezone.now() + timedelta(days=days),
            )
            borrow.full_clean()
            borrow.save()
            return borrow

    def return_book(self):
        """Mark this loan as returned."""
        if self.is_returned:
            raise ValidationError("This loan has already been returned.")

        self.returned_at = timezone.now()
        self.save(update_fields=["returned_at"])
        return self


class WaitlistEntry(models.Model):
    """A reader's place in line for a book with no copies left."""

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="waitlist_entries",
    )
    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        related_name="waitlist_entries",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["user", "book"],
                name="unique_waitlist_entry_per_user_book",
            ),
        ]

    def __str__(self):
        return f"{self.book.title} -> {self.user.email}"

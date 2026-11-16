from datetime import timedelta

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.test import TestCase
from django.utils import timezone

from .models import Book, Borrow

User = get_user_model()


class BorrowTests(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email="reader@example.com",
            name="Reader",
            password="s3cret-pass",
        )
        self.other_user = User.objects.create_user(
            email="other@example.com",
            name="Other Reader",
            password="s3cret-pass",
        )
        self.book = Book.objects.create(
            title="Dune",
            author="Frank Herbert",
            total_copies=1,
        )

    def test_borrow_creates_active_loan_with_default_due_date(self):
        borrow = self.book.borrow(self.user)

        self.assertEqual(borrow.user, self.user)
        self.assertEqual(borrow.book, self.book)
        self.assertTrue(borrow.is_active)
        self.assertFalse(borrow.is_returned)
        self.assertAlmostEqual(
            borrow.due_at,
            timezone.now() + timedelta(days=Borrow.LOAN_PERIOD_DAYS),
            delta=timedelta(minutes=1),
        )

    def test_borrowing_uses_up_available_copies(self):
        self.assertEqual(self.book.available_copies, 1)
        self.assertTrue(self.book.is_available)

        self.book.borrow(self.user)

        self.assertEqual(self.book.available_copies, 0)
        self.assertFalse(self.book.is_available)

    def test_cannot_borrow_when_all_copies_are_out(self):
        self.book.borrow(self.user)

        with self.assertRaises(ValidationError):
            self.book.borrow(self.other_user)

    def test_user_cannot_borrow_same_book_twice(self):
        self.book.borrow(self.user)

        with self.assertRaises(ValidationError):
            self.book.borrow(self.user)

    def test_user_borrow_limit_is_enforced(self):
        self.user.borrow_limit = 1
        self.user.save(update_fields=["borrow_limit"])
        second_book = Book.objects.create(title="Neuromancer", author="William Gibson")

        self.book.borrow(self.user)

        with self.assertRaises(ValidationError):
            second_book.borrow(self.user)

    def test_extra_copies_allow_multiple_borrowers(self):
        self.book.total_copies = 2
        self.book.save(update_fields=["total_copies"])

        self.book.borrow(self.user)
        self.book.borrow(self.other_user)

        self.assertEqual(self.book.available_copies, 0)

    def test_returning_a_book_makes_it_available_again(self):
        borrow = self.book.borrow(self.user)

        borrow.return_book()

        self.assertTrue(borrow.is_returned)
        self.assertIsNotNone(borrow.returned_at)
        self.assertEqual(self.book.available_copies, 1)
        self.assertTrue(self.book.is_available)

        # The copy can now be borrowed by someone else.
        new_borrow = self.book.borrow(self.other_user)
        self.assertTrue(new_borrow.is_active)

    def test_returning_twice_is_rejected(self):
        borrow = self.book.borrow(self.user)
        borrow.return_book()

        with self.assertRaises(ValidationError):
            borrow.return_book()

    def test_overdue_loan_is_reported(self):
        borrow = self.book.borrow(self.user)
        Borrow.objects.filter(pk=borrow.pk).update(
            due_at=timezone.now() - timedelta(days=3)
        )
        borrow.refresh_from_db()

        self.assertTrue(borrow.is_overdue)
        self.assertEqual(borrow.status, "overdue")
        self.assertGreaterEqual(borrow.days_overdue, 2)

    def test_returned_loan_is_never_overdue(self):
        borrow = self.book.borrow(self.user)
        Borrow.objects.filter(pk=borrow.pk).update(
            due_at=timezone.now() - timedelta(days=3)
        )
        borrow.refresh_from_db()
        borrow.return_book()

        self.assertFalse(borrow.is_overdue)
        self.assertEqual(borrow.status, "returned")
        self.assertEqual(borrow.days_overdue, 0)

    def test_custom_loan_period(self):
        borrow = self.book.borrow(self.user, days=7)

        self.assertAlmostEqual(
            borrow.due_at,
            timezone.now() + timedelta(days=7),
            delta=timedelta(minutes=1),
        )

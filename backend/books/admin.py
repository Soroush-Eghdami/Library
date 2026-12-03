from django.contrib import admin
from django.utils import timezone

from .models import Book, Borrow, WaitlistEntry


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "author",
        "genre",
        "total_copies",
        "featured",
        "published_year",
        "rating",
    )
    list_filter = ("genre", "featured")
    search_fields = ("title", "author", "isbn")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(Borrow)
class BorrowAdmin(admin.ModelAdmin):
    list_display = ("book", "user", "borrowed_at", "due_at", "returned_at", "status")
    list_filter = ("returned_at", "book__genre")
    search_fields = ("user__email", "book__title")
    date_hierarchy = "borrowed_at"
    actions = ("mark_returned",)

    @admin.display(description="Status")
    def status(self, obj):
        return obj.status

    @admin.action(description="Mark selected loans as returned")
    def mark_returned(self, request, queryset):
        updated = queryset.filter(returned_at__isnull=True).update(
            returned_at=timezone.now()
        )
        self.message_user(request, f"{updated} loan(s) marked as returned.")


@admin.register(WaitlistEntry)
class WaitlistEntryAdmin(admin.ModelAdmin):
    list_display = ("book", "user", "created_at")
    search_fields = ("user__email", "book__title")
    date_hierarchy = "created_at"

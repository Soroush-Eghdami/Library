from rest_framework import serializers

from .models import Book, Borrow, WaitlistEntry


class BookSerializer(serializers.ModelSerializer):
    genre_label = serializers.CharField(source="get_genre_display", read_only=True)
    available_copies = serializers.IntegerField(read_only=True)
    is_available = serializers.BooleanField(read_only=True)
    waitlist_count = serializers.IntegerField(read_only=True)
    is_borrowed = serializers.SerializerMethodField()
    is_waitlisted = serializers.SerializerMethodField()
    active_borrow = serializers.SerializerMethodField()

    class Meta:
        model = Book
        fields = [
            "id",
            "slug",
            "title",
            "author",
            "genre",
            "genre_label",
            "description",
            "cover_url",
            "published_year",
            "pages",
            "rating",
            "isbn",
            "total_copies",
            "available_copies",
            "is_available",
            "waitlist_count",
            "featured",
            "is_borrowed",
            "is_waitlisted",
            "active_borrow",
        ]

    def _user(self):
        request = self.context.get("request")
        if request and request.user.is_authenticated:
            return request.user
        return None

    def get_is_borrowed(self, obj):
        user = self._user()
        if not user:
            return False
        return obj.borrows.filter(user=user, returned_at__isnull=True).exists()

    def get_is_waitlisted(self, obj):
        user = self._user()
        if not user:
            return False
        return obj.waitlist_entries.filter(user=user).exists()

    def get_active_borrow(self, obj):
        user = self._user()
        if not user:
            return None
        borrow = obj.borrows.filter(user=user, returned_at__isnull=True).first()
        if not borrow:
            return None
        return {
            "id": borrow.id,
            "borrowed_at": borrow.borrowed_at,
            "due_at": borrow.due_at,
        }


class BorrowSerializer(serializers.ModelSerializer):
    book = BookSerializer(read_only=True)
    status = serializers.CharField(read_only=True)
    is_overdue = serializers.BooleanField(read_only=True)
    days_overdue = serializers.IntegerField(read_only=True)

    class Meta:
        model = Borrow
        fields = [
            "id",
            "book",
            "borrowed_at",
            "due_at",
            "returned_at",
            "status",
            "is_overdue",
            "days_overdue",
        ]


class WaitlistEntrySerializer(serializers.ModelSerializer):
    book = BookSerializer(read_only=True)

    class Meta:
        model = WaitlistEntry
        fields = ["id", "book", "created_at"]

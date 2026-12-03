from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import models
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from .models import Book, Borrow, WaitlistEntry
from .serializers import (
    BookSerializer,
    BorrowSerializer,
    WaitlistEntrySerializer,
)


class BookViewSet(viewsets.ReadOnlyModelViewSet):
    """The public shelf, plus the actions a signed-in reader can take."""

    queryset = Book.objects.all()
    serializer_class = BookSerializer
    lookup_field = "slug"

    def get_permissions(self):
        if self.action in {"borrow", "return_book", "waitlist"}:
            return [IsAuthenticated()]
        return [AllowAny()]

    def get_queryset(self):
        queryset = Book.objects.all()
        params = self.request.query_params

        genre = params.get("genre")
        if genre:
            queryset = queryset.filter(genre=genre)

        search = params.get("search")
        if search:
            queryset = queryset.filter(
                models.Q(title__icontains=search)
                | models.Q(author__icontains=search)
            )

        featured = params.get("featured")
        if featured in {"1", "true", "True"}:
            queryset = queryset.filter(featured=True)

        ordering = params.get("ordering")
        if ordering == "newest":
            queryset = queryset.order_by("-published_year", "title")
        elif ordering == "oldest":
            queryset = queryset.order_by("published_year", "title")
        elif ordering == "title":
            queryset = queryset.order_by("title")

        return queryset

    def _book_payload(self, book):
        return BookSerializer(book, context=self.get_serializer_context()).data

    @action(detail=True, methods=["post"])
    def borrow(self, request, slug=None):
        book = self.get_object()

        if Borrow.objects.filter(
            user=request.user, book=book, returned_at__isnull=True
        ).exists():
            return Response(
                {"detail": "You already have this one on your shelf."},
                status=status.HTTP_409_CONFLICT,
            )

        if not book.is_available:
            return Response(
                {"detail": "Every copy is out. Join the waitlist instead."},
                status=status.HTTP_409_CONFLICT,
            )

        try:
            borrow = book.borrow(request.user)
        except DjangoValidationError as error:
            return Response(
                {"detail": error.messages[0]},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {
                "detail": "Borrowed for 14 days. Enjoy the quiet.",
                "borrow": BorrowSerializer(
                    borrow, context=self.get_serializer_context()
                ).data,
                "book": self._book_payload(book),
            },
            status=status.HTTP_201_CREATED,
        )

    @action(detail=True, methods=["post"], url_path="return")
    def return_book(self, request, slug=None):
        book = self.get_object()
        borrow = Borrow.objects.filter(
            user=request.user, book=book, returned_at__isnull=True
        ).first()

        if borrow is None:
            return Response(
                {"detail": "You do not have an active loan for this book."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        borrow.return_book()
        return Response(
            {
                "detail": "Returned. The shelf will keep it warm for the next reader.",
                "book": self._book_payload(book),
            }
        )

    @action(detail=True, methods=["post", "delete"], url_path="waitlist")
    def waitlist(self, request, slug=None):
        book = self.get_object()

        if request.method == "DELETE":
            deleted, _ = WaitlistEntry.objects.filter(
                user=request.user, book=book
            ).delete()
            if not deleted:
                return Response(
                    {"detail": "You are not on this waitlist."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            return Response(
                {
                    "detail": "You have left the waitlist.",
                    "book": self._book_payload(book),
                }
            )

        if book.is_available:
            return Response(
                {"detail": "There are copies on the shelf. Borrow one instead."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if Borrow.objects.filter(
            user=request.user, book=book, returned_at__isnull=True
        ).exists():
            return Response(
                {"detail": "This one is already on your shelf."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        entry, created = WaitlistEntry.objects.get_or_create(
            user=request.user, book=book
        )
        return Response(
            {
                "detail": "You're on the list. We'll email you when a copy comes back.",
                "entry": WaitlistEntrySerializer(
                    entry, context=self.get_serializer_context()
                ).data,
                "book": self._book_payload(book),
            },
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )

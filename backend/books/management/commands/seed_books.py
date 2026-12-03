from django.core.management.base import BaseCommand

from books.models import Book

BOOKS = [
    {
        "slug": "the-hobbit",
        "title": "The Hobbit",
        "author": "J.R.R. Tolkien",
        "genre": Book.Genre.FANTASY,
        "published_year": 1937,
        "pages": 310,
        "isbn": "9780547928227",
        "total_copies": 3,
        "featured": True,
        "description": (
            "Bilbo Baggins is perfectly happy with his armchair and his pantry, "
            "until a wizard and thirteen dwarves drag him into a quest for a "
            "dragon's hoard. A quiet adventure about finding courage you didn't "
            "know you had."
        ),
    },
    {
        "slug": "the-name-of-the-wind",
        "title": "The Name of the Wind",
        "author": "Patrick Rothfuss",
        "genre": Book.Genre.FANTASY,
        "published_year": 2007,
        "pages": 662,
        "isbn": "9780756404741",
        "total_copies": 2,
        "featured": False,
        "description": (
            "Kvothe, a legendary magician and musician, tells the story of his "
            "life: a childhood in a troupe of players, years on the streets, and "
            "a hard-won place at the University. The first book of a story about "
            "stories."
        ),
    },
    {
        "slug": "pride-and-prejudice",
        "title": "Pride and Prejudice",
        "author": "Jane Austen",
        "genre": Book.Genre.CLASSICS,
        "published_year": 1813,
        "pages": 432,
        "isbn": "9780141439518",
        "total_copies": 4,
        "featured": True,
        "description": (
            "Elizabeth Bennet has opinions, and Mr Darcy has an estate. What "
            "begins as mutual contempt becomes one of literature's sharpest slow "
            "burns, with plenty of wit and bad first impressions."
        ),
    },
    {
        "slug": "the-great-gatsby",
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "genre": Book.Genre.CLASSICS,
        "published_year": 1925,
        "pages": 180,
        "isbn": "9780743273565",
        "total_copies": 2,
        "featured": False,
        "description": (
            "Nick Carraway moves next door to a man who throws enormous parties "
            "and never explains why. A short, glittering novel about longing, "
            "money, and the green light at the end of a dock."
        ),
    },
    {
        "slug": "to-kill-a-mockingbird",
        "title": "To Kill a Mockingbird",
        "author": "Harper Lee",
        "genre": Book.Genre.CLASSICS,
        "published_year": 1960,
        "pages": 336,
        "isbn": "9780061120084",
        "total_copies": 3,
        "featured": False,
        "description": (
            "Scout Finch grows up in a small Alabama town while her father "
            "defends a Black man accused of a crime the town has already decided "
            "he committed. Told with warmth, humour, and a child's clear eyes."
        ),
    },
    {
        "slug": "frankenstein",
        "title": "Frankenstein",
        "author": "Mary Shelley",
        "genre": Book.Genre.CLASSICS,
        "published_year": 1818,
        "pages": 273,
        "isbn": "9780486282114",
        "total_copies": 2,
        "featured": False,
        "description": (
            "Victor Frankenstein assembles a living creature and immediately "
            "regrets it. What follows is less a monster story than a story about "
            "abandonment, responsibility, and what we owe the things we make."
        ),
    },
    {
        "slug": "1984",
        "title": "1984",
        "author": "George Orwell",
        "genre": Book.Genre.SCIFI,
        "published_year": 1949,
        "pages": 328,
        "isbn": "9780451524935",
        "total_copies": 3,
        "featured": True,
        "description": (
            "Winston Smith works at the Ministry of Truth, rewriting the past "
            "for a Party that watches everything. His small rebellion begins "
            "with a notebook and a dangerous interest in the truth."
        ),
    },
    {
        "slug": "dune",
        "title": "Dune",
        "author": "Frank Herbert",
        "genre": Book.Genre.SCIFI,
        "published_year": 1965,
        "pages": 412,
        "isbn": "9780441172719",
        "total_copies": 2,
        "featured": True,
        "description": (
            "The desert planet Arrakis is the only source of spice, and young "
            "Paul Atreides is about to inherit a war. Politics, ecology, "
            "religion, and giant sandworms, in one very large book."
        ),
    },
]


class Command(BaseCommand):
    help = "Create or refresh the eight books shown in the frontend."

    def handle(self, *args, **options):
        created = 0
        updated = 0

        for data in BOOKS:
            payload = {
                **data,
                "cover_url": f"/covers/{data['slug']}.jpg",
            }
            _, was_created = Book.objects.update_or_create(
                slug=data["slug"],
                defaults=payload,
            )
            if was_created:
                created += 1
            else:
                updated += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Shelf ready: {created} created, {updated} updated."
            )
        )

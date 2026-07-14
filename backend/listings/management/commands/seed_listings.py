import datetime

from django.core.management.base import BaseCommand

from listings.models import Listing


class Command(BaseCommand):
    help = 'Populates the database with a few sample house-sitting listings.'

    def handle(self, *args, **options):
        Listing.objects.all().delete()

        today = datetime.date.today()
        sample_listings = [
            {
                'title': 'Cosy cottage with two cats',
                'location': 'Bath, UK',
                'description': 'Look after Biscuit and Marmalade in a quiet countryside cottage.',
                'pet_type': 'Cats',
                'image_url': 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce',
                'start_date': today + datetime.timedelta(days=14),
                'end_date': today + datetime.timedelta(days=21),
            },
            {
                'title': 'Beachside apartment, one friendly dog',
                'location': 'Lisbon, Portugal',
                'description': 'Walk Max twice a day and enjoy the sea view balcony.',
                'pet_type': 'Dogs',
                'image_url': 'https://images.unsplash.com/photo-1450778869180-41d0601e046e',
                'start_date': today + datetime.timedelta(days=30),
                'end_date': today + datetime.timedelta(days=37),
            },
            {
                'title': 'Mountain cabin with chickens and a goat',
                'location': 'Boulder, Colorado, USA',
                'description': 'Small hobby farm needs feeding and coop duties each morning.',
                'pet_type': 'Farm animals',
                'image_url': 'https://images.unsplash.com/photo-1500595046743-cd271d694d30',
                'start_date': today + datetime.timedelta(days=45),
                'end_date': today + datetime.timedelta(days=52),
            },
        ]

        for data in sample_listings:
            Listing.objects.create(**data)

        self.stdout.write(self.style.SUCCESS(f'Created {len(sample_listings)} listings.'))

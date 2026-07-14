from rest_framework import serializers

from .models import Listing


class ListingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Listing
        fields = [
            'id',
            'title',
            'location',
            'description',
            'pet_type',
            'image_url',
            'start_date',
            'end_date',
        ]

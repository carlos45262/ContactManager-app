
from rest_framework import serializers
from .models import Contact
from datetime import date

class ContactSerializer(serializers.ModelSerializer):

    class Meta:
        model = Contact
        fields = '__all__'

    def validate_date_of_birth(self, value):
        if value >= date.today():
            raise serializers.ValidationError("birth date must be in past")
        return value

    def validate_phone_number(self, value):
        if not value.isdigit():
            raise serializers.ValidationError("only numbers are allowed")
        return value  
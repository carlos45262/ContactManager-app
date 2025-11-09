from django.db import models

# Create your models here.

class Contact(models.Model):

    first_name =models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    date_of_birth = models.DateField()
    email = models.EmailField(unique=True)
    phone_number= models.CharField(max_length=100) 
    company_name= models.CharField(max_length=100,null=True, blank=True)
    created_Timestamp= models.DateTimeField(auto_now_add=True)
    modified_Timestamp=  models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.first_name



from rest_framework import serializers
from .models import tasks

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = tasks
        #si NO son muchos campos metodo 1
        #fields = ('id', 'title', 'descripcion', 'done')
        #si son muchos campos metodo 2
        fields = '__all__'
        

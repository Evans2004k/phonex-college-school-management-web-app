from rest_framework.decorators import api_view

from rest_framework.response import Response

from .models import Student
from rest_framework import status

from .serializers import StudentSerializer,ContactSerializer

@api_view(['GET', 'POST'])

def student_list(request):

    # Get all students

    if request.method == 'GET':

        students = Student.objects.all()

        serializer = StudentSerializer(

            students,

            many=True

        )

        return Response(serializer.data)

    # Register a new student

    elif request.method == 'POST':

        serializer = StudentSerializer(

            data=request.data

        )

        if serializer.is_valid():

            serializer.save()

            return Response(

                serializer.data,

                status=201

            )

        return Response(

            serializer.errors,

            status=400

        )
#-----contactmessage views logic

@api_view(['POST'])

def contact_message(request):

    serializer = ContactSerializer(data=request.data)

    if serializer.is_valid():

        serializer.save()

        return Response(

            {

                "message": "Message submitted successfully!",

                "data": serializer.data

            },

            status=status.HTTP_201_CREATED

        )

    return Response(

        serializer.errors,

        status=status.HTTP_400_BAD_REQUEST

    )



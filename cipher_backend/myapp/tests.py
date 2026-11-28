from django.test import TestCase
from .models import Student


class StudentListTests(TestCase):
    def test_students_endpoint_lists_students(self):
        Student.objects.create(
            name="Test Student",
            email="student@example.com",
            course="Python",
        )

        response = self.client.get("/api/students/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()[0]["name"], "Test Student")

    def test_students_endpoint_rejects_duplicate_email(self):
        Student.objects.create(
            name="Existing Student",
            email="student@example.com",
            course="Python",
        )

        response = self.client.post(
            "/api/students/",
            {
                "name": "Another Student",
                "email": "student@example.com",
                "course": "Django",
            },
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)

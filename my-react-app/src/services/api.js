const API_URL = "http://127.0.0.1:8000/api"; 

// Get students from Django

export async function getStudents() {  

    const response = await fetch(`${API_URL}/students/`);

    if (!response.ok) {

        throw new Error("Failed to fetch students");

    }

    return response.json();

}

// Register student in Django

export async function addStudent(studentData) {

    const response = await fetch(`${API_URL}/students/`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(studentData)

    });

    if (!response.ok) {

        throw new Error("Failed to register student");

    }

    return response.json(); 

}

// Submit contact message to Django

export async function sendContactMessage(formData) {

    const response = await fetch(`${API_URL}/contact/`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(formData)

    });

    const data = await response.json();

    if (!response.ok) {

        throw new Error(JSON.stringify(data));

    }

    return data;

} 


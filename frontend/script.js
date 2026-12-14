document.getElementById("admissionForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const data = {
        student_name: document.getElementById("student_name").value,
        father_name: document.getElementById("father_name").value,
        mother_name: document.getElementById("mother_name").value,
        dob: document.getElementById("dob").value,
        gender: document.getElementById("gender").value,
        class_name: document.getElementById("class_name").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value
    };

    try {

        const response = await fetch("http://localhost:5001/admission", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)
        });

        const result = await response.json();

        alert(result.message);

    } catch (error) {

        console.error("Error:", error);
        alert("Unable to connect to the server.");

    }

});
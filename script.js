const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

document.getElementById("admissionForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const submitButton = this.querySelector("button");
    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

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
        const response = await fetch(
            "https://basic-school-admission-from.onrender.com/admission",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response.json();
        alert(result.message || "Request completed");

        if (response.ok) {
            this.reset();
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Unable to connect to the server. Check backend and CORS settings.");
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Submit Application";
    }
});
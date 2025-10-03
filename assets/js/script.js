function sendmail() {
    let name = document.getElementById("name-field").value.trim();
    let email = document.getElementById("email").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let message = document.getElementById("message").value.trim();

    // Email regex
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Error message element
    let errorBox = document.querySelector(".error-message");
    let successBox = document.querySelector(".sent-message");
    let loadingBox = document.querySelector(".loading");

    // Reset messages
    errorBox.style.display = "none";
    successBox.style.display = "none";
    loadingBox.style.display = "none";

    // Validation checks
    if (name === "" || email === "" || subject === "" || message === "") {
        errorBox.innerText = "⚠️ Please fill in all fields.";
        errorBox.style.display = "block";
        return;
    }

    if (!emailPattern.test(email)) {
        errorBox.innerText = "⚠️ Please enter a valid email address.";
        errorBox.style.display = "block";
        return;
    }

    // Show loading
    loadingBox.style.display = "block";

    let parms = {
        name: name,
        email: email,
        subject: subject,
        message: message,
    };

    emailjs.send("service_wuq0rbv", "template_cli85s9", parms, "L0nF2-LEZ4pBHn9DH") 
        .then(() => {
            loadingBox.style.display = "none";
            successBox.style.display = "block";
            document.getElementById("contact-form").reset();
        })
        .catch((error) => {
            loadingBox.style.display = "none";
            errorBox.innerText = "❌ Failed to send. Try again later.";
            errorBox.style.display = "block";
            console.error("EmailJS Error:", error);
        });
}

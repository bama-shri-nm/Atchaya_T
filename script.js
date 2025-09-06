// Contact form submission

document.getElementById("contactForm").addEventListener("submit", function(event){

    event.preventDefault(); // Prevents page refresh

    // Get form values

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    // Simple validation

    if(name && email && message){

        document.getElementById("formMessage").innerText = "✅ Thank you, " + name + "! Your message has been sent.";

        document.getElementById("formMessage").style.color = "green";

        this.reset();

    } else {

        document.getElementById("formMessage").innerText = "⚠️ Please fill in all fields.";

        document.getElementById("formMessage").style.color = "red";

    }

});
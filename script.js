const ageModal = document.getElementById("ageModal");
const enterButton = document.getElementById("enterButton");
const exitButton = document.getElementById("exitButton");

// Entrar al sitio
enterButton.addEventListener("click", function () {
    ageModal.classList.add("hidden");
});

// Salir del sitio
exitButton.addEventListener("click", function () {
    window.location.href = "https://www.google.com";
});// MENÚ PARA CELULAR

const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");

if (menuToggle) {

    menuToggle.addEventListener("click", function () {

        nav.classList.toggle("active");

    });

}// FORMULARIO DE CONTACTO

// FORMULARIO DE CONTACTO

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const whatsappMessage =
            `Hola After Dark Studio.

Nombre: ${name}
WhatsApp: ${phone}
Correo: ${email}

Mensaje:
${message}`;

        const whatsappURL =
            "https://wa.me/34745078818?text=" +
            encodeURIComponent(whatsappMessage);

        window.location.href = whatsappURL;

    });

}// ENVIAR FORMULARIO POR WHATSAPP

function enviarWhatsApp() {

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (
        name === "" ||
        phone === "" ||
        email === "" ||
        message === ""
    ) {

        alert("Por favor completa todos los campos.");

        return;

    }

    const texto =
        "Hola After Dark Studio.%0A%0A" +
        "Nombre: " + encodeURIComponent(name) + "%0A" +
        "WhatsApp: " + encodeURIComponent(phone) + "%0A" +
        "Correo: " + encodeURIComponent(email) + "%0A%0A" +
        "Mensaje: " + encodeURIComponent(message);

    const enlace =
        "https://wa.me/34745078818?text=" + texto;

    window.open(enlace, "_blank");

}


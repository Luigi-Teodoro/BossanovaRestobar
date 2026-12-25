// Número de WhatsApp que recibirá las reservas: código de país + número,
// sin "+" ni espacios. Ejemplo para Perú: "51" seguido de los 9 dígitos.
// Si lo dejas vacío, WhatsApp te deja elegir a quién enviar (útil para probar).
const NUMERO_WHATSAPP = "";

const enlaceWhatsApp = (mensaje) =>
    `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

document.getElementById("btn_whatsapp").href =
    enlaceWhatsApp("Hola Bossanova, quiero reservar una mesa.");

const form = document.getElementById("form_reserva");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const datos = new FormData(form);
    const lineas = [
        "Hola Bossanova, quiero reservar una mesa.",
        `Nombre: ${datos.get("nombre").trim()}`,
        `Teléfono: ${datos.get("telefono").trim()}`,
        `Personas: ${datos.get("personas")}`
    ];
    const mensaje = datos.get("mensaje").trim();
    if (mensaje) lineas.push(`Mensaje: ${mensaje}`);
    window.open(enlaceWhatsApp(lineas.join("\n")), "_blank", "noopener");
});

// KittyBerry WhatsApp Order System

const whatsappNumber = "YOUR_NUMBER_HERE";

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value;
    const garment = document.getElementById("garment").value;
    const color = document.getElementById("color").value;
    const measurements = document.getElementById("measurements").value;
    const details = document.getElementById("details").value;

    const message = `
🎀 Hello KittyBerry!

I'd love to request a custom design!

👤 Name: ${name}
👗 Design: ${garment}
🎨 Preferred Color: ${color || "Not specified"}
📏 Measurements: ${measurements || "Not specified"}

💌 Design Details:
${details || "No additional details"}

Thank you! ♡
    `;

    if (whatsappNumber === "YOUR_NUMBER_HERE") {
        alert("Your order form is ready! We just need to add KittyBerry's WhatsApp number.");
        return;
    }

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
});
// Datos de contacto: cambia aquí y se actualiza en toda la web.
export const CONTACT = {
  phone: "(407) 401-9872",
  tel: "tel:+14074019872",
  // Línea de mensajes (WhatsApp y SMS), formato 1XXXXXXXXXX.
  whatsapp: "18339233041",
  textNumber: "18339233041",
  textDisplay: "1-833-923-3041",
  email: "info@mycallinsurance.com",
  address: "5401 S Kirkman Rd Suite 310, Orlando, FL 32819",
  maps: "https://maps.app.goo.gl/t8wGLmzKSC3MHEGv7",
  reviews: "https://g.page/r/Cd3axUF8nYQpEAI/review",
  instagram: "https://www.instagram.com/mycallinsurance/",
  facebook: "https://www.facebook.com/MyCallInsurance/",
  linkedin: "https://www.linkedin.com/company/mycallinsurance",
  // URL de un servicio de formularios (p. ej. Formspree). Vacío = el formulario abre WhatsApp o correo.
  formEndpoint: "",
};

export const sms = (text) => `sms:+${CONTACT.textNumber}?&body=${encodeURIComponent(text)}`;
export const wa = (text) => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;

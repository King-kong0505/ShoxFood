// Xabar yuborish uchun
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("✅ Xabaringiz yuborildi! Tez orada siz bilan bog‘lanamiz.");
    contactForm.reset();
  });
}

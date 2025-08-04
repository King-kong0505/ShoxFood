function order(item) {
  alert(`✅ Siz "${item}" uchun buyurtma berdingiz!`);
}

// Buyurtma formasi tekshiruvi
const form = document.getElementById("orderForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const food = form.food.value;

    if (!name || !phone || !food) {
      alert("❗ Iltimos, barcha maydonlarni to‘ldiring.");
      return;
    }

    alert(`✅ Buyurtma qabul qilindi! Rahmat, ${name}!`);
    form.reset(); // Tozalash
  });
}

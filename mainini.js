// Modal gallery
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const galleryImages = document.querySelectorAll(".gallery-img");
const closeBtn = document.querySelector(".close");

galleryImages.forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
  });
});

closeBtn.onclick = function() {
  modal.style.display = "none";
}

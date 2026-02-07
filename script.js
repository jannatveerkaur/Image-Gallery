let currentIndex = 0;
const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(index) {
    currentIndex = index;
    lightbox.style.display = "flex";
    lightboxImg.src = images[index].src;
}

function closeLightbox() {
    lightbox.style.display = "none";
}

function changeImage(step) {
    currentIndex += step;
    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;
    lightboxImg.src = images[currentIndex].src;
}

function filterImages(category) {
    images.forEach(img => {
        img.style.display =
            category === "all" || img.classList.contains(category)
            ? "block"
            : "none";
    });
}

function searchImages(value) {
    value = value.toLowerCase();
    images.forEach(img => {
        img.style.display =
            img.className.toLowerCase().includes(value)
            ? "block"
            : "none";
    });
}

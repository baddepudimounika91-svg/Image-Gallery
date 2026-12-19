
let images = document.querySelectorAll(".gallery img");

let lightbox = document.getElementById("lightbox");
let largeImage = document.getElementById("largeImage");
let close = document.getElementById("close");

let prev = document.getElementById("prev");
let next = document.getElementById("next");

let currentIndex = 0;

function showImage(index) {
    currentIndex = index;
    largeImage.src = images[currentIndex].src;
    lightbox.style.display = "flex";
}

images.forEach(function(image, index) {
    image.addEventListener("click", function() {
        showImage(index);
    });
});

next.addEventListener("click", function() {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
});

prev.addEventListener("click", function() {
    currentIndex =
        (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
});

close.addEventListener("click", function() {
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        lightbox.style.display = "none";
    }
});

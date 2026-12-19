
const images = document.querySelectorAll(".gallery img");

const buttons = document.querySelectorAll(".filters button");

const preview = document.getElementById("preview");
const previewImage = document.getElementById("previewImage");
const close = document.getElementById("close");

// Category filtering
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const category = button.getAttribute("data-filter");

        // Remove active class from all buttons
        buttons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Filter images
        images.forEach(function(image) {

            const imageCategory = image.getAttribute("data-category");

            if (category === "all" || category === imageCategory) {
                image.style.display = "block";
            }
            else {
                image.style.display = "none";
            }

        });

    });

});

// Open image preview
images.forEach(function(image) {

    image.addEventListener("click", function() {

        preview.style.display = "flex";

        previewImage.src = image.src;
        previewImage.alt = image.alt;

    });

});

// Close preview using close button
close.addEventListener("click", function() {

    preview.style.display = "none";

});

// Close preview by clicking outside the image
preview.addEventListener("click", function(event) {

    if (event.target === preview) {
        preview.style.display = "none";
    }

});

// Close preview using Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        preview.style.display = "none";
    }

});

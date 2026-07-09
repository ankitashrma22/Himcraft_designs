/*=====================================
        HIMCRAFT DESIGNS
            GALLERY.JS
=====================================*/

document.addEventListener("DOMContentLoaded", function () {

    /*==============================
            SELECT ELEMENTS
    ==============================*/

    const navbar = document.querySelector(".navbar");
    const sections = document.querySelectorAll("section");

    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    const lightbox = document.querySelector(".gallery-lightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    const closeGallery = document.querySelector(".close-gallery");
    const prevBtn = document.querySelector(".gallery-prev");
    const nextBtn = document.querySelector(".gallery-next");

    const currentImage = document.getElementById("currentImage");
    const totalImages = document.getElementById("totalImages");

    let currentIndex = 0;

    /*==============================
            STICKY NAVBAR
    ==============================*/

    window.addEventListener("scroll", function () {

        if (window.scrollY > 80) {

            navbar.style.background = "#090909";
            navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.45)";

        } else {

            navbar.style.background = "rgba(0,0,0,.30)";
            navbar.style.boxShadow = "none";

        }

    });

    /*==============================
            SCROLL REVEAL
    ==============================*/

    sections.forEach(function (section) {

        section.style.opacity = "0";
        section.style.transform = "translateY(60px)";
        section.style.transition = ".8s ease";

    });

    function revealSections() {

        sections.forEach(function (section) {

            const top = section.getBoundingClientRect().top;

            if (top < window.innerHeight - 120) {

                section.style.opacity = "1";
                section.style.transform = "translateY(0)";

            }

        });

    }

    revealSections();

    window.addEventListener("scroll", revealSections);

    /*==============================
            FILTER
    ==============================*/

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            filterButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });

            this.classList.add("active");

            const filter = this.getAttribute("data-filter");

            galleryItems.forEach(function (item) {

                if (filter === "all" || item.classList.contains(filter)) {

                    item.style.display = "block";

                } else {

                    item.style.display = "none";

                }

            });

        });

    });

    /*==============================
            LIGHTBOX
    ==============================*/

    const images = [];

    galleryItems.forEach(function (item) {

        images.push(item.querySelector("img"));

    });

    totalImages.textContent = images.length;

    galleryItems.forEach(function (item, index) {

        item.addEventListener("click", function () {

            currentIndex = index;

            updateImage();

            lightbox.classList.add("active");

            document.body.style.overflow = "hidden";

        });

    });

    function updateImage() {

        lightboxImage.src = images[currentIndex].src;

        currentImage.textContent = currentIndex + 1;

    }

    /*==============================
            NEXT
    ==============================*/

    nextBtn.addEventListener("click", function () {

        currentIndex++;

        if (currentIndex >= images.length) {

            currentIndex = 0;

        }

        updateImage();

    });

    /*==============================
            PREVIOUS
    ==============================*/

    prevBtn.addEventListener("click", function () {

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex = images.length - 1;

        }

        updateImage();

    });

    /*==============================
            CLOSE
    ==============================*/

    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.style.overflow = "auto";

    }

    closeGallery.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (e) {

        if (e.target === lightbox) {

            closeLightbox();

        }

    });

    document.addEventListener("keydown", function (e) {

        if (!lightbox.classList.contains("active")) return;

        if (e.key === "Escape") {

            closeLightbox();

        }

        if (e.key === "ArrowRight") {

            nextBtn.click();

        }

        if (e.key === "ArrowLeft") {

            prevBtn.click();

        }

    });

    /*==============================
            HERO PARALLAX
    ==============================*/

    const hero = document.querySelector(".page-hero");

    window.addEventListener("scroll", function () {

        if (hero) {

            hero.style.backgroundPositionY = (window.scrollY * 0.4) + "px";

        }

    });

    console.log("✅ Gallery Page Loaded Successfully");

});
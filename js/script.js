/*====================================
      HIMCRAFT DESIGNS
         script.js
====================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==============================
            SELECTORS
    ==============================*/

    const navbar = document.querySelector(".navbar");
    const menuBtn = document.querySelector(".menu-btn");
    const navMenu = document.querySelector(".nav-menu");

    const popupOverlay = document.querySelector(".popup-overlay");
    const popupOpenBtns = document.querySelectorAll(".open-popup");
    const popupCloseBtn = document.querySelector(".close-popup");

    const backTop = document.querySelector(".top");

    const fadeElements = document.querySelectorAll(
        ".fade-up, .fade-left, .fade-right, .zoom"
    );

    const form = document.querySelector(".popup form");



    /*==============================
          STICKY NAVBAR
    ==============================*/

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    });



    /*==============================
          MOBILE MENU
    ==============================*/

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        menuBtn.classList.toggle("active");

    });




    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");
            menuBtn.classList.remove("active");

        });

    });



    /*==============================
          AUTO POPUP
    ==============================*/

    window.addEventListener("load", () => {

        setTimeout(() => {

            popupOverlay.classList.add("active");

        }, 2000);

    });



    /*==============================
          OPEN POPUP
    ==============================*/

    popupOpenBtns.forEach(button => {

        button.addEventListener("click", (e) => {

            e.preventDefault();

            popupOverlay.classList.add("active");

        });

    });



    /*==============================
          CLOSE POPUP
    ==============================*/

    popupCloseBtn.addEventListener("click", () => {

        popupOverlay.classList.remove("active");

    });




    popupOverlay.addEventListener("click", (e) => {

        if (e.target === popupOverlay) {

            popupOverlay.classList.remove("active");

        }

    });



    /*==============================
            ESC KEY
    ==============================*/

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {

            popupOverlay.classList.remove("active");

        }

    });



    /*==============================
         BACK TO TOP
    ==============================*/

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backTop.style.display = "flex";

        } else {

            backTop.style.display = "none";

        }

    });




    backTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });



    /*==============================
        SMOOTH SCROLL
    ==============================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });



    /*==============================
        SCROLL ANIMATION
    ==============================*/

    function revealAnimation() {

        fadeElements.forEach(item => {

            const top = item.getBoundingClientRect().top;

            const windowHeight = window.innerHeight;

            if (top < windowHeight - 100) {

                item.classList.add("show");

            }

        });

    }

    revealAnimation();

    window.addEventListener("scroll", revealAnimation);



    /*==============================
          HERO ANIMATION
    ==============================*/

    const heroContent = document.querySelector(".hero-content");

    if (heroContent) {

        heroContent.style.opacity = "0";
        heroContent.style.transform = "translateY(50px)";

        setTimeout(() => {

            heroContent.style.transition = "1.2s";

            heroContent.style.opacity = "1";
            heroContent.style.transform = "translateY(0)";

        }, 300);

    }



    /*==============================
         FORM SUBMIT
    ==============================*/

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = form.querySelector('input[type="text"]').value;
            const phone = form.querySelector('input[type="tel"]').value;

            if (name === "" || phone === "") {

                alert("Please fill all required fields.");

                return;

            }

            alert("Thank you! Our team will contact you shortly.");

            form.reset();

            popupOverlay.classList.remove("active");

        });

    }



    /*==============================
        ACTIVE MENU ON SCROLL
    ==============================*/

    const sections = document.querySelectorAll("section");

    const navLinks = document.querySelectorAll(".nav-menu a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if (pageYOffset >= sectionTop) {

                current = section.getAttribute("id");

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {

                link.classList.add("active");

            }

        });

    });



    /*==============================
        BUTTON RIPPLE EFFECT
    ==============================*/

    document.querySelectorAll(".gold-btn,.book-btn").forEach(btn => {

        btn.addEventListener("mouseenter", () => {

            btn.style.transition = ".3s";

            btn.style.transform = "translateY(-5px)";

        });

        btn.addEventListener("mouseleave", () => {

            btn.style.transform = "translateY(0)";

        });

    });



    /*==============================
           PAGE LOADED
    ==============================*/

    console.log("✅ HimCraft Designs Loaded Successfully");

});

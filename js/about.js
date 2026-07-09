/*=====================================
        HIMCRAFT DESIGNS
            about.js
=====================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==============================
            SELECT ELEMENTS
    ==============================*/

    const navbar = document.querySelector(".navbar");

    const cards = document.querySelectorAll(".card");

    const boxes = document.querySelectorAll(".box");

    const image = document.querySelector(".left img");

    const animatedElements = document.querySelectorAll(
        ".about, .card, .box, .cta, footer"
    );



    /*==============================
          STICKY NAVBAR
    ==============================*/

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            navbar.style.background = "#090909";
            navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.45)";

        } else {

            navbar.style.background = "rgba(0,0,0,.25)";
            navbar.style.boxShadow = "none";

        }

    });



    /*==============================
        SCROLL REVEAL
    ==============================*/

    function reveal() {

        animatedElements.forEach((element) => {

            const top = element.getBoundingClientRect().top;

            const windowHeight = window.innerHeight;

            if (top < windowHeight - 120) {

                element.style.opacity = "1";
                element.style.transform = "translateY(0)";

            }

        });

    }

    animatedElements.forEach((element) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(60px)";
        element.style.transition = ".8s";

    });

    reveal();

    window.addEventListener("scroll", reveal);



    /*==============================
          IMAGE EFFECT
    ==============================*/

    if (image) {

        image.addEventListener("mouseenter", () => {

            image.style.transform = "scale(1.08) rotate(1deg)";

        });

        image.addEventListener("mouseleave", () => {

            image.style.transform = "scale(1) rotate(0deg)";

        });

    }



    /*==============================
          CARD EFFECT
    ==============================*/

    cards.forEach((card) => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0px)";

        });

    });



    /*==============================
          STAT BOX EFFECT
    ==============================*/

    boxes.forEach((box) => {

        box.addEventListener("mouseenter", () => {

            box.style.transform = "translateY(-12px) scale(1.03)";

        });

        box.addEventListener("mouseleave", () => {

            box.style.transform = "translateY(0) scale(1)";

        });

    });



    /*==============================
          COUNTER ANIMATION
    ==============================*/

    const numbers = document.querySelectorAll(".box h3");

    let started = false;

    function startCounter() {

        const trigger = document.querySelector(".why");

        if (!trigger) return;

        const top = trigger.getBoundingClientRect().top;

        if (top < window.innerHeight - 150 && !started) {

            started = true;

            numbers.forEach((num) => {

                let target = parseInt(num.innerText);

                if (isNaN(target)) return;

                let count = 0;

                let speed = target / 80;

                let interval = setInterval(() => {

                    count += speed;

                    if (count >= target) {

                        num.innerText = target + "+";

                        clearInterval(interval);

                    } else {

                        num.innerText = Math.floor(count);

                    }

                }, 20);

            });

        }

    }

    startCounter();

    window.addEventListener("scroll", startCounter);



    /*==============================
          BUTTON RIPPLE
    ==============================*/

    document.querySelectorAll(".btn,.cta a").forEach((button) => {

        button.addEventListener("mouseenter", () => {

            button.style.transform = "translateY(-5px)";

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "translateY(0px)";

        });

    });



    /*==============================
        PARALLAX HERO
    ==============================*/

    const hero = document.querySelector(".page-hero");

    window.addEventListener("scroll", () => {

        let value = window.scrollY;

        if (hero) {

            hero.style.backgroundPositionY = value * 0.4 + "px";

        }

    });



    /*==============================
          PAGE LOADED
    ==============================*/

    console.log("✅ About Page Loaded Successfully");

});
/*=====================================
        HIMCRAFT DESIGNS
          services.js
=====================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==============================
        SELECT ELEMENTS
    ==============================*/

    const navbar = document.querySelector(".navbar");
    const cards = document.querySelectorAll(".service-card");
    const steps = document.querySelectorAll(".step");
    const ctaBtn = document.querySelector(".cta a");
    const sections = document.querySelectorAll("section");



    /*==============================
        STICKY NAVBAR
    ==============================*/

    window.addEventListener("scroll", () => {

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

    function revealSections() {

        sections.forEach(section => {

            const top = section.getBoundingClientRect().top;

            if (top < window.innerHeight - 120) {

                section.style.opacity = "1";
                section.style.transform = "translateY(0)";

            }

        });

    }

    sections.forEach(section => {

        section.style.opacity = "0";
        section.style.transform = "translateY(60px)";
        section.style.transition = ".8s ease";

    });

    revealSections();

    window.addEventListener("scroll", revealSections);



    /*==============================
        SERVICE CARD HOVER
    ==============================*/

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-15px)";
            card.style.boxShadow = "0 15px 40px rgba(212,175,55,.25)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";
            card.style.boxShadow = "none";

        });

    });



    /*==============================
        PROCESS STEP HOVER
    ==============================*/

    steps.forEach(step => {

        step.addEventListener("mouseenter", () => {

            step.style.transform = "translateY(-10px)";

        });

        step.addEventListener("mouseleave", () => {

            step.style.transform = "translateY(0)";

        });

    });



    /*==============================
        COUNTER EFFECT
    ==============================*/

    let started = false;

    function counterAnimation() {

        if (started) return;

        const process = document.querySelector(".process");

        if (!process) return;

        if (process.getBoundingClientRect().top < window.innerHeight - 150) {

            started = true;

            document.querySelectorAll(".step span").forEach((item, index) => {

                let count = 0;

                const target = index + 1;

                const interval = setInterval(() => {

                    count++;

                    item.innerHTML = count.toString().padStart(2, "0");

                    if (count >= target) {

                        clearInterval(interval);

                    }

                }, 150);

            });

        }

    }

    counterAnimation();

    window.addEventListener("scroll", counterAnimation);



    /*==============================
        CTA BUTTON EFFECT
    ==============================*/

    if (ctaBtn) {

        ctaBtn.addEventListener("mouseenter", () => {

            ctaBtn.style.transform = "translateY(-5px) scale(1.05)";

        });

        ctaBtn.addEventListener("mouseleave", () => {

            ctaBtn.style.transform = "translateY(0) scale(1)";

        });

    }



    /*==============================
        PARALLAX HERO
    ==============================*/

    const hero = document.querySelector(".page-hero");

    window.addEventListener("scroll", () => {

        if (hero) {

            hero.style.backgroundPositionY = window.scrollY * 0.4 + "px";

        }

    });



    /*==============================
        SMOOTH SCROLL
    ==============================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function(e){

            const target = document.querySelector(this.getAttribute("href"));

            if(target){

                e.preventDefault();

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });



    /*==============================
        ACTIVE MENU
    ==============================*/

    const navLinks = document.querySelectorAll(".navbar ul li a");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {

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
        SERVICE DETAILS MODAL
==============================*/

const serviceModal = document.querySelector(".service-modal");

const closeService = document.querySelector(".close-service");

const modalImage = document.getElementById("serviceImage");

const modalTitle = document.getElementById("serviceTitle");

const modalDescription = document.getElementById("serviceDescription");

const modalFeatures = document.getElementById("serviceFeatures");



/*==============================
        SERVICE DATA
==============================*/

const serviceData = {

    "2d":{

        title:"2D House Planning",

        image:"images/services/2d.jpg",

        description:"We create functional, Vastu-friendly and modern floor plans that maximize every square foot while ensuring proper ventilation, circulation and structural efficiency.",

        features:[

            "Custom Floor Planning",

            "Vastu Based Layouts",

            "Space Optimization",

            "Working Drawings",

            "Municipal Submission",

            "Structural Coordination"

        ]

    },



    "3d":{

        title:"3D Elevation Design",

        image:"images/services/3d.jpg",

        description:"Experience your dream home before construction with realistic 3D exterior visualization, premium materials and modern architectural concepts.",

        features:[

            "Realistic Rendering",

            "Modern Elevations",

            "Exterior Visualization",

            "Material Selection",

            "Lighting Effects",

            "Unlimited Revisions"

        ]

    },



    "interior":{

        title:"Interior Design",

        image:"images/services/interior.jpg",

        description:"Elegant interior spaces designed for comfort, luxury and functionality with premium materials and personalized themes.",

        features:[

            "Living Room",

            "Bedroom",

            "Kitchen",

            "False Ceiling",

            "Wardrobes",

            "Office Interior"

        ]

    },



    "construction":{

        title:"Construction",

        image:"images/services/construction.jpg",

        description:"Complete residential and commercial construction with quality materials, expert supervision and timely project execution.",

        features:[

            "Residential Buildings",

            "Commercial Projects",

            "Quality Materials",

            "Site Supervision",

            "Project Management",

            "Timely Delivery"

        ]

    },



    "renovation":{

        title:"Renovation",

        image:"images/services/renovation.jpg",

        description:"Transform old spaces into modern living environments with complete renovation and remodeling solutions.",

        features:[

            "Home Renovation",

            "Kitchen Remodeling",

            "Bathroom Remodeling",

            "Painting",

            "Flooring",

            "Exterior Renovation"

        ]

    },



    "turnkey":{

        title:"Turnkey Projects",

        image:"images/services/turnkey.jpg",

        description:"From concept to completion, we handle every stage of your project, delivering a ready-to-use space with complete peace of mind.",

        features:[

            "Planning",

            "Design",

            "Construction",

            "Interior",

            "Quality Control",

            "Final Handover"

        ]

    }

};
/*==============================
        READ MORE BUTTON
==============================*/

const readMoreButtons = document.querySelectorAll(".read-more");

readMoreButtons.forEach(button => {

    button.addEventListener("click", () => {

        const service = button.dataset.service;

        const data = serviceData[service];

        if (!data) return;

        modalImage.src = data.image;

        modalImage.alt = data.title;

        modalTitle.textContent = data.title;

        modalDescription.textContent = data.description;

        modalFeatures.innerHTML = "";

        data.features.forEach(feature => {

            const li = document.createElement("li");

            li.innerHTML = `
                <i class="fa-solid fa-circle-check"></i>
                ${feature}
            `;

            modalFeatures.appendChild(li);

        });

        serviceModal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/*==============================
        CLOSE MODAL
==============================*/

function closeModal(){

    serviceModal.classList.remove("active");

    document.body.style.overflow = "auto";

}

closeService.addEventListener("click", closeModal);


/*==============================
    CLOSE ON OUTSIDE CLICK
==============================*/

serviceModal.addEventListener("click",(e)=>{

    if(e.target===serviceModal){

        closeModal();

    }

});


/*==============================
      ESC KEY CLOSE
==============================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        closeModal();

    }

});



    /*==============================
        PAGE LOADED
    ==============================*/

    console.log("✅ Services Page Loaded Successfully");

});
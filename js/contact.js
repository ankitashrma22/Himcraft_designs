/*=====================================
        HIMCRAFT DESIGNS
          CONTACT.JS
======================================*/

document.addEventListener("DOMContentLoaded",()=>{

/*==============================
        SELECT ELEMENTS
==============================*/

const navbar=document.querySelector(".navbar");

const sections=document.querySelectorAll("section");

const faq=document.querySelectorAll(".faq-item");

const form=document.getElementById("contactForm");


/*==============================
        STICKY NAVBAR
==============================*/

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.style.background="#090909";
navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.45)";

}
else{

navbar.style.background="rgba(0,0,0,.30)";
navbar.style.boxShadow="none";

}

});


/*==============================
        SCROLL REVEAL
==============================*/

sections.forEach(section=>{

section.style.opacity="0";
section.style.transform="translateY(60px)";
section.style.transition=".8s ease";

});

function revealSections(){

sections.forEach(section=>{

const top=section.getBoundingClientRect().top;

if(top<window.innerHeight-120){

section.style.opacity="1";
section.style.transform="translateY(0)";

}

});

}

revealSections();

window.addEventListener("scroll",revealSections);


/*==============================
        FAQ ACCORDION
==============================*/

faq.forEach(item=>{

const question=item.querySelector(".faq-question");

const answer=item.querySelector(".faq-answer");

const icon=question.querySelector("i");

question.addEventListener("click",()=>{

faq.forEach(other=>{

if(other!==item){

other.querySelector(".faq-answer").style.maxHeight=null;

other.querySelector("i").classList.remove("fa-minus");

other.querySelector("i").classList.add("fa-plus");

}

});

if(answer.style.maxHeight){

answer.style.maxHeight=null;

icon.classList.remove("fa-minus");

icon.classList.add("fa-plus");

}
else{

answer.style.maxHeight=answer.scrollHeight+"px";

icon.classList.remove("fa-plus");

icon.classList.add("fa-minus");

}

});

});


/*==============================
        WHATSAPP FORM
==============================*/

form.addEventListener("submit",(e)=>{

e.preventDefault();

const name=document.getElementById("name").value;

const phone=document.getElementById("phone").value;

const email=document.getElementById("email").value;

const service=document.getElementById("service").value;

const location=document.getElementById("location").value;

const message=document.getElementById("message").value;

const whatsappMessage=

`Hello HimCraft Designs,

Name : ${name}

Phone : ${phone}

Email : ${email}

Service : ${service}

Project Location : ${location}

Project Details :
${message}`;

const number="917018531005";

window.open(

`https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage)}`,

"_blank"

);

});


/*==============================
        PARALLAX HERO
==============================*/

const hero=document.querySelector(".page-hero");

window.addEventListener("scroll",()=>{

if(hero){

hero.style.backgroundPositionY=window.scrollY*0.4+"px";

}

});


/*==============================
        ACTIVE MENU
==============================*/

const navLinks=document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(window.scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/*==============================
        PAGE LOADED
==============================*/

console.log("✅ Contact Page Loaded Successfully");

});
/*=====================================
        HIMCRAFT DESIGNS
          PROJECTS.JS
======================================*/

document.addEventListener("DOMContentLoaded",()=>{

/*==============================
        SELECT ELEMENTS
==============================*/

const navbar=document.querySelector(".navbar");

const sections=document.querySelectorAll("section");

const modal=document.querySelector(".project-modal");

const closeBtn=document.querySelector(".close-project");

const projectImage=document.getElementById("projectImage");

const projectTitle=document.getElementById("projectTitle");

const projectLocation=document.getElementById("projectLocation");

const projectDescription=document.getElementById("projectDescription");

const projectServices=document.getElementById("projectServices");

const buttons=document.querySelectorAll(".view-project");


/*==============================
        STICKY NAVBAR
==============================*/

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.style.background="#090909";

navbar.style.boxShadow="0 10px 30px rgba(0,0,0,.4)";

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

section.style.transition=".8s";

});

function reveal(){

sections.forEach(section=>{

const top=section.getBoundingClientRect().top;

if(top<window.innerHeight-120){

section.style.opacity="1";

section.style.transform="translateY(0)";

}

});

}

reveal();

window.addEventListener("scroll",reveal);


/*==============================
        PROJECT DATA
==============================*/

const data={

project1:{

title:"Luxury Residence",

location:"📍 Sundernagar",

image:"images/projects/project1.jpg",

description:"Modern residential project designed with elegant architecture and spacious planning.",

services:["2D Planning","3D Elevation","Construction","Interior Design"]

},

project2:{

title:"Modern Villa",

location:"📍 Mandi",

image:"images/projects/project2.jpg",

description:"Luxury villa with premium elevation and contemporary interior spaces.",

services:["Architecture","Planning","Construction","Turnkey"]

},

project3:{

title:"Commercial Complex",

location:"📍 Bilaspur",

image:"images/projects/project3.jpg",

description:"Commercial building designed for functionality and modern business requirements.",

services:["Planning","Construction","Exterior Design","3D View"]

},

project4:{

title:"Premium Interior",

location:"📍 Hamirpur",

image:"images/projects/project4.jpg",

description:"Elegant interior project with luxury furniture and lighting concepts.",

services:["Interior","False Ceiling","Wardrobe","Modular Kitchen"]

},

project5:{

title:"Duplex House",

location:"📍 Kullu",

image:"images/projects/project5.jpg",

description:"Premium duplex residence designed with modern architecture.",

services:["Planning","Construction","Interior","Landscape"]

},

project6:{

title:"Farm House",

location:"📍 Shimla",

image:"images/projects/project6.jpg",

description:"Beautiful farmhouse designed amidst natural surroundings.",

services:["Planning","Elevation","Construction","Interior"]

}

};


/*==============================
        OPEN PROJECT
==============================*/

buttons.forEach(btn=>{

btn.addEventListener("click",()=>{

const id=btn.dataset.project;

const project=data[id];

projectImage.src=project.image;

projectTitle.textContent=project.title;

projectLocation.textContent=project.location;

projectDescription.textContent=project.description;

projectServices.innerHTML="";

project.services.forEach(item=>{

projectServices.innerHTML+=`

<li>

<i class="fa-solid fa-circle-check"></i>

${item}

</li>

`;

});

modal.classList.add("active");

document.body.style.overflow="hidden";

});

});


/*==============================
        CLOSE MODAL
==============================*/

function closeModal(){

modal.classList.remove("active");

document.body.style.overflow="auto";

}

closeBtn.addEventListener("click",closeModal);

modal.addEventListener("click",(e)=>{

if(e.target===modal){

closeModal();

}

});

document.addEventListener("keydown",(e)=>{

if(e.key==="Escape"){

closeModal();

}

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
        PAGE LOADED
==============================*/

console.log("✅ Projects Page Loaded");

});
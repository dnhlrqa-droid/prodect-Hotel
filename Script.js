
let div = document.querySelector(".image");
 let Plus = document.querySelector(".fa-arrow-left");
 let minas = document.querySelector(".fa-arrow-right");
 let images = ["./images/kitchen.jpg","./images/room2.jpg","./images/room6.jpg",
    "./images/bathroom.jpg","./images/bathroom1.jpg","./images/room3.jpg"];

 let cont = 0;
 function ShowImages() {
     let img = document.createElement("img");
            img.src = images[cont]
            div.appendChild(img)
     Plus.addEventListener("click",() => {
         cont++
         if(cont > 5){
          cont = 0
         }
          if(images[cont] === undefined) {
              return;  
          }
    
          div.innerHTML = ""
            img.src = images[cont]
            div.appendChild(img)
     });
     minas.addEventListener("click",() => {
        if(cont >= 0 || cont <=4) {
            cont--
        }
          if(images[cont] === undefined) {
              cont = 5;  
          }
          div.innerHTML = ""
            img.src = images[cont]
           div.appendChild(img)
     });
 }ShowImages();

 // ======================= efect on header onscroll =======================//
 const Efect = document.querySelector(".header");
 window.onscroll = () => {
    window.scrollY > 100 ? Efect.classList.add("active") : Efect.classList.remove("active"); 
 }

 //==============================================================//
 let Bars = document.querySelector(".fa-bars");
 let Xmark = document.querySelector(".fa-xmark");
 let Navbar = document.querySelector(".nav");

 function ShowNavbar(link) {
    link.classList.add("active");
 };

 function ClearActiveForNavbar(link) {
    link.classList.remove("active");
 };

 Bars.addEventListener("click",() => {
   ShowNavbar(Navbar);
   Bars.style.display = "none";
});

Xmark.addEventListener("click",() => {
    ClearActiveForNavbar(Navbar);
    Bars.style.display = "block";
 });
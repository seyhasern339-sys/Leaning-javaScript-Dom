console.log("Js is running");


const box=document.getElementsByClassName("box");
console.log(box);
const changeBtn=document.getElementById("changeBtn");
const StyleBtn=document.getElementById("StyleBtn");
const ResetBtn=document.getElementById("ResetBtn");

changeBtn.addEventListener('click',function(){
    box[0].textContent="HTML5";
    box[1].textContent="CSS3";
    box[2].textContent="JavaScript DOM";
    box[3].textContent="Master React Js";
});

StyleBtn.addEventListener('click',function(){
    for(let b of box){
        b.style.fontSize="25px";
        b.style.fontWeigth="bold";
        b.style.color="lightgray";
        b.style.background="Darkblue";
        b.style.margin="20px;"
    }
});

ResetBtn.addEventListener('click',function(){
    box[0].textContent="HTML";
    box[1].textContent="CSS";
    box[2].textContent="JavaScript";
    box[3].textContent="React Js";
    
    for(let b of box){
        b.style.background="gray";
        b.style.color="white";
        b.style.fontSize="";
        b.style.fontWeigth="";
    }
});
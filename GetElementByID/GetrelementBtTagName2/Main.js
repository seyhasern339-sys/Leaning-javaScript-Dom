// select Element...
const paragraphs=document.getElementsByTagName("p");
console.log(paragraphs);

// Ckeck total number of p...
console.log("Total Paragraphs",paragraphs.length);
// access element by index...
console.log("First paragraphs :",paragraphs[0]);
console.log("First Text :",paragraphs[0].textContent="Hello, World Dom!!!");

// Button1....
const showBtn=document.getElementById("ShowBtn");
showBtn.addEventListener("click",function(){
    for(let p of paragraphs){
        console.log(p.textContent);
    }
});
// Button2...
const ChangeBtn=document.getElementById("ChangeBtn");
ChangeBtn.addEventListener("click",function(){
    paragraphs[0].textContent="HTML5";
    paragraphs[1].textContent="CSS3";
    paragraphs[2].textContent="JavaScript DOM";
    paragraphs[3].textContent="Master React Js";
});
// button3...
const StyleBtn=document.getElementById("StyleBtn");
StyleBtn.addEventListener("click",function(){
    for(let p of paragraphs){
        p.style.fontSize="20px";
        p.style.fontWeight="Bold";
        p.style.color="Blue";
        p.style.margin="20px";

    }
}); 

// Button4...
const ResetBtn=document.getElementById("ResetBtn");
ResetBtn.addEventListener("click",function(){
    // Reset Text...
    paragraphs[0].textContent="HTML";
    paragraphs[1].textContent="CSS";
    paragraphs[2].textContent="JavaScript";
    paragraphs[3].textContent="React Js";
    // reset style
    for(let p of paragraphs){
        p.style.fontSize="";
        p.style.fontWeight="";
        p.style.color="Black";
    }
})
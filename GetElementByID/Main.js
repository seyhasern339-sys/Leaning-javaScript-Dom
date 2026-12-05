// select html Element...
const title=document.getElementById("title");
const desc=document.getElementById("desc");
// Button element...
const changeBtn=document.getElementById("changeBtn");
const colorBtn=document.getElementById("colorBtn");
const resetBtn=document.getElementById("resetBtn");

// Change Text..
changeBtn.addEventListener("click",function(){
    title.textContent=("Javascript DOM Chnage");
    desc.textContent=("The Text Was Change Using JS.");
});

// Change color...
colorBtn.addEventListener("click",function(){
    title.style.color="#e14242";
    desc.style.color="#695ff3";
});

// Reset Button...
resetBtn.addEventListener("click",function(){
    title.textContent="Leaninng DOM";
    title.style.color="#222";
    desc.textContent="This is the simple of JS DOM Example.";
    desc.style.color="#555";
});


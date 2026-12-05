// console.log("Js is Running.");

// // 1.Select all Element with class="Course"
// const course=document.getElementsByClassName("course");
// console.log("First Course :",course[0]);
// console.log("Secornd Course :",course[1]);
// console.log("Third Course :",course[2]);
// console.log("Last Course :",course[3]);
// // 2. Show Total NUmber of Length
// console.log("Total Course :",course.length);
// // 3.Access Element By Index
// console.log("First Course :",course[0]);

// // 4.Get Text From Element

// console.log("First Course Text :",course[0].textContent);
// console.log("Secornd Course Text :",course[1].textContent);
// console.log("Third Course Text :",course[2].textContent);
// console.log("Fourth Course Text :",course[3].textContent);



console.log("Ji is Running.")
// select all Element whith class ="Course"
// select button
const course=document.getElementsByClassName("course");
console.log(course);
const changeBtn=document.getElementById("changeBtn");
const StyleBtn=document.getElementById("StyleBtn");
const ResetBtn=document.getElementById("ResetBtn");

// Chenge Btn
changeBtn.addEventListener('click',function(){
    course[0].textContent="HTML5";
    course[1].textContent="CSS3";
    course[2].textContent="JvaScript DOM";
    course[3].textContent="Master React JS";
});
// Change Style
StyleBtn.addEventListener('click',function(){
    for(let c of course){
        c.style.backgroundColor="lightBlue";
        c.style.color="blackgray";
        c.style.cursor="pointer";
        c.style.fontSize="24px";
        c.style.fontWeight="bold";
    }
});

// Reset Btn

ResetBtn.addEventListener('click',function(){
    course[0].textContent="HTML";
    course[1].textContent="CSS";
    course[2].textContent="JvaScript";
    course[3].textContent="React JS";
    for(let c of course){
        c.style.fontSize="";
        c.style.fontWeight="";
        c.style.color="black";
        c.style.background="";
    }
});
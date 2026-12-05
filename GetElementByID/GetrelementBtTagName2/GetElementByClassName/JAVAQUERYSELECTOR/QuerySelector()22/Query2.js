console.log("Js is Runing.");
// select all
const StudentName=document.querySelector("#StudentName");
const Desc=document.querySelector(".Desc");
const nameInput=document.querySelector("#nameInput");
const changeNameBtn=document.querySelector("#changeNameBtn");
const changeColorBtn=document.querySelector("#changeColorBtn");
const HideTextBtn=document.querySelector("#HideTextBtn");
const resetBtn=document.querySelector("#resetBtn");

// 1.Button Change Btn

changeNameBtn.addEventListener('click',function(){
    if(nameInput.value.trim()!==""){
        StudentName.textContent=nameInput.value.trim();
    }
});
// 2.Button chnageName

changeColorBtn.addEventListener('click',function(){
    StudentName.style.color="#00a";
    StudentName.style.fontWeight="20px";
    StudentName.style.fontSize="bold";
    StudentName.style.boxShadow="0 8px 20px rgba(2, 2, 2, 0.1)";
    StudentName.style.border="1px solid lightgray";
    StudentName.style.borderRadius="30px";
    StudentName.style.padding="5px";
    StudentName.style.cursor="pointer";
    StudentName.style.background="#8c98ef";
    StudentName.style.Opacity="0.8";
    Desc.style.color="#2719e4"; 
});
// 3.Hide an show Text Name
HideTextBtn.addEventListener('click',function(){
    if(Desc.style.display === 'none'){
        Desc.style.display="block";
    }else{
        Desc.style.display="none";
    }
    if(StudentName.style.display ==='none'){
        StudentName.style.display="block";
    }else{
        StudentName.style.display="none";
    }
});
// 4.Reset StudentName
resetBtn.addEventListener('click',function(){
    StudentName.textContent="Student Name";
    StudentName.style.color="black";
    StudentName.style.background="#f0f0f0";
     StudentName.style.boxShadow="";
    StudentName.style.border="";
    StudentName.style.display="block";
    Desc.style.display="block";
    Desc.style.color="gray";
    nameInput.value="";
})
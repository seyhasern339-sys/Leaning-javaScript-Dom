// console.log("Js is conected.");

// let Language=document.getElementsByName("Language")[0];
// console.log(Language);

// get bottun or select element....

let Btn=document.getElementsByName("BtnSubmit")[0];
let output=document.getElementsByName("Output")[0];
let Language=document.getElementsByName("Language");
    
    console.log(Btn);
    console.log(output);
    console.log(Language);

    // Check Button Click..
    Btn.addEventListener("click",()=>{
        // Get all radio bottun..
        let Language=document.getElementsByName("Language");
        let select=false;
        Language.forEach(function(Languages){
            if( Languages.checked){
                select=true;
                output.innerText=`You Selected : ${Languages.value}`;
            }
        });
            if(select === false){
                output.innerText="Please Select a programing laguages.";
            }


    });
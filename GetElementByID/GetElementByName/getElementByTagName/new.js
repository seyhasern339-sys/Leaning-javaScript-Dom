let paragraphs=document.getElementsByTagName("p");
console.log(paragraphs[0]);
console.log(paragraphs[1]);
console.log(paragraphs[2]);
// textContent....
console.log(paragraphs[0].textContent="Hello, World!!");
console.log(paragraphs[1].textContent="This is CSS style");
console.log(paragraphs[2].textContent="This is JavaScript");

// For loop...

for(let p of paragraphs){
    p.style.fontSize="24px";
}

// jab yk domlai neii Element.. dea jeak laek
const box=document.getElementById("box");
const items=document.getElementsByTagName("p");
console.log(items);

const heading=box.getElementsByTagName("h1");
console.log(heading);

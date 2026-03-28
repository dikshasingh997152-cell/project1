// 1. Tag selector
const h1 = document.getElementsByTagName("h1");
console.log(h1[0]);
// Html COllection
// Id selector
// let as = document.getElementById("a");
// In this we will get single element and first element
// console.log(as);

// 3. Class Selector
let cls = document.getElementsByClassName("a");
// It will retun an array of tyoe htmlcollection
console.log(cls[0]);

// 4.querrySeletor
let h2 = document.querySelector(".a");
// return single element and first element
console.log(h2);

// 5. QuerySeletorAll
let b = document.querySelectorAll(".a");
console.log(b[0]);
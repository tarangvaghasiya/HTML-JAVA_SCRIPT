let a = document.getElementById("cont");
let para = document.createElement("p");
para.textContent="Sun rises in the east"
let head = document.getElementById("head")
head.replaceWith(para)
para.classList.add("para") 
console.log(para)
para.addEventListener("click",function(){
    para.classList.toggle("para") 

})
let a = document.getElementById("inc");
let b = document.getElementById("dec");
let c = document.getElementById("res")
let head = document.getElementById("text")
let num = parseInt(0);
a.addEventListener("click",fun)
function fun(){  
    num++
    
    console.log(num)
    head.textContent=`${num}`
}
b.addEventListener("click" , fun2)
function fun2(){
    num--
    
    console.log(num)
    head.textContent=`${num}`
}
c.addEventListener("click" , fun3)
function fun3(){
    num = 0
    head.textContent=`${num}`
}
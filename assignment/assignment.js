let a = document.getElementById("head")
let btn = document.getElementById("btn")

btn.addEventListener("click" , function(){
    a.innerHTML = "from tarang vaghasiya"
})

let b = document.getElementById("para");
let btn2 = document.getElementById("btn2")

btn2.addEventListener("click" , function(){
    b.style.color = "red";
    b.style.fontSize = "25px";
    b.style.backgroundColor = "black";
})


let inp = document.getElementById("btn3")
let box = document.getElementById("myBox")
let h2 = document.getElementById("head2")
inp.addEventListener("click" , key)
function key(e){

    let rn1 = Math.floor(Math.random()*256);
    let rn2 = Math.floor(Math.random()*256);
    let rn3 = Math.floor(Math.random()*256);
    box.style.backgroundColor = `rgb(${rn1},${rn2},${rn3})`
    h2.style.color = `rgb(${rn2},${rn1},${rn3})`
    h2.innerHTML = "tarang vaghasiya"
}

let input = document.getElementById("conu")
let count = document.getElementById("count")

input.addEventListener("input", function() {

            let length = input.value.length;

            count.innerHTML = length;

            if (length > 40) {
                count.style.color = "red";
            }
            else {
                count.style.color = "black";
            }

});

let frm = document.getElementById("frm")
let th = document.getElementById("th")

frm.addEventListener("submit" ,function(){
    th.innerHTML = "thank-you"
})

let a1 = document.getElementById("inc");
let b2 = document.getElementById("dec");
let c3 = document.getElementById("res")
let head = document.getElementById("text")
let num = parseInt(0);
a1.addEventListener("click",fun)
function fun(){  
    num++
    
    console.log(num)
    head.textContent=`${num}`
}
b2.addEventListener("click" , fun2)
function fun2(){
    num--
    
    console.log(num)
    head.textContent=`${num}`
}
c3.addEventListener("click" , fun3)
function fun3(){
    num = 0
    head.textContent=`${num}`
}

let dark = document.getElementById("dark")
let light = document.getElementById("light")

dark.addEventListener("click" , function(){
    document.body.style.backgroundColor = "black";
})

light.addEventListener("click" , function(){
    document.body.style.backgroundColor = "white";
})

let quotes = [
    "Believe in yourself.",
    "Never give up.",
    "Practice makes perfect.",
    "Dream big.",
    "Stay positive."
];

let btn5 = document.getElementById("btn5");

btn5.addEventListener("click", function() {

    let random = Math.floor(Math.random() * quotes.length);

    document.getElementById("quote").innerHTML = quotes[random];

});

let input1 = document.getElementById("task");
let btn6 = document.getElementById("add");
let list = document.getElementById("list");

btn6.addEventListener("click", function() {

    let li = document.createElement("li");

    li.innerHTML = input1.value;

    let del = document.createElement("button");

    del.innerHTML = "Delete";

    del.addEventListener("click", function() {
        li.remove();
    });

    li.appendChild(del);
    list.appendChild(li);

    input1.value = "";

});
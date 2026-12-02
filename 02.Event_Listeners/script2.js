let form = document.getElementById("frm");
let heading = document.getElementById("name");
let pera = document.getElementById("age");

form.addEventListener("submit" , submitted)

let d = document.getElementById("cont")
let c = document.getElementById("heading")

function submitted(e){
    e.preventDefault();
    let a = heading.value
    let b = pera.value

    c.innerHTML=`${a}`
    d.innerHTML=`${b}`
}
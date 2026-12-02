let form = document.getElementById("frm");
let nam = document.getElementById("name")
let age = document.getElementById("age")

form.addEventListener("submit" , submitted)
let c = document.getElementById("cont")

function submitted(e){
    e.preventDefault();
    let a = nam.value
    let b = age.value
    c.innerHTML=`<p> name is ${a}</p>
    <p> age is ${b}</p>`
}
nam.addEventListener("input", inp)
function inp(f){
    console.log(f)
    c.innerHTML = `<p>${f.target.value} </p>`
}
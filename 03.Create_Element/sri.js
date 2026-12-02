let a = document.createElement("h1")
a.innerHTML= `tarng vaghasiya <br> babu mosai`;
console.log(a)
let b = document.getElementsByClassName("cont");
let c = document.createElement("p");
c.textContent ="mayankgiri goswami"
console.log(b[0])
b[0].append(a,c)


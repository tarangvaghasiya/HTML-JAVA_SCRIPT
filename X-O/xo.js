    let winner = document.getElementById("cont")
    let prev="0"
    let wincond=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
    let btn = document.getElementsByClassName("btn")
    let bto = document.getElementById("sto")
    let btx = document.getElementById("stx")
    bto.addEventListener("click" , function(){
        prev = "x"
        winner.innerHTML=`<h1>O turn</h1>`
    })
    btx.addEventListener("click" , function(){
        prev = "0"
        winner.innerHTML=`<h1>X turn</h1>`
    })
    for(let i=0; i<btn.length;i++){
        btn[i].addEventListener("click",clickFunc)

        function clickFunc(){
            if((btn[i].innerHTML!="")){
                return
            }
            if(prev=="0"){
                winner.innerHTML=`<h1>O turn</h1>`
                btn[i].innerHTML = "X"
                prev = "X"
            }
            else{
                winner.innerHTML=`<h1>X turn</h1>`
                btn[i].innerHTML = "O"
                prev = "0"
            }
            win()
        }
    }

    function win(){
        for (let i=0; i<wincond.length;i++){
            let text=[]
            for (let j=0;j<wincond[i].length;j++){
                let ind=wincond[i][j]
                text[j]=btn[ind].innerHTML
            }
            if(text[0]==text[1] && text[1]==text[2] &&  text[0]!=""){
                console.log("winner")
                winner.innerHTML=`<h1>${text[0]} is the winner</h1>`

            }
        }
    }
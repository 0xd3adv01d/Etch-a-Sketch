const button = document.querySelector(".getInput");
const input = document.querySelector("input");
const container = document.querySelector(".container");

const black = document.querySelector(".black");
const randomColor = document.querySelector(".randomColor");
const pgvDark = document.querySelector(".pgvDark");
let mode = 1;

function random (){
    return Math.floor(Math.random()* 256);
}

function createGride (){
    if (isNaN(input.value) || Number(input.value) > 100 || Number(input.value) < 1 || Number(input.value) % 1 !== 0){
        alert("please enter number between 1 and 100 ! ");
        input.value = "";
        container.replaceChildren();
    }else{
        container.replaceChildren()
        for (let i=0; i<Number(input.value); i++){
            const row = document.createElement("div");
            row.classList.add("row")
            for (let j=0; j<Number(input.value); j++){
                const gride = document.createElement("div");
                gride.classList.add("gride");
                row.appendChild(gride);
            }
            container.appendChild(row)
        }
        const grides = document.querySelectorAll(".row");
        grides.forEach((g)=>{g.addEventListener("mouseover", evt => {
            if (mode == 1){
                evt.target.style.backgroundColor = "black";
            }
            else if(mode == 2){
                evt.target.style.backgroundColor = `rgb(${random()}, ${random()}, ${random()})`
            }
            else if(mode == 3){
                if (Number(evt.target.style.opacity) < 1){
                    evt.target.style.backgroundColor = "black";
                    evt.target.style.opacity = Number(evt.target.style.opacity) + 0.1;
                    console.log(evt.target.style.opacity)
                }
            }
        })})
    }
}

button.addEventListener("click", createGride);

black.addEventListener("click", ()=>{mode = 1});
randomColor.addEventListener("click", ()=>{mode = 2});
pgvDark.addEventListener("click", ()=>{mode = 3});



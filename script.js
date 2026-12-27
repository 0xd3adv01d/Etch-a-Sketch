const button = document.querySelector(".getInput");
const input = document.querySelector("input");
const container = document.querySelector(".container");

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
            evt.target.style.backgroundColor = "black";
            if (Number(evt.target.style.opacity) < 1){
                evt.target.style.opacity = Number(evt.target.style.opacity) + 0.1;
                console.log(evt.target.style.opacity)
            }
        })})
    }
}

button.addEventListener("click", createGride);



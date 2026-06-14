alert("Rock\nPaper\nScissor");
let choices = document.querySelectorAll(".c");
let cS = document.querySelector("#cS");
let yS = document.querySelector("#yS");
let rG = document.querySelector("#rG");
let status = document.querySelector("#status");
let bg = document.querySelector("body");
let sY = 0;
let sC = 0;
let tX = 0;
let tY = 0;

choices.forEach((choice) => {
    function a(e) {
        let pTW = Number(document.querySelector("#fTP").value);
        if(pTW < 0) {
            pTW = 0
        };
        status.innerHTML = "Your turn";
        status.style.color = "#7dd3fc";
        rG.style.top = "280px";
        let slcChoice = e.target.dataset.choice;
        let slcB = e.target;
        let myChoice = Math.floor(Math.random() * 3);
        choices.forEach((c) => {
            c.style.transform = "translateY(-200px) scaleY(-1)"; 
        });
        if(myChoice == 0) {
            myChoice = "Paper";
            tY = 50;
            tX = 0;
        } else if(myChoice == 1) {
            myChoice = "Rock";
            tY = 50;
            tX = 160;
        } else if(myChoice == 2) {
            myChoice = "Scissor";
            tY = 50;
            tX = -160;
        };
        if(slcChoice == "p") {
            slcChoice = "Paper";
        } else if(slcChoice == "r") {
            slcChoice = "Rock";
        } else if(slcChoice == "s") {
            slcChoice = "Scissor";
        };
        status.innerHTML = "Computer is choosing...";
        setTimeout(() => {
            let mB = document.querySelector(`#${myChoice}`);    
            mB.style.transform = `translateX(${tX}px) translateY(${tY}px) scaleY(-1) scale(0.9)`;
            status.innerHTML = `Computer chose ${myChoice}`;
            status.style.color = "#7dd3fc";
            setTimeout(() => {
                if(slcChoice == myChoice) {
                    status.innerHTML = "Draw";
                    status.style.color = "#ffd54a"
                } else if(slcChoice == "Paper") {
                    if(myChoice == "Scissor") {
                        sC++;
                        cS.innerHTML = sC;
                        yS.innerHTML = sY;
                        status.innerHTML = "Computer Won!";
                        status.style.color = "#ff4d4d";
                    } else if(myChoice == "Rock") {
                        sY++;
                        console.log("sY =", sY);
                        cS.innerHTML = sC;
                        yS.innerHTML = sY;
                        status.innerHTML = "You Won!";
                        status.style.color = "#00ff88";
                    };
                } else if(slcChoice == "Rock") {
                    if(myChoice == "Paper") {
                        sC++;
                        cS.innerHTML = sC;
                        yS.innerHTML = sY;
                        status.innerHTML = "Computer Won!";
                        status.style.color = "#ff4d4d";
                    } else if(myChoice == "Scissor") {
                        sY++;
                        console.log("sY =", sY);
                        cS.innerHTML = sC;
                        yS.innerHTML = sY;
                        status.innerHTML = "You Won!";
                        status.style.color = "#00ff88";
                    };
                } else if(slcChoice == "Scissor") {
                    if(myChoice == "Rock") {
                        sC++;
                        cS.innerHTML = sC;
                        yS.innerHTML = sY;
                        status.innerHTML = "Computer Won!";
                        status.style.color = "#ff4d4d";
                    } else if(myChoice == "Paper") {
                        sY++;
                        console.log("sY =", sY);
                        cS.innerHTML = sC;
                        yS.innerHTML = sY;
                        status.innerHTML = "You Won!";
                        status.style.color = "#00ff88";
                    };
                };
            }, 850);
        }, 1000);
        setTimeout(() => {
            choices.forEach((c) => {
                c.style.transform = "translateY(30px)";
                rG.style.top = "70px"
            });
        }, 2000);
        setTimeout(() => {
            if(sC == pTW) {
                bg.style.backgroundColor = "darkred";
                status.innerHTML = "Computer Won";
                status.style.color = "darkgreen";
                setTimeout(() => {
                    bg.style.backgroundColor = "rgb(30, 30,30)";
                    status.style.color = "#7dd3fc";
                    choice.removeEventListener("click", a);
                }, 3000)
            } else if(sY == pTW) {
                bg.style.backgroundColor = "darkgreen";
                status.innerHTML = "You Won";
                status.style.color = "darkred";
                setTimeout(() => {
                    bg.style.backgroundColor = "rgb(30, 30,30)";
                    status.style.color = "#7dd3fc";
                    choice.removeEventListener("click", a);
                }, 1900)
            }
        }, 1850);
    };
    choice.addEventListener("click", a);
}); 

rG.addEventListener("click", () => {
    sY = 0;
    sC = 0;
    tX = 0;
    tY = 0;
    bg.style.backgroundColor = "rgb(30, 30,30)";
    status.style.color = "#7dd3fc";
    yS.innerHTML = "0";
    cS.innerHTML = "0";
    status.innerHTML = "Your turn";
    status.style.color = "#7dd3fc";
});
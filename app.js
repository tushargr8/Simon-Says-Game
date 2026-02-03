let gameSeq = [];
let userSeq = [];
let btnsColor = ["red","yellow","green","purple"];

let head2 = document.querySelector("h2");
let score = document.querySelector("#highScore");

let started = false ;
let level = 0;

function checkScore(){
    let highest = score.innerText;
    if(highest < level){
        score.innerText = `${level - 1}`;
    }
}

document.addEventListener("keydown",function(){
    if(started==false){
        console.log("the game is started");
        started = true;
    }
    levelUp();
})

function levelUp(){
    userSeq=[];
    level++;
    head2.innerText = `Level ${level}`;
    
    /// random flash
    let rand = Math.floor(Math.random() * 4);
    let randColor = btnsColor[rand];
    let randBtn = document.querySelector(`.${randColor}`);

    // console.log(randColor);
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}
function btnFlash(btn){
    btn.classList.add("flash");

    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userflash");

    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}
function checkAns(idx){
    console.log(`current level ${level}`);

    if(gameSeq[idx] === userSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp(),1000);
        }
        checkScore();
    }else{
        head2.innerHTML = `Game Over ! Your score was <b>${level} </b><br> Press any Key to start.` ;

        document.querySelector("body").style.backgroundColor=("red");
        reset();
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor=("white");
        } , 250);
        
    }

    
}


function btnPress(){
    console.log("the button is pressed");
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    console.log(userSeq);
    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

function reset(){
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}
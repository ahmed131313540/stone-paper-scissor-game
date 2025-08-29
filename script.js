let userScore=0;
let compScore=0;
 const choices= document.querySelectorAll(".choice");
 const msg=document.querySelector("#msg");
 const yourscore=document.querySelector("#your");
 const computer=document.querySelector("#comp");
const genCompChoice=()=>{
    const options=["rock","paper","scissors"];
    const randIdx= Math.floor(Math.random()*3);
    return options[randIdx];
};
const drawGame=()=>{
    console.log("game was draw");
    msg.innerText="draw. try again"
    msg.style.backgroundcolor= "white"
};
const showWinner=(userWin)=>{
    if(userWin){
    userScore++;
        yourscore.innerText=userScore;
        console.log("you win");
        msg.innerText="you win!";
       
    }else{
    
        compScore++;
        computer.innerText=compScore;
        console.log("you lose");
        msg.innerText="you lose! ";
         
       
    }
}
const playGame=(userchoice)=>{
    console.log("user choice =",userchoice);
    const compchoice=genCompChoice();
    console.log("comp choice =",compchoice);
    if(userchoice===compchoice){
        drawGame();
    }else{
        let userWin=true;
        if(userchoice==="rock"){
            userWin=compchoice==="paper"?false:true;
        }else if(userchoice==="paper"){
            userWin=compchoice==="scissors"?false:true;
        }else{
            userWin=compchoice==="rock"?false:true;
        }
        showWinner(userWin);
    }
};


 choices.forEach((choice)=>{
    choice.addEventListener(
        "click",()=>{
            const userchoice=choice.getAttribute("id");
            playGame(userchoice);
        }
    );
 });
let boxes = document.querySelectorAll(".box");
let reset_btn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg_container");
let msg = document.querySelector("#msg");

let turn_o = true;

const win=[
    [0,1,2],
    [1,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
boxes.forEach((box) => {
    box.addEventListener("click",()=>{
       if(turn_o){
       box.innerText = "O";
       turn_o=false;
       }
       else{ //player x
        box.innerText = "X";
       turn_o=true;
       }
       box.disabled = true;

       check_winner();
    });
});

const disable = ()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enable =()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const resetGame =()=>{
    turn0=true;
    enable();
    msgContainer.classList.add("hide");

}
const showWinner = (winner) => {
    msg.innerText = `Congratualations , winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disable();
} 

const check_winner = () => {
    for(val of win){
    
          let pos1val=  boxes[val[0]].innerText;
          let pos2val= boxes[val[1]].innerText;
          let pos3val = boxes[val[2]].innerText;
        
        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val===pos2val && pos2val===pos3val)
            {
                console.log("winner",pos1val);
                showWinner(pos1val);
            }
        }
        else{
            console.log("match draw");
        }
    }
};


newGameBtn.addEventListener("click",resetGame);
reset_btn.addEventListener("click",resetGame);
let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let winElements=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let turnO=true;
let winMessage=document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");
let count=0;
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function randomButton(){
    const avl=Array.from(boxes).filter((box)=>!box.disabled);
    r=Math.floor(Math.random()*avl.length);
    let cb=avl[r];
    return cb;
}

    boxes.forEach((box)=>{
    box.addEventListener("click",async()=>{
        console.log("Box was clicked");
          box.innerText="O";
            
       
        count++;
        box.disabled=true;
        checkWinner();
        
   await delay(500);
    if(count==9)
    { winMessage.innerHTML=`<h2 style="color:white">It is a draw pls click on new game or reset</h2>`
                msgContainer.classList.remove("hide");
            return;}
    cb=randomButton();
    
    cb.innerText="X";
    count++;
    cb.disabled=true;
    checkWinner();})
    
    })

resetBtn.addEventListener("click",()=>
{
    msgContainer.classList.add("hide");
    count=0;
    turnO=true;
    for(let box of boxes){
        box.innerText="";
        box.disabled=false;
    }
})
function checkWinner(){
    for(let pattern of winElements){
        let Pos1val=boxes[pattern[0]].innerText;
        let Pos2val=boxes[pattern[1]].innerText;
        let Pos3val=boxes[pattern[2]].innerText;
        if(Pos1val!=""&& Pos2val!=""&&Pos3val!="")
            {
            if(Pos1val==Pos2val&& Pos2val==Pos3val){
                console.log("Winner",Pos1val);
                winMessage.innerHTML=`<h2 style="color:white">Congratulations the winner is ${Pos1val}</h2>`
                msgContainer.classList.remove("hide");
                for(let box of boxes)
                {
                    box.disabled=true;
                }
                return;
            }
           
            
        }
        
    }
     if(count==9)
        {
            
                winMessage.innerHTML=`<h2 style="color:white">It is a draw pls click on new game or reset</h2>`
                msgContainer.classList.remove("hide");
            
        }
}
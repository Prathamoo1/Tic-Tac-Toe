let boxes = document.querySelectorAll(".box");
let resetbut = document.querySelector(".reset");
let newbut = document.querySelector(".newbutt");
let msgcont = document.querySelector(".msgCont");
let msg = document.querySelector("p");

const winpatt = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
let turnO = true;

const nwegame = () => {
    turnO = true;
    enablebox();
    msgcont.classList.add("hide");
}
newbut.addEventListener("click", nwegame);
resetbut.addEventListener("click", nwegame);

let tai = 0;
const checkwinner = () => {
    for (patt of winpatt) {
        // console.log(patt[0], patt[1], patt[2]);
        // console.log(boxes[patt[0]].innerText, boxes[patt[1]].innerText, boxes[patt[2]].innerText);
        let val_pos1 = boxes[patt[0]].innerText;
        let val_pos2 = boxes[patt[1]].innerText;
        let val_pos3 = boxes[patt[2]].innerText;
        if (val_pos1 != "" && val_pos2 != "" && val_pos3 != "") {
            if (val_pos1 === val_pos2 && val_pos2 === val_pos3) {
                // console.log("winn::", val_pos1)
                showwin(val_pos1);
                // box.disabled = true;
            }
            // else {
            //     tai++;
            //     console.log(tai);
            // }
        }
        tai++;
        // console.log(tai);
        if (tai === 72) {
            msg.innerText = `!! Match Tie!!`;
            msgcont.classList.remove("hide");
            disablebox();
            // tai = 0;
        }
    }

    // if (tai === 72) {
    //     msg.innerText = `!! Match Tie!!`;
    //     msgcont.classList.remove("hide");
    //     disablebox();
}
const showwin = (winer) => {
    msg.innerText = `!!Winner is ${winer} !!`;
    msgcont.classList.remove("hide");
    disablebox();
}

const disablebox = () => {
    for (let box of boxes) {
        box.disabled = true;
        tai = 0;
    }
}
const enablebox = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        tai = 0;
    }
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        // console.log("box is clicked");
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        }
        else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        checkwinner();
    })
})


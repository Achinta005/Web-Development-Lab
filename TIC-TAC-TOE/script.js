let turn0=true; // Boolean to track if it's O's turn (true) or X's turn (false)
let winpattern=[
    [0,1,2], // Top row
    [3,4,5], // Middle row
    [6,7,8], // Bottom row
    [0,3,6], // Left column
    [1,4,7], // Middle column
    [2,5,8], // Right column
    [0,4,8], // Diagonal from top-left to bottom-right
    [2,4,6]  // Diagonal from top-right to bottom-left
];

const boxes = document.querySelectorAll('.box'); // Select all tic-tac-toe boxes
const resetBtn = document.querySelector('.reset'); // Select the reset button
let turn = "X"; // Track current player

let oWins = 0; // O's win count
let xWins = 0; // X's win count
let oLosses = 0; // O's loss count
let xLosses = 0; // X's loss count

// Helper to update the scoreboard table
function updateScoreboard() {
    document.getElementById('o-wins').textContent = oWins; // Update O's wins
    document.getElementById('o-losses').textContent = oLosses; // Update O's losses
    document.getElementById('x-wins').textContent = xWins; // Update X's wins
    document.getElementById('x-losses').textContent = xLosses; // Update X's losses
}

// Modify checkwinner to update win/loss stats
const checkwinner = () => {
    for(let pattern of winpattern){
        let pos1=boxes[pattern[0]].innerText; // Value at first position
        let pos2=boxes[pattern[1]].innerText; // Value at second position
        let pos3=boxes[pattern[2]].innerText; // Value at third position

        if(pos1 != "" && pos2 !="" && pos3 != ""){
            if(pos1===pos2 && pos2===pos3){
                winner.innerText=`WINNER IS ${pos1}`; // Show winner
                // Disable all boxes after win
                boxes.forEach(box => box.disabled = true);

                // Update win/loss stats
                if(pos1 === "O") {
                    oWins++; // Increment O's wins
                    xLosses++; // Increment X's losses
                } else if(pos1 === "X") {
                    xWins++; // Increment X's wins
                    oLosses++; // Increment O's losses
                }
                updateScoreboard(); // Refresh scoreboard
            }
        }
    }
}

// Add event listener to reset button
resetBtn.addEventListener('click', () => {
    boxes.forEach(box => {
        box.textContent = ""; // Clear each box
        box.disabled = false; // Enable the box if it was disabled
    });
    turn = "X"; // Reset turn to X (or your starting player)
    document.getElementById('winner').textContent = ""; // Clear winner label
});

//
// Add click event to each box for player moves
boxes.forEach(box => {
    box.addEventListener("click",()=>{
        console.log("box was clicked"); // Debug: log click
        if(turn0){
            box.innerText="O"; // Place O if it's O's turn
            console.log(box.innerText); // Debug: log value
            turn0=false; // Switch to X's turn
        }
        else{
            box.innerText="X"; // Place X if it's X's turn
            turn0=true; // Switch to O's turn
            console.log(box.innerText); // Debug: log value
        }
        box.disabled=true; // Prevent further clicks on this box
        checkwinner() // Check for a winner after each move
    });
});
let winner=document.getElementById("winner"); // Reference
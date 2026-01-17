let homeScore = document.getElementById("home-score")
let guestScore = document.getElementById("guest-score")

let homeScoreValue = 0; 
let guestScoreValue = 0;


function increaseHomeScoreOne(){
    homeScoreValue += 1
    homeScore.textContent = homeScoreValue;
    
    
}

function increaseHomeScoreTwo(){
    homeScoreValue += 2
    homeScore.textContent = homeScoreValue;
    
    
}
function increaseHomeScoreThree(){
    homeScoreValue += 3
    homeScore.textContent = homeScoreValue;
    
    
}

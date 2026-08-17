const timeDiaplay = document.querySelector("#timeDisplay");
const startBtn = document.querySelector("#startBtn");
const pausetn = document.querySelector("#pauseBtn");
const resettBtn = document.querySelector("#resetBtn");

let starttime = 0;
let elapsedtime = 0;
let currentTime = 0;
let paused = true;
let intervalId;
let hrs = 0;
let mins = 0;
let sec = 0;

startBtn.addEventListener("click", () => {
    if(paused){
        paused = false;
        startTime = Date.now() - elapsedtime;
        intervalId = setInterval(updateTime, 75);
    }
});
pauseBtn.addEventListener("click", () => {
    if(!paused){
        paused = true;
        elapsedTime = Date.now() - startTime;
        clearInterval(intervalId);
    }
});

resetBtn.addEventListener("click", () => {
    paused = true;
    clearInterval(intervalId);
    starttime = 0;
    elapsedtime = 0;
    currentTime = 0;
    hrs = 0;
    mins = 0;
    sec = 0;
    timeDisplay.textContent = "00:00:00";
});

function updateTime(){
    elapsedTime = Date.now() - startTime;

    secs = Math.floor((elapsedTime / 1000) % 60);
    mins = Math.floor((elapsedTime / (1000 * 60)) % 60);
    hrs = mins = Math.floor((elapsedTime / (1000 * 60 * 60)) % 60);

    secs = pad(secs);
    mins = pad(mins);
    hrs = pad(hrs);
    
    timeDisplay.textContent = `${hrs}:${mins}:${secs}`;


    function pad(unit){
        return (("0") + unit).length > 2 ? unit : "0" + unit;
    }
}
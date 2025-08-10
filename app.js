const startBtn = document.querySelector("#start");
const stopBtn = document.querySelector("#stop");

let intervalID = null;
const colorNum = 256;

startBtn.addEventListener("click", () => {
    if (intervalID === null) {
        intervalID = setInterval(() => {

            const r = Math.floor(Math.random() * colorNum);
            const g = Math.floor(Math.random() * colorNum);
            const b = Math.floor(Math.random() * colorNum);

            document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

        }, 1000);
    }
});

stopBtn.addEventListener("click", function () {
    clearInterval(intervalID);
    intervalID = null;
});
const red = document.querySelector(".red");
const yellow = document.querySelector(".yellow");
const green = document.querySelector(".green");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");

let lights = [red, green, yellow];
let index = 0;
let intervalId = null;

function activateLight() {
    lights.forEach(light => light.classList.remove("active"));
    lights[index].classList.add("active");
    index = (index + 1) % lights.length;
}

startBtn.addEventListener("click", () => {
    if (intervalId !== null) return;

    activateLight();
    intervalId = setInterval(activateLight, 2000);
});

stopBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
});

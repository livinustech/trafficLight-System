const lights = ["red", "yellow", "green"];
let current = 0;

function changeLight() {
  // Turn all lights off
    lights.forEach(id => {
    document.getElementById(id).classList.remove("on");
});

  // Turn current light on
const lightId = lights[current];
    document.getElementById(lightId).classList.add("on");

  // Move to next light
current = (current + 1) % lights.length;
}

// Initial light
changeLight();

// Cycle every 2 seconds
setInterval(changeLight, 2000);
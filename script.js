// =========================
// SMART IRRIGATION SYSTEM
// =========================

// DOM ELEMENTS
let sensor = document.getElementById("sensor");
let pump = document.getElementById("pump");
let weather = document.getElementById("weather");
let chartDiv = document.getElementById("chart");
let farmerForm = document.getElementById("farmerForm");
let formMessage = document.getElementById("formMessage");

// =========================
// SIMULATION DATA
// =========================
let sensorStates = ["DRY", "WET"];
let weatherStates = ["Sunny", "Cloudy", "Rainy"];
let time = 0;
let graphData = [];


// =========================
// UPDATE SENSOR STATUS
// =========================
function updateSensor() {
    if (!sensor) return;
    let value = sensorStates[Math.floor(Math.random() * sensorStates.length)];
    sensor.innerText = value;
    sensor.className = value === "DRY" ? "status off" : "status on";
}


// =========================
// UPDATE WEATHER STATUS
// =========================
function updateWeather() {
    if (!weather) return;
    let value = weatherStates[Math.floor(Math.random() * weatherStates.length)];
    weather.innerText = value;
    weather.className = "weather-badge";
}


// =========================
// SMART PUMP CONTROL
// =========================
function controlPump() {
    if (!sensor || !pump || !weather) return;
    let currentSensor = sensor.innerText;
    let currentWeather = weather.innerText;

    if (currentSensor === "DRY" && currentWeather !== "Rainy") {
        pump.innerText = "ON";
        pump.className = "status on";
    } else {
        pump.innerText = "OFF";
        pump.className = "status off";
    }
}


// =========================
// GRAPH DATA & RENDERING
// =========================
function updateGraphData() {
    if (!pump || !chartDiv) return;
    let pumpValue = pump.innerText === "ON" ? 1 : 0;
    graphData.push({
        time: time,
        pump: pumpValue
    });
    time++;

    if (graphData.length > 10) {
        graphData.shift();
    }
    renderGraph();
}

function renderGraph() {
    if (!chartDiv) return;
    let html = "<div style='padding:14px; text-align:center;'>";
    html += "<div style='font-weight:700; margin-bottom:10px; color:#124d22;'>Pump Status History</div>";
    html += "<div style='display:flex; gap:4px; justify-content:center; flex-wrap:wrap;'>";
    html += graphData.map((d, i) => {
        return "<div style='width:20px; height:20px; border-radius:4px; background:" +
               (d.pump ? "#d4edda" : "#f8d7da") +
               "; border:1px solid " +
               (d.pump ? "#28a745" : "#dc3545") +
               ";' title='Record " + (i + 1) + ": " + (d.pump ? "ON" : "OFF") + "'></div>";
    }).join("");
    html += "</div></div>";
    chartDiv.innerHTML = html;
}


// =========================
// RUN SYSTEM LOOP
// =========================
function runSystem() {
    updateSensor();
    updateWeather();
    controlPump();
    updateGraphData();
}

// =========================
// FORM HANDLING
// =========================
if (farmerForm && formMessage) {
    farmerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullName = farmerForm.elements.fullname.value.trim();
        const email = farmerForm.elements.email.value.trim();
        const location = farmerForm.elements.location.value.trim();
        const crop = farmerForm.elements.crop.value.trim();

        if (!fullName || !email || !location || !crop) {
            formMessage.style.display = "block";
            formMessage.textContent = "Please fill in all fields before registering.";
            formMessage.style.color = "#b42318";
            return;
        }

        formMessage.style.display = "block";
        formMessage.textContent = `Thank you, ${fullName}! Your registration has been received.`;
        formMessage.style.color = "#124d22";
        farmerForm.reset();
    });
}

// =========================
// START AUTO LOOP
// =========================
setInterval(runSystem, 3000);
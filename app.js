import { db, ref, onValue } from "./firebase.js";

let logging = false;
let intervalTime = 5000;

const table = document.getElementById("table");

// ===== Chart =====
const ctx = document.getElementById("chart");
const chart = new Chart(ctx, {
  type: "line",
  data: {
    labels: [],
    datasets: [
      { label: "LM35", data: [] },
      { label: "AHT20", data: [] }
    ]
  }
});

// ===== START / STOP =====
function startLogging() {
  logging = true;
  intervalTime = document.getElementById("interval").value;
}

function stopLogging() {
  logging = false;
}

// ===== FIREBASE READ =====
const sensorRef = ref(db, "sensor");

onValue(sensorRef, (snapshot) => {
  if (!logging) return;

  const data = snapshot.val();
  const time = new Date().toLocaleTimeString();

  document.getElementById("lm35").innerText = data.lm35;
  document.getElementById("aht").innerText = data.aht_temp;
  document.getElementById("hum").innerText = data.humidity;
  document.getElementById("press").innerText = data.pressure;

  // ===== TABLE =====
  table.innerHTML += `
    <tr>
      <td>${time}</td>
      <td>${data.lm35}</td>
      <td>${data.aht_temp}</td>
      <td>${data.humidity}</td>
      <td>${data.pressure}</td>
    </tr>
  `;

  // ===== CHART =====
  chart.data.labels.push(time);
  chart.data.datasets[0].data.push(data.lm35);
  chart.data.datasets[1].data.push(data.aht_temp);
  chart.update();

  // ===== ALERT =====
  if (data.lm35 > 40) {
    document.getElementById("alert").innerText = "⚠️ SUHU TINGGI!";
  } else {
    document.getElementById("alert").innerText = "";
  }

});
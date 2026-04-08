import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// 🔴 GANTI DENGAN CONFIG FIREBASE KAMU
const firebaseConfig = {
  apiKey: "AIzaSyBpnYWggpReMV64Md1wse1mgd03Ju2sRJg",
  authDomain: "monitoring-pressure-e5b34.firebaseapp.com",
  databaseURL: "https://monitoring-pressure-e5b34-default-rtdb.asia-southeast1.firebasedatabase.app"",
  projectId: "monitoring-pressure-e5b34",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// 🔥 AMBIL SEMUA DATA
const dataRef = ref(db, "/");

onValue(dataRef, (snapshot) => {
  const data = snapshot.val();

  console.log("DATA FIREBASE:", data);

  if (!data) return;

  // 🔥 AMBIL DATA TERAKHIR
  const keys = Object.keys(data);
  const lastKey = keys[keys.length - 1];
  const lastData = data[lastKey];

  console.log("LATEST:", lastData);

  // 🔥 TAMPILKAN KE DASHBOARD
  document.getElementById("lm35").innerText = lastData.temperature ?? "--";
  document.getElementById("aht").innerText = lastData.temperature ?? "--";
  document.getElementById("hum").innerText = lastData.lpg_ppm ?? "--";
  document.getElementById("press").innerText = lastData.lpg_detected ? "YES" : "NO";

  // 🔥 ALERT GAS
  const alertBox = document.getElementById("alert");
  if (lastData.lpg_detected) {
    alertBox.innerText = "⚠️ GAS TERDETEKSI!";
    alertBox.style.color = "red";
  } else {
    alertBox.innerText = "AMAN";
    alertBox.style.color = "green";
  }

  // 🔥 TAMBAH KE TABEL
  const table = document.getElementById("table");

  const row = `
    <tr>
      <td>${lastData.timestamp_readable}</td>
      <td>${lastData.temperature}</td>
      <td>${lastData.temperature}</td>
      <td>${lastData.lpg_ppm}</td>
      <td>${lastData.lpg_detected ? "YES" : "NO"}</td>
    </tr>
  `;

  table.innerHTML = row + table.innerHTML;

});

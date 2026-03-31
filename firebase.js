import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBpnYWggpReMV64Md1wse1mgd03Ju2sRJg",
  authDomain: "monitoring-pressure-e5b34.firebaseapp.com",
  databaseURL: "https://monitoring-pressure-e5b34-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "monitoring-pressure-e5b34",
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, onValue };
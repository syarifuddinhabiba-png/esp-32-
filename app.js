// ALERT FUTURISTIC
if (data.lm35 > 40) {
  document.getElementById("alert").innerText = "⚠️ OVERHEAT DETECTED";
  document.body.style.background = "black";
} else {
  document.getElementById("alert").innerText = "";
}

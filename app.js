document.addEventListener("DOMContentLoaded", function () {
  const deployInfo = document.getElementById("deploy-info");

  const now = new Date();
  deployInfo.innerText = "Last deployed on: " + now.toLocaleString();
});
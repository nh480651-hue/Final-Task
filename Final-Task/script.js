document.getElementById("welcomeBtn").addEventListener("click", function() {
  document.getElementById("welcomeMsg").textContent = "أهلاً بيكي في صفحتي البحثية 💗 نورتيني، أتمنى تستفيدي من البحث!";
});
document.getElementById("themeBtn").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});
document.getElementById("toggleBtn").addEventListener("click", function() {
  let box = document.getElementById("summaryBox");
  box.style.display = (box.style.display === "none") ? "block" : "none";
});
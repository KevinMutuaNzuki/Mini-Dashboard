const dashboardState = {
  users: 120,
  sales: 45,
  status: "Online"
};

let intervalId = null;

const usersEl = document.getElementById("users");
const salesEl = document.getElementById("sales");
const statusEl = document.getElementById("status");

function renderDashboard() {
  usersEl.textContent = dashboardState.users;
  salesEl.textContent = dashboardState.sales;
  statusEl.textContent = dashboardState.status;
}

renderDashboard();

function addUser() { 
   dashboardState.users += 1;
   renderDashboard();
}
function addSale() {
  dashboardState.sales += 1;
  renderDashboard();
}
function toggleStatus() {
  dashboardState.status === "online" ? "offline" : "online";
  renderDashboard();
}

function startAutoUpdate() {
 if (intervalId !== null) return;
 
 intervalId = setInterval(() => {
 dashboardState.users += 1;
 dashboardState.sales += 2;

  if (Math.random() > 0.7) {
    dashboardState.status = "Offline";
  } else {
    dashboardState.status = "Online";
  }

  renderDashboard();

 }, 3000)
}

function stopAutoUpdate() {
  clearInterval(intervalId);
  intervalId = null;
}



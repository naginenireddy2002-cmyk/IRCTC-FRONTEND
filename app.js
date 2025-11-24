// short helper
const $ = (id) => document.getElementById(id);

// show/hide pages
function showPage(id) {
  document.querySelectorAll(".page").forEach((p) => (p.style.display = "none"));
  $(id).style.display = "block";
}

// --- SIGNUP ---
function signup() {
  const user = {
    name: $("#suName").value,
    email: $("#suEmail").value,
    pass: $("#suPass").value,
  };
  localStorage.setItem("user", JSON.stringify(user));
  $("#suMsg").innerText = "Signup successful!";
}

// --- LOGIN ---
function login() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return ($("#loMsg").innerText = "No user found");

  if ($("#loEmail").value === user.email && $("#loPass").value === user.pass) {
    $("#loMsg").innerText = "Login successful!";
  } else {
    $("#loMsg").innerText = "Invalid credentials";
  }
}

// --- SEARCH TRAINS ---
function searchTrains() {
  const from = $("#src").value;
  const to = $("#dst").value;

  $(
    "#searchResult"
  ).innerHTML = `<b>Trains from ${from} to ${to}</b><br>1. Superfast Express (7:00 AM)`;
}

// --- PASSENGER LIST ---
function addPassenger() {
  const p = {
    name: $("#pName").value,
    age: $("#pAge").value,
    gender: $("#pGender").value,
  };
  let list = JSON.parse(localStorage.getItem("passengers") || "[]");
  list.push(p);
  localStorage.setItem("passengers", JSON.stringify(list));
  renderPassengers();
}

function renderPassengers() {
  let list = JSON.parse(localStorage.getItem("passengers") || "[]");
  $("#passList").innerHTML = list
    .map((p) => `${p.name}, ${p.age}, ${p.gender}`)
    .join("<br>");
}
renderPassengers();

// --- PAYMENT ---
function payNow() {
  $("#payMsg").innerText = "Payment Successful!";
}

// --- ADMIN: ADD TRAIN ---
function addTrain() {
  const train = {
    num: $("#tNum").value,
    name: $("#tName").value,
    from: $("#tFrom").value,
    to: $("#tTo").value,
  };

  let list = JSON.parse(localStorage.getItem("routes") || "[]");
  list.push(train);
  localStorage.setItem("routes", JSON.stringify(list));

  renderRoutes();
}

function renderRoutes() {
  let list = JSON.parse(localStorage.getItem("routes") || "[]");
  $("#adminList").innerHTML = list
    .map((t) => `${t.num} - ${t.name} (${t.from} → ${t.to})`)
    .join("<br>");
}
renderRoutes();

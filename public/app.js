let rates = {};
let items = [];

const tbody = document.getElementById("tbody");

// 📅 date
document.getElementById("date").innerText =
  new Date().toLocaleDateString();

// 🚀 INIT
document.addEventListener("DOMContentLoaded", () => {
  loadRates();

  // 🔁 discount change par live update
  document.getElementById("discount").addEventListener("input", render);
});

// 📡 load API
async function loadRates() {
  try {
    const res = await fetch("https://blue-metal-system.onrender.com/rates");

    if (!res.ok) throw new Error("API error");

    rates = await res.json();

    fillDropdown();
  } catch (err) {
    console.log("API error:", err);
  }
}

// 📦 section dropdown fill
function fillDropdown() {
  const section = document.getElementById("section");
  section.innerHTML = "";

  Object.keys(rates).forEach((key, index) => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.text = key;
    section.appendChild(opt);

    // 👇 pehla option auto select
    if (index === 0) {
      section.value = key;
    }
  });

  updateFinish(); // 👈 finish bhi load karo
}

// 🔄 finish dropdown update (IMPORTANT FIX)
function updateFinish() {
  const section = document.getElementById("section").value;
  const finish = document.getElementById("finish");

  finish.innerHTML = "";

  if (!section || !rates[section]) return;

  Object.keys(rates[section]).forEach(f => {
    const opt = document.createElement("option");
    opt.value = f;
    opt.text = f;
    finish.appendChild(opt);
  });
}

// ➕ add item
function addItem() {
  const section = document.getElementById("section").value;
  const finish = document.getElementById("finish").value;

  const length = parseFloat(document.getElementById("length").value) || 0;
  const qty = parseFloat(document.getElementById("qty").value) || 0;

  if (!section || !finish) {
    alert("Please select section and finish");
    return;
  }

  const rate = rates?.[section]?.[finish] || 0;
  const total = rate * length * qty;

  items.push({ section, finish, rate, length, qty, total });

  render();
}

// 📊 render table
function render() {
  tbody.innerHTML = "";
  let grand = 0;

  items.forEach((i, index) => {
    grand += i.total;

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${i.section}</td>
      <td>${i.finish}</td>
      <td>${i.rate}</td>
      <td>${i.length}</td>
      <td>${i.qty}</td>
      <td>${i.total}</td>
      <td><button onclick="removeItem(${index})">X</button></td>
    `;

    tbody.appendChild(row);
  });

  // 💰 discount
  let discount = parseFloat(document.getElementById("discount").value) || 0;

  const disc = (grand * discount) / 100;
  const final = grand - disc;

  document.getElementById("total").innerText = grand;
  document.getElementById("disc").innerText = disc;
  document.getElementById("final").innerText = final;
}

// ❌ remove item
function removeItem(i) {
  items.splice(i, 1);
  render();
}

// 🖨 print
function printBill() {
  window.print();
}
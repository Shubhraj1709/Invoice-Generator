document.getElementById("invoiceDate").valueAsDate = new Date();

document.addEventListener("input", updateTotals);

function addRow() {
  const table = document.getElementById("itemBody");
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><input type="text" class="desc" placeholder="Item description" required></td>
    <td><input type="number" class="rate" value="0" min="0" required></td>
    <td><input type="number" class="qty" value="1" min="1" required></td>
    <td class="amount">0.00</td>
    <td><button type="button" class="btn-danger" onclick="deleteRow(this)">X</button></td>
  `;
  table.appendChild(row);
}
function deleteRow(btn) {
  btn.closest("tr").remove();
  updateTotals();
}
function updateTotals() {
  const rows = document.querySelectorAll("#itemBody tr");
  let subtotal = 0;

  rows.forEach(row => {
    const rate = parseFloat(row.querySelector(".rate").value) || 0;
    const qty = parseFloat(row.querySelector(".qty").value) || 0;
    const amount = rate * qty;
    row.querySelector(".amount").textContent = amount.toFixed(2);
    subtotal += amount;
  });

  document.getElementById("subtotal").textContent = subtotal.toFixed(2);
  document.getElementById("total").textContent = subtotal.toFixed(2);
  document.getElementById("balance").textContent = subtotal.toFixed(2);
}

function validateForm(event) {
  const form = document.getElementById("invoiceForm");

  if (!form.checkValidity()) {
    event.preventDefault();
    alert("⚠️ Please fill out all required fields before printing the invoice.");
    return false;
  }

  window.print();
  return false; 
}

function resetForm() {
  if (confirm("Are you sure you want to reset the invoice?")) {
    document.getElementById("invoiceForm").reset();
    document.getElementById("itemBody").innerHTML = `
      <tr>
        <td><input type="text" class="desc" placeholder="Item description" required></td>
        <td><input type="number" class="rate" value="0" min="0" required></td>
        <td><input type="number" class="qty" value="1" min="1" required></td>
        <td class="amount">0.00</td>
        <td><button type="button" class="btn-danger" onclick="deleteRow(this)">X</button></td>
      </tr>
    `;
    updateTotals();
    document.getElementById("invoiceNumber").value = "INV001";
    document.getElementById("invoiceDate").valueAsDate = new Date();
  }
}

let expenses = [];

function addExpense() {
  let desc = document.getElementById("desc").value;
  let amt = Number(document.getElementById("amount").value);

  expenses.push({ desc, amt });

  showExpenses();
}

function showExpenses() {
    document.getElementById("desc").value="";
    document.getElementById("amount").value="";
  let list = document.getElementById("list");
  list.innerHTML = "";

  let total = 0;

  expenses.forEach(e => {
    let li = document.createElement("li");
    li.innerText = e.desc + " - ₹" + e.amt;
    list.appendChild(li);
    total += e.amt;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}
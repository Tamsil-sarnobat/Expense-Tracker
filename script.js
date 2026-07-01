let expnInpName = document.querySelector(".expnName");
let expnInpAmt = document.querySelector(".expnAmnt");
let addBtn = document.querySelector(".addBtn");
let ol = document.querySelector("ol");
let totalDiv = document.querySelector(".totalAmt");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editId = null;

totalDiv.style.display = "none";

for (let expense of expenses) {
  elementCreate(expense);
}
addTotal(expenses);

let counter =
  expenses.length === 0 ? 0 : Math.max(...expenses.map((exp) => exp.id)) + 1;

addBtn.addEventListener("click", () => {
  let expenseName = expnInpName.value;
  let expenseAmt = expnInpAmt.value;

  if (expenseName.trim() === "" || expenseAmt.trim() === "") {
    alert("Fill the input");
    return;
  }

  if (expenseAmt <= 0) {
    alert("enter amount greater than 0");
    return;
  }

  if (editId === null) {
    addInDb(expenseName, expenseAmt);
  } else {
    updateExpenses(expenseName, expenseAmt);
  }

  expnInpName.value = "";
  expnInpAmt.value = "";
  addBtn.innerText = "add";
});

function updateExpenses(expenseName, expenseAmt) {
  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].id === editId) {
      expenses[i].name = expenseName;
      expenses[i].amount = Number(expenseAmt);

      localStorage.setItem("expenses", JSON.stringify(expenses));

      let li = document.getElementById(editId);
      li.childNodes[0].childNodes[0].innerText = `Name: ${expenseName}`;
      li.childNodes[0].childNodes[1].innerText = `Amount: ${expenseAmt}`;

      addTotal(expenses);
      editId = null;
      break;
    }
  }
}

ol.addEventListener("click", (e) => {
  let li = e.target.closest("li");
  let liId = Number(li.id);
  if (e.target.classList.contains("dltExp")) {
    for (let i = 0; i < expenses.length; i++) {
      if (expenses[i].id === liId) {
        expenses.splice(i, 1);
        localStorage.setItem("expenses", JSON.stringify(expenses));
        li.remove();
        addTotal(expenses);
        break;
      }
    }
  }

  if (e.target.classList.contains("editExp")) {
    addBtn.innerText = "Update";
    for (let i = 0; i < expenses.length; i++) {
      if (expenses[i].id === liId) {
        editId = liId;
        expnInpName.value = expenses[i].name;
        expnInpAmt.value = expenses[i].amount;
        break;
      }
    }
  }
});

function addInDb(expenseName, expenseAmt) {
  let newExpense = {
    id: counter,
    name: expenseName,
    amount: Number(expenseAmt),
    date: new Date().toLocaleDateString("en-IN"),
  };
  expenses.push(newExpense);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  elementCreate(newExpense);
  addTotal(expenses);
  counter++;
}

function addTotal(expense) {
  let totalAmt = 0;
  for (let i = 0; i < expense.length; i++) {
    totalAmt += expense[i].amount;
  }
  if (totalAmt === 0) {
    totalDiv.style.display = "none";
  } else {
    totalDiv.style.display = "block";
    totalDiv.innerText = `Total = ${totalAmt}`;
  }
}

function elementCreate(expense) {
  let li = document.createElement("li");
  let expNameDiv = document.createElement("div");
  let expAmtDiv = document.createElement("div");
  let dltBtn = document.createElement("button");
  let editBtn = document.createElement("button");
  let dateDiv = document.createElement("div");
  let detail = document.createElement("div");
  let buttons = document.createElement("div");


  li.id = expense.id;
  dltBtn.classList.add("dltExp");
  editBtn.classList.add("editExp");
  expNameDiv.classList.add("expName");
  expAmtDiv.classList.add("expAmt");
  li.classList.add("expCard");
  detail.classList.add("detail");
  buttons.classList.add("inpButtons");

  expNameDiv.innerText = `Name: ${expense.name}`;
  expAmtDiv.innerText = `Amount: ${expense.amount}`;
  dateDiv.innerText = `Date: ${expense.date}`;
  dltBtn.innerText = "Delete";
  editBtn.innerText = "Edit";

  detail.append(expNameDiv,expAmtDiv,dateDiv);
  buttons.append(dltBtn,editBtn);

  ol.appendChild(li);
  li.append(detail,buttons);
}

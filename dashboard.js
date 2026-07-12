const addTBtn = document.querySelector('.addTrans');
const overlay = document.querySelector('.addtransaction');
const closeOverlay = document.querySelector('#closeModal');

const form = document.querySelector('#transForm');

const type = document.querySelector('#type');
const description = document.querySelector('#description');
const amount = document.querySelector('#amount');
const date = document.querySelector('#date');
const category = document.querySelector('#category');

const balance = document.querySelector('#balance');
const income = document.querySelector('#income');
const expense = document.querySelector('#expense');
const transactions = document.querySelector('#transactions');

const tableBody = document.querySelector("#tableBody");
const search = document.querySelector("#search");
const filter = document.querySelector("#filter");
const resetBtn = document.querySelector("#resetBtn");
const ctx=document.getElementById("financeChart");

const logoutBtn = document.querySelector('.logout');


logoutBtn.addEventListener('click', () => {

    let ans = confirm("Do you want to logout?");

    if(ans){
        window.location.href = "index.html";
    }

});

let financeChart;

addTBtn.addEventListener('click', () => {
    overlay.style.display = "flex";
});

closeOverlay.addEventListener('click', () => {
    overlay.style.display = "none";
});

form.addEventListener('submit', (e) => {

    e.preventDefault();

    if (
        type.value === "" ||
        description.value.trim() === "" ||
        amount.value === "" ||
        date.value === "" ||
        category.value === ""
    ) {
        alert("Fill all details");
        return;
    }

    if (Number(amount.value) <= 0) {
        alert("Amount should be greater than 0");
        return;
    }

    const transaction = {
        type: type.value,
        description: description.value,
        amount: Number(amount.value),
        date: date.value,
        category: category.value
    };

    let data = JSON.parse(localStorage.getItem("transactions")) || [];

    data.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(data));
    updateDashboard();
    drawChart();
    form.reset();
    overlay.style.display = "none";
    alert("Transaction Added Successfully");
});

function updateDashboard() {

    let data = JSON.parse(localStorage.getItem("transactions")) || [];

    let totalIncome = 0;
    let totalExpense = 0;

    data.forEach((item) => {

        if (item.type === "Income") {
            totalIncome += item.amount;
        } else {
            totalExpense += item.amount;
        }

    });

    let currentBalance = totalIncome - totalExpense;

    balance.innerText = "₹ " + currentBalance.toFixed(2);
    income.innerText = "₹ " + totalIncome.toFixed(2);
    expense.innerText = "₹ " + totalExpense.toFixed(2);
    transactions.innerText = data.length;
    renderTable();
    drawChart();
}

updateDashboard();
drawChart();

function renderTable() {

    let data = JSON.parse(localStorage.getItem("transactions")) || [];

    tableBody.innerHTML = "";

    data.forEach((item, index) => {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.date}</td>
            <td>${item.description}</td>
            <td>${item.category}</td>
            <td>₹ ${item.amount}</td>
            <td>${item.type}</td>
            <td>
                <button onclick="deleteTransaction(${index})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);

    });

}

function deleteTransaction(index){
    let data = JSON.parse(localStorage.getItem("transactions")) || [];
    let confirmDelete = confirm("Delete this transaction ?");
    if(confirmDelete){
        data.splice(index,1);
        localStorage.setItem("transactions",JSON.stringify(data));
        updateDashboard();
        drawChart();
    }

}

search.addEventListener("keyup", () => {

    let data = JSON.parse(localStorage.getItem("transactions")) || [];
    let text = search.value.toLowerCase();

    tableBody.innerHTML = "";

    data.forEach((item,index)=>{
        if(item.description.toLowerCase().includes(text)){
            let row = document.createElement("tr");
            row.innerHTML = `
                <td>${item.date}</td>
                <td>${item.description}</td>
                <td>${item.category}</td>
                <td>₹ ${item.amount}</td>
                <td>${item.type}</td>
                <td>
                    <button onclick="deleteTransaction(${index})">
                        Delete
                    </button>
                </td>
            `;
            tableBody.appendChild(row);
        }

    });

});

filter.addEventListener("change",()=>{

    let data = JSON.parse(localStorage.getItem("transactions")) || [];
    let value = filter.value;

    tableBody.innerHTML="";
    data.forEach((item,index)=>{
        if(value=="All" || item.type==value){

            let row=document.createElement("tr");
            row.innerHTML=`
                <td>${item.date}</td>
                <td>${item.description}</td>
                <td>${item.category}</td>
                <td>₹ ${item.amount}</td>
                <td>${item.type}</td>
                <td>
                    <button onclick="deleteTransaction(${index})">
                        Delete
                    </button>
                </td>`;
            tableBody.appendChild(row);

        } });});

        resetBtn.addEventListener("click",()=>{
    let ans=confirm("Delete all transactions ?");
    if(ans){
        localStorage.removeItem("transactions");
        updateDashboard();
        drawChart();
    }
});

function drawChart(){

    let data=JSON.parse(localStorage.getItem("transactions")) || [];
    let totalIncome = 0;
    let totalExpense = 0;
    data.forEach((item)=>{
        if(item.type=="Income"){
    totalIncome = totalIncome + item.amount;
}
else{
    totalExpense = totalExpense + item.amount;
}
    });

    if(financeChart){
        financeChart.destroy();
    }
    financeChart=new Chart(ctx,{
        type:"bar",
        data:{
            labels:["Income","Expense"],
            datasets:[{
                label:"Cash Flow",
                data:[totalIncome,totalExpense],
                backgroundColor:[
                    "green", "red"]
            }]}
    });
}
updateDashboard();
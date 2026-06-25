let expenses = JSON.parse(localStorage.getItem("expenses")) || [];


const form = document.getElementById("expenseForm");
const list = document.getElementById("expenseList");


form.addEventListener("submit",function(e){

e.preventDefault();


let expense={
id:Date.now(),
amount:document.getElementById("amount").value,
description:document.getElementById("description").value,
category:document.getElementById("category").value
};


expenses.push(expense);

saveData();

displayExpenses();

form.reset();

});



function saveData(){

localStorage.setItem(
"expenses",
JSON.stringify(expenses)
);

}



function displayExpenses(){

list.innerHTML="";


expenses.forEach((item,index)=>{


let row=document.createElement("tr");


row.innerHTML=`

<td>${index+1}</td>

<td>₹${item.amount}</td>

<td>${item.description}</td>

<td>${item.category}</td>

<td>

<button class="edit" onclick="editExpense(${item.id})">
Edit
</button>


<button class="delete" onclick="deleteExpense(${item.id})">
Delete
</button>

</td>

`;


list.appendChild(row);


});


updateSummary();

}



function deleteExpense(id){

expenses = expenses.filter(
item=>item.id!==id
);

saveData();

displayExpenses();

}



function editExpense(id){


let item=expenses.find(
e=>e.id===id
);


document.getElementById("amount").value=item.amount;

document.getElementById("description").value=item.description;

document.getElementById("category").value=item.category;


expenses = expenses.filter(
e=>e.id!==id
);


saveData();

displayExpenses();

}



function updateSummary(){


let total=expenses.reduce(
(sum,e)=>sum+Number(e.amount),0
);


let categories=[

...new Set(
expenses.map(e=>e.category)
)

];


document.getElementById("total").innerText="₹"+total;

document.getElementById("entries").innerText=expenses.length;

document.getElementById("categories").innerText=categories.length;


}



displayExpenses();
window.onload = function(){

const sales = document.getElementById("salesChart");

new Chart(sales, {
type: "bar",
data: {
labels: ["Jan","Feb","Mar","Apr","May"],
datasets: [{
label: "Sales",
data: [12,19,8,15,20],
backgroundColor: [
"#3498db",
"#2ecc71",
"#f1c40f",
"#e74c3c",
"#9b59b6"
]
}]
},
options: {
responsive: true,
maintainAspectRatio: false
}
});


const users = document.getElementById("userChart");

new Chart(users, {
type: "line",
data: {
labels: ["Mon","Tue","Wed","Thu","Fri"],
datasets: [{
label: "Users",
data: [120,190,300,250,400],
borderColor: "#2ecc71",
backgroundColor: "rgba(46,204,113,0.2)",
fill: true,
tension: 0.4
}]
},
options: {
responsive: true,
maintainAspectRatio: false
}
});

};
function logout(){
localStorage.removeItem("loggedIn");
window.location.href = "login.html";
}
function toggleMenu(){
document.getElementById("profileMenu").classList.toggle("show");
}

function logout(){
localStorage.removeItem("loggedIn");
window.location.href = "login.html";
}
function showSection(section){

document.querySelectorAll(".content-section").forEach(sec=>{
sec.style.display="none";
});

document.getElementById(section).style.display="block";

}
function addUser(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let status = document.getElementById("status").value;

if(name === "" || email === ""){
alert("Please fill all fields");
return;
}

let table = document.getElementById("userTable");

let row = table.insertRow();

row.insertCell(0).innerHTML = name;
row.insertCell(1).innerHTML = email;
row.insertCell(2).innerHTML = status;
row.insertCell(3).innerHTML = 
'<button onclick="deleteUser(this)">Delete</button>';

document.getElementById("name").value="";
document.getElementById("email").value="";

}


function deleteUser(btn){
let row = btn.parentNode.parentNode;
row.remove();
}
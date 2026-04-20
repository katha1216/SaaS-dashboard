document.getElementById("loginForm").addEventListener("submit", function(e){

e.preventDefault();

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

if(email === "admin@gmail.com" && password === "1234"){
    
    alert("Login Successful");
    window.location.href = "indexx.html";
}
else{
    alert("Invalid Login Details");
}

});
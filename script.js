let form = document.getElementById("loginform");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    console.log("Name:", name);
    console.log("Password:", password);

    alert("Form submitted successfully");
});
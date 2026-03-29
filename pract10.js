let animal = document.getElementById("animal");


animal.addEventListener("mouseover", function() {
    animal.textContent = "Powerful Wide Predator ";
});


animal.addEventListener("mouseout", function() {
    animal.textContent = "Tiger";
});


setTimeout(function() {
    document.getElementById("message").textContent = "Welcome to the Animal Page!";
}, 3000);
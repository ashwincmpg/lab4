
// Get elements by id & assigning them to variables

let form = document.getElementById("welcomeForm"); 
let input = document.getElementById("nameInput");
let message = document.getElementById("welcomeMessage");
let themeButton = document.getElementById("themeButton");

// Add event listener for form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();   // Prevent page refresh by removing default action

    // Getting the entered name
    let name = input.value;

    // Display welcome message with the entered name
    message.textContent = "Welcome, " + name + "!";

});


// Add event for dark-white mode when click event happens
themeButton.addEventListener("click", function() {

    // Toggling dark mode class on body
    document.body.classList.toggle("dark-mode");

});
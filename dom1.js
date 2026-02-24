// // DOM (Document object Model).
// // it is a function in javascript


let heading = document.getElementById("heading1");
let form = document.getElementById("form");

heading.innerText = "Hello from DOM";

let paragraph = document.getElementsByClassName("paragraph");
console.log(paragraph);

console.log(heading);

// Correct input access
let form_value = document.getElementById("fullname");
console.log(form_value);

// Change input value
form_value.value = "Purvi";

// Create an Element
let heading1 = document.createElement("h3");
heading1.innerText = "Creating a HTML tag";

// Append to body
document.body.appendChild(heading1);

// Create a table
let table = document.createElement("table");

   // Loop to create rows
for(let i = 0; i <= 5; i++) {

    // Create row
    let tr = document.createElement("tr");

    // Add row to table
    table.append(tr);
}

// Add table to webpage
document.body.appendChild(table);


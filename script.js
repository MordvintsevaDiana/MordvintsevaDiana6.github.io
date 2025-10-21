// ===== Part 1 =====
console.log("Name: Diana");
console.log("Group: MT-2405");

// Example of variables and operations
let name = "Diana";
let age = 18;
let student = true;

console.log("String:", name);
console.log("Number:", age);
console.log("Boolean:", student);
console.log("Age next year:", age + 1);
console.log("Message:", "Hello, " + name + "!");

// Message when page loads
alert("Hello, JavaScript World!");


// ===== Part 2 =====

// Task 2: Changing Content
document.getElementById("changeTextBtn").onclick = function() {
  document.getElementById("myText").textContent = "The text was changed after clicking the button!";
};

// Task 3: Changing Styles
document.getElementById("colorBtn").onclick = function() {
  document.getElementById("myBox").style.background = "lightpink";
};
document.getElementById("sizeBtn").onclick = function() {
  document.getElementById("myBox").style.fontSize = "20px";
};

// Task 4: Add/Remove Elements
let count = 2;
document.getElementById("addBtn").onclick = function() {
  let li = document.createElement("li");
  li.textContent = "Item " + count++;
  document.getElementById("myList").appendChild(li);
};
document.getElementById("removeBtn").onclick = function() {
  let list = document.getElementById("myList");
  if (list.lastElementChild) list.removeChild(list.lastElementChild);
};


// ===== Part 3 =====

// Task 5: Mouse Events
let box = document.getElementById("colorBox");
box.onmouseover = function() { box.style.background = "lightgreen"; };
box.onmouseout = function() { box.style.background = "lightblue"; };

// Task 6: Keyboard Events
let input = document.getElementById("textInput");
input.onkeyup = function() {
  document.getElementById("showText").textContent = input.value;
};

// Task 7: Form Validation
document.getElementById("myForm").onsubmit = function(event) {
  event.preventDefault();
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;
  let error = document.getElementById("error");

  if (!name || !email || !pass) {
    error.textContent = "Please fill in all fields!";
  } else {
    error.textContent = "";
    alert("Form submitted successfully!");
  }
};


// ===== Part 4 =====

// Task 8: To-Do List
let tasks = [];
document.getElementById("addTask").onclick = function() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();
  if (text === "") return;

  let li = document.createElement("li");
  li.textContent = text;

  // Delete button
  let del = document.createElement("button");
  del.textContent = "Delete";
  del.onclick = function() {
    li.remove();
  };

  // Mark as done
  li.onclick = function() {
    li.classList.toggle("done");
  };

  li.appendChild(del);
  document.getElementById("tasks").appendChild(li);
  tasks.push(text);
  input.value = "";
};

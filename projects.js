// Switch between light and dark mode
const theme = document.getElementById("theme");
const label = document.getElementById("modeLabel");

theme.onclick = function () {
  const dark = document.body.classList.toggle("dark");
  label.textContent = dark ? "Light mode" : "Dark mode";
};

// Check the email before showing the preview
const form = document.querySelector("form");
const email = form.elements.email;
const error = document.getElementById("emailError");
const preview = document.getElementById("preview");
form.noValidate = true;

function checkEmail() {
  const address = email.value.trim();
  const format = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!address) {
    error.textContent = "Please enter your email.";
  } else if (!email.validity.valid || !format.test(address)) {
    error.textContent = "Use a valid email, like name@example.com.";
  } else {
    error.textContent = "";
  }
  const invalid = error.textContent !== "";
  email.setAttribute("aria-invalid", String(invalid));
  return !invalid;
}

form.onsubmit = function (event) {
  event.preventDefault();
  preview.value = "";
  if (!checkEmail()) {
    email.focus();
    return;
  }
  if (!form.reportValidity()) return;
  const fields = form.elements;
  preview.value = fields.name.value + " (" + email.value + ")\n"
    + fields.message.value;
};
form.oninput = function () { preview.value = ""; };
email.oninput = function () {
  if (error.textContent) checkEmail();
};

// Show the button after scrolling down
const back = document.getElementById("back");
function updateButton() {
  const end = document.documentElement.scrollHeight - innerHeight;
  back.hidden = window.scrollY <= Math.min(160, end / 2);
}
window.addEventListener("scroll", updateButton);
window.addEventListener("resize", updateButton);
updateButton();
back.onclick = function () {
  window.scrollTo(0, 0);
  theme.focus({ preventScroll: true });
};

// Marks calculator
const marks = document.getElementById("marks");
const total = document.getElementById("total");
const percent = document.getElementById("percent");

function calculateMarks() {
  const got = marks.valueAsNumber;
  const max = total.valueAsNumber;

  if (max > 0 && got >= 0 && got <= max) {
    percent.value = (got / max * 100).toFixed(2) + "%";
  } else {
    percent.value = "Check both marks.";
  }
}

marks.oninput = calculateMarks;
total.oninput = calculateMarks;
calculateMarks();

// Juice bill
const juice = document.getElementById("juice");
const glasses = document.getElementById("glasses");
const bill = document.getElementById("bill");

function calculateBill() {
  if (glasses.value && glasses.validity.valid) {
    bill.value = "Total ₹" + juice.value * glasses.valueAsNumber;
  } else {
    bill.value = "Enter 1 to 99 whole glasses.";
  }
}

juice.onchange = calculateBill;
glasses.oninput = calculateBill;
calculateBill();

// Video checklist
const tasks = document.querySelectorAll("#video input");
const progress = document.getElementById("progress");

function countTasks() {
  const done = document.querySelectorAll("#video input:checked");
  progress.value = done.length + " of " + tasks.length + " checked";
}

for (const task of tasks) {
  task.onchange = countTasks;
}
countTasks();

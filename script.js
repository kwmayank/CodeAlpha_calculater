const display = document.getElementById("display");

// Insert value 
function appendValue(value) {
  const start = display.selectionStart;
  const end = display.selectionEnd;
  const text = display.value;
  display.value = text.slice(0, start) + value + text.slice(end);
  // Move cursor after inserted value
  display.selectionStart = display.selectionEnd = start + value.length;
  display.focus();
}

// Clear all
function clearDisplay() {
  display.value = "";
}

// Backspace at cursor position
function backspace() {
  const start = display.selectionStart;
  const end = display.selectionEnd;
  if (start === end && start > 0) {
    display.value = display.value.slice(0, start - 1) + display.value.slice(end);
    display.selectionStart = display.selectionEnd = start - 1;
  } else {
    // If text selected, delete selection
    display.value = display.value.slice(0, start) + display.value.slice(end);
    display.selectionStart = display.selectionEnd = start;
  }
  display.focus();
}

// Calculate result
function calculateResult() {
  try {
    display.value = eval(display.value);
    display.classList.add("result");
    setTimeout(() => display.classList.remove("result"), 500);
  } catch {
    display.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
  if ((event.key >= "0" && event.key <= "9") || ["+", "-", "*", "/", "."].includes(event.key)) {
    appendValue(event.key);
    event.preventDefault();
  } else if (event.key === "Enter") {
    calculateResult();
    event.preventDefault();
  } else if (event.key === "Backspace") {
    backspace();
    event.preventDefault();
  } else if (event.key.toLowerCase() === "c") {
    clearDisplay();
    event.preventDefault();
  }
});

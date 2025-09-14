let display = document.getElementById("display");
const themeToggle = document.getElementById('theme-toggle');
const lightEffect = document.getElementById('light-effect');
let isNightMode = false;

// Light effect follows mouse movement
document.addEventListener('mousemove', (e) => {
    requestAnimationFrame(() => {
        lightEffect.style.left = (e.clientX - 100) + 'px';
        lightEffect.style.top = (e.clientY - 100) + 'px';
    });
});

// Theme toggle function
function toggleTheme() {
    isNightMode = !isNightMode;
    document.body.classList.toggle('night-mode');
    themeToggle.textContent = isNightMode ? '🌜' : '🌞';
}

// Add click event to theme toggle button
themeToggle.addEventListener('click', toggleTheme);

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "0";
}

function calculate() {
  try {
    display.value = eval(display.value); // evaluates the math expression
  } catch (error) {
    display.value = "Error";
  }
}

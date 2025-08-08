// Calculator logic
function appendValue(val) {
    document.getElementById('display').value += val;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function backspace() {
    let current = document.getElementById('display').value;
    document.getElementById('display').value = current.slice(0, -1);
}

function calculate() {
    try {
        document.getElementById('display').value = eval(document.getElementById('display').value);
    } catch {
        alert('Invalid Calculation');
    }
}

// Geometric calculations
function calcCircle() {
    let r = parseFloat(document.getElementById('circleRadius').value);
    if (isNaN(r)) return;
    let area = Math.PI * r * r;
    let circumference = 2 * Math.PI * r;
    document.getElementById('circleResult').textContent =
        `Area: ${area.toFixed(2)}, Circumference: ${circumference.toFixed(2)}`;
}

function calcRectangle() {
    let l = parseFloat(document.getElementById('rectLength').value);
    let w = parseFloat(document.getElementById('rectWidth').value);
    if (isNaN(l) || isNaN(w)) return;
    let area = l * w;
    let perimeter = 2 * (l + w);
    document.getElementById('rectResult').textContent =
        `Area: ${area.toFixed(2)}, Perimeter: ${perimeter.toFixed(2)}`;
}

function calcCube() {
    let s = parseFloat(document.getElementById('cubeSide').value);
    if (isNaN(s)) return;
    let volume = Math.pow(s, 3);
    let surfaceArea = 6 * Math.pow(s, 2);
    document.getElementById('cubeResult').textContent =
        `Volume: ${volume.toFixed(2)}, Surface Area: ${surfaceArea.toFixed(2)}`;
}

function calcSphere() {
    let r = parseFloat(document.getElementById('sphereRadius').value);
    if (isNaN(r)) return;
    let volume = (4 / 3) * Math.PI * Math.pow(r, 3);
    let surfaceArea = 4 * Math.PI * Math.pow(r, 2);
    document.getElementById('sphereResult').textContent =
        `Volume: ${volume.toFixed(2)}, Surface Area: ${surfaceArea.toFixed(2)}`;
}

// Theme toggle
document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    let btn = document.getElementById('themeToggle');
    btn.textContent = document.body.classList.contains('dark') ? '☀ Light Mode' : '🌙 Dark Mode';
});

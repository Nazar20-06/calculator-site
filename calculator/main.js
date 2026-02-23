const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

// Змінні
let current = "";
let previous = "";
let operator = "";

// Події кнопок
buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const value = button.textContent;

        // Очистити
        if (value === "C") {
            current = "";
            previous = "";
            operator = "";
            display.textContent = "0";
            return;
        }

        // Зміна знаку ±
        if (value === "±") {
            if (current === "") return;
            current = String(Number(current) * -1);
            display.textContent = current;
            return;
        }

        // Рівно
        if (value === "=") {
            if (current === "" || previous === "" || operator === "") return;

            let result = calculate(previous, current, operator);
            display.textContent = result;

            current = String(result);
            previous = "";
            operator = "";
            return;
        }

        // Оператори
        if (value === "+" || value === "−" || value === "×" || value === "÷") {
            if (current === "") return;

            operator = value;
            previous = current;
            current = "";
            return;
        }

        // Цифри і крапка
        current += value;
        display.textContent = current;
    });
});

// Функція обчислення
function calculate(a, b, op) {
    a = Number(a);
    b = Number(b);

    if (op === "+") return a + b;
    if (op === "−") return a - b;
    if (op === "×") return a * b;
    if (op === "÷") {
        if (b === 0) return "∞";
        return a / b;
    }
}
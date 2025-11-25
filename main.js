const display = document.getElementById('display')

function appendToDisplay(input) {
    display.value += input;
}

function calculate() {
    try {
        display.value = eval(display.value);
    }catch(error) {
        display.value = "g iso broo";
    }
    try {
        display.value = eval(display.value);
    }catch(Infinity) {
        display.value = "manuk akal";
    }   
}

function clearDisplay() {
    display.value = "";
}
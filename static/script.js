let display = document.getElementById('display');
let resultDisplay = document.getElementById('result');
let buttons = document.querySelectorAll('.btn.operator');
let equalsBtn = document.getElementById('equals');

// Add event listeners to number and operator buttons
buttons.forEach(button => {
    button.addEventListener('click', function() {
        const value = this.getAttribute('data-value');
        
        if (value === '') {
            // Clear or Backspace
            if (this.textContent === 'C') {
                display.value = '';
                resultDisplay.textContent = '';
                resultDisplay.classList.remove('error', 'success');
            } else if (this.textContent === 'Backspace') {
                display.value = display.value.slice(0, -1);
            }
        } else {
            display.value += value;
        }
    });
});

// Equals button functionality
equalsBtn.addEventListener('click', function() {
    if (display.value.trim() === '') {
        resultDisplay.textContent = 'Please enter an expression';
        resultDisplay.classList.add('error');
        return;
    }

    // Send request to backend
    fetch('/calculate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            expression: display.value
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            resultDisplay.textContent = 'Error: ' + data.error;
            resultDisplay.classList.remove('success');
            resultDisplay.classList.add('error');
        } else {
            display.value = data.result;
            resultDisplay.textContent = 'Result: ' + data.result;
            resultDisplay.classList.remove('error');
            resultDisplay.classList.add('success');
        }
    })
    .catch(error => {
        resultDisplay.textContent = 'Error: ' + error;
        resultDisplay.classList.add('error');
    });
});

// Allow keyboard input
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        equalsBtn.click();
    } else if (event.key === 'Backspace') {
        display.value = display.value.slice(0, -1);
    } else if (event.key === 'Escape') {
        display.value = '';
        resultDisplay.textContent = '';
        resultDisplay.classList.remove('error', 'success');
    } else if (/[0-9+\-*/.().]/.test(event.key)) {
        display.value += event.key;
    }
});

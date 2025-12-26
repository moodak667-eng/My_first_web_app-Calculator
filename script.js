class Calculator {
    constructor(previousOperationElement, currentOperationElement) {
        this.previousOperationElement = previousOperationElement;
        this.currentOperationElement = currentOperationElement;
        this.clear();
        this.history = this.loadHistory();
        this.theme = localStorage.getItem('calculator-theme') || 'light';
        this.applyTheme();
    }

    clear() {
        this.currentOperation = '0';
        this.previousOperation = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
    }

    delete() {
        if (this.currentOperation === '0') return;
        this.currentOperation = this.currentOperation.slice(0, -1);
        if (this.currentOperation === '') this.currentOperation = '0';
    }

    appendNumber(number) {
        if (this.shouldResetScreen) {
            this.currentOperation = number;
            this.shouldResetScreen = false;
            return;
        }
        if (number === '0' && this.currentOperation === '0') return;
        if (number !== '0' && this.currentOperation === '0') {
            this.currentOperation = number;
            return;
        }
        this.currentOperation += number;
    }

    appendDecimal() {
        if (this.shouldResetScreen) {
            this.currentOperation = '0.';
            this.shouldResetScreen = false;
            return;
        }
        if (this.currentOperation.includes('.')) return;
        this.currentOperation += '.';
    }

    chooseOperation(operation) {
        if (this.currentOperation === '0' && operation !== '%') return;
        if (this.previousOperation !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperation = this.currentOperation;
        this.currentOperation = '0';
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperation);
        const current = parseFloat(this.currentOperation);

        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('Division par zéro impossible !');
                    return;
                }
                computation = prev / current;
                break;
            case '%':
                computation = prev % current;
                break;
            default:
                return;
        }

        // Ajouter à l'historique
        this.addToHistory(`${this.formatNumber(prev)} ${this.operation} ${this.formatNumber(current)}`, computation);

        this.currentOperation = computation.toString();
        this.operation = undefined;
        this.previousOperation = '';
        this.shouldResetScreen = true;
    }

    scientificFunction(func) {
        const current = parseFloat(this.currentOperation);
        let result;

        switch (func) {
            case 'sin':
                result = Math.sin(current * Math.PI / 180);
                break;
            case 'cos':
                result = Math.cos(current * Math.PI / 180);
                break;
            case 'tan':
                result = Math.tan(current * Math.PI / 180);
                break;
            case 'log':
                if (current <= 0) {
                    alert('Le logarithme n\'est défini que pour les nombres positifs !');
                    return;
                }
                result = Math.log10(current);
                break;
            case 'ln':
                if (current <= 0) {
                    alert('Le logarithme naturel n\'est défini que pour les nombres positifs !');
                    return;
                }
                result = Math.log(current);
                break;
            case '√':
                if (current < 0) {
                    alert('La racine carrée n\'est pas définie pour les nombres négatifs !');
                    return;
                }
                result = Math.sqrt(current);
                break;
            case 'x²':
                result = Math.pow(current, 2);
                break;
            case 'x³':
                result = Math.pow(current, 3);
                break;
            case 'π':
                result = Math.PI;
                break;
            case 'e':
                result = Math.E;
                break;
            case '(':
                if (this.currentOperation === '0') {
                    this.currentOperation = '(';
                } else {
                    this.currentOperation += '(';
                }
                return;
            case ')':
                this.currentOperation += ')';
                return;
            default:
                return;
        }

        // Ajouter à l'historique
        this.addToHistory(`${func}(${this.formatNumber(current)})`, result);

        this.currentOperation = result.toString();
        this.shouldResetScreen = true;
    }

    formatNumber(number) {
        return number.toLocaleString('fr-FR', {
            maximumFractionDigits: 10
        });
    }

    updateDisplay() {
        this.currentOperationElement.innerText = this.formatNumber(parseFloat(this.currentOperation));

        if (this.operation != null) {
            this.previousOperationElement.innerText = `${this.formatNumber(parseFloat(this.previousOperation))} ${this.operation}`;
        } else {
            this.previousOperationElement.innerText = '';
        }
    }

    addToHistory(calculation, result) {
        const historyItem = {
            calculation: calculation,
            result: this.formatNumber(result),
            timestamp: new Date().toISOString()
        };

        this.history.unshift(historyItem);

        // Garder seulement les 10 dernières entrées
        if (this.history.length > 10) {
            this.history = this.history.slice(0, 10);
        }

        this.saveHistory();
        this.updateHistoryDisplay();
    }

    updateHistoryDisplay() {
        const historyList = document.querySelector('.history-list');
        historyList.innerHTML = '';

        this.history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';

            const calculation = document.createElement('span');
            calculation.className = 'calculation';
            calculation.textContent = item.calculation;

            const result = document.createElement('span');
            result.className = 'result';
            result.textContent = `= ${item.result}`;

            historyItem.appendChild(calculation);
            historyItem.appendChild(result);

            // Permettre de recliquer sur l'historique
            historyItem.addEventListener('click', () => {
                this.currentOperation = item.result.replace(/\s/g, '');
                this.updateDisplay();
            });

            historyList.appendChild(historyItem);
        });
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
        this.updateHistoryDisplay();
    }

    saveHistory() {
        localStorage.setItem('calculator-history', JSON.stringify(this.history));
    }

    loadHistory() {
        const saved = localStorage.getItem('calculator-history');
        return saved ? JSON.parse(saved) : [];
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        localStorage.setItem('calculator-theme', this.theme);
    }

    applyTheme() {
        document.body.classList.toggle('dark-theme', this.theme === 'dark');
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.checked = this.theme === 'dark';
        }
    }
}

// Initialisation
const previousOperationElement = document.querySelector('.previous-operation');
const currentOperationElement = document.querySelector('.current-operation');
const calculator = new Calculator(previousOperationElement, currentOperationElement);

// Écouteurs d'événements pour les boutons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;
        const number = button.dataset.number;
        const scientific = button.dataset.action === 'scientific' ? button.textContent : null;

        if (number !== undefined) {
            calculator.appendNumber(number);
        } else if (action === 'decimal') {
            calculator.appendDecimal();
        } else if (action === 'clear') {
            calculator.clear();
        } else if (action === 'delete') {
            calculator.delete();
        } else if (action === 'calculate') {
            calculator.compute();
        } else if (action === 'operator') {
            calculator.chooseOperation(button.textContent);
        } else if (scientific) {
            calculator.scientificFunction(scientific);
        }

        calculator.updateDisplay();
    });
});

// Écouteurs pour le clavier
document.addEventListener('keydown', (event) => {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        calculator.appendNumber(key);
    } else if (key === '.') {
        calculator.appendDecimal();
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculator.compute();
    } else if (key === 'Backspace') {
        calculator.delete();
    } else if (key === 'Escape') {
        calculator.clear();
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        event.preventDefault();
        const operatorMap = {
            '+': '+',
            '-': '-',
            '*': '×',
            '/': '÷'
        };
        calculator.chooseOperation(operatorMap[key]);
    }

    calculator.updateDisplay();
});

// Toggle du thème
document.getElementById('themeToggle').addEventListener('change', () => {
    calculator.toggleTheme();
});

// Effacer l'historique
document.getElementById('clearHistory').addEventListener('click', () => {
    if (confirm('Êtes-vous sûr de vouloir effacer tout l\'historique ?')) {
        calculator.clearHistory();
    }
});

// Initialiser l'affichage de l'historique
calculator.updateHistoryDisplay();

// Effets sonores (optionnel)
function playSound(type) {
    // Vous pouvez ajouter des effets sonores ici
    // const audio = new Audio(`sounds/${type}.mp3`);
    // audio.play();
}

// Animation des boutons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mousedown', () => {
        button.style.transform = 'scale(0.95)';
    });

    button.addEventListener('mouseup', () => {
        button.style.transform = 'scale(1)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });
});

// Prévention du zoom sur mobile lors du double-tap
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Gestion des erreurs
window.addEventListener('error', (e) => {
    console.error('Erreur dans la calculatrice:', e.message);
    // Afficher un message d'erreur à l'utilisateur si nécessaire
});

// Optimisation des performances
let displayUpdateTimeout;
function throttledUpdateDisplay() {
    clearTimeout(displayUpdateTimeout);
    displayUpdateTimeout = setTimeout(() => {
        calculator.updateDisplay();
    }, 16); // ~60fps
}

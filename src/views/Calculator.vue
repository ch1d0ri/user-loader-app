<template>
    <div class="container">
        <div class="calc">
            <div class="display">
                <div class="previous">{{ previousDisplay }}</div>
                <div class="current">{{ currentDisplay }}</div>
            </div>

            <div class="buttons">
                <button @click="clear" class="span-two">C</button>

                <button @click="appendOperator('/')">/</button>
                <button @click="appendOperator('*')">*</button>
                <button @click="appendNumber('7')">7</button>

                <button @click="appendNumber('8')">8</button>
                <button @click="appendNumber('9')">9</button>
                <button @click="appendOperator('-')">-</button>
                <button @click="appendNumber('4')">4</button>

                <button @click="appendNumber('5')">5</button>
                <button @click="appendNumber('6')">6</button>
                <button @click="appendOperator('+')">+</button>

                <button @click="appendNumber('3')">3</button>
                <button @click="appendNumber('2')">2</button>
                <button @click="appendNumber('1')">1</button>

                <button @click="appendNumber('.')">.</button>
                <button @click="appendNumber('.')">0</button>
                <button @click="calculate" class="span-three">=</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';

const current = ref('0');
const previous = ref('');
const operator = ref(null);
const resetNext = ref(false);



const currentDisplay = computed(() => {
    // Ограничиваем длину отображаемого числа
    if (current.value.length > 12) {
        return parseFloat(current.value).toExponential(6);
    }
    return current.value;
});

const previousDisplay = computed(() => {
    if (operator.value) {
        return `${previous.value} ${operator.value}`;
    }
    return previous.value;
});


function appendNumber(number) {
    if (resetNext.value) {
        current.value = '';
        resetNext.value = false;
    }
    if (number === '.' && current.value.includes('.')) return
    if (current.value === '0' && number !== '.') {
        current.value = number;
    } else {
        current.value += number;
    }

}

function appendOperator(op) {
    if (operator.value && !resetNext.value) {
        calculate();
    }
    previous.value = current.value;
    operator.value = op;
    resetNext.value = true;
}
function calculate() {
    if (!operator.value) return
    const prev = parseFloat(previous.value)
    const curr = parseFloat(current.value)

    let result = null;

    switch (operator.value) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '*':
            result = prev * curr;
            break;
        case '/':

            result = prev / curr;
            break;
        default:
            return;
    }

    current.value = String(result)
    if (current.value.length > 15) {
        current.value = parseFloat(result).toExponential(6);
    }
    operator.value = null;
    previous.value = ''
    resetNext.value = true;
}
function clear() {
    current.value = '0'
    previous.value = ''
    operator.value = null;
}


</script>

<style scoped>
.display {
    width: 100%;
    box-sizing: border-box;
    word-break: break-all;
}

.container {
    margin: 0 auto;
    width: 100%;
    max-width: 400px;
    background: #FCFCFC;
    border-radius: 12px;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
    font-family: "Inter", sans-serif;
    padding: 20px;
}

.calc {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.display {
    background: #f0f0f0;
    padding: 40px;
    text-align: right;
    font-size: 2em;
    border-radius: 8px;
}

.previous {
    font-size: 1rem;
    color: #888;

}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

button {
    padding: 20px;
    font-size: 1.2rem;
    border: none;
    border-radius: 8px;
    background: #e0e0e0;
    cursor: pointer;
    transition: background 0.2s;

}

button:hover {
    background: #d0d0d0;
}

.span-two {
    grid-column: span 2;
}

.span-three {
    grid-column: span 4;
}

/* Адаптивность для мобильных устройств */
@media (max-width: 480px) {
    .container {
        padding: 15px;
        margin: 10px;
    }
}
</style>
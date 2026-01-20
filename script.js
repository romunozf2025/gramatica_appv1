const levels = [
    {
        title: 'Nivel 1: Mayúsculas Básicas',
        instruction: 'Escribe las frases comenzando con mayúscula. Cuida los espacios entre palabras.',
        exampleIncorrect: 'el sol brilla',
        exampleCorrect: 'El sol brilla',
        exercises: [
            { incorrect: 'el perro corre', correct: 'El perro corre' },
            { incorrect: 'maria juega', correct: 'María juega' },
            { incorrect: 'mi casa es bonita', correct: 'Mi casa es bonita' },
            { incorrect: 'juan lee un libro', correct: 'Juan lee un libro' },
            { incorrect: 'la luna brilla', correct: 'La luna brilla' },
            { incorrect: 'pedro va a la escuela', correct: 'Pedro va a la escuela' }
        ]
    },
    {
        title: 'Nivel 2: Puntos y Mayúsculas',
        instruction: 'Usa punto al final de la oración y mayúscula al inicio.',
        exampleIncorrect: 'me gusta leer',
        exampleCorrect: 'Me gusta leer.',
        exercises: [
            { incorrect: 'hoy es lunes', correct: 'Hoy es lunes.' },
            { incorrect: 'ana come frutas', correct: 'Ana come frutas.' },
            { incorrect: 'el gato duerme', correct: 'El gato duerme.' },
            { incorrect: 'voy a jugar', correct: 'Voy a jugar.' },
            { incorrect: 'luis estudia mucho', correct: 'Luis estudia mucho.' },
            { incorrect: 'me encanta bailar', correct: 'Me encanta bailar.' }
        ]
    },
    {
        title: 'Nivel 3: Comas en Listas',
        instruction: 'Usa comas para separar elementos en una lista.',
        exampleIncorrect: 'tengo manzanas naranjas y peras',
        exampleCorrect: 'Tengo manzanas, naranjas y peras.',
        exercises: [
            { incorrect: 'me gustan los perros gatos y pajaros', correct: 'Me gustan los perros, gatos y pájaros.' },
            { incorrect: 'compre pan leche y huevos', correct: 'Compré pan, leche y huevos.' },
            { incorrect: 'juan maria y pedro son amigos', correct: 'Juan, María y Pedro son amigos.' },
            { incorrect: 'tengo lapices colores y borradores', correct: 'Tengo lápices, colores y borradores.' },
            { incorrect: 'visitamos paris roma y londres', correct: 'Visitamos París, Roma y Londres.' },
            { incorrect: 'como frutas verduras y cereales', correct: 'Como frutas, verduras y cereales.' }
        ]
    },
    {
        title: 'Nivel 4: Signos de Interrogación',
        instruction: 'Usa signos de interrogación (¿?) al inicio y final de las preguntas.',
        exampleIncorrect: 'como estas',
        exampleCorrect: '¿Cómo estás?',
        exercises: [
            { incorrect: 'cual es tu nombre', correct: '¿Cuál es tu nombre?' },
            { incorrect: 'donde vives', correct: '¿Dónde vives?' },
            { incorrect: 'que hora es', correct: '¿Qué hora es?' },
            { incorrect: 'te gusta el chocolate', correct: '¿Te gusta el chocolate?' },
            { incorrect: 'cuando es tu cumpleaños', correct: '¿Cuándo es tu cumpleaños?' },
            { incorrect: 'quien es tu mejor amigo', correct: '¿Quién es tu mejor amigo?' }
        ]
    },
    {
        title: 'Nivel 5: Signos de Exclamación',
        instruction: 'Usa signos de exclamación (¡!) al inicio y final de exclamaciones.',
        exampleIncorrect: 'que hermoso dia',
        exampleCorrect: '¡Qué hermoso día!',
        exercises: [
            { incorrect: 'que alegria verte', correct: '¡Qué alegría verte!' },
            { incorrect: 'bravo, lo lograste', correct: '¡Bravo, lo lograste!' },
            { incorrect: 'cuidado con el escalon', correct: '¡Cuidado con el escalón!' },
            { incorrect: 'feliz cumpleaños', correct: '¡Feliz cumpleaños!' },
            { incorrect: 'que sorpresa tan linda', correct: '¡Qué sorpresa tan linda!' },
            { incorrect: 'excelente trabajo', correct: '¡Excelente trabajo!' }
        ]
    },
    {
        title: 'Nivel 6: Todo Combinado',
        instruction: 'Usa todo lo aprendido: mayúsculas, puntos, comas, acentos y signos.',
        exampleIncorrect: 'maria pregunto donde esta el parque',
        exampleCorrect: 'María preguntó: "¿Dónde está el parque?"',
        exercises: [
            { incorrect: 'hola como estas pregunto ana', correct: '"¡Hola! ¿Cómo estás?", preguntó Ana.' },
            { incorrect: 'me gustan las manzanas peras y uvas', correct: 'Me gustan las manzanas, peras y uvas.' },
            { incorrect: 'que dia tan maravilloso exclamo luis', correct: '¡Qué día tan maravilloso!, exclamó Luis.' },
            { incorrect: 'donde pusiste mis libros', correct: '¿Dónde pusiste mis libros?' },
            { incorrect: 'jose maria y pedro juegan futbol', correct: 'José, María y Pedro juegan fútbol.' },
            { incorrect: 'felicitaciones ganaste el premio', correct: '¡Felicitaciones! Ganaste el premio.' }
        ]
    }
];

let state = {
    currentLevel: 0,
    currentExercise: 0,
    totalCompleted: 0,
    isCorrect: false
};

function loadState() {
    const saved = localStorage.getItem('grammarAppState');
    if (saved) {
        state = JSON.parse(saved);
    }
    updateDisplay();
}

function saveState() {
    localStorage.setItem('grammarAppState', JSON.stringify(state));
}

function updateDisplay() {
    const level = levels[state.currentLevel];
    const exercise = level.exercises[state.currentExercise];
    
    document.getElementById('levelTitle').textContent = level.title;
    document.getElementById('instructions').textContent = level.instruction;
    document.getElementById('exampleIncorrect').textContent = level.exampleIncorrect;
    document.getElementById('exampleCorrect').textContent = level.exampleCorrect;
    
    // Mostrar la frase CORRECTA para que el usuario se guíe
    document.getElementById('targetSentence').textContent = exercise.correct;
    
    document.getElementById('currentEx').textContent = state.currentExercise + 1;
    document.getElementById('currentLevel').textContent = state.currentLevel + 1;
    document.getElementById('totalCompleted').textContent = state.totalCompleted;
    
    const progress = ((state.currentExercise + 1) / 6);
    document.getElementById('progressFill').style.width = (progress * 100) + '%';
    document.getElementById('progressFill').textContent = `${state.currentExercise + 1}/6`;
    
    document.getElementById('userInput').value = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('comparisonBox').classList.remove('show');
    document.getElementById('checkBtn').style.display = 'inline-block';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('userInput').disabled = false;
    document.getElementById('userInput').focus();
}

function checkAnswer() {
    const level = levels[state.currentLevel];
    const exercise = level.exercises[state.currentExercise];
    const userAnswer = document.getElementById('userInput').value;
    const correctAnswer = exercise.correct;
    
    if (userAnswer.trim() === '') {
        document.getElementById('feedback').textContent = '⚠️ Por favor escribe algo';
        document.getElementById('feedback').className = 'feedback error';
        return;
    }
    
    if (userAnswer === correctAnswer) {
        // ¡Correcto! - Avanzar automáticamente
        state.isCorrect = true;
        state.totalCompleted++;
        document.getElementById('feedback').textContent = '🎉 ¡Perfecto! ¡Excelente trabajo! 🎉';
        document.getElementById('feedback').className = 'feedback success';
        document.getElementById('userInput').disabled = true;
        document.getElementById('comparisonBox').classList.remove('show');
        document.getElementById('checkBtn').style.display = 'none';
        
        saveState();
        
        // Avanzar automáticamente después de 1.5 segundos
        setTimeout(() => {
            nextExercise();
        }, 1500);
        
    } else {
        // Incorrecto - mostrar comparación
        state.isCorrect = false;
        document.getElementById('feedback').textContent = '❌ Revisa los errores marcados abajo';
        document.getElementById('feedback').className = 'feedback error';
        showComparison(userAnswer, correctAnswer);
    }
}

function showComparison(userAnswer, correctAnswer) {
    const comparisonBox = document.getElementById('comparisonBox');
    const userComp = document.getElementById('userComparison');
    const correctComp = document.getElementById('correctComparison');
    const hints = document.getElementById('errorHints');
    
    comparisonBox.classList.add('show');
    
    // Comparar carácter por carácter
    let userHTML = '';
    let correctHTML = '';
    let errorMessages = [];
    
    const maxLen = Math.max(userAnswer.length, correctAnswer.length);
    
    for (let i = 0; i < maxLen; i++) {
        const userChar = userAnswer[i] || '';
        const correctChar = correctAnswer[i] || '';
        
        if (userChar === correctChar) {
            userHTML += `<span class="char-correct">${userChar}</span>`;
            correctHTML += `<span class="char-correct">${correctChar}</span>`;
        } else {
            if (!correctChar) {
                userHTML += `<span class="char-extra">${userChar}</span>`;
                errorMessages.push('Hay caracteres de más');
            } else if (!userChar) {
                correctHTML += `<span class="char-missing">${correctChar}</span>`;
                errorMessages.push('Faltan caracteres');
            } else {
                userHTML += `<span class="char-incorrect">${userChar}</span>`;
                correctHTML += `<span class="char-incorrect">${correctChar}</span>`;
                
                if (userChar === userChar.toLowerCase() && correctChar === correctChar.toUpperCase()) {
                    errorMessages.push('⚠️ Falta mayúscula');
                } else if (userChar === ' ' || correctChar === ' ') {
                    errorMessages.push('⚠️ Revisa los espacios');
                } else if ('áéíóúÁÉÍÓÚ'.includes(correctChar)) {
                    errorMessages.push('⚠️ Falta acento');
                } else if ('.,;:¿?¡!""'.includes(correctChar)) {
                    errorMessages.push('⚠️ Falta signo de puntuación');
                } else {
                    errorMessages.push('⚠️ Carácter incorrecto');
                }
            }
        }
    }
    
    userComp.innerHTML = userHTML;
    correctComp.innerHTML = correctHTML;
    
    // Mostrar pistas únicas
    const uniqueErrors = [...new Set(errorMessages)];
    hints.innerHTML = uniqueErrors.slice(0, 3).map(msg => 
        `<div class="error-hint"><span class="error-icon">💡</span>${msg}</div>`
    ).join('');
}

function nextExercise() {
    if (state.currentExercise < 5) {
        state.currentExercise++;
    } else {
        // Nivel completado
        if (state.currentLevel < levels.length - 1) {
            showLevelComplete();
        } else {
            showGameComplete();
        }
        return;
    }
    
    saveState();
    updateDisplay();
}

function showLevelComplete() {
    const modal = document.getElementById('completionModal');
    const message = document.getElementById('modalMessage');
    message.textContent = `¡Has completado el ${levels[state.currentLevel].title}! 🌟 ¡Sigue así!`;
    modal.style.display = 'flex';
}

function showGameComplete() {
    const modal = document.getElementById('completionModal');
    const message = document.getElementById('modalMessage');
    message.textContent = '🏆 ¡INCREÍBLE! ¡Has completado TODOS los niveles! ¡Eres un MAESTRO de la gramática! 🏆';
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('completionModal').style.display = 'none';
    if (state.currentLevel < levels.length - 1) {
        state.currentLevel++;
        state.currentExercise = 0;
    } else {
        state.currentExercise = 0;
    }
    saveState();
    updateDisplay();
}

function resetExercise() {
    document.getElementById('userInput').value = '';
    document.getElementById('feedback').textContent = '';
    document.getElementById('comparisonBox').classList.remove('show');
    document.getElementById('userInput').focus();
}

document.getElementById('checkBtn').addEventListener('click', checkAnswer);
document.getElementById('nextBtn').addEventListener('click', nextExercise);
document.getElementById('resetBtn').addEventListener('click', resetExercise);

document.getElementById('userInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        checkAnswer();
    }
});

loadState();
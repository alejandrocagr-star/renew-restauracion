
const questions = [

    // CASO PRÁCTICO 1

    {
        title: "Proceso de restauración",

        question: "Llegan 18 cajas de producto refrigerado, aunque el pedido y el albarán indican 20. El proveedor promete entregar las dos restantes mañana. ¿Cómo gestionar la recepción?",

        answers: [
            "Firmar las 20 cajas y registrar la entrega pendiente en el turno siguiente.",
            "Registrar las 18 recibidas y dejar pendiente la conformidad de las otras dos.",
            "Aceptar el albarán completo y descontar las cajas en el siguiente pedido.",
            "Retener la factura completa, sin modificar el registro de recepción."
        ],

        correct: 1,

        explanations: [
            "La firma acreditaría una entrega que no se ha producido.",
            "La recepción real queda documentada y permite validar el pago correctamente.",
            "Compensar después no corrige la evidencia de recepción actual.",
            "Retener el pago no corrige por sí solo el registro de recepción."
        ]
    },

    // CASO PRÁCTICO 2

    {
        title: "Compras y servicio",

        question: "El proveedor sustituye un ingrediente por otro de precio similar. La cocina necesita utilizarlo inmediatamente, pero no dispone de la ficha actualizada. ¿Qué decisión corresponde?",

        answers: [
            "Aceptar el cambio si el proveedor confirma por teléfono que es equivalente.",
            "Registrar la sustitución al cierre del servicio si no hay reclamaciones.",
            "Autorizar el uso si el precio y la cantidad coinciden con el pedido.",
            "Retener el producto hasta verificar ingredientes, alérgenos y aprobar el cambio."
        ],

        correct: 3,

        explanations: [
            "La confirmación verbal no acredita composición ni autorización.",
            "El registro posterior no previene riesgos durante el servicio.",
            "La equivalencia económica no garantiza seguridad alimentaria.",
            "Verificar la información y aprobar la desviación protege al cliente y la trazabilidad."
        ]
    },

    // CASO PRÁCTICO 3

    {
        title: "Proveedores y Administraciones",

        question: "Un proveedor ofrece entradas para un evento al responsable de compras si renueva el contrato anual. Su oferta económica es competitiva. ¿Cómo actuar?",

        answers: [
            "Rechazar el incentivo, conservar evidencia y consultar a Compliance.",
            "Aceptar las entradas si la renovación se aprueba por el comité de compras.",
            "Solicitar que el incentivo se convierta en una invitación para todo el equipo.",
            "Negociar primero el contrato y declarar las entradas después de la renovación."
        ],

        correct: 0,

        explanations: [
            "El incentivo está vinculado a una decisión de compra y debe escalarse.",
            "La aprobación colegiada no elimina la influencia indebida.",
            "Cambiar los beneficiarios no elimina la condición del regalo.",
            "Declararlo después no evita que influya en la decisión."
        ]
    },

    // CASO PRÁCTICO 4

    {
        title: "Terceros y servicios externos",

        question: "Una empresa de limpieza propone enviar a un subcontratista no evaluado para cubrir una baja durante el servicio. Asegura que mantiene el mismo precio. ¿Qué hacer?",

        answers: [
            "Aceptar el cambio si la empresa principal conserva la responsabilidad contractual.",
            "Permitir un turno de prueba y revisar los requisitos al finalizar el servicio.",
            "Validar al subcontratista y sus requisitos antes de autorizar su intervención.",
            "Solicitar una factura separada y mantener las condiciones del contrato inicial."
        ],

        correct: 2,

        explanations: [
            "La responsabilidad contractual no sustituye la evaluación del tercero.",
            "La revisión posterior deja sin controlar el riesgo durante el turno.",
            "La evaluación previa permite comprobar requisitos y autorización.",
            "La factura separada no acredita capacidad ni controles de higiene."
        ]
    },

    // CASO PRÁCTICO 5

    {
        title: "Conflictos de interés",

        question: "Una responsable participa en la selección de un proveedor de alimentos cuyo gerente es su hermano. La oferta es la más barata. ¿Cómo debe actuar?",

        answers: [
            "Votar a favor si las puntuaciones técnicas justifican objetivamente la selección.",
            "Declarar el vínculo y apartarse de la decisión cuando proceda.",
            "Pedir a otro compañero que firme la evaluación que ella ha preparado.",
            "Informar del parentesco una vez adjudicado el contrato y archivar la oferta."
        ],

        correct: 1,

        explanations: [
            "El precio no elimina el conflicto de interés.",
            "La declaración previa y la abstención cuando proceda protegen la objetividad.",
            "Cambiar la firma no garantiza una evaluación independiente.",
            "La comunicación posterior no protege la decisión inicial."
        ]
    },

    // CASO PRÁCTICO 6

    {
        title: "Datos personales",

        question: "Un servicio externo necesita conocer los menús especiales de una reserva. El listado incluye nombres, teléfonos y alergias de todos los asistentes. ¿Cómo compartirlo?",

        answers: [
            "Enviar el listado completo cifrado al correo autorizado del proveedor.",
            "Compartir el listado íntegro mediante un enlace temporal de solo lectura.",
            "Pedir un compromiso de confidencialidad y remitir el archivo original.",
            "Facilitar solo los datos necesarios mediante un canal autorizado."
        ],

        correct: 3,

        explanations: [
            "El cifrado no justifica compartir datos innecesarios.",
            "Limitar el acceso temporal no elimina el exceso de información.",
            "La confidencialidad no sustituye la minimización.",
            "Se limita la información a la finalidad y se protege su comunicación."
        ]
    },

    // CASO PRÁCTICO 7

    {
        title: "Comunicación de incumplimientos",

        question: "Detectas que varios registros de temperatura se han completado retrospectivamente con valores idénticos. No sabes si se trata de un error o de una falsificación. ¿Qué hacer?",

        answers: [
            "Conservar los registros y comunicar los hechos por el canal habilitado.",
            "Pedir al responsable que rehaga los registros antes de comunicar la incidencia.",
            "Consultar a todos los turnos para determinar quién introdujo los valores.",
            "Esperar a la siguiente inspección para confirmar si existe un incumplimiento."
        ],

        correct: 0,

        explanations: [
            "Permite preservar evidencias y escalar una sospecha de buena fe.",
            "Rehacer registros puede alterar evidencias relevantes.",
            "Investigar por cuenta propia puede comprometer la confidencialidad.",
            "No es necesario esperar a una inspección para comunicar los hechos."
        ]
    },

    // CASO PRÁCTICO 8

    {
        title: "Checklist de restauración",

        question: "Antes de un servicio, se detecta que un lote no tiene trazabilidad verificable. La factura es correcta y el proveedor está homologado. ¿Qué decisión es adecuada?",

        answers: [
            "Utilizar el lote si la inspección visual y la temperatura son satisfactorias.",
            "Servir el producto y solicitar la documentación al proveedor durante el turno.",
            "Separar el lote, registrar la incidencia y verificar su trazabilidad antes de usarlo.",
            "Aceptar el lote si el proveedor confirma por escrito su origen habitual."
        ],

        correct: 2,

        explanations: [
            "La inspección visual no sustituye la trazabilidad.",
            "Servir antes de verificar impide controlar el riesgo de forma preventiva.",
            "La separación y verificación previa permiten gestionar la desviación.",
            "Una confirmación genérica no acredita la trazabilidad del lote."
        ]
    }

];


// VARIABLES DEL JUEGO

let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let answered = false;
let results = [];

const letters = ["A", "B", "C", "D"];


// ELEMENTOS DE LA WEB

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const caseNumber = document.getElementById("case-number");
const caseTitle = document.getElementById("case-title");
const questionText = document.getElementById("question");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const scoreText = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");


// COMENZAR EL RETO

function startGame() {

    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    answered = false;
    results = [];

    scoreText.textContent = "0 puntos";

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();

}


// MOSTRAR CADA CASO PRÁCTICO

function showQuestion() {

    answered = false;

    const current = questions[currentQuestion];

    caseNumber.textContent =
        `CASO ${currentQuestion + 1} DE ${questions.length}`;

    caseTitle.textContent = current.title;

    questionText.textContent = current.question;

    progressBar.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    answersContainer.innerHTML = "";
    feedback.innerHTML = "";

    feedback.classList.add("hidden");
    nextBtn.classList.add("hidden");

    current.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        const letter = document.createElement("span");

        letter.className = "letter";
        letter.textContent = letters[index];

        const text = document.createElement("span");

        text.textContent = answer;

        button.appendChild(letter);
        button.appendChild(text);

        button.addEventListener("click", () => {

            selectAnswer(index);

        });

        answersContainer.appendChild(button);

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// COMPROBAR LA RESPUESTA

function selectAnswer(selectedIndex) {

    if (answered) {
        return;
    }

    answered = true;

    const current = questions[currentQuestion];

    const isCorrect = selectedIndex === current.correct;

    const buttons =
        answersContainer.querySelectorAll(".answer-btn");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === current.correct) {

            button.classList.add("correct");

        }

        if (index === selectedIndex && !isCorrect) {

            button.classList.add("incorrect");

        }

    });

    if (isCorrect) {

        score += 100;
        correctAnswers++;

    }

    results.push({
        title: current.title,
        correct: isCorrect,
        selected: selectedIndex,
        solution: current.correct
    });

    scoreText.textContent = `${score} puntos`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    showFeedback(isCorrect);

    if (currentQuestion === questions.length - 1) {

        nextBtn.textContent = "VER RESULTADO FINAL →";

    } else {

        nextBtn.textContent = "SIGUIENTE CASO →";

    }

    nextBtn.classList.remove("hidden");

    feedback.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// MOSTRAR LA RESOLUCIÓN

function showFeedback(isCorrect) {

    const current = questions[currentQuestion];

    feedback.innerHTML = "";

    const heading = document.createElement("h3");

    if (isCorrect) {

        heading.textContent = "✓ ¡Respuesta correcta! +100 puntos";

        heading.className = "success-text";

    } else {

        heading.textContent = "✗ Respuesta incorrecta";

        heading.className = "error-text";

    }

    feedback.appendChild(heading);

    const solution = document.createElement("p");

    solution.textContent =
        `La respuesta correcta es la opción ${letters[current.correct]}.`;

    feedback.appendChild(solution);

    current.explanations.forEach((explanation, index) => {

        const item = document.createElement("div");

        item.className = "feedback-item";

        const correctOption = index === current.correct;

        if (correctOption) {

            item.classList.add("correct-explanation");

        }

        const label = document.createElement("strong");

        label.className = correctOption
            ? "success-text"
            : "error-text";

        label.textContent =
            `${letters[index]}. ${correctOption ? "CORRECTA" : "INCORRECTA"} — `;

        item.appendChild(label);

        item.appendChild(
            document.createTextNode(explanation)
        );

        feedback.appendChild(item);

    });

    feedback.classList.remove("hidden");

}


// PASAR AL SIGUIENTE CASO

function nextQuestion() {

    if (!answered) {

        return;

    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showResults();

    }

}


// MOSTRAR RESULTADO FINAL

function showResults() {

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const percentage = Math.round(
        (correctAnswers / questions.length) * 100
    );

    document.getElementById("final-score").textContent =
        `${score} / ${questions.length * 100} puntos`;

    document.getElementById("final-correct").textContent =
        `Has acertado ${correctAnswers} de ${questions.length} casos prácticos (${percentage}%).`;

    let message = "";

    if (percentage === 100) {

        message = "¡Excelente! Eres un referente en Compliance.";

    } else if (percentage >= 75) {

        message = "¡Muy buen trabajo! Demuestras un alto conocimiento de Compliance.";

    } else if (percentage >= 50) {

        message = "Buen trabajo. Todavía hay aspectos que puedes reforzar.";

    } else {

        message = "Sigue aprendiendo y reforzando tus conocimientos de Compliance.";

    }

    document.getElementById("result-message").textContent =
        message;

    const summary =
        document.getElementById("result-summary");

    summary.innerHTML = "";

    const title = document.createElement("h2");

    title.textContent = "Resumen de resultados";

    summary.appendChild(title);

    results.forEach((result, index) => {

        const item = document.createElement("div");

        item.className = "summary-item";

        const name = document.createElement("span");

        name.textContent =
            `${index + 1}. ${result.title}`;

        const status = document.createElement("strong");

        if (result.correct) {

            status.textContent = "✓ Correcta";

            status.className = "success-text";

        } else {

            status.textContent =
                `✗ Correcta: ${letters[result.solution]}`;

            status.className = "error-text";

        }

        item.appendChild(name);

        item.appendChild(status);

        summary.appendChild(item);

    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// BOTONES PRINCIPALES

startBtn.addEventListener("click", startGame);

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", () => {

    resultScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// app.js

import { tests } from './test-data/manifest.js';

// --- Firebase Configuration ---
// YOU ONLY NEED TO UPDATE THESE PLACEHOLDER VALUES
const firebaseConfig = {
    apiKey: "AIzaSyBKChtT94kFjUHJ72f0W1Imy-3UI2-u9-o",
    authDomain: "ielts-reading-9df60.firebaseapp.com",
    projectId: "ielts-reading-9df60",
    storageBucket: "ielts-reading-9df60.firebasestorage.app",
    messagingSenderId: "954596201654",
    appId: "1:954596201654:web:bf8628c2a269788f7a4217",
};

// Ensure Firebase is initialized only once
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();

// --- Application State ---
let currentTest = null;
let timer = 3600; // 60 minutes in seconds
let timerInterval;
let isTestLoaded = false;
let studentInfo = {};

// --- DOM Elements ---
const welcomePage = document.getElementById('welcome-page');
const app = document.getElementById('app');
const resultsPage = document.getElementById('results-page');
const testSelector = document.getElementById('testSelector');
const startButton = document.getElementById('startButton');
const timerDisplay = document.getElementById('timer');
const submitBtn = document.getElementById('submitBtn');
const sectionNav = document.getElementById('section-nav');
const articleContent = document.getElementById('article-content');
const questionsContent = document.getElementById('questions-content');
const questionNav = document.getElementById('question-nav');
const correctCountSpan = document.getElementById('correct-count');
const reviewAnswersDiv = document.getElementById('review-answers');

// --- Event Listeners ---
startButton.addEventListener('click', startTest);
submitBtn.addEventListener('click', submitTest);
sectionNav.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        switchSection(e.target.dataset.section);
    }
});
questionsContent.addEventListener('input', updateQuestionNav);

// Event listener for highlighting text
articleContent.addEventListener('mouseup', handleHighlight);
// Event listener to remove highlight on click
articleContent.addEventListener('click', (e) => {
    // Check if the clicked element is a highlighted span
    if (e.target.classList.contains('highlight')) {
        const highlightedSpan = e.target;
        const parent = highlightedSpan.parentNode;
        // Move all children of the span back to the parent
        while (highlightedSpan.firstChild) {
            parent.insertBefore(highlightedSpan.firstChild, highlightedSpan);
        }
        // Remove the empty span
        parent.removeChild(highlightedSpan);
    }
});

// --- Functions ---
function populateTestSelector() {
    const defaultOption = document.createElement('option');
    defaultOption.text = "Select a Test";
    defaultOption.value = "";
    testSelector.appendChild(defaultOption);

    tests.forEach(test => {
        const option = document.createElement('option');
        option.value = test.id;
        option.textContent = test.name;
        testSelector.appendChild(option);
    });
}

function startTest() {
    studentInfo = {
        studentId: document.getElementById('studentId').value,
        firstName: document.getElementById('firstName').value,
        surname: document.getElementById('surname').value,
        campus: document.getElementById('campus').value,
    };
    const selectedTestId = testSelector.value;

    if (!studentInfo.studentId || !studentInfo.firstName || !studentInfo.surname || !studentInfo.campus || !selectedTestId) {
        // Using an alert is generally not recommended, but for a simple app like this it's fine.
        // For a more complex app, a custom modal would be better.
        alert('Please fill in all fields and select a test.');
        return;
    }

    currentTest = tests.find(test => test.id === selectedTestId);
    if (!currentTest) return;
    
    welcomePage.style.display = 'none';
    app.style.display = 'block';

    renderTest(currentTest.data);
    startTimer();
    isTestLoaded = true;
}

function startTimer() {
    timerInterval = setInterval(() => {
        timer--;
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        timerDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

        if (timer <= 0) {
            clearInterval(timerInterval);
            submitTest();
        }
    }, 1000);
}

function renderTest(testData) {
    articleContent.innerHTML = '';
    questionsContent.innerHTML = '';
    questionNav.innerHTML = '';
    let questionIndex = 1;

    // Render all passages at once, hiding sections 2 and 3
    for (let i = 1; i <= 3; i++) {
        const passageDiv = document.createElement('div');
        passageDiv.classList.add('article-text');
        passageDiv.dataset.section = i;
        passageDiv.innerHTML = testData.passages[`section${i}`];
        if (i > 1) {
            passageDiv.style.display = 'none';
        }
        articleContent.appendChild(passageDiv);
    }

    // Render all questions at once, grouped by section
    for (let i = 1; i <= 3; i++) {
        const sectionQuestionsContainer = document.createElement('div');
        sectionQuestionsContainer.dataset.section = i;
        sectionQuestionsContainer.classList.add('questions-section');

        const sectionQuestions = testData.questions.filter(q => q.section === i);
        let questionsHTML = '';

        sectionQuestions.forEach(q => {
            if (q.type !== 'instruction') {
                q.id = questionIndex++;
            }
            
            if (q.type === 'instruction') {
                questionsHTML += `<div class="question" data-section="${q.section}"><h4>${q.text}</h4></div>`;
                return;
            }

            questionsHTML += `<div class="question" id="q-${q.id}" data-section="${q.section}"><h4>${q.id}. ${q.text}</h4>`;
            
            switch(q.type) {
                case 'multiple_choice':
                case 'true_false_not_given':
                case 'matching_headings':
                    const options = q.type === 'true_false_not_given' ? ['True', 'False', 'Not Given'] : q.options;
                    options.forEach(opt => {
                        questionsHTML += `<input type="radio" name="q${q.id}" value="${opt}"> ${opt}<br>`;
                    });
                    break;
                case 'matching_information':
                    questionsHTML += `<select name="q${q.id}">`;
                    questionsHTML += `<option value="">Select an option</option>`;
                    q.options.forEach(opt => {
                        questionsHTML += `<option value="${opt}">${opt}</option>`;
                    });
                    questionsHTML += `</select>`;
                    break;
                case 'short_answer':
                case 'sentence_completion':
                case 'summary_completion':
                case 'flowchart_completion':
                case 'diagram_completion':
                    questionsHTML += `<input type="text" name="q${q.id}" placeholder="Your answer" class="text-answer">`;
                    break;
                case 'table_completion':
                    questionsHTML += `<table style="width:100%; border-collapse: collapse; margin-bottom: 10px;"><thead><tr>`;
                    q.headers.forEach(header => {
                        questionsHTML += `<th style="border: 1px solid #ccc; padding: 8px; text-align: left;">${header}</th>`;
                    });
                    questionsHTML += `</tr></thead><tbody><tr>`;
                    q.cells.forEach(cell => {
                        questionsHTML += `<td style="border: 1px solid #ccc; padding: 8px;">`;
                        if (cell.type === 'input') {
                            questionsHTML += `<input type="text" name="q${q.id}-${cell.id}" placeholder="Your answer" class="text-answer">`;
                        } else {
                            questionsHTML += cell.text;
                        }
                        questionsHTML += `</td>`;
                    });
                    questionsHTML += `</tr></tbody></table>`;
                    break;
            }
            questionsHTML += '</div>';
            
            if (q.id) {
                questionNav.innerHTML += `<button data-id="${q.id}" class="jump-btn">${q.id}</button>`;
            }
        });
        sectionQuestionsContainer.innerHTML = questionsHTML;
        if (i > 1) {
            sectionQuestionsContainer.style.display = 'none';
        }
        questionsContent.appendChild(sectionQuestionsContainer);
    }
    document.querySelector(`[data-section="1"]`).classList.add('active');
}

function switchSection(sectionNumber) {
    // Deactivate all section buttons
    document.querySelectorAll('.test-sections button').forEach(btn => btn.classList.remove('active'));
    // Activate the selected section button
    document.querySelector(`.test-sections button[data-section="${sectionNumber}"]`).classList.add('active');
    
    // Hide all article passages and question sections
    document.querySelectorAll('.article-text, .questions-section').forEach(el => {
        el.style.display = 'none';
    });

    // Show the selected article passage and question section
    document.querySelector(`.article-text[data-section="${sectionNumber}"]`).style.display = 'block';
    document.querySelector(`.questions-section[data-section="${sectionNumber}"]`).style.display = 'block';

    window.scrollTo(0, 0);
}

function handleHighlight(event) {
    const selection = window.getSelection();
    if (selection.toString().length > 0) {
        const range = selection.getRangeAt(0);
        const span = document.createElement('span');
        span.classList.add('highlight');
        try {
            range.surroundContents(span);
        } catch(e) {
            // Handle cases where the selection spans multiple elements
            console.error("Highlighting failed, likely due to a split element.", e);
        }
    }
}

function updateQuestionNav(event) {
    const input = event.target;
    let questionId = input.name.split('-')[0];
    questionId = questionId.replace('q', '');
    const questionButton = document.querySelector(`.jump-btn[data-id="${questionId}"]`);
    
    let isAnswered = false;
    if (input.type === 'radio') {
        if (input.checked) isAnswered = true;
    } else if (input.type === 'text') {
        if (input.name.includes('-')) {
            const tableInputs = document.querySelectorAll(`input[name^="q${questionId}-"]`);
            isAnswered = Array.from(tableInputs).every(inp => inp.value.trim() !== '');
        } else {
            isAnswered = input.value.trim() !== '';
        }
    } else if (input.tagName === 'SELECT') {
        if (input.value !== '') isAnswered = true;
    }
    
    if (questionButton) {
        if (isAnswered) {
            questionButton.classList.add('answered');
        } else {
            questionButton.classList.remove('answered');
        }
    }
}

function submitTest() {
    if (!isTestLoaded) return;
    clearInterval(timerInterval);
    app.style.display = 'none';
    resultsPage.style.display = 'block';
    
    let correctCount = 0;
    let resultsHTML = '';
    
    const studentAnswers = {};
    document.querySelectorAll('.question input, .question select').forEach(input => {
        if (input.type === 'radio' && !input.checked) {
            return;
        }
        if (input.name.includes('-')) {
            if (!studentAnswers[input.name.split('-')[0]]) {
                studentAnswers[input.name.split('-')[0]] = {};
            }
            studentAnswers[input.name.split('-')[0]][input.name.split('-')[1]] = input.value;
        } else {
            studentAnswers[input.name] = input.value;
        }
    });

    currentTest.data.questions.forEach(q => {
        if (q.type === 'instruction') return;
        
        let isCorrect = false;
        let userAnswer = 'No Answer';
        let correctAnswer = q.correct_answer;

        if (q.type === 'table_completion') {
            let allCellsCorrect = true;
            q.cells.forEach(cell => {
                if (cell.type === 'input') {
                    const inputName = `q${q.id}-${cell.id}`;
                    const cellUserAnswer = studentAnswers[`q${q.id}`][cell.id] ? studentAnswers[`q${q.id}`][cell.id].trim().toLowerCase() : '';
                    const cellCorrectAnswer = cell.correct_answer.trim().toLowerCase();
                    if (cellUserAnswer !== cellCorrectAnswer) {
                        allCellsCorrect = false;
                    }
                    resultsHTML += `
                        <div class="result-item ${cellUserAnswer === cellCorrectAnswer ? 'correct' : 'incorrect'}">
                            <strong>Question ${q.id}:</strong> (Part ${cell.id})<br>
                            Your Answer: <strong>${cellUserAnswer || 'No Answer'}</strong><br>
                            Correct Answer: <strong>${cell.correct_answer}</strong>
                        </div>
                    `;
                }
            });
            if (allCellsCorrect) {
                isCorrect = true;
                correctCount++;
            }
        } else {
            userAnswer = studentAnswers[`q${q.id}`] ? studentAnswers[`q${q.id}`].trim().toLowerCase() : '';
            correctAnswer = q.correct_answer ? q.correct_answer.trim().toLowerCase() : null;
            isCorrect = (userAnswer === correctAnswer);

            if (isCorrect) correctCount++;
            
            resultsHTML += `
                <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                    <strong>Question ${q.id}:</strong> ${q.text}<br>
                    Your Answer: <strong>${userAnswer || 'No Answer'}</strong><br>
                    Correct Answer: <strong>${q.correct_answer || 'N/A'}</strong>
                </div>
            `;
        }
    });

    correctCountSpan.textContent = correctCount;
    reviewAnswersDiv.innerHTML = resultsHTML;

    // Save score to Firebase
    saveScoreToFirebase(correctCount);
}

function saveScoreToFirebase(score) {
    const studentData = {
        studentId: document.getElementById('studentId').value,
        firstName: document.getElementById('firstName').value,
        surname: document.getElementById('surname').value,
        campus: document.getElementById('campus').value,
        score: score,
        timestamp: new Date()
    };

    db.collection("ielts_scores").add(studentData)
        .then(() => {
            document.querySelector('.firebase-status').textContent = "Score saved successfully!";
        })
        .catch((error) => {
            document.querySelector('.firebase-status').textContent = `Error saving score: ${error.message}`;
        });
}

// --- Initial Load ---
document.addEventListener('DOMContentLoaded', () => {
    populateTestSelector();
});

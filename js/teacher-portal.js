// teacher-portal.js

// --- Portal Password (For demonstration only - not secure) ---
const portalPassword = "mysecretpassword";

// --- DOM Elements ---
const welcomePage = document.getElementById('welcome-page');
const teacherPortal = document.getElementById('teacher-portal');
const showTeacherPortalBtn = document.getElementById('showTeacherPortalBtn');
const showWelcomePageBtn = document.getElementById('showWelcomePageBtn');
const portalLoginBtn = document.getElementById('portalLoginBtn');
const portalPasswordInput = document.getElementById('portalPassword');
const teacherResultsTableBody = document.querySelector('#teacher-results-table tbody');
const portalStatus = document.querySelector('.portal-status');

// --- Event Listeners ---
showTeacherPortalBtn.addEventListener('click', () => {
    welcomePage.style.display = 'none';
    teacherPortal.style.display = 'block';
});

showWelcomePageBtn.addEventListener('click', () => {
    teacherPortal.style.display = 'none';
    welcomePage.style.display = 'block';
});

portalLoginBtn.addEventListener('click', () => {
    if (portalPasswordInput.value === portalPassword) {
        portalStatus.textContent = "Login successful. Loading results...";
        document.getElementById('password-form').style.display = 'none';
        document.getElementById('teacher-results-container').style.display = 'block';
        getScoresFromFirestore();
    } else {
        portalStatus.textContent = "Incorrect password. Please try again.";
    }
});

// --- Function to fetch and display scores ---
async function getScoresFromFirestore() {
    teacherResultsTableBody.innerHTML = ''; // Clear old results

    try {
        const scoresRef = firebase.firestore().collection('ielts_scores');
        const snapshot = await scoresRef.orderBy('timestamp', 'desc').get();
        
        if (snapshot.empty) {
            portalStatus.textContent = "No results found.";
            return;
        }
        
        snapshot.forEach(doc => {
            const data = doc.data();
            const date = data.timestamp ? data.timestamp.toDate().toLocaleString() : 'N/A';
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${data.studentId || 'N/A'}</td>
                <td>${data.firstName || 'N/A'}</td>
                <td>${data.surname || 'N/A'}</td>
                <td>${data.campus || 'N/A'}</td>
                <td>${data.score}/40</td>
                <td>${date}</td>
            `;
            teacherResultsTableBody.appendChild(row);
        });
        portalStatus.textContent = `Displaying ${snapshot.size} results.`;
    } catch (error) {
        console.error("Error getting documents: ", error);
        portalStatus.textContent = "Failed to load results.";
    }
}
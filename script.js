// Sidebar navigation
function showSection(id) {
    let sections = document.querySelectorAll('.section');
    sections.forEach(sec => sec.classList.remove('active'));
    let tabs = document.querySelectorAll('.sidebar ul li');
    tabs.forEach(tab => tab.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    event.target.classList.add('active');
}

let currentKey = "";

// Allowed characters for OTP
const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz "; // add digits or punctuation if needed
const charLen = chars.length;

// Generate random key of same length as message
function generateRandomKey(message) {
    let key = "";
    for (let i = 0; i < message.length; i++) {
        key += chars.charAt(Math.floor(Math.random() * charLen));
    }
    return key;
}

// Encrypt
function encrypt() {
    let message = document.getElementById("message").value;
    if (!message) { alert("Enter a message"); return; }

    currentKey = generateRandomKey(message);
    let cipher = "";

    for (let i = 0; i < message.length; i++) {
        let mIndex = chars.indexOf(message[i]);
        let kIndex = chars.indexOf(currentKey[i]);
        if (mIndex === -1) { // leave unknown chars as-is
            cipher += message[i];
        } else {
            cipher += chars[(mIndex + kIndex) % charLen];
        }
    }

    document.getElementById("usedKey").textContent = currentKey;
    document.getElementById("cipher").textContent = cipher;
    document.getElementById("decrypted").textContent = "";
}

// Decrypt
function decrypt() {
    let cipher = document.getElementById("cipher").textContent;
    if (!cipher) { alert("Encrypt first"); return; }
    if (!currentKey) { alert("No key found!"); return; }

    let decrypted = "";

    for (let i = 0; i < cipher.length; i++) {
        let cIndex = chars.indexOf(cipher[i]);
        let kIndex = chars.indexOf(currentKey[i]);
        if (cIndex === -1) {
            decrypted += cipher[i];
        } else {
            decrypted += chars[(cIndex - kIndex + charLen) % charLen];
        }
    }

    document.getElementById("decrypted").textContent = decrypted;
}

// Feedback
function submitFeedback() {
    const feedback = document.getElementById('feedbackText').value;
    if(feedback.trim() !== "") {
        alert("Feedback submitted. Thank you!");
        document.getElementById('feedbackText').value = "";
    } else {
        alert("Please enter feedback before submitting.");
    }
}

// ⭐ Rating popup logic
let selectedRating = 0;
function openRating() {
    document.getElementById("ratingPopup").style.display = "flex";
}
function setRating(num) {
    selectedRating = num;
    let stars = document.querySelectorAll("#ratingPopup span");
    stars.forEach((s, i) => {
        s.style.color = (i < num) ? "gold" : "gray";
    });
}
function submitRating() {
    if (selectedRating === 0) {
        alert("Please select a rating before submitting!");
        return;
    }
    document.getElementById("ratingPopup").style.display = "none";
    alert("Thank you for rating " + selectedRating + " star(s)!");
}

// 🐞 Bug report logic
function openBugReport() {
    document.getElementById("bugPopup").style.display = "flex";
}
function submitBug() {
    const bug = document.getElementById('bugText').value.trim();
    if (bug === "") {
        alert("Please describe the bug before submitting.");
        return;
    }
    document.getElementById("bugPopup").style.display = "none";
    document.getElementById("bugText").value = "";
    alert("Bug submitted successfully! Thank you for your report.");
}

// Default show Aim
showSection('aim');

// 🧮 Quiz logic
function submitQuiz() {
    let score = 0;
    const answers = {
        q1: "b",
        q2: "b",
        q3: "c",
        q4: "b",
        q5: "c"
    };

    for (let q in answers) {
        let selected = document.querySelector(`input[name="${q}"]:checked`);
        if (selected && selected.value === answers[q]) {
            score++;
        }
    }

    const result = document.getElementById("quizResult");
    if (score === 5) {
        result.textContent = `🎉 Congratulations! You scored ${score}/5!`;
        result.style.color = "green";
    } else {
        result.textContent = `You scored ${score}/5. Try again!`;
        result.style.color = "blue";
    }
}

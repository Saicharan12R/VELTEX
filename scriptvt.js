// Attendance Calculation
function calculateAttendance() {
    const total = parseInt(document.getElementById("totalClasses").value);
    const attended = parseInt(document.getElementById("attendedClasses").value);
    if (isNaN(total) || isNaN(attended) || total <= 0 || attended < 0 || attended > total) {
        alert("Please enter valid numbers");
        return;
    }
    const percent = ((attended / total) * 100).toFixed(2);
    document.getElementById("attendanceResult").innerText = `Attendance: ${percent}%`;
}

// GPA Calculation
function generateGPATable() {
    const num = parseInt(document.getElementById("numSubjects").value);
    const container = document.getElementById("gpaContainer");
    container.innerHTML = "";
    if (isNaN(num) || num <= 0) return;

    for (let i = 1; i <= num; i++) {
        const div = document.createElement("div");
        div.innerHTML = `
            Subject ${i}: 
            <select class="credit">
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3" selected>3</option>
                <option value="4">4</option>
            </select>
            <select class="grade">
                <option value="10">S</option>
                <option value="9">A</option>
                <option value="8">B</option>
                <option value="7">C</option>
                <option value="6">D</option>
                <option value="0">F</option>
            </select>
        `;
        container.appendChild(div);
    }
}

function calculateGPA() {
    const credits = Array.from(document.querySelectorAll(".credit")).map(c => parseInt(c.value));
    const grades = Array.from(document.querySelectorAll(".grade")).map(g => parseInt(g.value));
    let totalCredits = 0, totalPoints = 0;
    for (let i = 0; i < credits.length; i++) {
        totalCredits += credits[i];
        totalPoints += credits[i] * grades[i];
    }
    const gpa = (totalPoints / totalCredits).toFixed(2);
    document.getElementById("gpaResult").innerText = `GPA: ${gpa}`;
}

// Papers and Timetable storage using localStorage
function saveFile(key, fileInput, listId) {
    const file = fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function() {
        let files = JSON.parse(localStorage.getItem(key) || "[]");
        files.push({name: file.name, data: reader.result});
        localStorage.setItem(key, JSON.stringify(files));
        displayFiles(key, listId);
    };
    reader.readAsDataURL(file);
}

function displayFiles(key, listId) {
    const list = document.getElementById(listId);
    const files = JSON.parse(localStorage.getItem(key) || "[]");
    list.innerHTML = "";
    files.forEach((f, i) => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="${f.data}" target="_blank">${f.name}</a>`;
        list.appendChild(li);
    });
}

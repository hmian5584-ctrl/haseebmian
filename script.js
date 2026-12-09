// ===== Task 1: Connect JavaScript to an HTML Page =====
console.log("JavaScript is connected");

const statusPara = document.getElementById("status");
const changeButton = document.getElementById("changeButton");

changeButton.addEventListener("click", function () {
  statusPara.textContent = "Button clicked successfully";
});

// ===== Task 2: Variables and Operators =====
console.log("----- Task 2 -----");
const studentName = "Sara";
let marks = 72;
const bonusMarks = 5;

console.log("Student name:", studentName);
console.log("Marks:", marks);

marks = marks + bonusMarks;
console.log("Updated marks:", marks);

console.log("Type of studentName:", typeof studentName);
console.log("Type of marks:", typeof marks);

console.log("Updated marks >= 50:", marks >= 50);

// ===== Task 3: Grade Checker Using Conditions =====
console.log("----- Task 3 -----");
function getGrade(m) {
  if (m >= 80) {
    return "A";
  } else if (m >= 70) {
    return "B";
  } else if (m >= 60) {
    return "C";
  } else if (m >= 50) {
    return "D";
  } else {
    return "F";
  }
}

const testMarks = [85, 65, 40];
for (let i = 0; i < testMarks.length; i++) {
  console.log("Marks " + testMarks[i] + " -> Grade " + getGrade(testMarks[i]));
}

// ===== Task 4: Function for PASS or FAIL =====
console.log("----- Task 4 -----");
function checkResult(marks) {
  if (marks >= 50) {
    return "PASS";
  } else {
    return "FAIL";
  }
}

console.log("checkResult(75):", checkResult(75));
console.log("checkResult(35):", checkResult(35));

// ===== Task 5: Array and For Loop =====
console.log("----- Task 5 -----");
const marksArray = [62, 75, 81, 49, 90];

console.log("First value:", marksArray[0]);
console.log("Third value:", marksArray[2]);

for (let i = 0; i < marksArray.length; i++) {
  console.log("Mark " + (i + 1) + ":", marksArray[i]);
}

// ===== Task 6: Student Information Object and JSON =====
console.log("----- Task 6 -----");
const student = {
  name: "Sara",
  rollNumber: "CS-101",
  marks: 77
};

console.log("Name:", student.name);
console.log("Marks:", student.marks);

const jsonText = JSON.stringify(student);
console.log("JSON text:", jsonText);

const parsedStudent = JSON.parse(jsonText);
console.log("Roll number:", parsedStudent.rollNumber);

// ===== Task 7: Simple Marks Calculator =====
const addButton = document.getElementById("addButton");

addButton.addEventListener("click", function () {
  const first = Number(document.getElementById("firstMarks").value);
  const second = Number(document.getElementById("secondMarks").value);
  const total = first + second;
  document.getElementById("total").textContent = "Total: " + total;
});

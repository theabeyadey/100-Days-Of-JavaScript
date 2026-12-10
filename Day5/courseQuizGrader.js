const prompt = require("prompt-sync")();

let studentsNumber = Number(prompt("Enter number of students: "));
let quizzesNumber = Number(prompt("Enter number of quizzes: "));

let quizzesScore = [];
let studentAverage = [];
let quizAverages = [];

for (let studentCount = 0; studentCount < studentsNumber; studentCount++) {
    console.log("-------------- Student " + (studentCount + 1) + " -------------- ");
    
    let studentTotal = 0;
    quizzesScore[studentCount] = [];

    for (let quizCount = 0; quizCount < quizzesNumber; quizCount++) {
        let quizScore = Number(prompt("Enter quiz " + (quizCount + 1) + " score: "));

        while (quizScore < 0 || quizScore > 100 || isNaN(quizScore)) {
            quizScore = Number(prompt("Enter a valid quiz score (0-100): "));
        }
        
        quizzesScore[studentCount][quizCount] = quizScore;
        studentTotal += quizScore;
    }
    studentAverage[studentCount] = studentTotal / quizzesNumber;
}


for (let quizCount = 0; quizCount < quizzesNumber; quizCount++) {
    let eachQuizTotal = 0;
    
    for (let studentCount = 0; studentCount < studentsNumber; studentCount++) {
        eachQuizTotal += quizzesScore[studentCount][quizCount];
    }
    quizAverages[quizCount] = eachQuizTotal / studentsNumber;
}


let maximumQuizAverage = quizAverages[0];
let bestQuizNumber = 1;

for (let index = 0; index < quizzesNumber; index++) {
    if (quizAverages[index] > maximumQuizAverage) {
        maximumQuizAverage = quizAverages[index];
        bestQuizNumber = index + 1;
    }
}


console.log("\n=============== QUIZ GRADE REPORT ===============");

let title = "STUDENT\t\t";
for (let quizCount = 0; quizCount < quizzesNumber; quizCount++) {
    title += "QZ" + (quizCount + 1) + "\t";
}
title += "AVG";
console.log(title);
console.log("---------------------------------------------");

for (let studentCount = 0; studentCount < studentsNumber; studentCount++) {
    let row = "Student " + (studentCount + 1) + "\t";
    
    for (let quizCount = 0; quizCount < quizzesNumber; quizCount++) {
        row += quizzesScore[studentCount][quizCount] + "\t";
    }
    
    row += studentAverage[studentCount].toFixed(2);
    console.log(row);
}

console.log("---------------------------------------------");

let quizAvgLine = "Quiz averages:\t";
for (let quizCount = 0; quizCount < quizzesNumber; quizCount++) {
    quizAvgLine += "QZ" + (quizCount + 1) + ": " + quizAverages[quizCount].toFixed(2) + "  ";
}
console.log(quizAvgLine);

console.log("Best quiz: Quiz " + bestQuizNumber + " (avg " + maximumQuizAverage.toFixed(2) + ")");

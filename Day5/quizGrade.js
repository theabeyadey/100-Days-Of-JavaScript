const prompt = require("prompt-sync")();

let numberOfStudent = Number(prompt("Enter number of students: "));
let numberOfQuizzes = Number(prompt("Enter number of quizzes: "));

let quizScores = [];
let studentAverages = [];
let quizAverages = [];


for (let studentCount = 0; studentCount <= numberOfStudent - 1; studentCount++) {
    console.log("----------- Student " + (studentCount + 1) + " ------------");
    quizScores[studentCount] = [];
    let totalStudentScore = 0;

    for (let quizCount = 0; quizCount <= numberOfQuizzes - 1; quizCount++) {
    let quizScore = Number(prompt("Score for Quiz " + (quizCount + 1) + ": "));
    
        while (quizScore < 0 || quizScore > 100) {
        quizScore = Number(prompt("Enter a correct quiz score (0-100): "));
        }
    
    quizScores[studentCount][quizCount] = quizScore;
    totalStudentScore += quizScore;
    }
  
    studentAverages[studentCount] = totalStudentScore / numberOfQuizzes;
}


for (let quizCount = 0; quizCount <= numberOfQuizzes - 1; quizCount++) {
    let totalEachQuiz = 0;
  
    for (let studentCount = 0; studentCount <= numberOfStudent - 1; studentCount++) {
        totalEachQuiz += quizScores[studentCount][quizCount];
  }
  
    quizAverages[quizCount] = totalEachQuiz / numberOfStudent;
}


let maximumQuizAverage = quizAverages[0];
let bestQuizNumber = 1;

for (let index = 0; index <= numberOfQuizzes - 1; index++) {
    if (quizAverages[index] > maximumQuizAverage) {
        maximumQuizAverage = quizAverages[index];
        bestQuizNumber = index + 1;
    }
}


console.log("============ QUIZ GRADE REPORT ============");

let header = "STUDENT\t\t";
for (let quizCount = 0; quizCount <= numberOfQuizzes - 1; quizCount++) {
  header += "QZ" + (quizCount + 1) + "\t";
}
header += "AVG";
console.log(header);
console.log("---------------------------------------------");

for (let studentCount = 0; studentCount <= numberOfStudent - 1; studentCount++) {
  let row = "Student " + (studentCount + 1) + "\t";
  
  for (let quizCount = 0; quizCount <= numberOfQuizzes - 1; quizCount++) {
    row += quizScores[studentCount][quizCount] + "\t";
  }
  
  row += studentAverages[studentCount];
  console.log(row);
}

console.log("---------------------------------------------");

let quizAvgLine = "Quiz averages:\t";
for (let quizCount = 0; quizCount <= numberOfQuizzes - 1; quizCount++) {
  quizAvgLine += "QZ" + (quizCount + 1) + ": " + quizAverages[quizCount] + "  ";
}
console.log(quizAvgLine);

console.log("Best quiz: Quiz " + bestQuizNumber + " (avg " + maximumQuizAverage + ")");

// app.js  ← the main file

const { calculateAverage, getGrade } = require('./modules/calculator.js');
const { printReport } = require('./modules/reporter.js');

const student = {
    name: "Anjali Sharma",
    marks: [88, 92, 75, 96, 84]
};

const average = calculateAverage(student.marks);
const grade = getGrade(average);

printReport(student.name, student.marks, average, grade);
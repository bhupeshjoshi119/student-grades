
// modules/reporter.js

function printReport(studentName, marks, average, grade) {
    console.log("================================");
    console.log(`  Student: ${studentName}`);
    console.log(`  Marks:   ${marks.join(', ')}`);
    console.log(`  Average: ${average.toFixed(2)}`);
    console.log(`  Grade:   ${grade}`);
    console.log("================================");
}

module.exports = { printReport };
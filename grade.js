
const students = [
  { name: "Sara", scores: [90, 85, 80] },
  { name: "Ali", scores: [70, 75, 80] },
  { name: "Mona", scores: [95, 90, 100] },
  { name: "Omar", scores: [60, 65, 70] },
  { name: "Laila", scores: [50, 55, 45] }
];

const getAverage = (scores) => {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
};

const getGrade = (average) => {
  if (average >= 90) return "A";
  if (average >= 80) return "B";
  if (average >= 70) return "C";
  if (average >= 60) return "D";
  return "F";
};


const getStudentSummary = (student) => {
  const average = getAverage(student.scores);
  const grade = getGrade(average);

  return `${student.name}: average ${average.toFixed(2)} (Grade: ${grade})`;
};


const summaries = students.map(getStudentSummary);

console.log(summaries);

const passedStudents = students.filter(
  (student) => getAverage(student.scores) >= 70
);

console.log(passedStudents);


students.forEach((student) => {
  console.log(getStudentSummary(student));
});
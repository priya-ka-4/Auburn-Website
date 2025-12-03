document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("c1").focus();

  document.getElementById("calcBtn").addEventListener("click", calculateGPA);
  document.getElementById("resetBtn").addEventListener("click", resetAll);
});

const gradePoints = {
  "A": 4.0, "A-": 3.7,
  "B+": 3.3, "B": 3.0, "B-": 2.7,
  "C+": 2.3, "C": 2.0, "C-": 1.7,
  "D+": 1.3, "D": 1.0,
  "F": 0.0
};

function calculateGPA() {
  let totalPts = 0;
  let totalHrs = 0;
  let valid = 0;

  for (let i = 1; i <= 5; i++) {
    let c = Number(document.getElementById(`c${i}`).value);
    let g = document.getElementById(`g${i}`).value.trim().toUpperCase();

    if (!c || !g) continue;
    if (!gradePoints[g]) continue;

    valid++;
    totalPts += gradePoints[g] * c;
    totalHrs += c;
  }

  if (valid < 2) {
    document.getElementById("avg").value = "Err";
    return;
  }

  document.getElementById("avg").value = (totalPts / totalHrs).toFixed(2);
}

function resetAll() {
  document.querySelectorAll("input").forEach(i => i.value = "");
  document.getElementById("c1").focus();
}

document.getElementById("ageForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const dobInput = document.getElementById("dob").value;
  const resultDiv = document.getElementById("result");

  if (!dobInput) {
    resultDiv.textContent = "⚠️ Please enter a valid date.";
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  if (dob > today) {
    resultDiv.textContent = "⚠️ Date of birth cannot be in the future.";
    return;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  const resultText = `🎉 You are ${years} years, ${months} months, and ${days} days old.`;
  resultDiv.innerHTML = resultText;
});

// Dark mode toggle
document.getElementById("toggleMode").addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");
  this.textContent = document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Share button
document.getElementById("shareBtn").addEventListener("click", function () {
  const result = document.getElementById("result").textContent;
  if (!result) {
    alert("❗Please calculate age first!");
    return;
  }

  navigator.clipboard.writeText(result).then(() => {
    alert("✅ Age result copied to clipboard!");
  }).catch(() => {
    alert("❌ Failed to copy.");
  });
});
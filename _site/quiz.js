(() => {
  const selects = Array.from(document.querySelectorAll("select[data-question]"));
  const gradeButton = document.getElementById("grade-quiz");
  const resetButton = document.getElementById("reset-quiz");
  const scoreOutput = document.getElementById("score-output");
  const resultList = document.getElementById("result-list");
  const explanations = Array.from(document.querySelectorAll(".explanation"));

  if (!selects.length || !gradeButton || !resetButton || !scoreOutput || !resultList) {
    return;
  }

  function explanationFor(questionId) {
    return document.getElementById(`explain-${questionId}`);
  }

  function setupExplanationToggles() {
    explanations.forEach((explanation) => {
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "explanation-toggle";
      toggle.textContent = "解答と解説を表示";

      toggle.addEventListener("click", () => {
        const isHidden = explanation.hidden;
        explanation.hidden = !isHidden;
        toggle.textContent = isHidden ? "解答と解説を非表示" : "解答と解説を表示";
      });

      explanation.parentNode.insertBefore(toggle, explanation);
      explanation.hidden = true;
    });
  }

  function renderResults() {
    let answered = 0;
    let correct = 0;
    resultList.innerHTML = "";

    selects.forEach((select) => {
      const questionId = select.dataset.question;
      const correctAnswer = select.dataset.correct;
      const chosen = select.value;
      const item = document.createElement("li");
      const explanation = explanationFor(questionId);

      if (chosen) {
        answered += 1;
      }

      if (!chosen) {
        item.textContent = `${questionId.toUpperCase()}: 未回答`;
      } else if (chosen === correctAnswer) {
        correct += 1;
        item.textContent = `${questionId.toUpperCase()}: 正解`;
        item.className = "correct";
      } else {
        item.textContent = `${questionId.toUpperCase()}: 不正解 (あなた: ${chosen} / 正解: ${correctAnswer})`;
        item.className = "incorrect";
      }

      resultList.appendChild(item);
    });

    scoreOutput.textContent = `得点: ${correct} / ${selects.length}問 (回答済み ${answered}問)`;
  }

  function resetResults() {
    selects.forEach((select) => {
      select.value = "";
    });

    resultList.innerHTML = "";
    scoreOutput.textContent = "未採点";
  }

  setupExplanationToggles();
  gradeButton.addEventListener("click", renderResults);
  resetButton.addEventListener("click", resetResults);
  resetResults();
})();

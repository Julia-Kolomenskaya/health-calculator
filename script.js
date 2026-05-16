function scoreMeals(value) {
  if (value >= 3 && value <= 4) return { points: 25, tip: null };
  if (value >= 2 && value < 3) return { points: 15, tip: "Попробуй добавить ещё один полноценный приём пищи в день." };
  if (value > 4) return { points: 20, tip: "Много приёмов — следи, чтобы они были сбалансированными." };
  if (value >= 1) return { points: 8, tip: "Регулярное питание сильно влияет на энергию — цель 3 приёма." };
  return { points: 0, tip: "Добавь хотя бы 2–3 полноценных приёма пищи в день." };
}

function scoreSleep(value) {
  if (value >= 7 && value <= 9) return { points: 25, tip: null };
  if ((value >= 6 && value < 7) || (value > 9 && value <= 10)) {
    return { points: 15, tip: "Оптимум сна — 7–9 часов. Попробуй лечь на 30 минут раньше." };
  }
  if (value >= 5 && value < 6) return { points: 8, tip: "Мало сна — организму сложнее восстанавливаться." };
  if (value > 10) return { points: 10, tip: "Слишком долгий сон тоже может сбивать режим." };
  return { points: 0, tip: "Сон критичен — постарайся выходить на 7+ часов." };
}

function scoreWalks(value) {
  if (value >= 7) return { points: 25, tip: null };
  if (value >= 5) return { points: 20, tip: null };
  if (value >= 3) return { points: 12, tip: "Добавь ещё 1–2 прогулки в неделю — даже 20 минут считаются." };
  if (value >= 1) return { points: 5, tip: "Прогулки на свежем воздухе — простой способ поднять баллы." };
  return { points: 0, tip: "Начни с одной короткой прогулки в день." };
}

function scoreWorkouts(value) {
  if (value >= 3 && value <= 5) return { points: 25, tip: null };
  if (value >= 6) return { points: 22, tip: "Много тренировок — не забывай про отдых и восстановление." };
  if (value >= 2) return { points: 18, tip: null };
  if (value === 1) return { points: 10, tip: "Ещё 1–2 тренировки в неделю дадут заметный прирост." };
  return { points: 0, tip: "Даже одна тренировка в неделю лучше, чем ноль." };
}

function getVerdict(total) {
  if (total >= 75) {
    return {
      level: "ok",
      status: "Отлично — неделя в норме",
      text: "Твои привычки за неделю выглядят здорово. Так держать!",
    };
  }
  if (total >= 50) {
    return {
      level: "mid",
      status: "Нормально, но есть куда расти",
      text: "База есть, но 1–2 привычки можно подтянуть — смотри подсказки ниже.",
    };
  }
  return {
    level: "low",
    status: "Стоит обратить внимание",
    text: "Неделя выглядит перегруженной или наоборот — слишком мало восстановления. Начни с одного маленького шага.",
  };
}

document.getElementById("health-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const meals = Number(document.getElementById("meals").value);
  const sleep = Number(document.getElementById("sleep").value);
  const walks = Number(document.getElementById("walks").value);
  const workouts = Number(document.getElementById("workouts").value);

  if ([meals, sleep, walks, workouts].some(Number.isNaN)) {
    alert("Заполни все поля числами.");
    return;
  }

  const parts = [
    scoreMeals(meals),
    scoreSleep(sleep),
    scoreWalks(walks),
    scoreWorkouts(workouts),
  ];

  const total = parts.reduce((sum, part) => sum + part.points, 0);
  const verdict = getVerdict(total);
  const tips = parts.map((p) => p.tip).filter(Boolean);

  const resultEl = document.getElementById("result");
  resultEl.classList.remove("hidden", "result--ok", "result--mid", "result--low");
  resultEl.classList.add("result--" + verdict.level);

  document.getElementById("score-value").textContent = total;
  document.getElementById("result-status").textContent = verdict.status;
  document.getElementById("result-text").textContent = verdict.text;

  const tipsEl = document.getElementById("result-tips");
  tipsEl.innerHTML = "";
  if (tips.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Все категории в хорошей зоне — продолжай в том же духе.";
    tipsEl.appendChild(li);
  } else {
    tips.forEach((tip) => {
      const li = document.createElement("li");
      li.textContent = tip;
      tipsEl.appendChild(li);
    });
  }

  resultEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

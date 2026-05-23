(function () {
  const createInitialScores = () => ({
    lineup: { bibim: 0, jjol: 0, kal: 0, mak: 0 },
    tags: {
      spicy: 0,
      sweet: 0,
      sour: 0,
      savory: 0,
      texture: 0,
      fresh: 0,
      protein: 0,
      premium: 0,
      light: 0,
      bold: 0,
      nutty: 0,
      crunchy: 0,
    },
    toppings: {},
  });

  const appState = {
    stage: "start",
    questions: [],
    answers: {},
    currentIndex: 0,
    selectedLineup: "",
    scores: createInitialScores(),
    result: null,
  };

  const dom = {};

  document.addEventListener("DOMContentLoaded", initApp);

  function initApp() {
    dom.startScreen = document.getElementById("start-screen");
    dom.quizScreen = document.getElementById("quiz-screen");
    dom.loadingScreen = document.getElementById("loading-screen");
    dom.resultScreen = document.getElementById("result-screen");
    dom.startButton = document.getElementById("start-button");
    dom.questionPhase = document.getElementById("question-phase");
    dom.questionCount = document.getElementById("question-count");
    dom.progressFill = document.getElementById("progress-fill");
    dom.questionCard = document.getElementById("question-card");
    dom.questionKicker = document.getElementById("question-kicker");
    dom.questionTitle = document.getElementById("question-title");
    dom.optionList = document.getElementById("option-list");
    dom.prevButton = document.getElementById("prev-button");
    dom.nextButton = document.getElementById("next-button");
    dom.feedbackMessage = document.getElementById("feedback-message");
    dom.resultName = document.getElementById("result-name");
    dom.resultLineup = document.getElementById("result-lineup");
    dom.resultToppings = document.getElementById("result-toppings");
    dom.resultReason = document.getElementById("result-reason");
    dom.recipeSteps = document.getElementById("recipe-steps");
    dom.eatingSteps = document.getElementById("eating-steps");
    dom.resultTags = document.getElementById("result-tags");
    dom.copyButton = document.getElementById("copy-button");
    dom.restartButton = document.getElementById("restart-button");
    dom.copyFeedback = document.getElementById("copy-feedback");

    dom.startButton.addEventListener("click", startQuiz);
    dom.prevButton.addEventListener("click", goPrev);
    dom.nextButton.addEventListener("click", goNext);
    dom.copyButton.addEventListener("click", copyResultText);
    dom.restartButton.addEventListener("click", resetQuiz);

    showScreen("start");
  }

  function startQuiz() {
    appState.stage = "common";
    appState.questions = [...commonQuestions];
    appState.answers = {};
    appState.currentIndex = 0;
    appState.selectedLineup = "";
    appState.scores = createInitialScores();
    appState.result = null;
    dom.feedbackMessage.textContent = "";
    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const question = appState.questions[appState.currentIndex];
    if (!question) {
      return;
    }

    const progress = getProgressState();
    const answer = appState.answers[question.id];
    dom.questionPhase.textContent = question.phase || "취향 분석";
    dom.questionKicker.textContent =
      appState.stage === "common" ? "Common Question" : `${lineupData[appState.selectedLineup]?.name || ""} Match`;
    dom.questionTitle.textContent = question.text;
    dom.questionCount.textContent = `${progress.current} / ${progress.total}`;
    dom.progressFill.style.width = `${(progress.current / progress.total) * 100}%`;
    dom.prevButton.disabled = appState.stage === "common" && appState.currentIndex === 0;
    dom.optionList.innerHTML = "";

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-button";
      if (answer === index) {
        button.classList.add("selected");
      }
      button.innerHTML = `${option.label}${option.hint ? `<span>${option.hint}</span>` : ""}`;
      button.addEventListener("click", () => selectOption(question.id, index));
      dom.optionList.appendChild(button);
    });
  }

  function selectOption(questionId, optionIndex) {
    appState.answers[questionId] = optionIndex;
    dom.feedbackMessage.textContent = "";
    const buttons = dom.optionList.querySelectorAll(".option-button");
    buttons.forEach((button, index) => {
      button.classList.toggle("selected", index === optionIndex);
    });
  }

  function goNext() {
    const question = appState.questions[appState.currentIndex];
    if (!question) {
      return;
    }

    const selected = appState.answers[question.id];
    if (selected === undefined) {
      dom.feedbackMessage.textContent = "선택지를 하나 고른 뒤 다음으로 넘어가세요.";
      return;
    }

    if (appState.currentIndex < appState.questions.length - 1) {
      animateQuestionTransition(() => {
        appState.currentIndex += 1;
        renderQuestion();
      });
      return;
    }

    if (appState.stage === "common") {
      calculateLineup();
      loadToppingQuestions();
      return;
    }

    showLoadingAndResult();
  }

  function goPrev() {
    if (appState.stage === "common" && appState.currentIndex === 0) {
      return;
    }

    dom.feedbackMessage.textContent = "";

    if (appState.stage === "toppings" && appState.currentIndex === 0) {
      animateQuestionTransition(() => {
        appState.stage = "common";
        appState.questions = [...commonQuestions];
        appState.currentIndex = commonQuestions.length - 1;
        renderQuestion();
      });
      return;
    }

    animateQuestionTransition(() => {
      appState.currentIndex -= 1;
      renderQuestion();
    });
  }

  function animateQuestionTransition(callback) {
    dom.questionCard.classList.add("leaving");
    window.setTimeout(() => {
      callback();
      dom.questionCard.classList.remove("leaving");
    }, 180);
  }

  function calculateLineup() {
    const scores = createInitialScores();
    commonQuestions.forEach((question) => {
      const answerIndex = appState.answers[question.id];
      const option = question.options[answerIndex];
      applyScores(scores, option?.scores);
    });

    appState.scores = scores;
    appState.selectedLineup = determineTopLineup(scores);
  }

  function determineTopLineup(scores) {
    const lineupEntries = Object.entries(scores.lineup);
    const highest = Math.max(...lineupEntries.map(([, value]) => value));
    const tied = lineupEntries.filter(([, value]) => value === highest).map(([key]) => key);
    if (tied.length === 1) {
      return tied[0];
    }

    const tieBreakers = {
      bibim: (scores.tags.spicy || 0) + (scores.tags.sweet || 0) + (scores.tags.bold || 0) * 0.6,
      jjol: (scores.tags.texture || 0) + (scores.tags.crunchy || 0) + (scores.tags.bold || 0) * 0.4,
      kal: (scores.tags.protein || 0) + (scores.tags.premium || 0) + (scores.tags.savory || 0) * 0.5,
      mak: (scores.tags.fresh || 0) + (scores.tags.sour || 0) + (scores.tags.light || 0) * 0.5,
    };

    return tied.sort((a, b) => {
      const gap = (tieBreakers[b] || 0) - (tieBreakers[a] || 0);
      if (gap !== 0) {
        return gap;
      }
      return seededValue(b) - seededValue(a);
    })[0];
  }

  function loadToppingQuestions() {
    appState.stage = "toppings";
    appState.questions = toppingQuestions[appState.selectedLineup] || [];
    appState.currentIndex = 0;
    showScreen("quiz");
    renderQuestion();
  }

  function showLoadingAndResult() {
    showScreen("loading");
    window.setTimeout(() => {
      calculateResult();
      renderResult();
      showScreen("result");
    }, 1150);
  }

  function calculateResult() {
    const resultScores = {
      lineup: { ...appState.scores.lineup },
      tags: { ...appState.scores.tags },
      toppings: { ...appState.scores.toppings },
    };

    const lineupQuestions = toppingQuestions[appState.selectedLineup] || [];
    lineupQuestions.forEach((question) => {
      const answerIndex = appState.answers[question.id];
      const option = question.options[answerIndex];
      applyScores(resultScores, option?.scores);
    });

    const recommendedToppings = selectRecommendedToppings(appState.selectedLineup, resultScores);
    const dominantTags = getTopTags(resultScores.tags, 5);
    const name = buildCombinationName(appState.selectedLineup, recommendedToppings, dominantTags);
    const reason = buildReasonText(appState.selectedLineup, dominantTags, recommendedToppings);
    const recipeSteps = buildRecipeSteps(appState.selectedLineup, recommendedToppings);
    const eatingSteps = resultCopy.eatingSteps[appState.selectedLineup] || [];
    const tags = formatTags(appState.selectedLineup, dominantTags);

    appState.scores = resultScores;
    appState.result = {
      lineupKey: appState.selectedLineup,
      lineupName: lineupData[appState.selectedLineup]?.name || "배홍동 추천 라인업",
      name,
      toppings: recommendedToppings,
      reason,
      recipeSteps,
      eatingSteps,
      tags,
    };
  }

  function selectRecommendedToppings(lineupKey, scores) {
    const pool = toppingData[lineupKey] || [];
    const withScores = pool.map((item) => ({
      ...item,
      score: (scores.toppings[item.id] || 0) + getTagAffinity(item.tags, scores.tags) + getRoleBoost(item, scores.tags),
    }));

    const selections = [];
    const takeByRole = (roles, count) => {
      const candidates = withScores
        .filter((item) => roles.includes(item.role) && !selections.some((picked) => picked.id === item.id))
        .sort((a, b) => b.score - a.score || seededValue(b.id) - seededValue(a.id));
      candidates.slice(0, count).forEach((item) => {
        if (!selections.some((picked) => picked.id === item.id)) {
          selections.push(item);
        }
      });
    };

    takeByRole(["main"], 1);
    takeByRole(["support"], 2);
    takeByRole(["finish"], 1);

    const wantsSpecial =
      (scores.tags.premium || 0) + (scores.tags.bold || 0) + (scores.tags.spicy || 0) > 4;
    if (wantsSpecial) {
      takeByRole(["special"], 1);
    }

    if (selections.length < 4) {
      const fallback = withScores
        .filter((item) => !selections.some((picked) => picked.id === item.id))
        .sort((a, b) => b.score - a.score || seededValue(b.id) - seededValue(a.id));
      fallback.slice(0, 5 - selections.length).forEach((item) => selections.push(item));
    }

    const limited = selections.slice(0, wantsSpecial ? 5 : 4);
    return limited.map(({ id, name, category, role, description }) => ({
      id,
      name,
      category,
      role,
      description,
    }));
  }

  function getRoleBoost(item, tags) {
    let boost = 0;
    if (item.role === "main") {
      boost += (tags.protein || 0) * 0.8 + (tags.premium || 0) * 0.4;
    }
    if (item.role === "support") {
      boost += (tags.fresh || 0) * 0.6 + (tags.crunchy || 0) * 0.7 + (tags.texture || 0) * 0.5;
    }
    if (item.role === "finish") {
      boost += (tags.nutty || 0) * 0.7 + (tags.savory || 0) * 0.3;
    }
    if (item.role === "special") {
      boost += (tags.premium || 0) * 0.9 + (tags.bold || 0) * 0.6 + (tags.spicy || 0) * 0.4;
    }
    return boost;
  }

  function getTagAffinity(itemTags, scoreTags) {
    if (!Array.isArray(itemTags)) {
      return 0;
    }
    return itemTags.reduce((total, tag) => total + ((scoreTags[tag] || 0) * 0.6), 0);
  }

  function buildCombinationName(lineupKey, toppings, dominantTags) {
    const lineup = lineupData[lineupKey] || {};
    const mainTopping = toppings.find((item) => item.role === "main") || toppings[0];
    const mood = pickNameTone(lineupKey, dominantTags);
    const toppingWord = mainTopping ? mainTopping.name.replace(/\s?(스타일 토핑|슬라이스|소량|채)$/g, "") : lineup.name;
    return `${mood} ${toppingWord} ${lineup.nameSuffix || "조합형"}`.trim();
  }

  function pickNameTone(lineupKey, dominantTags) {
    const tags = dominantTags.join(",");
    if (tags.includes("premium")) {
      return lineupKey === "kal" ? "육회 올린 프리미엄" : "특별 조합";
    }
    if (tags.includes("fresh")) {
      return lineupKey === "mak" ? "시원산뜻" : "산뜻 밸런스";
    }
    if (tags.includes("texture") || tags.includes("crunchy")) {
      return lineupKey === "jjol" ? "쫄깃폭발" : "식감집중";
    }
    if (tags.includes("protein")) {
      return lineupKey === "bibim" ? "매콤달콤" : "든든한";
    }
    return lineupData[lineupKey]?.titleTone?.[0] || "시그니처";
  }

  function buildReasonText(lineupKey, dominantTags, toppings) {
    const lineup = lineupData[lineupKey] || {};
    const tagText = describeTagMood(dominantTags);
    const main = toppings.find((item) => item.role === "main")?.name || toppings[0]?.name || "추천 토핑";
    const support = toppings.filter((item) => item.role === "support").map((item) => item.name).slice(0, 2);
    const supportText = support.length ? support.join("와 ") : "보조 토핑";
    return [
      `당신은 ${tagText}을 중요하게 보는 편입니다.`,
      `그래서 ${lineup.concept || lineup.name}인 ${lineup.name || "이 라인업"}이 잘 맞습니다.`,
      `${main}에 ${supportText}를 더하면 조합의 완성도와 식감 대비가 자연스럽게 살아납니다.`,
    ].join(" ");
  }

  function describeTagMood(tags) {
    const phrases = [];
    if (tags.includes("texture")) {
      phrases.push("면의 식감");
    }
    if (tags.includes("protein")) {
      phrases.push("든든한 한 끼감");
    }
    if (tags.includes("fresh")) {
      phrases.push("산뜻한 후반감");
    }
    if (tags.includes("spicy")) {
      phrases.push("매콤한 자극");
    }
    if (tags.includes("premium")) {
      phrases.push("특별한 조합감");
    }
    return phrases.length ? phrases.join("과 ") : "균형 잡힌 맛";
  }

  function buildRecipeSteps(lineupKey, toppings) {
    const baseSteps = resultCopy.recipeBase[lineupKey] || [];
    const main = toppings.find((item) => item.role === "main")?.name || "메인 토핑";
    const finish = toppings.find((item) => item.role === "finish")?.name || "마무리 토핑";
    const support = toppings
      .filter((item) => item.role === "support")
      .map((item) => item.name)
      .slice(0, 2)
      .join(", ");

    const customSteps = {
      bibim: [
        baseSteps[0],
        "물기를 제거하고 배홍동 소스를 먼저 비빈다.",
        `${main}을 준비하고 ${support || "채소 토핑"}을 함께 올린다.`,
        `${finish}로 마무리해 매콤달콤한 베이스에 고소함을 더한다.`,
        baseSteps[4],
      ],
      jjol: [
        baseSteps[0],
        `${support || "아삭한 채소"}를 차갑게 준비해 식감 대비를 만든다.`,
        "배홍동 소스를 면에 먼저 비빈 뒤 채소 토핑을 마지막에 올린다.",
        `${main}이나 바삭한 사이드 토핑은 따로 곁들여 눅눅해지지 않게 한다.`,
        `${finish}를 소량 더해 분식집 스타일의 완성도를 높인다.`,
      ],
      kal: [
        baseSteps[0],
        "소스를 먼저 비빈 뒤 그릇 중앙에 면을 볼륨감 있게 담는다.",
        `${main}을 중심에 올리고 ${support || "산뜻한 채소"}를 주변에 배치한다.`,
        `${finish}나 향 재료를 마지막에 소량 더해 조합의 무게를 정리한다.`,
        "전체를 강하게 섞기보다 고기와 면을 번갈아 먹으며 식감 대비를 살린다.",
      ],
      mak: [
        baseSteps[0],
        "소스를 가볍게 비빈 뒤 그릇에 넓게 펼쳐 담는다.",
        `${support || "산뜻한 채소"}를 넉넉히 올리고 ${main}은 옆에 곁들이듯 배치한다.`,
        `${finish}를 마지막에 더해 차가운 조합의 고소함을 보완한다.`,
        "처음에는 면만, 이후에는 채소와 단백질 토핑을 나눠 먹으며 시원한 밸런스를 느낀다.",
      ],
    };

    return customSteps[lineupKey] || baseSteps.filter(Boolean).slice(0, 5);
  }

  function renderResult() {
    const result = appState.result;
    if (!result) {
      return;
    }

    dom.resultName.textContent = result.name;
    dom.resultLineup.textContent = result.lineupName;
    dom.resultReason.textContent = result.reason;
    dom.resultToppings.innerHTML = "";
    dom.resultTags.innerHTML = "";
    dom.recipeSteps.innerHTML = "";
    dom.eatingSteps.innerHTML = "";
    dom.copyFeedback.textContent = "";

    result.toppings.forEach((item) => {
      dom.resultToppings.appendChild(createChip(item.name));
    });

    result.tags.forEach((tag) => {
      dom.resultTags.appendChild(createChip(`#${tag}`));
    });

    result.recipeSteps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      dom.recipeSteps.appendChild(li);
    });

    result.eatingSteps.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      dom.eatingSteps.appendChild(li);
    });
  }

  function createChip(label) {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = label;
    return chip;
  }

  function copyResultText() {
    if (!appState.result) {
      return;
    }

    const text = [
      `[나만의 배홍동 조합 테스트 결과]`,
      `추천 조합 이름: ${appState.result.name}`,
      `추천 라인업: ${appState.result.lineupName}`,
      `추천 토핑: ${appState.result.toppings.map((item) => item.name).join(", ")}`,
      `추천 이유: ${appState.result.reason}`,
      `만드는 방법:`,
      ...appState.result.recipeSteps.map((step, index) => `${index + 1}. ${step}`),
      `취향 태그: ${appState.result.tags.map((tag) => `#${tag}`).join(" ")}`,
    ].join("\n");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          dom.copyFeedback.textContent = "결과 텍스트를 복사했습니다.";
        })
        .catch(() => {
          fallbackCopyText(text);
        });
      return;
    }

    fallbackCopyText(text);
  }

  function fallbackCopyText(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "readonly");
    area.style.position = "absolute";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();

    try {
      document.execCommand("copy");
      dom.copyFeedback.textContent = "결과 텍스트를 복사했습니다.";
    } catch (error) {
      dom.copyFeedback.textContent = "복사에 실패했습니다. 브라우저 권한을 확인해 주세요.";
    }

    document.body.removeChild(area);
  }

  function resetQuiz() {
    appState.stage = "start";
    appState.questions = [];
    appState.answers = {};
    appState.currentIndex = 0;
    appState.selectedLineup = "";
    appState.scores = createInitialScores();
    appState.result = null;
    showScreen("start");
  }

  function showScreen(name) {
    const screenMap = {
      start: dom.startScreen,
      quiz: dom.quizScreen,
      loading: dom.loadingScreen,
      result: dom.resultScreen,
    };

    Object.values(screenMap).forEach((screen) => {
      screen.classList.remove("screen-active");
    });

    const target = screenMap[name];
    if (target) {
      target.classList.add("screen-active");
    }
  }

  function getProgressState() {
    const commonLength = commonQuestions.length;
    const toppingLength = (toppingQuestions[appState.selectedLineup] || []).length || 6;
    const total = commonLength + toppingLength;
    const current =
      appState.stage === "common" ? appState.currentIndex + 1 : commonLength + appState.currentIndex + 1;

    return { current, total };
  }

  function applyScores(targetScores, sourceScores) {
    if (!sourceScores) {
      return;
    }

    ["lineup", "tags", "toppings"].forEach((group) => {
      const entries = sourceScores[group];
      if (!entries) {
        return;
      }

      Object.entries(entries).forEach(([key, value]) => {
        const current = targetScores[group][key] || 0;
        targetScores[group][key] = current + value;
      });
    });
  }

  function getTopTags(tagScores, limit) {
    return Object.entries(tagScores)
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1] || seededValue(b[0]) - seededValue(a[0]))
      .slice(0, limit)
      .map(([key]) => key);
  }

  function formatTags(lineupKey, dominantTags) {
    const readable = dominantTags.map((tag) => (tagLabels[tag] || tag).replace(/\s+/g, ""));
    const base = lineupData[lineupKey]?.baseTags || [];
    const merged = [...new Set([...readable, ...base])];
    return merged.slice(0, 7);
  }

  function seededValue(seed) {
    return Array.from(String(seed)).reduce((total, char) => total + char.charCodeAt(0), 0) % 17;
  }
})();

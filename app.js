const gradeMenu = document.querySelector("#gradeMenu");
const gradeButton = document.querySelector("#gradeButton");
const gradeLabel = document.querySelector("#gradeLabel");
const subjectGrid = document.querySelector("#subjectGrid");
const toast = document.querySelector("#toast");
const lessonOverlay = document.querySelector("#lessonOverlay");
const lessonBody = document.querySelector("#lessonBody");
const lessonTitle = document.querySelector("#lessonTitle");
const lessonGrade = document.querySelector("#lessonGrade");
let currentSubject = "Toán";
let quizIndex = 0;
let quizAnswers = [];
let quizSeconds = 600;
let quizTimerId = null;
let quizActiveSubject = "Toán";
let currentTopicIndex = 0;

const questionBank = {
  Toán: [
    ["Kết quả của 12 × 5 là:", ["60", "17", "50", "65"], 0],
    ["Số nào là số nguyên tố:", ["9", "11", "15", "21"], 1],
    ["25% của 200 bằng:", ["25", "50", "75", "100"], 1],
    ["Diện tích hình chữ nhật dài 8 cm, rộng 5 cm là:", ["13 cm²", "40 cm²", "26 cm²", "30 cm²"], 1],
    ["Giá trị của x trong x + 7 = 15 là:", ["6", "7", "8", "9"], 2]
  ],
  Văn: [
    ["Ý chính của một đoạn văn là:", ["Một chi tiết", "Nội dung trọng tâm", "Tiêu đề", "Tác giả"], 1],
    ["Từ đồng nghĩa của “xinh đẹp” là:", ["xấu xí", "đẹp đẽ", "cao to", "chậm chạp"], 1],
    ["Câu “Trời mưa to” thuộc kiểu câu:", ["Câu kể", "Câu hỏi", "Câu cầu khiến", "Câu cảm"], 0],
    ["Dấu phẩy thường dùng để:", ["Ngăn cách ý", "Kết thúc câu", "Viết hoa", "Gạch đầu dòng"], 0],
    ["Nhân vật chính của truyện là:", ["Người đọc", "Nhân vật nổi bật", "Tác giả", "Nhà xuất bản"], 1]
  ],
  Anh: [
    ["Nghĩa của “beautiful” là:", ["xấu", "đẹp", "cao", "nhanh"], 1],
    ["Chủ ngữ trong “She reads books” là:", ["reads", "books", "She", "books and She"], 2],
    ["Quá khứ của “go” là:", ["goed", "going", "went", "goes"], 2],
    ["Từ nào là số nhiều:", ["child", "book", "children", "person"], 2],
    ["Cách hỏi “Mấy giờ rồi?” bằng tiếng Anh:", ["What is your name?", "How old are you?", "What time is it?", "Where are you?"], 2]
  ],
  KHTN: [
    ["Nước ở trạng thái rắn là:", ["hơi nước", "đá", "mưa", "không khí"], 1],
    ["Cây xanh hấp thụ khí nào:", ["oxygen", "carbon dioxide", "hydrogen", "helium"], 1],
    ["Đơn vị lực trong Hệ SI là:", ["Mét", "Kilôgam", "Newton", "Giây"], 2],
    ["Mặt Trời nằm ở:", ["trung tâm Hệ Mặt Trời", "trái đất", "sao Hỏa", "Mặt Trăng"], 0],
    ["Bệnh do virus thường được ngăn ngừa bằng:", ["ăn nhiều", "vaccine", "thể dục", "đọc sách"], 1]
  ],
  Sử: [
    ["Dòng thời gian sắp xếp sự kiện theo:", ["thứ tự trước-sau", "chủ đề", "địa điểm", "tên"], 0],
    ["Bác Hồ đọc Tuyên ngôn Độc lập năm:", ["1930", "1945", "1954", "1975"], 1],
    ["Văn Miếu Quốc Tử Giám nằm ở:", ["Huế", "Hà Nội", "Đà Nẵng", "Cần Thơ"], 1],
    ["Nhà nước đầu tiên của người Việt là:", ["Văn Lang", "Đại Việt", "Nam Việt", "Âu Lạc"], 0],
    ["Di sản thế giới cần:", ["bảo vệ", "bỏ hoang", "xây mới", "đập đi"], 0]
  ]
};

const subjects = [
  { name: "Toán học", short: "Toán", icon: "∑", color: "#6c63d8", tint: "#f1efff", lessons: "24 bài học" },
  { name: "Tiếng Việt", short: "Văn", icon: "Aa", color: "#ec82a5", tint: "#fff0f5", lessons: "18 bài học" },
  { name: "Tiếng Anh", short: "Anh", icon: "A", color: "#56bfa0", tint: "#edf8f4", lessons: "32 bài học" },
  { name: "Khoa học", short: "KHTN", icon: "⚗", color: "#ff9e62", tint: "#fff4ec", lessons: "21 bài học" },
  { name: "Lịch sử", short: "Sử", icon: "♜", color: "#5aaee8", tint: "#edf6fd", lessons: "16 bài học" }
];

const curriculum = {
  Toán: [
    ["Đếm và số", "Nhận biết số, thứ tự và phép cộng trừ cơ bản.", "Bắt đầu bằng vật thật, sau đó chuyển sang mô hình số."],
    ["Hình học cơ bản", "Nhận biết hình, góc, độ dài và đo lường.", "Cho học sinh quan sát, so sánh và vẽ hình."],
    ["Bài toán có lời văn", "Chuyển dữ kiện thành phép tính có ý nghĩa.", "Tóm tắt: đã cho gì, hỏi gì, làm phép tính nào."]
  ],
  Văn: [
    ["Nghe - nói", "Phát triển vốn từ và câu văn theo chủ đề.", "Đọc mẫu, nghe bạn nói, trả lời câu hỏi và kể lại."],
    ["Đọc hiểu", "Tìm ý chính, nhân vật và chi tiết trong văn bản.", "Đọc đoạn văn, gạch ý chính rồi giải thích bằng lời."],
    ["Viết văn", "Viết câu đủ ý, liên kết ý và trình bày sạch sẽ.", "Lập dàn ý ngắn rồi viết, đọc lại và sửa lỗi."]
  ],
  Anh: [
    ["Từ vựng theo chủ đề", "Nhớ từ qua tranh, âm thanh và ngữ cảnh.", "Dùng thẻ 4 bước: nghe - nhìn - nói - viết."],
    ["Ngữ pháp cơ bản", "Dùng câu đúng cấu trúc trong tình huống.", "Mô hình hóa câu, làm mẫu rồi luyện độc lập."],
    ["Nghe và giao tiếp", "Nghe ý chính và phản hồi bằng câu ngắn.", "Lắng nghe, bắt ý khóa, nhắc lại và hỏi đáp."]
  ],
  KHTN: [
    ["Quan sát tự nhiên", "Thu thập dữ liệu qua trực quan và thí nghiệm an toàn.", "Quan sát - đặt câu hỏi - kiểm tra - kết luận."],
    ["Cơ thể và sinh vật", "Nhận biết cấu trúc, chức năng và môi trường sống.", "Liên hệ kiến thức với cơ thể và đời sống."],
    ["Vật chất và năng lượng", "So sánh chất, chuyển động và các dạng năng lượng.", "Giải thích hiện tượng bằng quan sát và bằng chứng."]
  ],
  Sử: [
    ["Dòng thời gian", "Sắp xếp sự kiện theo trước - sau.", "Xây trục thời gian và tìm mốc quan trọng."],
    ["Nhân vật lịch sử", "Nêu vai trò và đóng góp của nhân vật.", "Đọc tư liệu, lập bảng vai trò - sự kiện - ý nghĩa."],
    ["Di sản văn hóa", "Nhận biết di sản địa phương và cách bảo tồn.", "Quan sát tranh tư liệu và thảo luận trách nhiệm."]
  ]
};

function stageTopics(subject, grade) {
  if (grade <= 2) return subject.map(([title, goal]) => [title, goal, "Luyện qua tranh, trò chơi và vật thật phù hợp lớp 1–2."]);
  if (grade <= 5) return subject.map(([title, goal]) => [title, goal, "Luyện theo mức: quan sát - thực hành - tự giải thích."]);
  if (grade <= 9) return subject.map(([title, goal, method]) => [title, goal, method + " Rèn tư duy và giải bài có bước rõ ràng."]);
  return subject.map(([title, goal, method]) => [title, goal, method + " Liên hệ bối cảnh thi cử và ứng dụng thực tế."]);
}

function renderGrades() {
  gradeMenu.innerHTML = "";
  for (let grade = 1; grade <= 12; grade++) {
    const button = document.createElement("button");
    button.textContent = `Lớp ${grade}`;
    button.dataset.grade = grade;
    gradeMenu.appendChild(button);
  }
}

function renderSubjects() {
  subjectGrid.innerHTML = subjects.map((subject) => `
    <button class="subject-card" data-subject="${subject.short}" data-name="${subject.name}" style="--tint:${subject.tint}">
      <span class="subject-icon" style="color:${subject.color};background:${subject.tint}">${subject.icon}</span>
      <strong>${subject.name}</strong>
      <small>${subject.lessons}</small>
    </button>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function openLesson(subjectShort, subjectName) {
  const grade = Number(gradeLabel.textContent.replace(/\D/g, "")) || 6;
  currentSubject = subjectShort;
  currentTopicIndex = 0;
  lessonGrade.textContent = `Lớp ${grade} • ${subjectName}`;
  lessonTitle.textContent = subjectName;
  lessonOverlay.classList.add("open");
  lessonOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderLessonTab("roadmap", subjectShort);
}

function openQuiz(subjectShort = "Toán") {
  quizActiveSubject = subjectShort;
  quizIndex = 0;
  quizAnswers = [];
  quizSeconds = 600;
  const grade = Number(gradeLabel.textContent.replace(/\D/g, "")) || 6;
  const subjectName = subjects.find((item) => item.short === subjectShort)?.name || "Toán học";
  document.querySelector("#quizGrade").textContent = `Lớp ${grade} • ${subjectName}`;
  document.querySelector("#quizOverlay").classList.add("open");
  document.querySelector("#quizOverlay").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderQuestion();
  clearInterval(quizTimerId);
  quizTimerId = setInterval(updateQuizTimer, 1000);
  updateQuizTimer();
}

function updateQuizTimer() {
  if (quizSeconds <= 0) {
    clearInterval(quizTimerId);
    submitQuiz();
    return;
  }
  quizSeconds--;
  const minutes = Math.floor(quizSeconds / 60);
  const seconds = quizSeconds % 60;
  document.querySelector("#quizTimer").textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function renderQuestion() {
  const questions = questionBank[quizActiveSubject] || questionBank.Toán;
  const question = questions[quizIndex];
  document.querySelector("#quizProgress").style.width = `${((quizIndex + 1) / questions.length) * 100}%`;
  document.querySelector("#quizBody").innerHTML = `
    <div class="question-label">Câu ${quizIndex + 1}/${questions.length}</div>
    <h3 class="question-text">${question[0]}</h3>
    <div class="answer-list">
      ${question[1].map((answer, index) => `
        <button class="answer-option ${quizAnswers[quizIndex] === index ? "selected" : ""}" data-answer="${index}">
          <span>${String.fromCharCode(65 + index)}</span>${answer}
        </button>
      `).join("")}
    </div>
  `;
  document.querySelector("#prevQuestion").disabled = quizIndex === 0;
  document.querySelector("#nextQuestion").hidden = quizIndex === questions.length - 1;
  document.querySelector("#submitQuiz").hidden = quizIndex !== questions.length - 1;
}

function submitQuiz() {
  clearInterval(quizTimerId);
  const questions = questionBank[quizActiveSubject] || questionBank.Toán;
  let score = 0;
  const feedback = questions.map((question, index) => {
    const correct = quizAnswers[index] === question[2];
    if (correct) score++;
    return { correct, question, chosen: quizAnswers[index] };
  });
  const point = Math.round((score / questions.length) * 10);
  document.querySelector("#quizProgress").style.width = "100%";
  document.querySelector("#quizBody").innerHTML = `
    <div class="ai-result">
      <div class="result-score">${point}/10</div>
      <h3>Đã chấm bài</h3>
      <p>Đúng ${score}/${questions.length} câu • ${point >= 8 ? "Làm bài rất tốt" : point >= 5 ? "Cần ôn thêm một chút" : "Nên xem lại phần kiến thức"}</p>
      <div class="ai-feedback">
        ${feedback.map((item, index) => `
          <div class="feedback-item ${item.correct ? "correct" : "wrong"}">
            <strong>Câu ${index + 1}: ${item.correct ? "Đúng" : "Chưa đúng"}</strong><br>
            ${item.correct ? "Con đã chọn đáp án phù hợp." : `Đáp án đúng: ${item.question[1][item.question[2]]}. Hãy ghi nhớ vì sao đáp án này phù hợp.`}
          </div>
        `).join("")}
      </div>
    </div>
  `;
  document.querySelector("#prevQuestion").hidden = true;
  document.querySelector("#nextQuestion").hidden = true;
  document.querySelector("#submitQuiz").hidden = true;
}

function renderLessonTab(tab, subjectShort) {
  document.querySelectorAll(".lesson-tab").forEach((item) => item.classList.toggle("active", item.dataset.tab === tab));
  const grade = Number(gradeLabel.textContent.replace(/\D/g, "")) || 6;
  const topics = stageTopics(curriculum[subjectShort] || curriculum.Toán, grade);
  const topic = topics[currentTopicIndex] || topics[0];
  const actions = document.querySelector("#lessonActions");

  if (tab === "roadmap") {
    lessonBody.innerHTML = `<div class="roadmap-list">${topics.map((topic, index) => `
      <article class="roadmap-item">
        <span class="roadmap-number">${index + 1}</span>
        <div><strong>${topic[0]}</strong><p>${topic[1]}</p></div>
        <button class="roadmap-learn" data-topic="${index}">Học bài →</button>
      </article>
    `).join("")}</div>`;
    actions.hidden = false;
    document.querySelector("#lessonStart").innerHTML = "Học bài đầu tiên <span>→</span>";
  }

  if (tab === "explain") {
    const explanations = {
      Toán: ["Toán học bắt đầu từ việc hiểu mối quan hệ giữa các con số. Hãy đọc đề, xác định dữ kiện đã biết và chọn phép tính phù hợp.", "Nếu có 3 hộp, mỗi hộp 4 quả táo, ta cộng 4 + 4 + 4 hoặc tính nhanh 3 × 4 = 12 quả."],
      Văn: ["Đọc chậm từng câu để hiểu ai đang làm gì và điều gì quan trọng. Dùng chi tiết trong bài để chứng minh ý của con.", "Khi tìm ý chính, hãy tự hỏi: “Đoạn văn này chủ yếu muốn nói điều gì?” rồi trả lời bằng một câu ngắn."],
      Anh: ["Học từ mới trong cả câu thay vì học riêng lẻ. Đọc câu thành tiếng và chú ý từ nào chỉ người, hành động hoặc sự vật.", "Ví dụ: “She reads a book.” — She là người, reads là hành động, a book là sự vật."],
      KHTN: ["Khoa học giúp giải thích thế giới bằng quan sát và bằng chứng. Hãy nêu dự đoán trước, thử nghiệm an toàn, rồi ghi lại điều quan sát được.", "Đặt một viên đá ở nơi ấm: đá tan thành nước. Đây là sự thay đổi trạng thái khi nhận nhiệt."],
      Sử: ["Lịch sử kể lại những việc đã xảy ra. Hãy sắp xếp sự kiện theo thời gian và tìm nguyên nhân, kết quả từ tư liệu.", "Trên dòng thời gian, đặt sự kiện xảy ra trước ở bên trái và sự kiện xảy ra sau ở bên phải."]
    };
    const explanation = explanations[subjectShort] || explanations.Toán;
    lessonTitle.textContent = topic[0];
    lessonBody.innerHTML = `
      <article class="lesson-content">
        <span class="lesson-kicker">BÀI HỌC LỚP ${grade}</span>
        <h3>${topic[0]}</h3>
        <p>${topic[1]}</p>
        <p>${explanation[0]}</p>
        <div class="lesson-example"><strong>Ví dụ dễ hiểu</strong><br>${explanation[1]}</div>
      </article>
      <p class="lesson-hint"><span>✦</span><span>${topic[2]} Đọc lại ví dụ rồi thử kể lại bằng lời của con.</span></p>`;
    actions.hidden = false;
    document.querySelector("#lessonStart").innerHTML = "Làm bài luyện tập <span>→</span>";
  }

  if (tab === "plan") {
    lessonBody.innerHTML = `<div class="plan-grid">
      ${[
        ["5 phút", "Khởi động", "Kiểm tra bài cũ bằng câu hỏi ngắn hoặc tình huống thực tế."],
        ["15 phút", "Khám phá", "Giảng kiến thức mới; mô hình hóa và lấy ví dụ minh họa."],
        ["20 phút", "Thực hành", "Học sinh làm bài cá nhân, đôi; giáo viên quan sát hỗ trợ."],
        ["10 phút", "Củng cố", "Tóm tắt quy tắc, chữa một lỗi điển hình và giao bài về nhà."]
      ].map(([time, title, text]) => `<article class="plan-step"><span>${time}</span><strong>${title}</strong><p>${text}</p></article>`).join("")}
    </div>`;
    actions.hidden = false;
    document.querySelector("#lessonStart").innerHTML = "Bắt đầu học <span>→</span>";
  }
}

renderGrades();
renderSubjects();

gradeButton.addEventListener("click", () => {
  const open = gradeMenu.classList.toggle("open");
  gradeButton.setAttribute("aria-expanded", String(open));
});

gradeMenu.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  gradeLabel.textContent = button.textContent;
  gradeMenu.classList.remove("open");
  gradeButton.setAttribute("aria-expanded", "false");
  document.querySelector(".course-meta span:last-child").textContent = button.textContent;
  showToast(`Đã tải lộ trình ${button.textContent}`);
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".grade-picker")) {
    gradeMenu.classList.remove("open");
    gradeButton.setAttribute("aria-expanded", "false");
  }
});

subjectGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".subject-card");
  if (card) openLesson(card.dataset.subject, card.dataset.name);
});

lessonBody.addEventListener("click", (event) => {
  const button = event.target.closest("[data-topic]");
  if (!button) return;
  currentTopicIndex = Number(button.dataset.topic);
  renderLessonTab("explain", currentSubject);
});

document.querySelectorAll(".lesson-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    renderLessonTab(tab.dataset.tab, currentSubject);
  });
});

document.querySelector("#lessonStart").addEventListener("click", () => {
  const activeTab = document.querySelector(".lesson-tab.active")?.dataset.tab || "roadmap";
  if (activeTab === "explain") {
    document.querySelector("#lessonClose").click();
    openQuiz(currentSubject);
  } else {
    renderLessonTab("explain", currentSubject);
  }
});

document.querySelector("#lessonClose").addEventListener("click", () => {
  lessonOverlay.classList.remove("open");
  lessonOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
});

lessonOverlay.addEventListener("click", (event) => {
  if (event.target === lessonOverlay) document.querySelector("#lessonClose").click();
});

document.querySelector("#quizBody").addEventListener("click", (event) => {
  const option = event.target.closest(".answer-option");
  if (!option) return;
  quizAnswers[quizIndex] = Number(option.dataset.answer);
  renderQuestion();
});

document.querySelector("#prevQuestion").addEventListener("click", () => {
  if (quizIndex > 0) {
    quizIndex--;
    renderQuestion();
  }
});

document.querySelector("#nextQuestion").addEventListener("click", () => {
  const questions = questionBank[quizActiveSubject] || questionBank.Toán;
  if (quizIndex < questions.length - 1) {
    quizIndex++;
    renderQuestion();
  }
});

document.querySelector("#submitQuiz").addEventListener("click", submitQuiz);

document.querySelector("#quizClose").addEventListener("click", () => {
  clearInterval(quizTimerId);
  document.querySelector("#quizOverlay").classList.remove("open");
  document.querySelector("#quizOverlay").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
});

document.querySelector("#quizOverlay").addEventListener("click", (event) => {
  if (event.target === document.querySelector("#quizOverlay")) document.querySelector("#quizClose").click();
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
    if (item.dataset.view === "practice") openQuiz(currentSubject);
    else if (item.dataset.view === "learn") openLesson(currentSubject, subjects.find((subject) => subject.short === currentSubject)?.name || "Toán học");
    else if (item.dataset.view !== "home") showToast(`Đang mở ${item.textContent.trim()}`);
  });
});

document.querySelectorAll(".mini-play").forEach((button) => {
  button.addEventListener("click", () => openQuiz(button.dataset.subject || "Toán"));
});

document.querySelector("#continueButton").addEventListener("click", () => openLesson("Toán", "Toán học"));
document.querySelector("#startLearningButton").addEventListener("click", () => openLesson("Toán", "Toán học"));
document.querySelector("#searchButton").addEventListener("click", () => showToast("Tìm kiếm bài học"));
document.querySelector("#notifyButton").addEventListener("click", () => showToast("Con không có thông báo mới"));
document.querySelector("#profileButton").addEventListener("click", () => showToast("Trang hồ sơ"));
document.querySelector("#viewAllSubjects").addEventListener("click", () => showToast("Đã tải đủ môn học của lớp"));
document.querySelector("#viewAllCourses").addEventListener("click", () => openLesson("Toán", "Toán học"));

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

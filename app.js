const gradeMenu = document.querySelector("#gradeMenu");
const gradeButton = document.querySelector("#gradeButton");
const gradeLabel = document.querySelector("#gradeLabel");
const subjectGrid = document.querySelector("#subjectGrid");
const toast = document.querySelector("#toast");
const lessonOverlay = document.querySelector("#lessonOverlay");
const lessonBody = document.querySelector("#lessonBody");
const lessonTitle = document.querySelector("#lessonTitle");
const lessonGrade = document.querySelector("#lessonGrade");
const authOverlay = document.querySelector("#authOverlay");
const authMessage = document.querySelector("#authMessage");
const authForm = document.querySelector("#authForm");
const authNameInput = document.querySelector("#authName");
const sessionStorageKey = "eduspark.supabase.session";
const localProgressKey = "eduspark.progress";
let currentSubject = "Toán";
let quizIndex = 0;
let quizAnswers = [];
let quizSeconds = 600;
let quizTimerId = null;
let quizActiveSubject = "Toán";
let currentTopicIndex = 0;
let authMode = "login";
let currentUser = null;
let completedLessons = [];

const savedGrade = Number(localStorage.getItem("eduspark.grade"));
if (savedGrade >= 1 && savedGrade <= 12) gradeLabel.textContent = `Lớp ${savedGrade}`;
try {
  const savedProgress = JSON.parse(localStorage.getItem(localProgressKey) || "null");
  if (Array.isArray(savedProgress?.completed_lessons)) completedLessons = savedProgress.completed_lessons;
} catch {
  localStorage.removeItem(localProgressKey);
}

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

const mathQuizByGrade = {
  1: [
    ["7 + 5 = ?", ["11", "12", "13", "10"], 1],
    ["15 - 6 = ?", ["8", "9", "10", "7"], 1],
    ["Số tiếp theo: 2, 4, 6, ...", ["7", "8", "9", "10"], 1],
    ["Hình nào có 3 cạnh?", ["Hình vuông", "Hình tròn", "Hình tam giác", "Hình chữ nhật"], 2]
  ],
  2: [
    ["36 + 27 = ?", ["53", "63", "73", "62"], 1],
    ["80 - 45 = ?", ["35", "45", "25", "34"], 0],
    ["4 nhóm, mỗi nhóm 3 đồ vật, có tất cả:", ["7", "10", "12", "14"], 2],
    ["Một giờ có bao nhiêu phút?", ["30", "60", "90", "100"], 1]
  ],
  3: [
    ["7 × 8 = ?", ["54", "56", "64", "48"], 1],
    ["56 : 7 = ?", ["6", "7", "8", "9"], 2],
    ["Một nửa của 18 là:", ["8", "9", "10", "12"], 1],
    ["Chu vi hình vuông cạnh 5 cm là:", ["10 cm", "15 cm", "20 cm", "25 cm"], 2]
  ],
  4: [
    ["1 200 + 3 500 = ?", ["4 600", "4 700", "5 700", "4 800"], 1],
    ["3/8 + 2/8 = ?", ["5/8", "5/16", "1/8", "6/8"], 0],
    ["6 × 200 = ?", ["1 000", "1 100", "1 200", "1 400"], 2],
    ["Góc vuông có số đo:", ["45°", "90°", "120°", "180°"], 1]
  ],
  5: [
    ["0,7 + 0,25 = ?", ["0,32", "0,85", "0,95", "1,2"], 2],
    ["30% của 200 là:", ["30", "50", "60", "80"], 2],
    ["1,2 × 10 = ?", ["1,2", "12", "120", "0,12"], 1],
    ["Hình hộp chữ nhật có bao nhiêu mặt?", ["4", "5", "6", "8"], 2]
  ],
  6: [
    ["-4 + 9 = ?", ["-13", "-5", "5", "13"], 2],
    ["Số nào chia hết cho cả 2 và 3?", ["14", "18", "25", "35"], 1],
    ["2/3 + 1/6 = ?", ["3/9", "5/6", "1/2", "1"], 1],
    ["x + 5 = 12. x bằng:", ["5", "6", "7", "8"], 2]
  ],
  7: [
    ["1/2 + 1/3 = ?", ["2/5", "5/6", "1/6", "3/6"], 1],
    ["3x = 18. x bằng:", ["5", "6", "9", "15"], 1],
    ["2³ = ?", ["6", "8", "9", "12"], 1],
    ["Tổng ba góc trong một tam giác là:", ["90°", "180°", "270°", "360°"], 1]
  ],
  8: [
    ["2x + 3 = 11. x bằng:", ["3", "4", "5", "7"], 1],
    ["(x + 2)(x + 3) bằng:", ["x² + 5x + 6", "x² + 6", "x² + x + 6", "2x + 5"], 0],
    ["Tam giác vuông có hai cạnh góc vuông 3 và 4, cạnh huyền là:", ["5", "6", "7", "8"], 0],
    ["y = 2x + 1. Khi x = 3, y bằng:", ["6", "7", "8", "9"], 1]
  ],
  9: [
    ["√81 = ?", ["7", "8", "9", "10"], 2],
    ["x + y = 7, x - y = 1. x bằng:", ["3", "4", "5", "6"], 1],
    ["Đường tròn bán kính 3 có đường kính:", ["3", "6", "9", "12"], 1],
    ["Xác suất tung đồng xu được mặt ngửa là:", ["0", "1/4", "1/2", "1"], 2]
  ],
  10: [
    ["x² - 4x + 3 = 0 có nghiệm:", ["1 và 3", "-1 và -3", "0 và 3", "2 và 3"], 0],
    ["f(x) = 2x + 1. f(3) bằng:", ["6", "7", "8", "9"], 1],
    ["Một vectơ khác vectơ-không có:", ["độ dài bằng 0", "độ dài dương", "không có hướng", "điểm đầu trùng điểm cuối"], 1],
    ["Số phần tử của tập {1, 2, 3} là:", ["2", "3", "4", "6"], 1]
  ],
  11: [
    ["sin 30° bằng:", ["0", "1/2", "√2/2", "1"], 1],
    ["Dãy 3, 7, 11, ... có công sai:", ["3", "4", "7", "11"], 1],
    ["Đạo hàm của x² là:", ["x", "2x", "x³", "2"], 1],
    ["cos 0° bằng:", ["0", "1/2", "1", "-1"], 2]
  ],
  12: [
    ["Đạo hàm của 3x² là:", ["3x", "6x", "6x²", "x³"], 1],
    ["Một nguyên hàm của 2x là:", ["2", "x² + C", "2x² + C", "x + C"], 1],
    ["∫₀¹ 2x dx bằng:", ["0", "1", "2", "4"], 1],
    ["Nếu f'(x) > 0 trên một khoảng thì f tăng trên khoảng đó.", ["Đúng", "Sai", "Chỉ khi x = 0", "Không đủ dữ kiện"], 0]
  ]
};

const subjectStyles = {
  "Toán": { icon: "∑", color: "#6757d9", tint: "#f0edff" },
  "Tiếng Việt": { icon: "Aa", color: "#df6992", tint: "#fff0f5" },
  "Ngữ văn": { icon: "Aa", color: "#df6992", tint: "#fff0f5" },
  "Tiếng Anh": { icon: "A", color: "#30a987", tint: "#eaf8f3" },
  "Tự nhiên và Xã hội": { icon: "✿", color: "#45a982", tint: "#eaf8f3" },
  "Khoa học": { icon: "⚗", color: "#ec935a", tint: "#fff3e9" },
  "Khoa học tự nhiên": { icon: "⚗", color: "#ec935a", tint: "#fff3e9" },
  "Lịch sử và Địa lý": { icon: "◷", color: "#458ed1", tint: "#edf5ff" },
  "Lịch sử": { icon: "◷", color: "#458ed1", tint: "#edf5ff" },
  "Địa lý": { icon: "⌖", color: "#458ed1", tint: "#edf5ff" },
  "Vật lý": { icon: "ϟ", color: "#6757d9", tint: "#f0edff" },
  "Hóa học": { icon: "⚗", color: "#ec935a", tint: "#fff3e9" },
  "Sinh học": { icon: "❋", color: "#30a987", tint: "#eaf8f3" },
  "Đạo đức": { icon: "♡", color: "#df6992", tint: "#fff0f5" },
  "Giáo dục công dân": { icon: "♡", color: "#df6992", tint: "#fff0f5" },
  "Giáo dục kinh tế và pháp luật": { icon: "§", color: "#df6992", tint: "#fff0f5" },
  "Tin học": { icon: "⌘", color: "#458ed1", tint: "#edf5ff" },
  "Tin học và Công nghệ": { icon: "⌘", color: "#458ed1", tint: "#edf5ff" },
  "Công nghệ": { icon: "⌘", color: "#458ed1", tint: "#edf5ff" },
  "Nghệ thuật": { icon: "✧", color: "#df6992", tint: "#fff0f5" },
  "Giáo dục thể chất": { icon: "↗", color: "#ec935a", tint: "#fff3e9" }
};

function currentGrade() {
  return Number(gradeLabel.textContent.replace(/\D/g, "")) || 6;
}

function quizSubjectFor(subject) {
  if (subject === "Toán") return "Toán";
  if (subject.includes("Văn") || subject.includes("Việt")) return "Văn";
  if (subject.includes("Anh")) return "Anh";
  if (subject.includes("Khoa học") || subject.includes("Tự nhiên") || subject.includes("Sinh") || subject.includes("Vật lý") || subject.includes("Hóa")) return "KHTN";
  return "Sử";
}

function currentQuizQuestions() {
  if (quizActiveSubject === "Toán") return mathQuizByGrade[currentGrade()] || questionBank.Toán;
  return questionBank[quizActiveSubject] || questionBank.Sử;
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(sessionStorageKey) || "null");
  } catch {
    localStorage.removeItem(sessionStorageKey);
    return null;
  }
}

function setAuthMessage(message, type = "info") {
  authMessage.textContent = message;
  authMessage.className = `auth-message visible ${type}`;
}

function setAuthMode(mode) {
  authMode = mode;
  const registering = mode === "signup";
  document.querySelector("#authTitle").textContent = registering ? "Tạo tài khoản" : "Đăng nhập";
  document.querySelector("#authSubmit").textContent = registering ? "Tạo tài khoản học tập" : "Đăng nhập";
  document.querySelector("#authSwitch").textContent = registering ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Tạo tài khoản mới";
  authNameInput.hidden = !registering;
  document.querySelector("#authNameLabel").hidden = !registering;
  authNameInput.required = registering;
  document.querySelector("#authPassword").autocomplete = registering ? "new-password" : "current-password";
  authMessage.className = "auth-message";
}

function authConfigured() {
  const config = window.EDUSPARK_CONFIG || {};
  return /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(config.supabaseUrl || "") && Boolean(config.supabaseAnonKey);
}

async function supabaseRequest(path, { method = "GET", token, body, prefer } = {}) {
  const config = window.EDUSPARK_CONFIG;
  const headers = {
    "Content-Type": "application/json",
    apikey: config.supabaseAnonKey
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (prefer) headers.Prefer = prefer;
  const response = await fetch(`${config.supabaseUrl.replace(/\/$/, "")}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });
  let result = null;
  try {
    result = await response.json();
  } catch {
    result = null;
  }
  if (!response.ok) {
    throw new Error(result?.msg || result?.message || result?.error_description || result?.error || result?.hint || "Không thể kết nối tài khoản. Vui lòng thử lại.");
  }
  return result;
}

function setSignedInUser(user) {
  currentUser = user;
  const displayName = user?.user_metadata?.display_name || user?.email?.split("@")[0] || "Học sinh";
  document.querySelector("#profileName").textContent = displayName;
  document.querySelector("#profileCaption").textContent = "Tài khoản học tập";
  document.querySelector("#authButton").textContent = "Tài khoản";
  document.querySelector("#authLogout").hidden = false;
  document.querySelector("#authSwitch").hidden = true;
  document.querySelector("#authForm").hidden = true;
  document.querySelector("#authTitle").textContent = "Tài khoản của con";
  document.querySelector(".auth-intro").textContent = user ? `Đang đồng bộ tiến độ với ${user.email}.` : "Lưu tiến độ học tập và tiếp tục trên các thiết bị của con.";
}

function setSignedOut() {
  currentUser = null;
  document.querySelector("#profileName").textContent = "Khách";
  document.querySelector("#profileCaption").textContent = "Tài khoản học tập";
  document.querySelector("#authButton").textContent = "Đăng nhập";
  document.querySelector("#authLogout").hidden = true;
  document.querySelector("#authSwitch").hidden = false;
  document.querySelector("#authForm").hidden = false;
  setAuthMode("login");
}

function openAuth() {
  const session = getSession();
  authOverlay.classList.add("open");
  authOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (session?.access_token && currentUser) {
    setSignedInUser(currentUser);
    authMessage.className = "auth-message";
    return;
  }
  setSignedOut();
  if (!authConfigured()) {
    setAuthMessage("Đăng nhập nhiều thiết bị chưa được kết nối. Cần cấu hình dự án Supabase và bật chính sách bảo vệ dữ liệu trước khi tạo tài khoản.", "info");
    document.querySelector("#authSetupLink").hidden = false;
  } else {
    document.querySelector("#authSetupLink").hidden = true;
  }
}

function closeAuth() {
  authOverlay.classList.remove("open");
  authOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

async function saveProgress() {
  const progress = {
    selected_grade: currentGrade(),
    completed_lessons: completedLessons
  };
  localStorage.setItem(localProgressKey, JSON.stringify(progress));
  const session = getSession();
  if (!session?.access_token || !currentUser?.id || !authConfigured()) return;
  await supabaseRequest("/rest/v1/student_progress?on_conflict=user_id", {
    method: "POST",
    token: session.access_token,
    prefer: "resolution=merge-duplicates,return=minimal",
    body: {
      user_id: currentUser.id,
      selected_grade: progress.selected_grade,
      completed_lessons: progress.completed_lessons,
      updated_at: new Date().toISOString()
    }
  });
}

async function loadProgress(session) {
  if (!session?.access_token || !currentUser?.id || !authConfigured()) return;
  const rows = await supabaseRequest(`/rest/v1/student_progress?select=selected_grade,completed_lessons&user_id=eq.${encodeURIComponent(currentUser.id)}`, { token: session.access_token });
  const record = rows?.[0];
  if (!record) return;
  if (record.selected_grade >= 1 && record.selected_grade <= 12) {
    gradeLabel.textContent = `Lớp ${record.selected_grade}`;
    localStorage.setItem("eduspark.grade", String(record.selected_grade));
    renderGrades();
    renderSubjects();
  }
  completedLessons = Array.isArray(record.completed_lessons) ? record.completed_lessons : [];
  syncGradeUi();
}

async function restoreSession() {
  const session = getSession();
  if (!session?.access_token || !authConfigured()) return;
  let activeSession = session;
  let user;
  try {
    user = await supabaseRequest("/auth/v1/user", { token: activeSession.access_token });
  } catch {
    if (!activeSession.refresh_token) {
      localStorage.removeItem(sessionStorageKey);
      setSignedOut();
      return;
    }
    try {
      activeSession = await supabaseRequest("/auth/v1/token?grant_type=refresh_token", {
        method: "POST",
        body: { refresh_token: activeSession.refresh_token }
      });
      localStorage.setItem(sessionStorageKey, JSON.stringify(activeSession));
      user = activeSession.user;
    } catch {
      localStorage.removeItem(sessionStorageKey);
      setSignedOut();
      return;
    }
  }
  setSignedInUser(user);
  try {
    await loadProgress(activeSession);
  } catch {
    showToast("Đăng nhập được nhưng chưa đồng bộ tiến độ. Hãy kiểm tra cấu hình dữ liệu Supabase.");
  }
}

async function signOut() {
  const session = getSession();
  try {
    if (session?.access_token && authConfigured()) {
      await supabaseRequest("/auth/v1/logout", { method: "POST", token: session.access_token });
    }
  } catch (error) {
    setAuthMessage(`Không thể đăng xuất khỏi máy chủ: ${error.message}`, "error");
    return;
  }
  localStorage.removeItem(sessionStorageKey);
  setSignedOut();
  closeAuth();
}

async function handleAuthSubmit(event) {
  event.preventDefault();
  if (!authConfigured()) {
    setAuthMessage("Chưa kết nối Supabase. Tài khoản chưa thể tạo hoặc đồng bộ cho đến khi hoàn tất cấu hình.", "error");
    return;
  }
  const email = document.querySelector("#authEmail").value.trim();
  const password = document.querySelector("#authPassword").value;
  const displayName = authNameInput.value.trim();
  const path = authMode === "signup" ? "/auth/v1/signup" : "/auth/v1/token?grant_type=password";
  const payload = authMode === "signup"
    ? { email, password, data: { display_name: displayName } }
    : { email, password };
  const submitButton = document.querySelector("#authSubmit");
  submitButton.disabled = true;
  submitButton.textContent = "Đang xử lý…";
  try {
    const response = await supabaseRequest(path, { method: "POST", body: payload });
    if (!response?.access_token) {
      setAuthMode("login");
      setAuthMessage("Tài khoản đã được tạo. Hãy mở email để xác nhận, sau đó quay lại đăng nhập.", "success");
      return;
    }
    localStorage.setItem(sessionStorageKey, JSON.stringify(response));
    setSignedInUser(response.user);
    closeAuth();
    showToast(authMode === "signup" ? "Tài khoản đã sẵn sàng" : "Đăng nhập thành công");
    try {
      await loadProgress(response);
    } catch (error) {
      showToast(`Đã đăng nhập, nhưng chưa tải được tiến độ: ${error.message}`);
    }
    if (!completedLessons.length) {
      try {
        await saveProgress();
      } catch (error) {
        showToast(`Đã đăng nhập nhưng chưa lưu được tiến độ: ${error.message}`);
      }
    }
  } catch (error) {
    setAuthMessage(error.message, "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = authMode === "signup" ? "Tạo tài khoản học tập" : "Đăng nhập";
  }
}

function renderGrades() {
  gradeMenu.innerHTML = "";
  for (let grade = 1; grade <= 12; grade++) {
    const button = document.createElement("button");
    button.textContent = `Lớp ${grade}`;
    button.dataset.grade = grade;
    button.setAttribute("aria-current", String(grade === currentGrade()));
    gradeMenu.appendChild(button);
  }
}

function renderSubjects() {
  const gradeInfo = window.EDUSPARK_CURRICULUM.grades[currentGrade()];
  subjectGrid.innerHTML = gradeInfo.subjects.map((subject) => {
    const style = subjectStyles[subject] || { icon: "✦", color: "#6757d9", tint: "#f0edff" };
    const unitCount = gradeInfo.topics[subject]?.length || 0;
    return `
    <button class="subject-card" data-subject="${subject}" style="--tint:${style.tint}">
      <span class="subject-icon" style="color:${style.color};background:${style.tint}">${style.icon}</span>
      <strong>${subject}</strong>
      <small>${unitCount} chủ đề trong lộ trình</small>
    </button>
  `;
  }).join("");
}

function syncGradeUi() {
  const grade = currentGrade();
  const mathUnits = window.EDUSPARK_CURRICULUM.grades[grade].topics.Toán;
  const completed = completedLessons.filter((key) => key.startsWith(`${grade}:Toán:`)).length;
  const percent = Math.min(100, Math.round((completed / mathUnits.length) * 100));
  document.querySelector("#courseTitle").textContent = mathUnits[0][0];
  document.querySelector("#courseDescription").textContent = `Lộ trình Toán · Lớp ${grade}`;
  document.querySelector(".course-meta span:last-child").textContent = `Lớp ${grade}`;
  document.querySelector("#startLearningButton small").textContent = `Vào bài học Toán lớp ${grade}`;
  document.querySelector("#courseProgressBar").style.width = `${percent}%`;
  document.querySelector("#courseProgressLabel").textContent = `${percent}%`;
  if (!window.EDUSPARK_CURRICULUM.grades[grade].topics[currentSubject]) currentSubject = "Toán";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function openLesson(subjectName) {
  const grade = currentGrade();
  currentSubject = subjectName;
  currentTopicIndex = 0;
  lessonGrade.textContent = `Lớp ${grade} • ${subjectName}`;
  lessonTitle.textContent = subjectName;
  lessonOverlay.classList.add("open");
  lessonOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderLessonTab("roadmap", subjectName);
}

function openQuiz(subject = "Toán") {
  quizActiveSubject = quizSubjectFor(subject);
  quizIndex = 0;
  quizAnswers = [];
  quizSeconds = 600;
  document.querySelector("#quizGrade").textContent = `Lớp ${currentGrade()} • ${subject}`;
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
  const questions = currentQuizQuestions();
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
  const questions = currentQuizQuestions();
  let score = 0;
  const feedback = questions.map((question, index) => {
    const correct = quizAnswers[index] === question[2];
    if (correct) score++;
    return { correct, question, chosen: quizAnswers[index] };
  });
  const point = Math.round((score / questions.length) * 10);
  const completedKey = `${currentGrade()}:${currentSubject}:${currentTopicIndex}`;
  if (!completedLessons.includes(completedKey)) completedLessons.push(completedKey);
  saveProgress().catch((error) => showToast(`Không lưu được tiến độ: ${error.message}`));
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
  const grade = currentGrade();
  const topics = window.EDUSPARK_CURRICULUM.grades[grade].topics[subjectShort] || [];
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
    const explanation = explanations[quizSubjectFor(subjectShort)] || explanations.Toán;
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
syncGradeUi();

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
  renderGrades();
  renderSubjects();
  syncGradeUi();
  localStorage.setItem("eduspark.grade", String(currentGrade()));
  saveProgress()
    .then(() => showToast(`Đã mở chương trình ${button.textContent}`))
    .catch((error) => showToast(`Đã đổi lớp; không lưu được tiến độ: ${error.message}`));
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".grade-picker")) {
    gradeMenu.classList.remove("open");
    gradeButton.setAttribute("aria-expanded", "false");
  }
});

subjectGrid.addEventListener("click", (event) => {
  const card = event.target.closest(".subject-card");
  if (card) openLesson(card.dataset.subject);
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
    if (activeTab === "roadmap") currentTopicIndex = 0;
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
  const questions = currentQuizQuestions();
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
    else if (item.dataset.view === "learn") openLesson(currentSubject);
    else if (item.dataset.view !== "home") showToast(`Đang mở ${item.textContent.trim()}`);
  });
});

document.querySelectorAll(".mini-play").forEach((button) => {
  button.addEventListener("click", () => openQuiz(button.dataset.subject || "Toán"));
});

document.querySelector("#continueButton").addEventListener("click", () => openLesson("Toán"));
document.querySelector("#startLearningButton").addEventListener("click", () => openLesson("Toán"));
document.querySelector("#searchButton").addEventListener("click", () => showToast("Tìm kiếm bài học"));
document.querySelector("#notifyButton").addEventListener("click", () => showToast("Con không có thông báo mới"));
document.querySelector("#profileButton").addEventListener("click", openAuth);
document.querySelector("#authButton").addEventListener("click", openAuth);
document.querySelector("#authSwitch").addEventListener("click", () => setAuthMode(authMode === "login" ? "signup" : "login"));
document.querySelector("#authForm").addEventListener("submit", handleAuthSubmit);
document.querySelector("#authLogout").addEventListener("click", signOut);
document.querySelector("#authClose").addEventListener("click", closeAuth);
document.querySelector("#authOverlay").addEventListener("click", (event) => {
  if (event.target === authOverlay) closeAuth();
});
document.querySelector("#viewAllSubjects").addEventListener("click", () => showToast("Đã tải đủ môn học của lớp"));
document.querySelector("#viewAllCourses").addEventListener("click", () => openLesson("Toán"));

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

restoreSession();

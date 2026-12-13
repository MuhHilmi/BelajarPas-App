// BelajarPas – application logic

const PAGES = {
    landing: "page-landing",
    quiz: "page-quiz",
    identity: "page-identity",
    result: "page-result",
};

const CATEGORY_MAP = {
    A: "visual",
    B: "auditory",
    C: "kinesthetic",
};

const CATEGORY_LABELS = {
    visual: "Visual",
    auditory: "Auditori",
    kinesthetic: "Kinestetik",
};

// Bank pertanyaan (8 pertanyaan, 3 opsi masing-masing).
const QUESTIONS = [
    {
        id: 1,
        text: "Ketika mempelajari materi baru, cara apa yang paling kamu sukai?",
        options: [
            { label: "A", text: "Membaca buku, catatan, atau diagram dengan gambar.", category: "A" },
            { label: "B", text: "Mendengarkan penjelasan langsung atau rekaman.", category: "B" },
            { label: "C", text: "Langsung praktik atau bereksperimen.", category: "C" },
        ],
    },
    {
        id: 2,
        text: "Saat mengingat informasi, hal apa yang paling membantumu?",
        options: [
            { label: "A", text: "Memvisualisasikan gambar atau tulisan di pikiran.", category: "A" },
            { label: "B", text: "Mengingat dengan mendengarkan ulang kata-katanya.", category: "B" },
            { label: "C", text: "Mengingat melalui gerakan atau aktivitas fisik.", category: "C" },
        ],
    },
    {
        id: 3,
        text: "Ketika guru menjelaskan materi, kamu lebih suka bagaimana?",
        options: [
            { label: "A", text: "Dengan presentasi slide, gambar, atau infografik.", category: "A" },
            { label: "B", text: "Mendengar langsung penjelasan lisan dari guru.", category: "B" },
            { label: "C", text: "Demonstrasi langsung atau latihan di lapangan.", category: "C" },
        ],
    },
    {
        id: 4,
        text: "Bagaimana cara favoritmu memahami instruksi?",
        options: [
            { label: "A", text: "Membaca instruksi yang ditulis dengan jelas.", category: "A" },
            { label: "B", text: "Mendengarkan instruksi yang disampaikan langsung.", category: "B" },
            { label: "C", text: "Melihat contoh langsung lalu mencoba sendiri.", category: "C" },
        ],
    },
    {
        id: 5,
        text: "Saat belajar untuk ujian, aktivitas apa yang paling sering kamu lakukan?",
        options: [
            { label: "A", text: "Membuat mind map, catatan berwarna, atau rangkuman visual.", category: "A" },
            { label: "B", text: "Membaca keras atau mendiskusikan dengan teman.", category: "B" },
            { label: "C", text: "Mengerjakan soal latihan dan simulasi ujian.", category: "C" },
        ],
    },
    {
        id: 6,
        text: "Ketika mempelajari sesuatu yang sulit, apa yang biasanya kamu lakukan?",
        options: [
            { label: "A", text: "Mencari video tutorial atau ilustrasi yang menjelaskannya.", category: "A" },
            { label: "B", text: "Menanyakan kepada orang lain atau mencari penjelasan lisan.", category: "B" },
            { label: "C", text: "Mencoba terus-menerus sampai paham dengan cara sendiri.", category: "C" },
        ],
    },
    {
        id: 7,
        text: "Aktivitas belajar seperti apa yang paling menarik bagimu?",
        options: [
            { label: "A", text: "Menggambar, membuat diagram, atau merapikan catatan visual.", category: "A" },
            { label: "B", text: "Mendengarkan podcast, ceramah, atau diskusi kelompok.", category: "B" },
            { label: "C", text: "Latihan langsung, percobaan, atau role play.", category: "C" },
        ],
    },
    {
        id: 8,
        text: "Jika harus mempelajari keterampilan baru, bagaimana kamu memulainya?",
        options: [
            { label: "A", text: "Membaca panduan atau tutorial dengan gambar langkah demi langkah.", category: "A" },
            { label: "B", text: "Menonton video penjelasan atau meminta orang menjelaskannya.", category: "B" },
            { label: "C", text: "Langsung mencoba dan bereksperimen dengan tangan sendiri.", category: "C" },
        ],
    },
];

const TOTAL_QUESTIONS = QUESTIONS.length;

// State kuis selama sesi berlangsung (tidak disimpan ke storage).
const quizState = {
    currentQuestion: 0,
    answers: [], // index = nomor pertanyaan - 1, value = 'A'|'B'|'C'
    user: { name: "", email: "" },
    scores: { visual: 0, auditory: 0, kinesthetic: 0 },
};

// Tampilkan satu halaman, sembunyikan yang lain.
function showPage(pageId) {
    Object.values(PAGES).forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove("visible");
        el.classList.add("hidden");
    });
    const target = document.getElementById(pageId);
    if (target) {
        target.classList.remove("hidden");
        target.classList.add("visible");
    }
    window.scrollTo(0, 0);
}

// Pindahkan fokus ke judul halaman agar terbaca pembaca layar.
function focusHeading(selector) {
    const heading = document.querySelector(selector);
    if (heading) heading.focus({ preventScroll: true });
}

// Hitung ulang skor berdasarkan jawaban yang tersimpan.
function computeScores() {
    const scores = { visual: 0, auditory: 0, kinesthetic: 0 };
    quizState.answers.forEach((answer) => {
        if (!answer) return;
        const category = CATEGORY_MAP[answer];
        if (category) scores[category] += 1;
    });
    return scores;
}

// Render progress bar dan counter.
function updateProgress() {
    const progress = document.getElementById("progress-container");
    const counter = document.getElementById("question-counter");
    const answered = quizState.answers.filter(Boolean).length;
    if (progress) {
        progress.innerHTML = QUESTIONS.map((_, i) => {
            const done = quizState.answers[i] ? "done" : "";
            const current = i === quizState.currentQuestion ? "current" : "";
            return `<span class="${done} ${current}"></span>`;
        }).join("");
        progress.setAttribute("aria-valuenow", answered);
    }
    if (counter) counter.textContent = `Pertanyaan ${quizState.currentQuestion + 1} dari ${TOTAL_QUESTIONS}`;
}

// Render pertanyaan saat ini dan opsi jawaban.
function renderQuestion(direction = 1) {
    const container = document.getElementById("quiz-container");
    if (!container) return;

    const q = QUESTIONS[quizState.currentQuestion];
    const selected = quizState.answers[quizState.currentQuestion] || null;
    const isLast = quizState.currentQuestion === TOTAL_QUESTIONS - 1;

    container.innerHTML = `
        <form class="question-card" id="question-form" style="--from: ${direction * 12}px">
            <fieldset>
                <legend><h1 class="question-text" tabindex="-1">${q.text}</h1></legend>
                <div class="options" id="options-container">
                    ${q.options
                        .map(
                            (opt) => `
                        <label class="option">
                            <input type="radio" name="answer" value="${opt.label}" ${selected === opt.label ? "checked" : ""}>
                            <span class="option-letter" aria-hidden="true">${opt.label}</span>
                            <span class="option-text">${opt.text}</span>
                        </label>
                    `
                        )
                        .join("")}
                </div>
            </fieldset>
            <div class="nav-actions">
                <button id="btn-prev" class="btn btn-outline" type="button" ${quizState.currentQuestion === 0 ? "disabled" : ""}>
                    Sebelumnya
                </button>
                <button id="btn-next" class="btn btn-primary" type="submit" ${!selected ? "disabled" : ""}>
                    ${isLast ? "Lihat Hasil" : "Selanjutnya"}
                </button>
            </div>
            <p class="key-hint">Bisa juga pakai keyboard: tekan A, B, atau C, lalu Enter.</p>
        </form>
    `;

    const form = document.getElementById("question-form");
    form.addEventListener("change", (event) => selectOption(event.target.value));
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        goNext();
    });
    document.getElementById("btn-prev").onclick = () => goToQuestion(quizState.currentQuestion - 1, -1);
}

function goToQuestion(index, direction) {
    quizState.currentQuestion = index;
    updateProgress();
    renderQuestion(direction);
    focusHeading(".question-text");
}

function goNext() {
    if (!quizState.answers[quizState.currentQuestion]) return;
    if (quizState.currentQuestion === TOTAL_QUESTIONS - 1) {
        quizState.scores = computeScores();
        showPage(PAGES.identity);
        renderIdentity();
        focusHeading("#identity-container h1");
    } else {
        goToQuestion(quizState.currentQuestion + 1, 1);
    }
}

// Pilih opsi jawaban dan simpan ke state (tanpa render ulang, fokus tetap).
function selectOption(label) {
    quizState.answers[quizState.currentQuestion] = label;
    const radio = document.querySelector(`#question-form input[value="${label}"]`);
    if (radio) radio.checked = true;
    document.getElementById("btn-next").disabled = false;
    updateProgress();
}

// Pintasan keyboard A/B/C dan Enter di halaman kuis.
function handleQuizKeys(event) {
    const quiz = document.getElementById(PAGES.quiz);
    if (!quiz.classList.contains("visible") || event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toUpperCase();
    if (CATEGORY_MAP[key]) {
        selectOption(key);
        document.querySelector(`#question-form input[value="${key}"]`).focus();
    } else if (event.key === "Enter" && event.target.type !== "button" && event.target.type !== "submit") {
        event.preventDefault();
        goNext();
    }
}

// Validasi email sederhana.
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Render form identitas.
function renderIdentity() {
    const container = document.getElementById("identity-container");
    if (!container) return;

    container.innerHTML = `
        <article class="identity-card">
            <h1 tabindex="-1">Satu langkah lagi</h1>
            <p class="identity-desc">Isi nama dan email untuk melihat hasil kuismu.</p>
            <form id="identity-form" novalidate>
                <div class="form-field">
                    <label for="identity-name">Nama</label>
                    <input type="text" id="identity-name" autocomplete="given-name" required aria-describedby="name-error" placeholder="Nama panggilanmu" value="${escapeHtml(quizState.user.name)}">
                    <p id="name-error" class="error-msg hidden" role="alert">Nama tidak boleh kosong.</p>
                </div>
                <div class="form-field">
                    <label for="identity-email">Email</label>
                    <input type="email" id="identity-email" autocomplete="email" required aria-describedby="email-error" placeholder="nama@contoh.com" value="${escapeHtml(quizState.user.email)}">
                    <p id="email-error" class="error-msg hidden" role="alert">Masukkan email yang valid, contohnya nama@contoh.com.</p>
                </div>
                <div class="nav-actions">
                    <button id="btn-back" class="btn btn-outline" type="button">Kembali</button>
                    <button id="btn-submit-identity" class="btn btn-primary" type="submit">Lihat Hasil</button>
                </div>
                <p class="privacy-note">Nama dan email hanya dipakai di halaman ini. Tidak disimpan dan tidak dikirim ke mana pun.</p>
            </form>
        </article>
    `;

    const nameInput = document.getElementById("identity-name");
    const emailInput = document.getElementById("identity-email");

    function setError(input, errorId, invalid) {
        input.setAttribute("aria-invalid", String(invalid));
        document.getElementById(errorId).classList.toggle("hidden", !invalid);
    }

    // Hilangkan pesan kesalahan begitu pengguna mulai memperbaiki.
    nameInput.oninput = () => setError(nameInput, "name-error", false);
    emailInput.oninput = () => setError(emailInput, "email-error", false);

    document.getElementById("btn-back").onclick = () => {
        quizState.user = { name: nameInput.value, email: emailInput.value };
        showPage(PAGES.quiz);
        goToQuestion(TOTAL_QUESTIONS - 1, -1);
    };

    document.getElementById("identity-form").onsubmit = (event) => {
        event.preventDefault();
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const nameInvalid = !name;
        const emailInvalid = !isValidEmail(email);

        setError(nameInput, "name-error", nameInvalid);
        setError(emailInput, "email-error", emailInvalid);
        if (nameInvalid || emailInvalid) {
            (nameInvalid ? nameInput : emailInput).focus();
            return;
        }

        quizState.user = { name, email };
        quizState.scores = computeScores();
        showPage(PAGES.result);
        renderResult();
        focusHeading("#result-container h1");
    };
}

// Hilangkan tag HTML agar aman ditampilkan di UI.
function escapeHtml(text) {
    if (!text) return "";
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Deskripsi kategori.
const CATEGORY_DESCRIPTIONS = {
    visual: "Kamu cenderung lebih nyaman memahami informasi melalui gambar, warna, diagram, dan catatan visual.",
    auditory: "Kamu cenderung lebih nyaman memahami informasi melalui pendengaran, diskusi, dan penjelasan lisan.",
    kinesthetic: "Kamu cenderung lebih nyaman memahami informasi melalui aktivitas praktik, simulasi, dan pengalaman langsung.",
};

// Tips belajar per kategori.
const CATEGORY_TIPS = {
    visual: [
        "Gunakan mind map untuk merangkum materi.",
        "Tandai informasi penting menggunakan warna.",
        "Gunakan diagram atau ilustrasi untuk memahami konsep.",
    ],
    auditory: [
        "Dengar ulang penjelasan melalui rekaman atau podcast.",
        "Diskusikan materi dengan teman atau kelompok belajar.",
        "Baca keras materi yang sedang dipelajari.",
    ],
    kinesthetic: [
        "Lakukan praktik langsung atau simulasi materi.",
        "Gerakkan tubuh atau lakukan percobaan saat mempelajari konsep baru.",
        "Gunakan kartu belajar (flashcard) sambil bergerak.",
    ],
};

// Tentukan kategori dengan skor tertinggi, termasuk kombinasi jika seri.
function getWinners() {
    const { visual, auditory, kinesthetic } = quizState.scores;
    const maxScore = Math.max(visual, auditory, kinesthetic);
    const winners = [];
    if (visual === maxScore) winners.push("visual");
    if (auditory === maxScore) winners.push("auditory");
    if (kinesthetic === maxScore) winners.push("kinesthetic");
    return winners;
}

function winnerLabel(winners) {
    return winners.map((w) => CATEGORY_LABELS[w]).join("–");
}

// Posisi sudut segitiga pada viewBox peta.
const MAP_CORNERS = {
    visual: [200, 64],
    auditory: [48, 304],
    kinesthetic: [352, 304],
};

// Titik pada segitiga = rata-rata sudut, ditimbang skor tiap kategori.
function mapPoint(scores) {
    const keys = Object.keys(MAP_CORNERS);
    const total = keys.reduce((sum, k) => sum + scores[k], 0);
    return [0, 1].map((axis) => keys.reduce((sum, k) => sum + MAP_CORNERS[k][axis] * scores[k], 0) / total);
}

// Peta segitiga: satu titik untuk setiap kemungkinan susunan skor.
// Jika `scores` diberikan, posisi pengguna ditandai.
function renderMap(scores) {
    const dots = [];
    for (let visual = 0; visual <= TOTAL_QUESTIONS; visual += 1) {
        for (let auditory = 0; auditory <= TOTAL_QUESTIONS - visual; auditory += 1) {
            const combo = { visual, auditory, kinesthetic: TOTAL_QUESTIONS - visual - auditory };
            const [x, y] = mapPoint(combo);
            const max = Math.max(...Object.values(combo));
            const classes = Object.keys(combo).filter((k) => combo[k] === max).map((k) => `d-${k}`);
            dots.push(`<circle class="map-dot ${classes.join(" ")}" cx="${x}" cy="${y}" r="5.5"/>`);
        }
    }

    let you = "";
    let label = "Peta segitiga preferensi belajar: Visual, Auditori, dan Kinestetik.";
    if (scores) {
        const [x, y] = mapPoint(scores);
        you = `<g class="map-you" style="--x: ${x}px; --y: ${y}px"><circle r="15"/><circle r="6.5"/></g>`;
        label = `Posisimu pada peta: Visual ${scores.visual}, Auditori ${scores.auditory}, Kinestetik ${scores.kinesthetic}.`;
    }

    return `
        <svg class="map ${scores ? "map-result" : ""}" viewBox="0 0 400 356" role="img" aria-label="${label}">
            <path class="map-area" d="M200 28 L386 326 L14 326 Z"/>
            <text class="map-label" x="200" y="16" text-anchor="middle">Visual</text>
            <text class="map-label" x="14" y="350">Auditori</text>
            <text class="map-label" x="386" y="350" text-anchor="end">Kinestetik</text>
            ${dots.join("")}
            ${you}
        </svg>
    `;
}

function renderScoreRow(key) {
    const score = quizState.scores[key];
    const segments = QUESTIONS.map((_, i) => `<span class="${i < score ? "done" : ""}"></span>`).join("");
    return `
        <div class="score-row cat-${key}">
            <span class="score-label">${CATEGORY_LABELS[key]}</span>
            <div class="score-bar" aria-hidden="true">${segments}</div>
            <span class="score-value">${score}<span class="sr-only"> dari ${TOTAL_QUESTIONS}</span></span>
        </div>
    `;
}

// Tips dikelompokkan per kategori pemenang.
function renderTipGroup(key) {
    return `
        <div class="tip-group cat-${key}">
            <h3><svg class="icon" aria-hidden="true"><use href="#icon-${key}"/></svg>${CATEGORY_LABELS[key]}</h3>
            <ul>${CATEGORY_TIPS[key].map((t) => `<li>${t}</li>`).join("")}</ul>
        </div>
    `;
}

function resetState() {
    quizState.currentQuestion = 0;
    quizState.answers = [];
    quizState.user = { name: "", email: "" };
    quizState.scores = { visual: 0, auditory: 0, kinesthetic: 0 };
}

function renderResult() {
    const container = document.getElementById("result-container");
    if (!container) return;

    const winners = getWinners();
    const description = winners.length > 1
        ? `Kamu memiliki kombinasi preferensi belajar: skor ${winnerLabel(winners).replace(/–/g, " dan ")} sama tinggi. Coba gabungkan tips dari keduanya.`
        : CATEGORY_DESCRIPTIONS[winners[0]];

    container.innerHTML = `
        <article class="result-card">
            <div>
                <p class="result-greeting">Halo, ${escapeHtml(quizState.user.name)}! Preferensi belajarmu</p>
                <h1 tabindex="-1">${winnerLabel(winners)}</h1>
                <p class="result-description">${description}</p>
                <div class="result-scores">
                    <h2>Skor tiap kategori</h2>
                    ${Object.keys(CATEGORY_LABELS).map(renderScoreRow).join("")}
                </div>
            </div>

            <figure>
                ${renderMap(quizState.scores)}
            </figure>

            <div class="result-tips">
                <h2>Tips belajar untukmu</h2>
                <div class="tip-groups">${winners.map(renderTipGroup).join("")}</div>
            </div>

            <div class="result-footer">
                <p class="result-disclaimer">Hasil ini adalah gambaran preferensi belajar untuk refleksi pribadi, bukan diagnosis ilmiah atau penilaian kemampuan akademik.</p>
                <button id="btn-retake" class="btn btn-outline" type="button">Ulangi Kuis</button>
            </div>
        </article>
    `;

    document.getElementById("btn-retake").onclick = () => {
        resetState();
        // Kosongkan isi halaman agar data lama tidak tertinggal di DOM.
        ["quiz-container", "identity-container", "result-container"].forEach((id) => {
            document.getElementById(id).innerHTML = "";
        });
        showPage(PAGES.landing);
        focusHeading("#page-landing h1");
    };
}

// Inisialisasi aplikasi.
function init() {
    showPage(PAGES.landing);
    document.getElementById("hero-map").innerHTML = renderMap(null);
    document.addEventListener("keydown", handleQuizKeys);

    const btnStart = document.getElementById("btn-start");
    if (btnStart) {
        btnStart.addEventListener("click", () => {
            resetState();
            showPage(PAGES.quiz);
            goToQuestion(0, 1);
        });
    }
}

document.addEventListener("DOMContentLoaded", init);

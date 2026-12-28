// ET2031 – Lộ trình học tương tác (18 chặng bao phủ trọn 320 câu + 6 bộ Slide llethi)
// Hỗ trợ 4 chế độ: Cấp tốc 7 ngày · Chuẩn 14 ngày · Chắc gốc 5 tuần · Tự chọn ngày thi
(function () {
  const GOALS = [
    { id: "pass", label: "Qua môn (≥ 60%)", threshold: 0.6, scoreTarget: "24+/40", desc: "Tập trung nắm chắc câu mức chuẩn và các dạng lặp lại nhiều năm." },
    { id: "good", label: "Đạt chuẩn Khá/Giỏi (≥ 80%)", threshold: 0.8, scoreTarget: "32+/40", desc: "Mục tiêu chuẩn bộ đề LT-2031: thành thạo ≥ 32/40 mỗi phần." },
    { id: "master", label: "Săn điểm A/A+ (≥ 90%)", threshold: 0.9, scoreTarget: "36+/40", desc: "Chinh phục cả 88 câu khó (★) và luyện đề bấm giờ 75 phút." }
  ];

  const MODES = [
    { id: "sprint7", label: "⚡ Cấp tốc 7 ngày", days: 7, unit: "Ngày", pace: "~2.5–3 giờ/ngày · 2–3 chặng/ngày", desc: "Ưu tiên tốc độ cho tuần cuối trước kỳ thi, bao phủ đủ 8 chuyên đề theo đúng tỉ trọng đề thật." },
    { id: "standard14", label: "🎯 Chuẩn 14 ngày", days: 14, unit: "Ngày", pace: "~1.5 giờ/ngày · 1–2 chặng/ngày", desc: "Nhịp độ cân bằng nhất: mỗi ngày đọc 1–2 mục Slide llethi rồi luyện ngay 20–40 câu." },
    { id: "deep35", label: "🏆 Chắc gốc 5 tuần", days: 35, unit: "Tuần", pace: "~45–60 phút/ngày · 3–4 chặng/tuần", desc: "Học bài bản từ nền tảng, tự lần vết code kỹ từng câu và làm chủ toàn bộ 88 câu khó (★)." },
    { id: "custom", label: "📅 Theo ngày thi của bạn", days: 14, unit: "Ngày", pace: "Tự động phân bổ theo lịch thi thực tế", desc: "Nhập ngày thi cuối kỳ ET2031 để hệ thống chia lịch học từng ngày từ hôm nay đến sát ngày thi." }
  ];

  const PHASES = [
    { id: 1, name: "Giai đoạn 1 · Nền tảng C/C++, Toán tử & Hàm", weight: "24% đề thật", color: "indigo" },
    { id: 2, name: "Giai đoạn 2 · Mảng & Con trỏ (Xương sống ET2031)", weight: "26% đề thật", color: "primary" },
    { id: 3, name: "Giai đoạn 3 · Xâu ký tự, Struct/Union & Bitwise", weight: "29% đề thật", color: "warn" },
    { id: 4, name: "Giai đoạn 4 · OOP (Class) & Chủ đề nâng cao", weight: "22% đề thật", color: "indigo" },
    { id: 5, name: "Giai đoạn 5 · Tổng ôn, Vá lỗ hổng & Thi thử 75 phút", weight: "Chốt điểm A/A+", color: "success" }
  ];

  // 18 chặng học (M1..M16 bao phủ chính xác 16 × 20 = 320 câu hỏi không trùng lặp; M17..M18 tổng ôn & thi thử)
  const MODULES = [
    {
      id: "M1", phase: 1, type: "slice", part: 8, range: [1, 20], estMin: 35,
      title: "Nhập môn C/C++, Toán tử & Luồng điều khiển",
      slides: [
        { id: "C1", label: "Slide C1 (tr. 4, 7, 13)", pdfPage: 7 },
        { id: "C2", label: "Slide C2 (tr. 5–18)", pdfPage: 14 }
      ],
      checklist: "Phân biệt 3 loại lỗi (cú pháp/chạy/logic), bẫy switch thiếu break (fall-through), ++/-- tiền tố vs hậu tố, if (a = 0).",
      slots: { sprint7: 1, standard14: 1, deep35: 1 }
    },
    {
      id: "M2", phase: 1, type: "slice", part: 8, range: [21, 40], estMin: 35,
      title: "Hàm, Tham chiếu (&), Overload & Tham số mặc định",
      slides: [
        { id: "C5", label: "Slide C5 (tr. 4–12, 18–20)", pdfPage: 12 },
        { id: "C4", label: "Slide C4 (tr. 18–19)", pdfPage: 18 }
      ],
      checklist: "Quy tắc truyền tham trị vs tham chiếu, nạp chồng hàm (tránh ambiguous), chia nguyên, chuyển kiểu ngầm & ngắn mạch.",
      slots: { sprint7: 1, standard14: 2, deep35: 1 }
    },
    {
      id: "M3", phase: 2, type: "slice", part: 2, range: [1, 20], estMin: 35,
      title: "Mảng 1–2 chiều & Thao tác duyệt, chèn, đảo mảng",
      slides: [
        { id: "C4", label: "Slide C4 (tr. 4–11, 15–17)", pdfPage: 4 }
      ],
      checklist: "Khởi tạo thiếu phần tử = 0, công thức sizeof(a)/sizeof(a[0]), hướng dịch khi chèn/xóa mảng, lưu trữ ma trận theo hàng.",
      slots: { sprint7: 2, standard14: 3, deep35: 1 }
    },
    {
      id: "M4", phase: 2, type: "slice", part: 2, range: [21, 40], estMin: 40,
      title: "Mảng nâng cao, Decay khi truyền hàm & Thuật toán cơ bản",
      slides: [
        { id: "C4", label: "Slide C4 (tr. 6–7, 25–26)", pdfPage: 26 },
        { id: "C5", label: "Slide C5 (tr. 5, 11)", pdfPage: 11 }
      ],
      checklist: "Array-to-pointer decay (sizeof trong hàm = 8), memset theo byte, std::sort nửa khoảng [first, last), 11 câu khó ★ Mảng.",
      slots: { sprint7: 2, standard14: 4, deep35: 1 }
    },
    {
      id: "M5", phase: 2, type: "slice", part: 1, range: [1, 20], estMin: 45,
      title: "Con trỏ cốt lõi, Số học con trỏ & Con trỏ cấp 2",
      slides: [
        { id: "C4", label: "Slide C4 (tr. 18–28)", pdfPage: 24 },
        { id: "C5", label: "Slide C5 (tr. 10–12)", pdfPage: 12 }
      ],
      checklist: "Thuộc lòng *p++ vs (*p)++ vs ++*p, vẽ mũi tên con trỏ cấp 2 (**pp), hiệu hai con trỏ cùng kiểu và chỉ số âm p[-1].",
      slots: { sprint7: 2, standard14: 5, deep35: 1 }
    },
    {
      id: "M6", phase: 2, type: "slice", part: 1, range: [21, 40], estMin: 45,
      title: "Cấp phát động (new/delete), Con trỏ hàm & Little-Endian",
      slides: [
        { id: "C4", label: "Slide C4 (tr. 23, 29–30)", pdfPage: 29 },
        { id: "C1", label: "Slide C1 (tr. 4)", pdfPage: 4 },
        { id: "C5", label: "Slide C5 (tr. 17)", pdfPage: 17 }
      ],
      checklist: "Bắt lỗi memory leak / double free / sai cặp delete[], ép kiểu (char*)&x trên máy little-endian, chinh phục câu khó ★ Con trỏ.",
      slots: { sprint7: 3, standard14: 6, deep35: 1 }
    },
    {
      id: "M7", phase: 3, type: "slice", part: 4, range: [1, 20], estMin: 35,
      title: "Xâu ký tự kiểu C ('\\0'), Mã ASCII & Thư viện <cstring>",
      slides: [
        { id: "C4", label: "Slide C4 (tr. 12–13, 31)", pdfPage: 12 },
        { id: "C2", label: "Slide C2 (tr. 6–7, 11)", pdfPage: 6 }
      ],
      checklist: "Phân biệt sizeof vs strlen, mốc ASCII ('0'=48, 'A'=65, 'a'=97), bẫy strncpy không thêm '\\0', phân biệt t = s vs strcpy.",
      slots: { sprint7: 3, standard14: 7, deep35: 3 }
    },
    {
      id: "M8", phase: 3, type: "slice", part: 4, range: [21, 40], estMin: 35,
      title: "std::string, Nhập xâu cin/getline & Chuỗi nâng cao",
      slides: [
        { id: "C2", label: "Slide C2 (tr. 12)", pdfPage: 12 },
        { id: "C4", label: "Slide C4 (tr. 31)", pdfPage: 31 }
      ],
      checklist: "Xử lý trôi lệnh getline sau cin >>, các hàm find/substr/erase/npos của std::string, chuỗi thoát & câu khó ★ Xâu ký tự.",
      slots: { sprint7: 4, standard14: 7, deep35: 3 }
    },
    {
      id: "M9", phase: 3, type: "slice", part: 5, range: [1, 20], estMin: 35,
      title: "Struct, Padding/Alignment & Danh sách liên kết",
      slides: [
        { id: "C7", label: "Slide C7 (tr. 5, 11, 36)", pdfPage: 5 },
        { id: "C2", label: "Slide C2 (tr. 9, 11)", pdfPage: 9 }
      ],
      checklist: "Tính nhanh offset và sizeof(struct) có padding (64-bit), toán tử . vs ->, sao chép struct chứa mảng/con trỏ, duyệt linked list.",
      slots: { sprint7: 4, standard14: 8, deep35: 3 }
    },
    {
      id: "M10", phase: 3, type: "slice", part: 5, range: [21, 40], estMin: 40,
      title: "Bit-field, Union dùng chung bộ nhớ & Little-Endian",
      slides: [
        { id: "C1", label: "Slide C1 (tr. 4)", pdfPage: 4 },
        { id: "C4", label: "Slide C4 (tr. 6)", pdfPage: 6 }
      ],
      checklist: "Union ghi trường này đọc trường khác theo byte little-endian, kích thước bit-field & căn lề, câu khó ★ Struct/Union.",
      slots: { sprint7: 4, standard14: 8, deep35: 3 }
    },
    {
      id: "M11", phase: 3, type: "slice", part: 6, range: [1, 20], estMin: 35,
      title: "Toán tử Bitwise, Bảng ưu tiên & Mặt nạ bit (Mask)",
      slides: [
        { id: "C2", label: "Slide C2 (tr. 14, 19–20)", pdfPage: 19 },
        { id: "C1", label: "Slide C1 (tr. 4)", pdfPage: 4 }
      ],
      checklist: "Bẫy == cao hơn & | ^, thuộc 4 thao tác đặt/xóa/đảo/kiểm tra bit, đọc hiểu nhanh hàm in bit write_to_leds và Write.",
      slots: { sprint7: 5, standard14: 9, deep35: 4 }
    },
    {
      id: "M12", phase: 3, type: "slice", part: 6, range: [21, 40], estMin: 40,
      title: "Dịch bit có dấu/không dấu, Bù 2 & Integral Promotion",
      slides: [
        { id: "C2", label: "Slide C2 (tr. 6, 9, 19–20)", pdfPage: 20 }
      ],
      checklist: "Công thức bù 2 (~x = -(x+1)), x & (x-1), nâng kiểu char/short lên int, trộn int với unsigned, câu khó ★ Bitwise.",
      slots: { sprint7: 5, standard14: 9, deep35: 4 }
    },
    {
      id: "M13", phase: 4, type: "slice", part: 3, range: [1, 20], estMin: 45,
      title: "OOP: Class, Quyền truy cập, Constructor/Destructor & Copy",
      slides: [
        { id: "C7", label: "Slide C7 (tr. 3–6, 13, 22–28)", pdfPage: 22 },
        { id: "C7", label: "Slide C7 · DynamicArray (tr. 46–49)", pdfPage: 46 }
      ],
      checklist: "Vẽ sơ đồ thứ tự tạo & hủy (LIFO), phân biệt public/protected/private, bẫy shallow copy (Quy tắc 3) và constructor mặc định.",
      slots: { sprint7: 5, standard14: 10, deep35: 2 }
    },
    {
      id: "M14", phase: 4, type: "slice", part: 3, range: [21, 40], estMin: 45,
      title: "OOP nâng cao: this, friend, Operator, static & Đa hình virtual",
      slides: [
        { id: "C7", label: "Slide C7 · this & friend (tr. 31–39)", pdfPage: 31 },
        { id: "C7", label: "Slide C7 · Program 9.5 & static (tr. 41–55)", pdfPage: 41 }
      ],
      checklist: "Program 9.5 (p*2 OK vs 2*p lỗi), bảng vtable/virtual destructor, object slicing, name hiding, biến & hàm static trong class.",
      slots: { sprint7: 6, standard14: 11, deep35: 2 }
    },
    {
      id: "M15", phase: 4, type: "slice", part: 7, range: [1, 20], estMin: 40,
      title: "Template (Instantiation), Đệ quy & Biến static cục bộ",
      slides: [
        { id: "C5", label: "Slide C5 · Template & Con trỏ hàm (tr. 17, 21)", pdfPage: 21 },
        { id: "C2", label: "Slide C2 · Đệ quy power (tr. 4)", pdfPage: 4 },
        { id: "C7", label: "Slide C7 · Biến static (tr. 52)", pdfPage: 52 }
      ],
      checklist: "Đếm chính xác số hàm template được sinh ra (4u, 2.0, 'A'), vết call stack đệ quy in trước/sau lời gọi, static giữ giá trị.",
      slots: { sprint7: 6, standard14: 12, deep35: 4 }
    },
    {
      id: "M16", phase: 4, type: "slice", part: 7, range: [21, 40], estMin: 40,
      title: "Alignment (alignof/alignas), Macro #define, enum & typedef",
      slides: [
        { id: "C5", label: "Slide C5 · inline (tr. 16)", pdfPage: 16 },
        { id: "C2", label: "Slide C2 · Định danh & sizeof (tr. 5–6, 11)", pdfPage: 5 }
      ],
      checklist: "Bẫy macro thiếu ngoặc & SQR(x++), toán tử # và ##, tự tăng giá trị enum, khác biệt typedef int* vs #define.",
      slots: { sprint7: 6, standard14: 12, deep35: 4 }
    },
    {
      id: "M17", phase: 5, type: "review_patterns", estMin: 45,
      title: "Ôn tủ 7 Dạng lặp lại nhiều năm & Vá toàn bộ câu làm sai",
      slides: [
        { id: "C0", label: "Slide C0 · Cấu trúc học phần", pdfPage: 5 }
      ],
      checklist: "Chốt chắc 7 dạng ra thi liên tục qua các kỳ 2022.1–2024.1 và làm lại dứt điểm 100% câu từng chọn nhầm.",
      slots: { sprint7: 7, standard14: 13, deep35: 5 }
    },
    {
      id: "M18", phase: 5, type: "mock_exam", estMin: 75,
      title: "Chinh phục 88 câu khó (★) & Thi thử tổng hợp 40 câu / 75 phút",
      slides: [
        { id: "C4", label: "Tổng ôn Slide C4", pdfPage: 24 },
        { id: "C7", label: "Tổng ôn Slide C7", pdfPage: 22 }
      ],
      checklist: "Luyện bộ câu khó ★ và làm tối thiểu 1–2 đề thi thử chuẩn HUST bấm giờ 75 phút (mục tiêu ≥ 32/40 câu đúng).",
      slots: { sprint7: 7, standard14: 14, deep35: 5 }
    }
  ];

  function getGoal(goalId) {
    return GOALS.find((g) => g.id === goalId) || GOALS[1];
  }

  function getMode(modeId) {
    return MODES.find((m) => m.id === modeId) || MODES[1];
  }

  function getModuleById(modId) {
    return MODULES.find((m) => m.id === modId) || null;
  }

  function getModuleQuestions(mod, allQuestions, meta, records) {
    if (!mod) return [];
    if (mod.type === "slice") {
      return allQuestions.filter((q) => q.part === mod.part && q.num >= mod.range[0] && q.num <= mod.range[1]);
    }
    if (mod.type === "review_patterns") {
      const patternIds = new Set();
      if (meta && meta.repeatingPatterns) {
        for (const pat of meta.repeatingPatterns) {
          for (const id of pat.questions) patternIds.add(id);
        }
      }
      const wrongIds = new Set(
        allQuestions.filter((q) => records[q.id] && !records[q.id].correct).map((q) => q.id)
      );
      const merged = new Set([...wrongIds, ...patternIds]);
      return allQuestions.filter((q) => merged.has(q.id));
    }
    if (mod.type === "mock_exam") {
      return allQuestions.filter((q) => q.hard);
    }
    return [];
  }

  function getModuleProgress(mod, allQuestions, meta, store, goalId) {
    const goal = getGoal(goalId);
    const manualDone = (store.roadmapConfig && Array.isArray(store.roadmapConfig.checkedModules))
      ? store.roadmapConfig.checkedModules.includes(mod.id)
      : false;

    if (mod.type === "slice") {
      const qs = getModuleQuestions(mod, allQuestions, meta, store.records);
      let answered = 0, correct = 0, wrong = 0;
      for (const q of qs) {
        const r = store.records[q.id];
        if (r) {
          answered++;
          if (r.correct) correct++;
          else wrong++;
        }
      }
      const total = qs.length;
      const pct = total ? Math.round((correct / total) * 100) : 0;
      const autoDone = total > 0 && (correct / total) >= goal.threshold;
      return {
        total,
        answered,
        correct,
        wrong,
        remaining: total - correct,
        pct,
        autoDone,
        done: autoDone || manualDone,
        manualDone
      };
    }

    if (mod.type === "review_patterns") {
      const patternIds = [];
      if (meta && meta.repeatingPatterns) {
        for (const pat of meta.repeatingPatterns) {
          for (const id of pat.questions) if (!patternIds.includes(id)) patternIds.push(id);
        }
      }
      const wrongCount = allQuestions.filter((q) => store.records[q.id] && !store.records[q.id].correct).length;
      let patCorrect = 0;
      for (const id of patternIds) {
        if (store.records[id] && store.records[id].correct) patCorrect++;
      }
      const total = patternIds.length;
      const pct = total ? Math.round((patCorrect / total) * 100) : 0;
      const autoDone = total > 0 && (patCorrect / total) >= goal.threshold && wrongCount === 0;
      return {
        total,
        answered: patCorrect,
        correct: patCorrect,
        wrong: wrongCount,
        remaining: (total - patCorrect) + wrongCount,
        pct,
        autoDone,
        done: autoDone || manualDone,
        manualDone
      };
    }

    // mock_exam
    const history = store.examHistory || [];
    const bestRatio = history.reduce((mx, h) => Math.max(mx, h.total ? h.score / h.total : 0), 0);
    const hardQs = allQuestions.filter((q) => q.hard);
    const hardCorrect = hardQs.filter((q) => store.records[q.id] && store.records[q.id].correct).length;
    const pct = history.length > 0 ? Math.round(bestRatio * 100) : Math.round((hardCorrect / Math.max(1, hardQs.length)) * 100);
    const autoDone = history.length > 0 && bestRatio >= goal.threshold;
    return {
      total: 40,
      answered: history.length,
      correct: Math.round(bestRatio * 40),
      wrong: 0,
      remaining: autoDone ? 0 : 1,
      pct,
      hardCorrect,
      hardTotal: hardQs.length,
      examCount: history.length,
      autoDone,
      done: autoDone || manualDone,
      manualDone
    };
  }

  function formatDateVN(dateObj) {
    const dd = String(dateObj.getDate()).padStart(2, "0");
    const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
    return `${dd}/${mm}`;
  }

  function formatDateISO(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getDefaultExamDateISO() {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return formatDateISO(d);
  }

  // Group 18 modules into schedule buckets based on mode ('sprint7' | 'standard14' | 'deep35' | 'custom')
  function buildSchedule(modeId, examDateStr) {
    const mode = getMode(modeId);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (mode.id === "deep35") {
      const weekMeta = [
        { slot: 1, title: "Tuần 1 · Nền tảng, Mảng & Con trỏ", sub: "Xây gốc cực chắc (50% đề thi thật)" },
        { slot: 2, title: "Tuần 2 · Lập trình hướng đối tượng (Class / OOP)", sub: "Đọc kỹ Slide C7 & vẽ sơ đồ vòng đời đối tượng" },
        { slot: 3, title: "Tuần 3 · Xâu ký tự & Struct / Union", sub: "Thành thạo C-string, padding & little-endian" },
        { slot: 4, title: "Tuần 4 · Bitwise & Chủ đề nâng cao", sub: "Thuộc độ ưu tiên toán tử, template, đệ quy & macro" },
        { slot: 5, title: "Tuần 5 · Tổng ôn, Vá lỗ hổng & Thi thử 75 phút", sub: "Chinh phục 88 câu khó ★ và đạt ≥ 32/40" }
      ];
      return {
        mode,
        daysLeft: 35,
        buckets: weekMeta.map((w) => ({
          key: `W${w.slot}`,
          label: w.title,
          sub: w.sub,
          isToday: false,
          modules: MODULES.filter((m) => m.slots.deep35 === w.slot)
        }))
      };
    }

    if (mode.id === "sprint7" || mode.id === "standard14") {
      const totalDays = mode.days;
      const buckets = [];
      for (let day = 1; day <= totalDays; day++) {
        const mods = MODULES.filter((m) => m.slots[mode.id] === day);
        if (mods.length === 0) continue;
        const estMin = mods.reduce((s, m) => s + m.estMin, 0);
        buckets.push({
          key: `D${day}`,
          label: `Ngày ${day}`,
          sub: `${mods.length} chặng · ước tính ~${estMin} phút`,
          isToday: day === 1,
          modules: mods
        });
      }
      return { mode, daysLeft: totalDays, buckets };
    }

    // Custom exam date mode
    let targetDate = examDateStr ? new Date(examDateStr + "T00:00:00") : new Date(today.getTime() + 14 * 86400000);
    if (isNaN(targetDate.getTime())) targetDate = new Date(today.getTime() + 14 * 86400000);
    const diffDays = Math.max(1, Math.round((targetDate - today) / 86400000));
    // Clamp buckets to 1..18 days (if >18 days left, space out evenly until exam date!)
    const totalStudyDays = Math.min(diffDays, MODULES.length);
    const bucketMap = new Map();

    MODULES.forEach((mod, idx) => {
      const dayOffset = totalStudyDays === 1
        ? 0
        : Math.floor((idx * (diffDays - 1)) / Math.max(1, MODULES.length - 1));
      if (!bucketMap.has(dayOffset)) bucketMap.set(dayOffset, []);
      bucketMap.get(dayOffset).push(mod);
    });

    const sortedOffsets = Array.from(bucketMap.keys()).sort((a, b) => a - b);
    const buckets = sortedOffsets.map((offset, idx) => {
      const d = new Date(today.getTime() + offset * 86400000);
      const mods = bucketMap.get(offset);
      const estMin = mods.reduce((s, m) => s + m.estMin, 0);
      const isToday = offset === 0;
      const isLast = offset >= diffDays - 1;
      return {
        key: `C${idx + 1}`,
        label: `${isToday ? "Hôm nay · " : ""}${formatDateVN(d)}${isLast && !isToday ? " (Sát ngày thi)" : ""}`,
        sub: `Buổi ${idx + 1}/${sortedOffsets.length} · ${mods.length} chặng · ~${estMin} phút`,
        isToday,
        modules: mods
      };
    });

    return {
      mode,
      daysLeft: diffDays,
      examDateLabel: formatDateVN(targetDate),
      buckets
    };
  }

  window.ET2031_ROADMAP = {
    GOALS,
    MODES,
    PHASES,
    MODULES,
    getGoal,
    getMode,
    getModuleById,
    getModuleQuestions,
    getModuleProgress,
    getDefaultExamDateISO,
    buildSchedule
  };
})();

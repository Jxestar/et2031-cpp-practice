// ET2031 – Bộ chuyển đổi lời giải thành dạng Trực quan · Dễ hiểu · Chạy từng bước
(function () {
  // Từ điển giải thích bằng ngôn ngữ đời thường (gần gũi cho người mới học C/C++)
  const GLOSSARY = [
    {
      id: "ptr_inc",
      patterns: [/\*p\+\+|\(\*p\)\+\+|\+\+\*p|hậu tố.*con trỏ|ưu tiên cao hơn \*/i],
      term: "*p++ vs (*p)++ vs ++*p",
      simple: "Hãy nhớ mẹo: dấu `++` dính sát `p` thì dịch chuyển CON TRỎ sang ô tiếp theo; còn `++` nằm ngoài `(*p)` hoặc trước `*p` thì cộng thêm 1 vào GIÁ TRỊ bên trong ô nhớ."
    },
    {
      id: "ptr_2",
      patterns: [/con trỏ cấp 2|\*\*pp|\*\*[a-z]/i],
      term: "Con trỏ cấp 2 (**pp)",
      simple: "Hình dung chuỗi 2 mũi tên: `pp → p → x`. Gỡ 1 sao (`*pp`) là đụng tới bản thân con trỏ `p` (đổi hướng trỏ); gỡ 2 sao (`**pp`) mới đụng tới số nằm trong `x`."
    },
    {
      id: "little_endian",
      patterns: [/little-endian|endian/i],
      term: "Little-endian",
      simple: "Máy tính x86 lưu số nhiều byte theo kiểu ĐẢO NGƯỢC byte: byte đuôi (nhỏ nhất) nằm ở ô nhớ đầu tiên. Ví dụ số `0x00434241` được xếp trong RAM lần lượt là: `41`, `42`, `43`, `00`."
    },
    {
      id: "padding",
      patterns: [/padding|alignment|căn lề|alignof|alignas|offset/i],
      term: "Padding & Căn lề (Alignment)",
      simple: "CPU đọc nhanh nhất khi kiểu 4 byte nằm ở vị trí chia hết cho 4, kiểu 8 byte nằm ở vị trí chia hết cho 8. Nếu chưa chia hết, trình biên dịch chèn thêm các ô trống (padding) cho tròn bội số."
    },
    {
      id: "decay",
      patterns: [/decay|suy biến.*con trỏ|truyền mảng vào hàm/i],
      term: "Array decay (Mảng thành con trỏ)",
      simple: "Khi truyền mảng `int a[]` vào hàm, hàm KHÔNG nhận cả mảng mà chỉ nhận 1 tờ địa chỉ trỏ tới phần tử đầu (`int*`). Vì thế trong hàm, `sizeof(a)` chỉ là kích thước con trỏ = `8 byte`!"
    },
    {
      id: "lifo",
      patterns: [/lifo|hủy ngược|thứ tự ngược|destructor|hàm hủy/i],
      term: "Thứ tự hủy LIFO (Vào sau – Ra trước)",
      simple: "Giống như xếp chồng đĩa: đối tượng nào được TẠO sau cùng thì khi thoát khối `{ }` sẽ bị HỦY đầu tiên. Riêng đối tượng tạo bằng `new` nằm ngoài quy tắc này — quên `delete` là KHÔNG bao giờ hủy."
    },
    {
      id: "shallow_copy",
      patterns: [/shallow copy|sao chép nông|copy constructor|double free/i],
      term: "Sao chép nông (Shallow copy)",
      simple: "Khi chép đối tượng chứa con trỏ mà không tự viết Copy Constructor, hai đối tượng dùng chung MỘT vùng nhớ (như 2 chìa khóa mở cùng 1 phòng). Sửa 1 bên là bên kia đổi theo, và khi hủy sẽ giải phóng trùng 2 lần (double free)."
    },
    {
      id: "virtual_bind",
      patterns: [/virtual|dynamic binding|static binding|vtable|hàm ảo|liên kết động/i],
      term: "Hàm thường vs Hàm ảo (virtual)",
      simple: "Không có `virtual`: máy nhìn vào KIỂU CON TRỎ (nhãn bên ngoài) để gọi hàm. Có `virtual`: máy nhìn vào ĐỐI TƯỢNG THẬT bên trong (lớp con) lúc chạy để gọi đúng hàm ghi đè."
    },
    {
      id: "slicing",
      patterns: [/object slicing|cắt cụt đối tượng/i],
      term: "Object slicing (Cắt cụt đối tượng)",
      simple: "Khi truyền đối tượng lớp con vào hàm nhận lớp cha THEO GIÁ TRỊ (không có `&` hay `*`), phần mở rộng của lớp con bị cắt bỏ chỉ còn phần cha — đa hình sẽ mất tác dụng."
    },
    {
      id: "name_hiding",
      patterns: [/name hiding|che tên/i],
      term: "Che tên (Name hiding)",
      simple: "Chỉ cần lớp con viết 1 hàm trùng TÊN với lớp cha (dù khác tham số), nó sẽ che khuất toàn bộ các hàm cùng tên ở lớp cha — muốn gọi bản của cha phải viết rõ `Base::tenHam()`."
    },
    {
      id: "bit_prec",
      patterns: [/ưu tiên.*bitwise|ưu tiên.*dịch bit|cao hơn.*&|a & b ==/i],
      term: "Bẫy độ ưu tiên toán tử Bit",
      simple: "Quy tắc hay bị lừa nhất: `+ -` chạy TRƯỚC `<< >>`; và so sánh `== !=` chạy TRƯỚC `& ^ |`! Vì vậy `a & b == 2` bị máy hiểu là `a & (b == 2)` chứ không phải `(a & b) == 2`."
    },
    {
      id: "bit_mask",
      patterns: [/mặt nạ|mask|write_to_leds|xóa bit|đặt bit|đảo bit|dịch bit|nhị phân/i],
      term: "Dịch bit & Mặt nạ (Bit mask)",
      simple: "`1 << k` tạo ra 1 số có duy nhất bit thứ `k` bằng `1` (tính từ phải sang, bắt đầu từ 0). Dùng `&` để kiểm tra/lọc bit, `|` để bật bit thành 1, `^` để lật bit (0↔1)."
    },
    {
      id: "twos_comp",
      patterns: [/bù 2|two's complement|dịch phải số học|unsigned.*âm/i],
      term: "Số âm bù 2 & Unsigned",
      simple: "Trong máy tính, đảo tất cả các bit `~x` luôn cho kết quả `-(x + 1)`. Còn khi tính toán trộn số `int` âm với `unsigned`, số âm bị đổi sang số dương cực lớn (vòng quanh `2³²`)."
    },
    {
      id: "promo",
      patterns: [/integral promotion|nâng kiểu/i],
      term: "Nâng kiểu (Integral promotion)",
      simple: "Trước khi cộng/trừ/xử lý bit, các kiểu nhỏ như `char`, `short`, `bool` luôn được CPU tự động mở rộng thành `int` (32-bit) rồi mới tính."
    },
    {
      id: "cstring",
      patterns: [/strlen|sizeof.*xâu|\\0|kết thúc null|strncpy|strcmp/i],
      term: "strlen() vs sizeof() trên xâu",
      simple: "Xâu C luôn kết thúc bằng ký tự ẩn `'\\0'` (số 0). `strlen` chỉ đếm chữ cái đứng TRƯỚC `'\\0'` đầu tiên; còn `sizeof` đo toàn bộ sức chứa mảng (tính cả `'\\0'` và ô thừa phía sau)."
    },
    {
      id: "ascii",
      patterns: [/ascii|mã ký tự|'A'|'a'|'0'/i],
      term: "Bảng mã ASCII",
      simple: "Trong C/C++, mỗi ký tự thực chất là một số nguyên nhỏ: `'0' = 48`, `'A' = 65`, `'a' = 97`. Muốn đổi chữ hoa sang thường chỉ cần `+ 32`, đổi ký tự số sang số chỉ cần `- '0'`."
    },
    {
      id: "union_mem",
      patterns: [/\bunion\b|dùng chung bộ nhớ/i],
      term: "Union (Dùng chung 1 vùng nhớ)",
      simple: "Khác với `struct` (mỗi biến 1 phòng riêng), các biến trong `union` ở CHUNG 1 căn phòng: ghi giá trị vào biến này sẽ ghi đè trực tiếp lên các byte của biến kia."
    },
    {
      id: "fallthrough",
      patterns: [/fall-through|thiếu break|rơi.*case/i],
      term: "Switch rơi nhánh (Fall-through)",
      simple: "Trong `switch`, nhãn `case` chỉ là điểm nhảy vào. Nếu không có `break;`, chương trình cứ thế chạy tuột qua tất cả các `case` bên dưới (kể cả `default`)!"
    },
    {
      id: "short_circuit",
      patterns: [/ngắn mạch|short-circuit/i],
      term: "Đánh giá ngắn mạch (&& và ||)",
      simple: "Với `A && B`: nếu `A` đã SAI thì kết quả chắc chắn sai → máy BỎ QUA luôn `B` (không chạy `++` bên trong `B`). Với `A || B`: nếu `A` đã ĐÚNG → máy cũng BỎ QUA `B`."
    },
    {
      id: "static_var",
      patterns: [/biến static|static cục bộ|thành viên static|hàm static/i],
      term: "Từ khóa static",
      simple: "Biến `static` trong hàm giống như 'cuốn sổ nhớ': chỉ khởi tạo ĐÚNG 1 lần đầu tiên và giữ nguyên giá trị cho các lần gọi hàm sau. Trong `class`, biến `static` là tài sản dùng chung của mọi đối tượng."
    },
    {
      id: "template_inst",
      patterns: [/template|instantiation|sinh ra.*hàm|chuyên biệt hóa/i],
      term: "Sinh hàm Template (Instantiation)",
      simple: "Template giống cái khuôn đúc: cứ gọi với 1 kiểu dữ liệu `T` mới (`int`, `double`, `unsigned`...) trình biên dịch sẽ đúc ra 1 hàm thật riêng biệt; gọi lại cùng kiểu thì dùng lại bản đã đúc."
    },
    {
      id: "macro_sub",
      patterns: [/\bmacro\b|#define|thay thế văn bản|tiền xử lý/i],
      term: "Macro #define (Thay chữ thô)",
      simple: "Trước khi biên dịch, `#define` chỉ làm động tác Copy-Paste nguyên văn văn bản vào code — nó KHÔNG tự thêm ngoặc và KHÔNG tính trước tham số (dễ dính bẫy `a+b*c` hoặc `x++` chạy 2 lần)."
    },
    {
      id: "recursion_stack",
      patterns: [/đệ quy|call stack|quay lui/i],
      term: "Lần vết Đệ quy (Đi xuống & Quay về)",
      simple: "Chia làm 2 chiều rõ ràng: lệnh đặt TRƯỚC lời gọi đệ quy chạy ngay khi đi xuống; lệnh đặt SAU lời gọi đệ quy bị 'treo lại' chờ chạm đáy mới in ngược khi quay trở về."
    },
    {
      id: "ref_param",
      patterns: [/tham trị|tham chiếu|pass by value|truyền theo giá trị/i],
      term: "Tham trị vs Tham chiếu (&)",
      simple: "Truyền tham trị (`int a`) là đưa BẢN PHOTO → sửa trong hàm không ảnh hưởng bản gốc. Truyền tham chiếu (`int &a`) là đưa BẢN GỐC → sửa trong hàm là biến ngoài đổi theo ngay."
    },
    {
      id: "inc_dec",
      patterns: [/tiền tố|hậu tố|\+\+a|a\+\+|--a|a--/i],
      term: "++a (Tiền tố) vs a++ (Hậu tố)",
      simple: "`++a`: TĂNG trước rồi mới đem giá trị mới đi tính. `a++`: lấy giá trị CŨ đi tính trước, xong việc mới cộng thêm 1 vào `a`."
    }
  ];

  function esc(str) {
    return window.CppHighlight ? window.CppHighlight.esc(String(str ?? "")) : String(str ?? "");
  }

  // Format text so code tokens, bold/italic, hex/binary numbers, arrows, and quoted outputs pop visually
  function formatRichText(text) {
    if (!text) return "";
    let s = esc(text);

    // 1. Highlight backtick-wrapped code first (so ** inside `code` isn't touched)
    s = s.replace(/`([^`]+)`/g, '<code class="exp-code">$1</code>');

    // 2. Render **bold** and *italic* only outside HTML tags
    {
      const segs = s.split(/(<[^>]+>)/g);
      for (let i = 0; i < segs.length; i++) {
        if (segs[i].startsWith("<")) continue;
        segs[i] = segs[i].replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
        segs[i] = segs[i].replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
      }
      s = segs.join("");
    }

    // 3. Highlight quoted outputs like "16 14 14 14" or "ABC" (only outside existing HTML tags)
    {
      const segs = s.split(/(<[^>]+>)/g);
      for (let i = 0; i < segs.length; i++) {
        if (segs[i].startsWith("<")) continue;
        segs[i] = segs[i].replace(/"([^"]{1,36})"/g, '<span class="exp-out">"$1"</span>');
      }
      s = segs.join("");
    }

    // 4. Highlight arrow symbols cleanly
    s = s.replace(/→/g, '<span class="exp-arrow">→</span>');
    s = s.replace(/≡/g, '<span class="exp-eq">≡</span>');

    // 5. Highlight common C/C++ expressions & hex/binary literals (only outside HTML tags)
    const parts = s.split(/(<[^>]+>)/g);
    for (let i = 0; i < parts.length; i++) {
      if (parts[i].startsWith("<")) continue;
      let chunk = parts[i];
      chunk = chunk.replace(/\b(0x[0-9A-Fa-f]+|[01]{4}(?:\s[01]{4})*₂|[01]{3,}₂)\b/g, '<code class="exp-code">$1</code>');
      chunk = chunk.replace(
        /(\(\*?[a-zA-Z_]\w*\)\+\+|\*\*?[a-zA-Z_]\w*(?:\+\+|--)?|\+\+\*?[a-zA-Z_]\w*|--\*?[a-zA-Z_]\w*|[a-zA-Z_]\w*\[\d+\](?:\.\w+)?|[a-zA-Z_]\w*->\w+(?:\(\))?|sizeof\([^)]+\)|alignof\([^)]+\)|new\s+\w+(?:\[[^\]]*\])?|delete(?:\[\])?|&amp;[a-zA-Z_]\w*(?:\[\d+\])?)/g,
        '<code class="exp-code">$1</code>'
      );
      parts[i] = chunk;
    }
    return parts.join("");
  }

  // Split a dense step sentence into readable visual clauses (Action -> Result)
  function splitStepClauses(stepText) {
    if (!stepText) return [];
    // Split on arrow "→" into causal chain segments
    const byArrow = stepText.split(/\s*→\s*/).map((x) => x.trim()).filter(Boolean);
    if (byArrow.length >= 2) {
      return byArrow.map((seg, idx) => ({
        role: idx === 0 ? "action" : (idx === byArrow.length - 1 ? "result" : "mid"),
        text: seg
      }));
    }
    // Otherwise split on "; " if step packs multiple actions into one line
    const bySemi = stepText.split(/;\s+/).map((x) => x.trim()).filter(Boolean);
    if (bySemi.length >= 2) {
      return bySemi.map((seg, idx) => ({
        role: idx === bySemi.length - 1 ? "result" : "action",
        text: seg
      }));
    }
    return [{ role: "action", text: stepText }];
  }

  // Extract concrete variable/value chips from a step (e.g. "r = 16", "y = 7", "sizeof(S) = 16", "In ra: 16 14 14 14")
  function extractStepChips(stepText) {
    const chips = [];
    const seen = new Set();

    function pushChip(label, val, kind = "var") {
      const key = `${kind}:${label}=${val}`;
      if (seen.has(key) || chips.length >= 4) return;
      seen.add(key);
      chips.push({ label, val, kind });
    }

    // 1. Output printed ("in ra: ...", "kết quả: ...", "tổng: ...")
    const outMatch = stepText.match(/(?:in(?:\s+ra|\s+tiếp|\s+liền)?|kết quả|chuỗi|tổng)\s*[:=]\s*"?([^."()]{1,28})"?/i);
    if (outMatch) {
      pushChip("Kết quả", outMatch[1].trim().replace(/\.$/, ""), "out");
    }

    // 2. Variable assignments like "y = 7", "r = ... = 16", "a[2] = 14", "sizeof(S) = 16", "*p = 14"
    const assignRegex = /(\*?[a-zA-Z_]\w*(?:\[\d+\]|\.\w+)?|sizeof\([^)]+\))\s*=\s*(?:[^,;→()]{1,30}=\s*)?(-?0x[0-9A-Fa-f]+|-?\d+(?:\.\d+)?|&[a-zA-Z_]\w*(?:\[\d+\])?|'[^']'|"[^"]{1,16}"|nullptr|NULL|true|false)/g;
    let m;
    while ((m = assignRegex.exec(stepText)) !== null) {
      const lhs = m[1].trim();
      const rhs = m[2].trim();
      if (lhs.length <= 14 && rhs.length <= 18) {
        pushChip(lhs, rhs, "var");
      }
    }

    return chips;
  }

  // Match which 1-based line numbers in q.code correspond to a given explanation step
  function matchStepCodeLines(code, stepText, stepIdx, totalSteps) {
    if (!code || !stepText) return [];
    const lines = code.replace(/\r\n/g, "\n").split("\n");
    // 0. If step explicitly cites line numbers like "Dòng 2–3" or "Dòng 4:", use them directly!
    const explicit = stepText.match(/dòng\s+(\d+)(?:\s*[–\-]\s*(\d+))?/i);
    if (explicit) {
      const a = Math.max(1, Math.min(lines.length, Number(explicit[1])));
      const b = explicit[2] ? Math.max(a, Math.min(lines.length, Number(explicit[2]))) : a;
      const out = [];
      for (let ln = a; ln <= Math.min(b, a + 3); ln++) out.push(ln);
      return out;
    }
    const stepLower = stepText.toLowerCase();

    // Extract distinctive code snippets / tokens from stepText
    const tokens = [];
    const tokenMatches = stepText.match(/(\*\*?[a-zA-Z_]\w*(?:\+\+|--)?|\(\*?[a-zA-Z_]\w*\)\+\+|\+\+\*?[a-zA-Z_]\w*|--\*?[a-zA-Z_]\w*|[a-zA-Z_]\w*\([^)]{0,24}\)|[a-zA-Z_]\w*->\w+|[a-zA-Z_]\w*\[\d+\]|[a-zA-Z_]\w*\s*(?:[+\-*/&|^]=|<<|>>)|\b[a-zA-Z_]\w*\s*[+\-]\s*\d+|new\s+\w+|delete(?:\[\])?|cout|printf|return|switch|while|for|if|0x[0-9A-Fa-f]+)/g) || [];
    for (const t of tokenMatches) {
      const clean = t.trim();
      if (clean.length >= 2 && !["int", "char", "void", "double", "float", "main"].includes(clean)) {
        tokens.push(clean);
      }
    }

    // Also extract variable names being assigned/initialized anywhere in the step (e.g. "Ban đầu p = a + 1", "r = ...", "a[2] = ...")
    const assignVars = [];
    const assignMatch = stepText.matchAll(/(?:^|[\s,;(])(\*?[a-zA-Z_]\w*(?:\[\d+\])?)\s*(?:[+\-*/&|^]?=)/g);
    for (const m of assignMatch) {
      const v = m[1].replace(/^\*/, "");
      if (v.length >= 1 && !["int", "char", "bool", "long", "short", "double", "float"].includes(v)) {
        assignVars.push(v);
      }
    }

    // Score each line of code
    const scores = lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed === "{" || trimmed === "}" || trimmed === "};" || trimmed.startsWith("//")) {
        return { lineNo: idx + 1, score: 0 };
      }
      let score = 0;

      // Exact call or expression match (strongest signal!)
      for (const tok of tokens) {
        if (trimmed.includes(tok)) {
          score += tok.length >= 5 ? 6 : 3.5;
        }
      }

      // Variable assignment match in code line (e.g. "int *p = a + 1;" or "r = *p++ * 2;")
      for (const v of assignVars) {
        const escV = v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        if (new RegExp(`(?:\\b|\\*)${escV}\\s*(?:[+\\-*/&|^]?=)`).test(trimmed)) {
          score += 4.5;
        }
      }

      // Final step mentioning print / output matches cout / printf line
      if (stepIdx === totalSteps - 1 && /in ra|kết quả|chuỗi|tổng/i.test(stepLower)) {
        if (/\b(cout|printf)\b/.test(trimmed)) score += 4.5;
      }

      // First step mentioning "Ban đầu" matches declaration/initialization lines near top
      if (stepIdx === 0 && /ban đầu|khởi tạo/i.test(stepLower) && idx < Math.min(4, lines.length)) {
        if (/=/.test(trimmed)) score += 2;
      }

      // Slight proximity preference matching step progression down the code
      if (score > 0 && lines.length > 2) {
        const expectedPos = (stepIdx / Math.max(1, totalSteps - 1)) * (lines.length - 1);
        const dist = Math.abs(idx - expectedPos) / lines.length;
        score += (1 - dist) * 1.2;
      }

      return { lineNo: idx + 1, score };
    });

    const best = scores.filter((s) => s.score >= 4.2).sort((a, b) => b.score - a.score);
    if (best.length === 0) return [];
    const topScore = best[0].score;
    return best
      .filter((s) => s.score >= topScore - 1.5)
      .slice(0, 2)
      .map((s) => s.lineNo)
      .sort((a, b) => a - b);
  }

  // Pick 1..2 most relevant plain-Vietnamese glossary concepts for question q
  function getPlainConcepts(q) {
    const exp = q.explanation || {};
    const hay = [
      q.prompt || "",
      q.code || "",
      exp.summary || "",
      (exp.steps || []).join(" "),
      exp.trap || "",
      exp.slideRef || "",
      exp.term ? exp.term.name + " " + exp.term.desc : ""
    ].join(" ");

    const hits = [];
    for (const item of GLOSSARY) {
      if (item.patterns.some((re) => re.test(hay))) {
        hits.push(item);
      }
      if (hits.length >= 2) break;
    }
    return hits;
  }

  // Generate short "Tại sao sai?" intuition for the user's wrong choice (if they answered wrong)
  function getWrongChoiceFeedback(q, chosen) {
    if (!chosen || chosen === q.answer) return null;
    const exp = q.explanation || {};
    if (exp.distractors && exp.distractors[chosen]) {
      return `Bạn chọn **${chosen}** (\`${q.options[chosen]}\`): ${exp.distractors[chosen]}`;
    }
    if (exp.trap) {
      return `Bạn chọn **${chosen}** (\`${q.options[chosen]}\`) — rất có thể dính bẫy: ${exp.trap}`;
    }
    return `Bạn chọn **${chosen}** (\`${q.options[chosen]}\`), còn đáp án đúng là **${q.answer}** (\`${q.options[q.answer]}\`). Hãy xem phân tích chi tiết từng dòng và bảng diễn biến bên dưới nhé!`;
  }

  window.ET2031_EXPLAIN = {
    GLOSSARY,
    formatRichText,
    splitStepClauses,
    extractStepChips,
    matchStepCodeLines,
    getPlainConcepts,
    getWrongChoiceFeedback
  };
})();

// PHẦN IV. XÂU KÝ TỰ, CHUỖI (40 câu)
window.ET2031_QUESTIONS = (window.ET2031_QUESTIONS || []).concat([
  {
    id: "P4-Q1", part: 4, num: 1, hard: true,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `char s[10] = "Ha\\0Noi";
cout << sizeof(s) << " " << strlen(s) << " "
     << sizeof("Ha\\0Noi") << " " << s + 3;`,
    options: { A: "7 2 7 Ha", B: "10 2 7 Noi", C: "10 6 7 Noi", D: "10 2 6 Noi" },
    answer: "B",
    explanation: {
      summary: "Phân biệt ba khái niệm hay nhầm về xâu C-string: **`sizeof(mảng)`** là tổng số byte khai báo cố định, **`strlen(s)`** đếm số ký tự đến ký tự kết thúc chuỗi **`\\0` (null terminator)** đầu tiên, còn **`sizeof(literal)`** đếm tất cả ký tự trong hằng xâu cộng thêm 1 byte `'\\0'` ẩn ở cuối.",
      steps: [
        "**Dòng 1:** Khai báo mảng `s` gồm 10 phần tử kiểu `char` và khởi tạo bằng hằng xâu `\"Ha\\0Noi\"`. Chuỗi thoát `\\0` là 1 ký tự null chèn giữa xâu; các ô từ `s[0]` đến `s[5]` nhận `'H'`, `'a'`, `'\\0'`, `'N'`, `'o'`, `'i'`, còn `s[6..9]` tự động được điền `'\\0'`.",
        "**Dòng 2 (phần 1 – `sizeof(s)`):** Vì `s` là mảng `char[10]` (chưa bị suy biến thành con trỏ khi dùng trong `sizeof`), `sizeof(s) = 10 * 1 = 10`.",
        "**Dòng 2 (phần 2 – `strlen(s)`):** Hàm `strlen` duyệt từ `s[0]` và dừng ngay khi gặp `'\\0'` đầu tiên tại chỉ số `2` (`'H'`, `'a'`), nên trả về **`2`**.",
        "**Dòng 3 (phần 1 – `sizeof(\"Ha\\0Noi\")`):** Hằng xâu `\"Ha\\0Noi\"` có kiểu `const char[7]`, gồm 6 ký tự tường minh (`'H'`, `'a'`, `'\\0'`, `'N'`, `'o'`, `'i'`) cộng thêm 1 ký tự `'\\0'` kết thúc xâu mà trình biên dịch tự gắn ở cuối → **`7`**.",
        "**Dòng 3 (phần 2 – `s + 3`):** Con trỏ `s + 3` trỏ tới phần tử `s[3]` (`'N'`). Dù `s[2]` là `'\\0'`, các ký tự `'N'`, `'o'`, `'i'` vẫn tồn tại nguyên vẹn trong mảng nên `cout << s + 3` in từ `s[3]` đến `s[6]` (`'\\0'`) ra **`Noi`**. Ghép lại được **`10 2 7 Noi`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Bố trí bộ nhớ của mảng s[10] và kết quả từng biểu thức",
        headers: ["Chỉ số i", "0", "1", "2", "3", "4", "5", "6..9"],
        rows: [
          ["Giá trị s[i]", "'H'", "'a'", "'\\0' (dừng strlen)", "'N' (s + 3)", "'o'", "'i'", "'\\0' (tự điền)"],
          ["Biểu thức", "sizeof(s) = 10", "strlen(s) = 2", "sizeof(\"Ha\\0Noi\") = 7", "s + 3 → \"Noi\"", "—", "—", "KQ: 10 2 7 Noi"]
        ]
      },
      distractors: {
        A: "Nhầm `sizeof(s)` là `7` (lấy kích thước hằng xâu khởi tạo thay vì kích thước mảng khai báo `10`) và nhầm `s + 3` vẫn in ra `Ha`.",
        C: "Nhầm `strlen(s)` là `6` vì đếm 6 chữ cái nhìn thấy `'H','a','N','o','i'` cộng thêm `'\\0'`, quên rằng `strlen` dừng ngay tại `'\\0'` ở vị trí 2.",
        D: "Quên cộng thêm 1 byte `'\\0'` tự động ở cuối hằng xâu khi tính `sizeof(\"Ha\\0Noi\")` nên ra `6` thay vì `7`."
      },
      note: "Nếu khai báo `char s[] = \"Ha\\0Noi\";` (không ghi kích thước 10), khi đó `sizeof(s)` mới bằng `7` và vẫn bằng `sizeof(\"Ha\\0Noi\")`.",
      trap: "Coi `strlen` đếm toàn bộ các chữ cái nhìn thấy trong chuỗi (ra `6`) hoặc quên byte `'\\0'` ẩn ở cuối hằng xâu khi tính `sizeof`.",
      term: "Null terminator ('\\0'), sizeof vs strlen",
      source: "Nâng cấp câu 5 bài tập trên lớp (sizeof/strlen)",
      slideRef: "C2 (tr. 7, 11) & C4 (tr. 12)"
    }
  },
  {
    id: "P4-Q2", part: 4, num: 2, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "Lap Trinh 2024";
for (int i = 0; s[i] != '\\0'; i++)
  if (isalpha(s[i])) s[i] ^= 32;
cout << s;`,
    options: { A: "lap trinh 2024", B: "Lap Trinh 2024", C: "lAP tRINH 2024", D: "LAP TRINH 2024" },
    answer: "C",
    explanation: {
      summary: "Trong bảng mã **ASCII**, mỗi chữ cái hoa và chữ cái thường tương ứng lệch nhau đúng **`32`** (`2⁵`, tức chỉ khác nhau duy nhất bit thứ 5): `'A' = 65`, `'a' = 97`. Phép **XOR với 32 (`^= 32`)** sẽ đảo bit 5, tức là **đảo trạng thái hoa ↔ thường (case toggle)**.",
      steps: [
        "**Dòng 1:** Khởi tạo mảng `char s[]` chứa xâu `\"Lap Trinh 2024\"` (kèm `'\\0'` ở cuối).",
        "**Dòng 2:** Vòng lặp `for` duyệt lần lượt từng ký tự `s[i]` từ chỉ số `0` cho đến khi gặp ký tự kết thúc `'\\0'`.",
        "**Dòng 3:** Hàm `isalpha(s[i])` chỉ trả về đúng (khác 0) khi `s[i]` là chữ cái `'A'..'Z'` hoặc `'a'..'z'`. Khi đúng, `s[i] ^= 32` đảo bit 5: chữ hoa (`bit 5 = 0`) thành chữ thường (`bit 5 = 1`), và chữ thường (`bit 5 = 1`) thành chữ hoa (`bit 5 = 0`). Dấu cách `' '` và các chữ số `'2','0','2','4'` không thỏa `isalpha` nên giữ nguyên.",
        "**Dòng 4:** In xâu `s` sau khi biến đổi: `'L'`→`'l'`, `'a','p'`→`'A','P'`, `'T'`→`'t'`, `'r','i','n','h'`→`'R','I','N','H'`, phần `\" 2024\"` giữ nguyên → **`lAP tRINH 2024`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Biến đổi từng nhóm ký tự bằng phép XOR 32 (0010 0000₂)",
        headers: ["Ký tự gốc", "Mã ASCII (nhị phân)", "isalpha?", "Sau ^= 32", "Ký tự mới"],
        rows: [
          ["'L'", "76 (0100 1100)", "Đúng (hoa)", "108 (0110 1100)", "'l'"],
          ["'a', 'p'", "97, 112 (bit 5 = 1)", "Đúng (thường)", "65, 80 (bit 5 = 0)", "'A', 'P'"],
          ["' ' (dấu cách)", "32 (0010 0000)", "Sai", "Không đổi", "' '"],
          ["'T'", "84 (0101 0100)", "Đúng (hoa)", "116 (0111 0100)", "'t'"],
          ["'r','i','n','h'", "bit 5 = 1", "Đúng (thường)", "bit 5 = 0", "'R','I','N','H'"],
          ["'2','0','2','4'", "50, 48, 50, 52", "Sai", "Không đổi", "'2','0','2','4'"]
        ]
      },
      distractors: {
        A: "Nhầm `^= 32` là phép cộng/OR `|= 32` (chuyển toàn bộ sang chữ thường).",
        B: "Nghĩ `s[i] ^= 32` không làm thay đổi ký tự hoặc `isalpha` không tác động lên mảng gốc.",
        D: "Nhầm `^= 32` là phép AND `&= ~32` (chuyển toàn bộ sang chữ HOA)."
      },
      note: "Muốn ép về chữ thường dùng `|= 32` (bật bit 5) hoặc `tolower()`; muốn ép về chữ hoa dùng `&= ~32` (tắt bit 5) hoặc `toupper()`. Nếu quên kiểm tra `isalpha`, dấu cách `' '` (mã 32) XOR 32 sẽ biến thành `'\\0'` (mã 0) làm cắt cụt chuỗi!",
      trap: "Nhầm phép XOR (`^= 32` – đảo bit) với phép OR (`|= 32` – thành chữ thường) hoặc phép trừ (`-= 32` – thành chữ hoa).",
      term: "ASCII bit 5, Bitwise XOR (^= 32), isalpha",
      source: "Biến thể câu 32 đề 2024.1",
      slideRef: "C4 – Xâu ký tự (tr. 13)"
    }
  },
  {
    id: "P4-Q3", part: 4, num: 3, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "DHBK Ha Noi";
char *p = strchr(s, ' ');
*p = '\\0';
cout << s << "|" << p + 1;`,
    options: { A: "DHBK| Ha Noi", B: "DHBK|", C: "DHBK Ha Noi|Ha Noi", D: "DHBK|Ha Noi" },
    answer: "D",
    explanation: {
      summary: "Hàm **`strchr(s, ch)`** tìm lần xuất hiện **đầu tiên** của ký tự `ch` trong xâu `s` và trả về con trỏ trỏ tới đúng vị trí đó. Ghi đè **`'\\0'`** tại vị trí con trỏ này sẽ tách xâu gốc thành hai xâu con độc lập ngay trong cùng một mảng bộ nhớ.",
      steps: [
        "**Dòng 1:** Khai báo mảng `s` chứa `\"DHBK Ha Noi\"`: các chỉ số `0..3` là `'D','H','B','K'`, chỉ số `4` là dấu cách `' '` đầu tiên, chỉ số `5..10` là `'H','a',' ','N','o','i'`, chỉ số `11` là `'\\0'`.",
        "**Dòng 2:** `strchr(s, ' ')` quét từ trái sang phải, gặp dấu cách đầu tiên ở `s[4]` và trả về địa chỉ `&s[4]` gán cho con trỏ `p`.",
        "**Dòng 3:** `*p = '\\0'` ghi đè ký tự kết thúc chuỗi `'\\0'` vào đúng ô `s[4]` (thay thế dấu cách đầu tiên). Dấu cách thứ hai ở `s[7]` và phần `\"Ha Noi\"` không bị ảnh hưởng.",
        "**Dòng 4:** `cout << s` in từ `s[0]` đến `'\\0'` mới ở `s[4]` → `\"DHBK\"`. Tiếp theo in dấu `\"|\"`. Cuối cùng `p + 1` trỏ sang ô ngay sau `s[4]` là `s[5]` (`'H'`), nên `cout << p + 1` in từ `s[5]` đến `s[11]` (`'\\0'`) → `\"Ha Noi\"`. Kết quả là **`DHBK|Ha Noi`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Trạng thái mảng s trước và sau lệnh *p = '\\0'",
        headers: ["Chỉ số", "0..3", "4 (p trỏ tới)", "5 (p + 1 trỏ tới)", "6..10", "11"],
        rows: [
          ["Trước dòng 3", "'D','H','B','K'", "' ' (dấu cách 1)", "'H'", "'a',' ','N','o','i'", "'\\0'"],
          ["Sau *p = '\\0'", "'D','H','B','K'", "'\\0' (cắt chuỗi)", "'H'", "'a',' ','N','o','i'", "'\\0'"],
          ["Khi in dòng 4", "cout << s → \"DHBK\"", "Dừng in s", "cout << p + 1 → \"Ha Noi\"", "(tiếp tục in)", "Dừng in p+1"]
        ]
      },
      distractors: {
        A: "Nghĩ dấu cách ở vị trí `4` vẫn còn trước `\"Ha Noi\"`; thực tế dấu cách đó đã bị thay bằng `'\\0'` và ta in từ `p + 1` (tức `'H'`).",
        B: "Nhầm rằng ghi `*p = '\\0'` làm xóa luôn phần phía sau hoặc nhầm `p + 1` là `p` (nếu in `p` mới ra xâu rỗng vì `*p == '\\0'`).",
        C: "Quên rằng `*p = '\\0'` thay đổi trực tiếp bộ nhớ của mảng `s` nên tưởng `s` vẫn in đầy đủ `\"DHBK Ha Noi\"`."
      },
      note: "Nếu dòng 4 in `p` thay vì `p + 1`, kết quả sẽ là `DHBK|` vì `*p` chính là `'\\0'`. Nếu muốn tìm dấu cách **cuối cùng** (ở `s[7]`), dùng hàm `strrchr(s, ' ')`.",
      trap: "Nhầm vị trí `p` và `p + 1`, hoặc tưởng `p` giữ bản sao riêng chứ không trỏ trực tiếp vào mảng `s`.",
      term: "strchr, In-place string splitting",
      source: "Biến thể câu 39 đề 2024.1",
      slideRef: "C4 – Con trỏ và xâu ký tự (tr. 31)"
    }
  },
  {
    id: "P4-Q4", part: 4, num: 4, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "C:\\\\new\\table";
cout << strlen(s) << " " << sizeof(s);`,
    options: { A: "13 14", B: "11 12", C: "12 13", D: "10 11" },
    answer: "B",
    explanation: {
      summary: "Trình biên dịch phân tích **chuỗi thoát (escape sequence)** theo thứ tự **từ trái sang phải**; mỗi chuỗi thoát như `\\\\` hoặc `\\t` dù viết bằng 2 ký tự trong mã nguồn nhưng chỉ lưu thành **đúng 1 byte (1 ký tự)** trong bộ nhớ.",
      steps: [
        "**Dòng 1 – Tách chuỗi thoát từ trái sang phải:** Trong `\"C:\\\\new\\table\"`, gặp cặp `\\\\` đầu tiên → gom thành 1 ký tự gạch chéo ngược `'\\\\'`. Do dấu `\\` thứ hai đã ghép với dấu `\\` thứ nhất nên chữ `n` tiếp theo chỉ là ký tự `'n'` bình thường (KHÔNG phải `\\n`!). Sau `e`, `w`, gặp `\\t` → gom thành 1 ký tự TAB `'\\t'`. Cuối cùng là `'a'`, `'b'`, `'l'`, `'e'`.",
        "**Dòng 1 – Đếm số ký tự thực tế:** Liệt kê lần lượt: `C`, `:`, `\\`, `n`, `e`, `w`, `TAB`, `a`, `b`, `l`, `e` → tổng cộng **`11`** ký tự hữu ích. Trình biên dịch tự thêm 1 byte `'\\0'` vào cuối mảng `s` nên mảng có kích thước `11 + 1 = 12` byte.",
        "**Dòng 2 (In kết quả):** `strlen(s)` trả về số ký tự trước `'\\0'` là **`11`**, `sizeof(s)` trả về kích thước toàn mảng là **`12`** → in ra **`11 12`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Bảng phân giải từng ký tự của \"C:\\\\new\\table\" trong bộ nhớ",
        headers: ["Chỉ số i", "Mã nguồn", "Ký tự lưu trong s[i]", "Ghi chú"],
        rows: [
          ["0, 1", "C  :", "'C', ':'", "2 ký tự thường"],
          ["2", "\\\\", "'\\\\' (mã 92)", "1 escape sequence → 1 byte"],
          ["3, 4, 5", "n  e  w", "'n', 'e', 'w'", "Không có \\n vì \\ đã ghép trước đó"],
          ["6", "\\t", "'\\t' (TAB, mã 9)", "1 escape sequence → 1 byte"],
          ["7, 8, 9, 10", "a  b  l  e", "'a', 'b', 'l', 'e'", "4 ký tự thường → tổng strlen = 11"],
          ["11", "(ẩn cuối xâu)", "'\\0' (NULL, mã 0)", "1 byte kết thúc → sizeof(s) = 12"]
        ]
      },
      distractors: {
        A: "Đếm thô từng ký tự nhìn thấy trong mã nguồn (13 ký tự) mà không gom hai escape sequence `\\\\` và `\\t` thành mỗi cái 1 ký tự.",
        C: "Chỉ gom 1 trong 2 chuỗi thoát (`\\\\` hoặc `\\t`) và quên gom chuỗi còn lại nên đếm dư 1 ký tự (`12 13`).",
        D: "Tách nhầm `\\\\new` thành `\\` + `\\n` + `e` + `w` (đếm trùng dấu `\\` thứ hai cho cả hai phía) khiến tổng tụt xuống còn `10 11`."
      },
      note: "Nếu muốn viết xâu chứa ký tự `\\` và `\\t` nguyên văn mà không lo đếm nhầm escape sequence trong C++11 trở lên, có thể dùng Raw String Literal: `R\"(C:\\new\\table)\"`.",
      trap: "Đếm số ký tự nhìn thấy trên màn hình (ra 13) hoặc tách nhầm `\\\\n` thành hai escape sequence `\\\\` và `\\n`.",
      term: "Escape sequence (\\\\, \\t), strlen vs sizeof",
      source: "Nâng cấp câu 20 đề 2024.1 (đếm ký tự)",
      slideRef: "C2 – Các ký tự đặc biệt (tr. 7)"
    }
  },
  {
    id: "P4-Q5", part: 4, num: 5, hard: false,
    prompt: "Dòng nào gây LỖI BIÊN DỊCH?",
    code: `const char *p = "abc";
char s[] = "abc";
s[0] = 'X';  // (1)
p = s;       // (2)
p[1] = 'Y';  // (3)
s[1] = p[2]; // (4)`,
    options: { A: "(4)", B: "(3)", C: "(1)", D: "(2)" },
    answer: "B",
    explanation: {
      summary: "Với khai báo **`const char *p`** (**con trỏ tới dữ liệu hằng – pointer to const**), bản thân con trỏ `p` **được phép thay đổi địa chỉ trỏ tới**, nhưng dữ liệu truy cập thông qua `p` là **chỉ đọc (read-only)** — kể cả khi vùng nhớ thật sự mà `p` đang trỏ tới là mảng không `const`.",
      steps: [
        "**Dòng 1–2:** `p` có kiểu `const char*` (trỏ tới vùng nhớ hằng `\"abc\"`). `s` là mảng `char[4]` riêng trên stack, chứa bản sao `{'a','b','c','\\0'}` nên được phép chỉnh sửa.",
        "**Dòng 3 – lệnh `(1)`:** `s[0] = 'X';` sửa trực tiếp phần tử của mảng `char s[]` (không `const`) → **hợp lệ**, `s` thành `\"Xbc\"`.",
        "**Dòng 4 – lệnh `(2)`:** `p = s;` đổi địa chỉ lưu trong `p` sang `&s[0]`. Vì `const` đứng trước `char*` (không phải `char* const p`), biến con trỏ `p` không phải hằng nên gán địa chỉ mới → **hợp lệ**.",
        "**Dòng 5 – lệnh `(3)`:** `p[1] = 'Y';` (tương đương `*(p + 1) = 'Y'`) cố gắng ghi vào đối tượng có kiểu `const char`. Trình biên dịch chỉ kiểm tra theo **kiểu của `p` (`const char*`)**, không quan tâm `p` đang trỏ vào `s` → **LỖI BIÊN DỊCH**, khớp đáp án **B**.",
        "**Dòng 6 – lệnh `(4)`:** `s[1] = p[2];` chỉ **đọc** giá trị `p[2]` (`'c'`) và ghi vào `s[1]` (mảng không `const`) → **hợp lệ**."
      ],
      trace: {
        title: "Kiểm tra tính hợp lệ của từng lệnh (1) – (4)",
        headers: ["Dòng / Nhãn", "Câu lệnh", "Hành động", "Hợp lệ?", "Lý do"],
        rows: [
          ["Dòng 3 (1)", "s[0] = 'X';", "Ghi vào mảng char s[]", "Hợp lệ", "s là mảng thường trên stack, được sửa"],
          ["Dòng 4 (2)", "p = s;", "Đổi địa chỉ con trỏ p", "Hợp lệ", "p là pointer-to-const, bản thân p không const"],
          ["Dòng 5 (3)", "p[1] = 'Y';", "Ghi dữ liệu qua const char* p", "LỖI BIÊN DỊCH", "Không được sửa dữ liệu qua con trỏ const char*"],
          ["Dòng 6 (4)", "s[1] = p[2];", "Đọc p[2], ghi vào s[1]", "Hợp lệ", "Đọc qua const char* luôn hợp lệ"]
        ]
      },
      distractors: {
        A: "Tưởng dùng `p[2]` ở vế phải là bất hợp pháp; thực chất `const char*` chỉ cấm **ghi**, còn **đọc** hoàn toàn bình thường.",
        C: "Nhầm mảng `char s[] = \"abc\"` cũng bất biến như hằng xâu `\"abc\"`; thực tế `s` sao chép nội dung sang mảng riêng nên sửa được.",
        D: "Nhầm `const char *p` là con trỏ hằng (`char *const p`) nên tưởng không thể gán `p = s`."
      },
      note: "Mẹo đọc từ phải sang trái: `const char *p` là *con trỏ tới `char` hằng* (đổi chỗ trỏ được, cấm sửa giá trị); còn `char *const p` là *con trỏ hằng tới `char`* (cấm đổi chỗ trỏ, sửa giá trị được).",
      trap: "Thấy dòng (2) đã gán `p = s` (mà `s` không `const`) nên lầm tưởng dòng (3) `p[1] = 'Y'` được phép ghi.",
      term: "Pointer to const (const char*) vs Const pointer (char* const)",
      slideRef: "C4 – Con trỏ và xâu (tr. 31)"
    }
  },
  {
    id: "P4-Q6", part: 4, num: 6, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char a[] = "hi", b[] = "hi";
string x = "hi", y = "hi";
cout << (a == b) << (x == y) << (strcmp(a, b) == 0) << (x == a);`,
    options: { A: "1111", B: "0011", C: "0111", D: "0101" },
    answer: "C",
    explanation: {
      summary: "Trong C++, dùng toán tử **`==`** giữa hai mảng `char[]` sẽ làm mảng **suy biến thành con trỏ (array-to-pointer decay)** và chỉ so sánh **địa chỉ ô nhớ**, KHÔNG so sánh nội dung. Ngược lại, **`strcmp`** và **`std::string::operator==`** so sánh **nội dung từng ký tự**.",
      steps: [
        "**Dòng 1–2:** `a` và `b` là hai mảng `char[3]` độc lập nằm ở hai vùng nhớ khác nhau trên stack, đều chứa `\"hi\"`. `x` và `y` là hai đối tượng `std::string` đều mang nội dung `\"hi\"`.",
        "**Dòng 3 – Biểu thức 1 `(a == b)`:** `a` và `b` suy biến thành `&a[0]` và `&b[0]`. Vì là hai biến mảng riêng biệt nên địa chỉ chắc chắn khác nhau → `false` → in **`0`**.",
        "**Dòng 3 – Biểu thức 2 `(x == y)`:** Gọi toán tử `operator==` nạp chồng của lớp `std::string`, so sánh từng ký tự của `\"hi\"` và `\"hi\"` → `true` → in **`1`**.",
        "**Dòng 3 – Biểu thức 3 `(strcmp(a, b) == 0)`:** Hàm `strcmp` trả về `0` khi hai C-string giống hệt nhau; `0 == 0` là `true` → in **`1`**.",
        "**Dòng 3 – Biểu thức 4 `(x == a)`:** `std::string` có sẵn nạp chồng `operator==(const string&, const char*)`, so sánh nội dung của `x` với C-string `a` → `true` → in **`1`**. Ghép liền 4 giá trị không có dấu cách ra **`0111`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Kết quả đánh giá 4 biểu thức so sánh ở dòng 3",
        headers: ["Biểu thức", "Kiểu toán hạng", "Cơ chế so sánh", "Giá trị (bool)", "In ra"],
        rows: [
          ["a == b", "char* == char*", "So sánh địa chỉ (&a[0] vs &b[0])", "false", "0"],
          ["x == y", "string == string", "So sánh nội dung ký tự", "true", "1"],
          ["strcmp(a, b) == 0", "int == int", "strcmp trả 0 vì giống nhau → 0 == 0", "true", "1"],
          ["x == a", "string == const char*", "Overload của std::string, so nội dung", "true", "1"]
        ]
      },
      distractors: {
        A: "Nghĩ toán tử `a == b` so sánh nội dung hai mảng ký tự như trong Python/Java nên ra `1` ở vị trí đầu.",
        B: "Nghĩ `x == y` cũng so sánh địa chỉ đối tượng như mảng C-string nên chọn `0` ở vị trí thứ hai.",
        D: "Nhầm quy ước trả về của `strcmp`: tưởng hai chuỗi giống nhau thì `strcmp` trả `1` (true) thay vì `0`."
      },
      note: "Để so sánh hai C-string `a` và `b`, luôn dùng `strcmp(a, b) == 0`, tuyệt đối không dùng `a == b`. Ngoài ra, `cout << bool` mặc định in `0`/`1` (trừ khi bật `boolalpha`).",
      trap: "Dùng `a == b` để so sánh nội dung C-string hoặc nhầm `strcmp(a, b) == 0` là khác nhau.",
      term: "Array-to-pointer decay, strcmp, std::string::operator==",
      slideRef: "C4 – Xâu ký tự (tr. 12)"
    }
  },
  {
    id: "P4-Q7", part: 4, num: 7, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << (strcmp("abc", "abd") < 0)
     << (strcmp("Zebra", "apple") < 0)
     << (strcmp("app", "apple") < 0);`,
    options: { A: "101", B: "111", C: "011", D: "110" },
    answer: "B",
    explanation: {
      summary: "Hàm **`strcmp(s1, s2)`** so sánh từng cặp ký tự cùng vị trí theo **mã ASCII** từ trái sang phải, dừng ngay tại vị trí khác nhau đầu tiên và trả về số âm nếu `s1[i] < s2[i]`, số `0` nếu bằng nhau, số dương nếu `s1[i] > s2[i]`.",
      steps: [
        "**Dòng 1 – `strcmp(\"abc\", \"abd\") < 0`:** Vị trí 0 (`'a' == 'a'`) và vị trí 1 (`'b' == 'b'`) giống nhau. Tại vị trí 2: `'c'` (mã 99) `<` `'d'` (mã 100) → `strcmp` trả giá trị âm → `< 0` là `true` → in **`1`**.",
        "**Dòng 2 – `strcmp(\"Zebra\", \"apple\") < 0`:** Ngay tại vị trí 0: `'Z'` có mã ASCII là **`90`**, còn `'a'` có mã ASCII là **`97`**. Trong bảng ASCII, toàn bộ chữ HOA `'A'..'Z'` (65..90) đều nhỏ hơn toàn bộ chữ thường `'a'..'z'` (97..122). Vì `90 < 97` → `strcmp` trả âm → `< 0` là `true` → in **`1`**.",
        "**Dòng 3 – `strcmp(\"app\", \"apple\") < 0`:** Vị trí 0, 1, 2 (`'a','p','p'`) giống nhau. Tại vị trí 3: chuỗi `\"app\"` gặp ký tự kết thúc `'\\0'` (mã **`0`**), còn `\"apple\"` là `'l'` (mã `108`). Vì `0 < 108` nên chuỗi tiền tố luôn nhỏ hơn → `strcmp` trả âm → `< 0` là `true` → in **`1`**.",
        "**Kết quả chung:** 3 giá trị in liền nhau thành **`111`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Vị trí khác nhau đầu tiên và so sánh mã ASCII trong từng lời gọi strcmp",
        headers: ["Lời gọi strcmp", "Vị trí khác đầu tiên", "Ký tự & mã ASCII", "Dấu của strcmp", "Kết quả (< 0)"],
        rows: [
          ["strcmp(\"abc\", \"abd\")", "Chỉ số 2", "'c' (99) vs 'd' (100)", "Âm (< 0)", "1"],
          ["strcmp(\"Zebra\", \"apple\")", "Chỉ số 0", "'Z' (90) vs 'a' (97)", "Âm (< 0)", "1"],
          ["strcmp(\"app\", \"apple\")", "Chỉ số 3", "'\\0' (0) vs 'l' (108)", "Âm (< 0)", "1"]
        ]
      },
      distractors: {
        A: "So sánh `\"Zebra\"` và `\"apple\"` theo bảng chữ cái tiếng Anh (không phân biệt hoa/thường), nghĩ chữ Z đứng sau chữ A nên cho vị trí giữa là `0`.",
        C: "Nhầm dấu trả về của `strcmp`: nghĩ chuỗi nhỏ hơn trả số dương nên đảo sai biểu thức đầu thành `0`.",
        D: "Nghĩ chuỗi ngắn hơn không so được hoặc lớn hơn chuỗi dài hơn khi cùng tiền tố (`\"app\"` vs `\"apple\"`)."
      },
      note: "Ghi nhớ nhanh thứ tự mã ASCII cơ bản: `'\\0'` (0) `<` `' '` (32) `<` `'0'..'9'` (48..57) `<` `'A'..'Z'` (65..90) `<` `'a'..'z'` (97..122).",
      trap: "So sánh `\"Zebra\"` với `\"apple\"` theo thứ tự từ điển tiếng Anh thông thường mà quên rằng trong ASCII mọi chữ HOA đều nhỏ hơn mọi chữ thường.",
      term: "strcmp, Lexicographical ASCII comparison",
      slideRef: "C2 – Mã ASCII (tr. 6)"
    }
  },
  {
    id: "P4-Q8", part: 4, num: 8, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[20] = "ab";
strcat(s, "cd");
strncat(s, "efgh", 2);
cout << s << strlen(s);`,
    options: { A: "abef4", B: "abcdef8", C: "abcdef6", D: "abcdefgh8" },
    answer: "C",
    explanation: {
      summary: "Hàm **`strcat(dst, src)`** nối toàn bộ `src` vào sau ký tự `'\\0'` của `dst`; còn **`strncat(dst, src, n)`** chỉ nối tối đa **`n` ký tự đầu tiên** của `src` và **luôn tự động thêm `'\\0'`** vào cuối chuỗi kết quả.",
      steps: [
        "**Dòng 1:** Khai báo mảng `s` kích thước `20` byte (đủ lớn để nối thêm mà không tràn bộ đệm), ban đầu chứa `\"ab\"` (`s[0]='a', s[1]='b', s[2]='\\0'`), độ dài `2`.",
        "**Dòng 2:** `strcat(s, \"cd\")` tìm `'\\0'` tại `s[2]`, ghi đè `'c'`, `'d'`, `'\\0'` vào `s[2..4]` → `s` trở thành `\"abcd\"`, độ dài `4`.",
        "**Dòng 3:** `strncat(s, \"efgh\", 2)` chỉ lấy đúng `2` ký tự đầu của `\"efgh\"` là `'e'`, `'f'`, nối vào sau `'d'` rồi tự gắn thêm `'\\0'` tại `s[6]` → `s` trở thành `\"abcdef\"`, độ dài `6`.",
        "**Dòng 4:** `cout << s << strlen(s)` in chuỗi `\"abcdef\"` nối liền ngay với số `6` (không có dấu cách ở giữa) → **`abcdef6`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Diễn biến nội dung mảng s và strlen(s) qua từng dòng",
        headers: ["Dòng", "Câu lệnh", "Nội dung s", "Vị trí '\\0'", "strlen(s)"],
        rows: [
          ["1", "char s[20] = \"ab\";", "\"ab\"", "s[2]", "2"],
          ["2", "strcat(s, \"cd\");", "\"abcd\"", "s[4]", "4"],
          ["3", "strncat(s, \"efgh\", 2);", "\"abcdef\"", "s[6]", "6"],
          ["4", "cout << s << strlen(s);", "In \"abcdef\" rồi \"6\"", "—", "KQ: abcdef6"]
        ]
      },
      distractors: {
        A: "Bỏ sót lệnh `strcat(s, \"cd\")` ở dòng 2 hoặc tưởng `strncat` ghi đè từ đầu thay vì nối vào cuối.",
        B: "Tính đúng chuỗi `\"abcdef\"` nhưng nhầm `strlen(s)` bằng tổng số ký tự của cả 3 chuỗi `2 + 2 + 4 = 8`.",
        D: "Nhầm `strncat` nối toàn bộ `\"efgh\"` giống `strcat` (bỏ qua tham số giới hạn `2`) nên ra `abcdefgh8`."
      },
      note: "Khác với `strncpy` (có thể không thêm `'\\0'` nếu nguồn dài ≥ `n`), hàm `strncat` **luôn đảm bảo** ghi thêm `'\\0'` ở cuối nên cần vùng đệm còn trống ít nhất `n + 1` byte.",
      trap: "Quên không có dấu cách giữa `s` và `strlen(s)` trong lệnh `cout`, hoặc nhầm tham số `2` của `strncat` là chỉ số bắt đầu thay vì số ký tự tối đa cần nối.",
      term: "strcat, strncat",
      slideRef: "C4 – Xâu ký tự (tr. 12)"
    }
  },
  {
    id: "P4-Q9", part: 4, num: 9, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "programming";
cout << s.find('g') << " " << s.rfind('g') << " " << s.substr(3, 4);`,
    options: { A: "3 10 gr", B: "3 10 gram", C: "4 11 gram", D: "3 10 gramm" },
    answer: "B",
    explanation: {
      summary: "Trong `std::string`, chỉ số luôn đánh từ **`0`**: `find` trả về chỉ số xuất hiện **đầu tiên** (từ trái), `rfind` trả về chỉ số xuất hiện **cuối cùng** (từ phải), và **`substr(pos, len)`** lấy **`len` ký tự** kể từ vị trí `pos`.",
      steps: [
        "**Dòng 1:** Đánh chỉ số từng ký tự của `s = \"programming\"` (độ dài 11): `p(0) r(1) o(2) g(3) r(4) a(5) m(6) m(7) i(8) n(9) g(10)`.",
        "**Dòng 2 – `s.find('g')`:** Quét từ trái sang phải, gặp chữ `'g'` đầu tiên tại chỉ số **`3`**.",
        "**Dòng 2 – `s.rfind('g')`:** Quét ngược từ phải sang trái (`reverse find`), gặp chữ `'g'` cuối cùng tại chỉ số **`10`**.",
        "**Dòng 2 – `s.substr(3, 4)`:** Tham số thứ nhất `3` là vị trí bắt đầu (`s[3] = 'g'`), tham số thứ hai `4` là **độ dài** (số ký tự cần cắt) → lấy 4 ký tự `s[3], s[4], s[5], s[6]` là **`\"gram\"`**.",
        "**Dòng 2 (In kết quả):** In 3 kết quả cách nhau bởi dấu cách → **`3 10 gram`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Bảng chỉ số của xâu \"programming\" và vùng cắt substr(3, 4)",
        headers: ["Chỉ số", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
        rows: [
          ["Ký tự s[i]", "p", "r", "o", "g", "r", "a", "m", "m", "i", "n", "g"],
          ["Đánh dấu", "", "", "", "find('g')=3 | [bắt đầu", "substr", "(3, 4)", "kết thúc]", "", "", "", "rfind('g')=10"]
        ]
      },
      distractors: {
        A: "Nhầm `substr(3, 4)` theo kiểu slice `[3:4]` hoặc `[3..4]` (vị trí kết thúc là 4) nên chỉ lấy `\"gr\"`.",
        C: "Đánh chỉ số bắt đầu từ `1` thay vì `0`, khiến `find('g')` thành `4` và `rfind('g')` thành `11`.",
        D: "Đếm nhầm số ký tự từ chỉ số 3 đến 7 (lấy 5 ký tự `\"gramm\"` thay vì 4 ký tự)."
      },
      note: "Cần phân biệt rõ: trong C++ là `s.substr(pos, len)` (vị trí bắt đầu và **độ dài**), khác hoàn toàn với Java `s.substring(start, end)` hay Python `s[start:end]` (vị trí bắt đầu và vị trí kết thúc).",
      trap: "Hiểu nhầm tham số thứ 2 của `substr` là chỉ số kết thúc (giống Python/Java) thay vì số lượng ký tự cần lấy.",
      term: "std::string::find, rfind, substr(pos, len)",
      slideRef: "C4 – Xâu ký tự"
    }
  },
  {
    id: "P4-Q10", part: 4, num: 10, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "abc";
cout << (s.find('z') == string::npos) << " " << (int)s.find('z');`,
    options: { A: "1 3", B: "0 -1", C: "1 -1", D: "0 0" },
    answer: "C",
    explanation: {
      summary: "Khi không tìm thấy ký tự/chuỗi con, `string::find()` trả về hằng đặc biệt **`string::npos`** (có kiểu `size_t` không dấu, mang giá trị `static_cast<size_t>(-1)` – tất cả các bit đều bằng `1`).",
      steps: [
        "**Dòng 1:** Khởi tạo `s = \"abc\"`, hoàn toàn không chứa ký tự `'z'`.",
        "**Dòng 2 – Biểu thức 1 `(s.find('z') == string::npos)`:** Vì `'z'` không tồn tại trong `\"abc\"`, `s.find('z')` trả về đúng `string::npos`. Phép so sánh bằng cho `true` → `cout` in **`1`**.",
        "**Dòng 2 – Biểu thức 2 `(int)s.find('z')`:** `string::npos` có biểu diễn nhị phân toàn bit `1` (`0xFFFFFFFFFFFFFFFF` trên 64-bit). Khi ép kiểu sang `int` 32-bit có dấu, 32 bit thấp toàn là `1` (`0xFFFFFFFF`), theo quy tắc **bù 2 (two's complement)** chính là giá trị **`-1`**.",
        "**Dòng 2 (In kết quả):** In `1`, dấu cách, rồi `-1` → **`1 -1`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Giá trị trả về của s.find('z') ở hai kiểu dữ liệu",
        headers: ["Biểu thức", "Kiểu dữ liệu", "Biểu diễn bit / Giá trị", "In ra"],
        rows: [
          ["s.find('z')", "size_t (unsigned)", "string::npos (toàn bit 1: 18446744073709551615)", "(không in trực tiếp)"],
          ["s.find('z') == string::npos", "bool", "true", "1"],
          ["(int)s.find('z')", "int (32-bit có dấu)", "0xFFFFFFFF (bù 2) = -1", "-1"]
        ]
      },
      distractors: {
        A: "Nhầm `find` không tìm thấy sẽ trả về độ dài chuỗi `s.size()` = `3` (giống iterator `s.end()`).",
        B: "Nghĩ `s.find('z')` trả về `-1` chứ không bằng `string::npos` nên cho vế đầu là `0`.",
        D: "Nhầm khi không tìm thấy `find` trả về `0` (false) nên chọn `0 0`."
      },
      note: "Luôn kiểm tra kết quả tìm kiếm bằng `if (s.find(x) != string::npos)`. Nếu viết `if (s.find(x))` sẽ bị sai ngược ở cả hai đầu: tìm thấy tại vị trí `0` bị hiểu là `false`, còn không tìm thấy (`npos != 0`) lại bị hiểu là `true`!",
      trap: "Tưởng `string::npos` là độ dài chuỗi hoặc `0`, hay viết sai điều kiện `if (s.find(x))`.",
      term: "string::npos, size_t, Two's complement cast to int",
      slideRef: "C4 – Xâu ký tự"
    }
  },
  {
    id: "P4-Q11", part: 4, num: 11, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char c = 'A' + 2;
cout << c << " " << c + 1 << " " << (char)(c + 1);`,
    options: { A: "C 68 68", B: "C D D", C: "67 68 D", D: "C 68 D" },
    answer: "D",
    explanation: {
      summary: "Trong C++, `char` bản chất là số nguyên 1 byte, nhưng khi tham gia phép toán số học như `c + 1`, nó bị **nâng kiểu số nguyên (integral promotion)** lên **`int`**. Toán tử `cout <<` in ký tự hay in số hoàn toàn phụ thuộc vào **kiểu dữ liệu** của biểu thức.",
      steps: [
        "**Dòng 1:** `'A'` có mã ASCII là `65`. Biểu thức `'A' + 2` tính ra `67`, sau đó gán vào biến `c` kiểu `char` → `c` lưu giá trị `67` (tương ứng ký tự `'C'`).",
        "**Dòng 2 (phần 1 – `cout << c`):** `c` có kiểu **`char`**, nên `cout` dùng nạp chồng cho `char` và in ký tự **`C`**.",
        "**Dòng 2 (phần 2 – `cout << c + 1`):** Phép cộng `c + 1` nâng `c` lên `int` (`67 + 1 = 68`). Kết quả có kiểu **`int`**, nên `cout` dùng nạp chồng cho `int` và in con số **`68`**.",
        "**Dòng 2 (phần 3 – `cout << (char)(c + 1)`):** Giá trị `68` được ép kiểu tường minh về **`char`**, tương ứng ký tự `'D'` trong ASCII → `cout` in **`D`**. Ghép lại thành **`C 68 D`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Kiểu dữ liệu và kết quả in của từng biểu thức ở dòng 2",
        headers: ["Biểu thức", "Giá trị số (ASCII)", "Kiểu biểu thức", "cout in ra"],
        rows: [
          ["c", "67", "char", "C"],
          ["c + 1", "68", "int (integral promotion)", "68"],
          ["(char)(c + 1)", "68", "char (ép kiểu tường minh)", "D"]
        ]
      },
      distractors: {
        A: "Bỏ qua phép ép kiểu `(char)` ở biểu thức cuối nên tưởng vẫn in ra số `68`.",
        B: "Quên quy tắc integral promotion: tưởng `c + 1` vẫn có kiểu `char` nên in ra chữ `D` thay vì `68`.",
        C: "Tưởng biến `c` in ra mã ASCII `67` thay vì ký tự `'C'`."
      },
      note: "Bảng chữ cái liên tiếp trong ASCII: `'A' = 65`, `'B' = 66`, `'C' = 67`, `'D' = 68`. Mẹo: nếu muốn in mã ASCII của `char c`, viết `cout << (int)c` hoặc `cout << +c` (toán tử `+` một ngôi cũng kích hoạt integral promotion lên `int`).",
      trap: "Nhầm `c + 1` vẫn mang kiểu `char` nên dự đoán `cout << c + 1` in ra `'D'`.",
      term: "Integral promotion, ASCII code, cout overload",
      slideRef: "C2 – Ký tự & Mã ASCII (tr. 6)"
    }
  },
  {
    id: "P4-Q12", part: 4, num: 12, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 2024, i = 0;
char buf[10];
do {
  buf[i++] = x % 10 + '0';
  x /= 10;
} while (x);
buf[i] = '\\0';
cout << buf << " " << i;`,
    options: { A: "202 3", B: "2024 4", C: "4202 4", D: "4202 5" },
    answer: "C",
    explanation: {
      summary: "Phép chia lấy dư **`x % 10`** luôn tách chữ số **hàng đơn vị (từ phải sang trái)** trước, cộng thêm `'0'` (mã 48) để đổi sang ký tự chữ số. Vì vòng lặp không đảo ngược mảng `buf` sau khi tách, chuỗi thu được có thứ tự **ngược** với số ban đầu.",
      steps: [
        "**Dòng 1–2:** Khởi tạo `x = 2024`, chỉ số ghi `i = 0`, và mảng đệm `buf[10]`.",
        "**Dòng 3–6 (Lần lặp 1):** `2024 % 10 = 4` → `4 + '0' = '4'` ghi vào `buf[0]`, `i` tăng thành `1` (do hậu tố `i++`), `x = 2024 / 10 = 202` (khác 0 → lặp tiếp).",
        "**Dòng 3–6 (Lần lặp 2–4):** Lần 2 ghi `buf[1] = '2'`, `i = 2`, `x = 20`. Lần 3 ghi `buf[2] = '0'`, `i = 3`, `x = 2`. Lần 4 ghi `buf[3] = '2'`, `i = 4`, `x = 0` → điều kiện `while (x)` sai, thoát vòng lặp.",
        "**Dòng 7:** Gán `buf[4] = '\\0'` kết thúc chuỗi (lưu ý `i` KHÔNG tăng thêm ở dòng này, vẫn là `4`).",
        "**Dòng 8:** `buf` chứa `\"4202\"`, `i = 4` → in ra **`4202 4`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Diễn biến vòng lặp do-while tách từng chữ số của 2024",
        headers: ["Lần lặp", "x trước", "x % 10 + '0'", "Ghi vào buf", "i sau i++", "x sau x /= 10"],
        rows: [
          ["1", "2024", "'4'", "buf[0] = '4'", "1", "202"],
          ["2", "202", "'2'", "buf[1] = '2'", "2", "20"],
          ["3", "20", "'0'", "buf[2] = '0'", "3", "2"],
          ["4", "2", "'2'", "buf[3] = '2'", "4", "0 (dừng)"],
          ["Dòng 7", "0", "'\\0'", "buf[4] = '\\0'", "4 (giữ nguyên)", "buf = \"4202\""]
        ]
      },
      distractors: {
        A: "Dừng sớm vòng lặp hoặc tách nhầm chữ số từ bên trái mà bỏ mất chữ số cuối `4`.",
        B: "Quên rằng `x % 10` lấy chữ số từ phải sang trái nên tưởng `buf` lưu xuôi `\"2024\"`.",
        D: "Đếm nhầm cả ký tự `'\\0'` ở dòng 7 vào biến `i` nên chọn `i = 5` thay vì `4`."
      },
      note: "Dùng vòng lặp `do ... while (x)` (thay vì `while (x)`) rất hay ở chỗ nếu `x == 0`, nó vẫn tạo ra chuỗi `\"0\"` thay vì chuỗi rỗng. Để có chuỗi xuôi `\"2024\"`, chỉ cần đảo ngược `buf[0..i-1]` trước khi in.",
      trap: "Nhìn thuật toán đổi số sang chuỗi quen thuộc nên vội chọn `2024 4` mà quên bước đảo ngược mảng.",
      term: "Integer-to-string conversion, Digit extraction (x % 10 + '0')",
      source: "Biến thể câu 22 đề 2024.1 (đổi số ra xâu)",
      slideRef: "C4 – Xâu ký tự (tr. 13)"
    }
  },
  {
    id: "P4-Q13", part: 4, num: 13, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `const char *s = "size(1024)";
const char *p = strchr(s, '(') + 1;
int v = 0;
while (isdigit(*p)) v = v * 10 + (*p++ - '0');
cout << v + 1;`,
    options: { A: "1025", B: "5", C: "1024", D: "10241" },
    answer: "A",
    explanation: {
      summary: "Đoạn mã cài đặt thuật toán **phân tích chuỗi chữ số thành số nguyên** (cơ chế cốt lõi của `atoi`): mỗi bước nhân dồn `v * 10` rồi cộng giá trị chữ số `(*p - '0')`.",
      steps: [
        "**Dòng 1–2:** `s` trỏ tới `\"size(1024)\"`. Hàm `strchr(s, '(')` trả về địa chỉ của dấu `'('` tại `s[4]`, cộng thêm `1` nên `p` trỏ ngay vào ký tự `'1'` tại `s[5]`.",
        "**Dòng 3:** Khởi tạo biến tích lũy kiểu `int` là `v = 0`.",
        "**Dòng 4:** Vòng lặp chạy chừng nào `*p` là chữ số (`'0'..'9'`). Trong biểu thức `*p++ - '0'`, toán tử `++` hậu tố ưu tiên cao hơn `*`, nên lấy giá trị `*p` hiện tại trừ `'0'` (mã 48) để ra giá trị `0..9`, đồng thời dịch `p` sang ký tự kế tiếp. Sau 4 bước đọc `'1'`, `'0'`, `'2'`, `'4'`, `v` lần lượt đạt `1`, `10`, `102`, `1024`. Đến `')'`, `isdigit(')')` sai → dừng vòng lặp.",
        "**Dòng 5:** Vì `v` là số nguyên `int` có giá trị `1024`, phép cộng `v + 1` là cộng số học bình thường ra **`1025`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Lần vết vòng lặp đọc số trong \"size(1024)\"",
        headers: ["Bước", "Ký tự *p", "isdigit(*p)?", "*p - '0'", "v = v * 10 + chữ số", "p dịch tới"],
        rows: [
          ["Khởi đầu", "'1' (s[5])", "Đúng", "1", "0 * 10 + 1 = 1", "s[6] ('0')"],
          ["Lần 2", "'0' (s[6])", "Đúng", "0", "1 * 10 + 0 = 10", "s[7] ('2')"],
          ["Lần 3", "'2' (s[7])", "Đúng", "2", "10 * 10 + 2 = 102", "s[8] ('4')"],
          ["Lần 4", "'4' (s[8])", "Đúng", "4", "102 * 10 + 4 = 1024", "s[9] (')')"],
          ["Kiểm tra 5", "')' (s[9])", "Sai → dừng", "—", "v = 1024 → in v + 1 = 1025", "—"]
        ]
      },
      distractors: {
        B: "Quên nhân `v * 10` hoặc tưởng `v` đếm số chữ số (4 chữ số + 1 = 5).",
        C: "Quên phép `+ 1` ở dòng cuối `cout << v + 1;` nên chọn giá trị `v = 1024`.",
        D: "Nhầm `v` vẫn là chuỗi nên tưởng `v + 1` là nối thêm ký tự `'1'` thành `\"10241\"`."
      },
      note: "Công thức `*p - '0'` luôn chuyển ký tự `'0'..'9'` (mã ASCII 48..57) về đúng số nguyên `0..9`. Nếu `s` không chứa `'('`, `strchr` sẽ trả về `nullptr` và `+ 1` sẽ gây lỗi truy cập bộ nhớ — khi lập trình thực tế cần kiểm tra khác `nullptr` trước.",
      trap: "Đọc lướt dòng `cout << v + 1;` (bỏ quên `+ 1`) hoặc nhầm thành nối chuỗi `\"10241\"`.",
      term: "String-to-integer parsing (atoi algorithm), strchr, isdigit",
      source: "Liên hệ hàm get_value() đề 2023.1 (tự luận)",
      slideRef: "C4 – Đổi xâu thành số (tr. 13)"
    }
  },
  {
    id: "P4-Q14", part: 4, num: 14, hard: false,
    prompt: "Hàm Process() trả về gì với lời gọi Process(\"Bach Khoa\", 4)?",
    code: `char *Process(const char *src, int n) {
  int len = strlen(src);
  char *dst = new char[n + 1];
  for (int i = 0; i < n; i++) dst[i] = src[len - n + i];
  dst[n] = 0;
  return dst;
}`,
    options: { A: "\"Khoa\"", B: "\"Bach\"", C: "\"aohK\"", D: "\"h Kh\"" },
    answer: "A",
    explanation: {
      summary: "Hàm `Process(src, n)` cấp phát động một mảng mới và sao chép đúng **`n` ký tự cuối cùng (bên phải)** của xâu `src` theo thứ tự từ trái sang phải (tương đương hàm `RIGHT` trong Excel).",
      steps: [
        "**Dòng 1–2:** Với `src = \"Bach Khoa\"` và `n = 4`, ta đếm chiều dài xâu (tính cả dấu cách ở chỉ số 4): `B(0) a(1) c(2) h(3)  (4) K(5) h(6) o(7) a(8)` → `len = strlen(src) = 9`.",
        "**Dòng 3:** Cấp phát động mảng `dst` gồm `n + 1 = 5` byte trên Heap (4 byte chứa ký tự và 1 byte cuối cho `'\\0'`).",
        "**Dòng 4:** Tính mốc bắt đầu `len - n = 9 - 4 = 5`. Khi `i` chạy từ `0` đến `3`, biểu thức `len - n + i` chạy qua các chỉ số `5, 6, 7, 8`, sao chép lần lượt `'K'`, `'h'`, `'o'`, `'a'` vào `dst[0..3]`.",
        "**Dòng 5–6:** Gán `dst[4] = 0` (số `0` hoàn toàn tương đương ký tự `'\\0'`) để kết thúc chuỗi, rồi trả về `dst` → **`\"Khoa\"`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Sao chép từng ký tự với src = \"Bach Khoa\" (len = 9), n = 4",
        headers: ["Vòng lặp i", "Chỉ số nguồn (len - n + i)", "src[5 + i]", "Ghi vào dst", "Nội dung dst"],
        rows: [
          ["i = 0", "9 - 4 + 0 = 5", "'K'", "dst[0] = 'K'", "\"K...\""],
          ["i = 1", "9 - 4 + 1 = 6", "'h'", "dst[1] = 'h'", "\"Kh..\""],
          ["i = 2", "9 - 4 + 2 = 7", "'o'", "dst[2] = 'o'", "\"Kho.\""],
          ["i = 3", "9 - 4 + 3 = 8", "'a'", "dst[3] = 'a'", "\"Khoa\""],
          ["Dòng 5", "—", "0 ('\\0')", "dst[4] = '\\0'", "\"Khoa\" (hoàn chỉnh)"]
        ]
      },
      distractors: {
        B: "Nhầm hàm lấy `n` ký tự bên **trái** (`src[i]`) thay vì bên phải (`src[len - n + i]`).",
        C: "Nhầm công thức chỉ số là `src[len - 1 - i]` (đảo ngược 4 ký tự cuối thành `\"aohK\"`).",
        D: "Tính sai `len` (quên đếm dấu cách nên nghĩ `len = 8`) hoặc lệch chỉ số đầu thành `3..6` (`\"h Kh\"`)."
      },
      note: "Vì hàm cấp phát bộ nhớ bằng `new char[n + 1]`, nơi gọi hàm cần giải phóng bằng `delete[]` sau khi dùng xong để tránh rò rỉ bộ nhớ (memory leak). Ngoài ra `dst[n] = 0` và `dst[n] = '\\0'` là hoàn toàn như nhau.",
      trap: "Quên đếm ký tự dấu cách `' '` trong `strlen(\"Bach Khoa\")` (nghĩ `len = 8` thay vì `9`) hoặc nhầm hướng chép từ đầu xâu.",
      term: "Dynamic C-string allocation, Right substring",
      source: "Biến thể câu 6 đề 2022.1 (lấy n ký tự bên trái)",
      slideRef: "C4 – Xâu & Cấp phát động (tr. 29, 31)"
    }
  },
  {
    id: "P4-Q15", part: 4, num: 15, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `bool pal(const char *s) {
  int i = 0, j = strlen(s);
  while (i < j)
    if (s[i++] != s[j--]) return false;
  return true;
}
int main() { cout << pal("aba") << pal("a") << pal(""); }`,
    options: { A: "011", B: "111", C: "001", D: "000" },
    answer: "C",
    explanation: {
      summary: "Hàm `pal` có ý định kiểm tra **xâu đối xứng (palindrome)** nhưng mắc **lỗi lệch 1 (off-by-one error)** nghiêm trọng: khởi tạo `j = strlen(s)` thay vì `strlen(s) - 1`, khiến `s[j]` trỏ đúng vào ký tự kết thúc **`'\\0'`**!",
      steps: [
        "**Dòng 1–2:** Với mọi xâu khác rỗng độ dài `L > 0`, các ký tự thực nằm ở chỉ số `0 .. L-1`, còn `s[L]` chính là ký tự `'\\0'`. Do dòng 2 viết `j = strlen(s)` (tức `j = L`), lần so sánh đầu tiên luôn đem ký tự đầu `s[0]` (khác `'\\0'`) so với `s[L]` (`'\\0'`).",
        "**Dòng 7 – `pal(\"aba\")`:** `i = 0`, `j = 3`. Vào `while (0 < 3)`: so sánh `s[0]` (`'a'`) với `s[3]` (`'\\0'`) → khác nhau → trả về `false` → in **`0`**.",
        "**Dòng 7 – `pal(\"a\")`:** `i = 0`, `j = 1`. Vào `while (0 < 1)`: so sánh `s[0]` (`'a'`) với `s[1]` (`'\\0'`) → khác nhau → trả về `false` → in **`0`**.",
        "**Dòng 7 – `pal(\"\")`:** `i = 0`, `j = 0`. Điều kiện `while (0 < 0)` **sai ngay lập tức**, không vào vòng lặp → đi thẳng xuống dòng 5 trả về `true` → in **`1`**.",
        "**Kết quả in ra:** Ghép 3 giá trị `0`, `0`, `1` thành **`001`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Lần vết cả 3 lời gọi hàm pal() với lỗi j = strlen(s)",
        headers: ["Lời gọi", "i, j ban đầu", "i < j?", "So sánh s[i] vs s[j]", "Kết quả trả về"],
        rows: [
          ["pal(\"aba\")", "i = 0, j = 3", "0 < 3 (Đúng)", "s[0] ('a') != s[3] ('\\0')", "false → 0"],
          ["pal(\"a\")", "i = 0, j = 1", "0 < 1 (Đúng)", "s[0] ('a') != s[1] ('\\0')", "false → 0"],
          ["pal(\"\")", "i = 0, j = 0", "0 < 0 (Sai)", "(bỏ qua vòng lặp)", "true → 1"]
        ]
      },
      distractors: {
        A: "Phát hiện lỗi cho `\"aba\"` nhưng tưởng chuỗi 1 ký tự `\"a\"` không vào vòng lặp `while (i < j)` (quên rằng `j = 1`, nên `0 < 1` vẫn đúng).",
        B: "Đọc lướt tên hàm `pal` và tự mặc định thuật toán đối xứng viết đúng nên chọn cả ba đều là `1` (`111`).",
        D: "Nghĩ mọi chuỗi kể cả chuỗi rỗng `\"\"` đều sai vì lỗi `j = strlen(s)`, quên kiểm tra điều kiện `0 < 0` cho `\"\"`."
      },
      note: "Cách viết đúng phải là `int i = 0, j = (int)strlen(s) - 1;`. Khi đó với `\"\"` thì `i = 0, j = -1` nên `i < j` sai và vẫn trả về `true` mà không truy cập ngoài mảng.",
      trap: "Đoán chức năng hàm qua tên `pal` (palindrome) mà không tự chạy tay giá trị `j = strlen(s)`.",
      term: "Off-by-one error, Null terminator index",
      slideRef: "C4 – Xâu kết thúc NULL (tr. 12)"
    }
  },
  {
    id: "P4-Q16", part: 4, num: 16, hard: true,
    prompt: "Người dùng nhập \"5\", Enter, \"Hello\", Enter. Cho biết kết quả in ra:",
    code: `int n;
string line;
cin >> n;
getline(cin, line);
cout << n << "[" << line << "]";`,
    options: { A: "5[ Hello]", B: "0[5]", C: "5[Hello]", D: "5[]" },
    answer: "D",
    explanation: {
      summary: "Toán tử trích xuất **`cin >> n`** đọc số nguyên rồi dừng lại **trước** ký tự xuống dòng `'\\n'` và **để lại `'\\n'` trong bộ đệm nhập (input buffer)**. Hàm **`getline(cin, line)`** đọc ngay từ vị trí hiện tại cho tới khi gặp `'\\n'` đầu tiên, nên nó nuốt ngay `'\\n'` còn sót và trả về **xâu rỗng**.",
      steps: [
        "**Dòng 1–2:** Khai báo `int n` và `string line`. Khi người dùng gõ `5`, Enter, `Hello`, Enter, bộ đệm `cin` chứa dòng ký tự: `'5'`, `'\\n'`, `'H'`, `'e'`, `'l'`, `'l'`, `'o'`, `'\\n'`.",
        "**Dòng 3 – `cin >> n;`:** Đọc ký tự `'5'`, gán `n = 5`, và dừng ngay khi gặp `'\\n'`. Bộ đệm `cin` lúc này còn lại: `'\\n'`, `'H'`, `'e'`, `'l'`, `'l'`, `'o'`, `'\\n'`.",
        "**Dòng 4 – `getline(cin, line);`:** Bắt đầu đọc từ bộ đệm và gặp ngay ký tự phân cách mặc định `'\\n'` ở vị trí đầu tiên! `getline` tiêu thụ dấu `'\\n'` đó, kết thúc đọc ngay lập tức và gán `line = \"\"` (xâu rỗng). Chữ `\"Hello\\n\"` vẫn nằm yên chưa được đọc trong bộ đệm.",
        "**Dòng 5 (In kết quả):** In `n` (`5`), dấu `[`, nội dung rỗng của `line`, và dấu `]` → **`5[]`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Trạng thái bộ đệm nhập (stdin buffer) sau từng lệnh",
        headers: ["Dòng", "Câu lệnh", "Ký tự được tiêu thụ", "Biến sau lệnh", "Bộ đệm còn lại"],
        rows: [
          ["Ban đầu", "(Người dùng nhập)", "—", "n, line chưa gán", "\"5\\nHello\\n\""],
          ["3", "cin >> n;", "\"5\"", "n = 5", "\"\\nHello\\n\""],
          ["4", "getline(cin, line);", "\"\\n\" (bỏ đi)", "line = \"\" (rỗng)", "\"Hello\\n\""],
          ["5", "cout << n << \"[\" << line << \"]\";", "—", "In ra: 5[]", "\"Hello\\n\""]
        ]
      },
      distractors: {
        A: "Nghĩ `getline` đọc được `\"Hello\"` kèm một dấu cách thừa từ phím Enter.",
        B: "Nghĩ `cin >> n` không đọc được gì nên `n = 0` còn `line` nhận `\"5\"`.",
        C: "Lầm tưởng `getline` tự động bỏ qua các ký tự trắng/xuống dòng đầu giống `cin >>` nên đọc được `\"Hello\"`."
      },
      note: "Cách sửa chuẩn kinh điển khi dùng `getline` ngay sau `cin >>`: thêm `cin.ignore();` (hoặc tổng quát hơn là `cin >> ws;` để bỏ mọi khoảng trắng và xuống dòng còn sót) giữa dòng 3 và dòng 4.",
      trap: "Tưởng `getline` tự động bỏ qua ký tự Enter `'\\n'` còn thừa sau lệnh `cin >> n`.",
      term: "Input buffer, Trailing newline ('\\n'), cin >> vs getline",
      slideRef: "C2 – Vào/ra cin (tr. 12) & C4 (tr. 12)"
    }
  },
  {
    id: "P4-Q17", part: 4, num: 17, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "ab";
s = s + "cd" + 'e';
s += 'f' + 1;
cout << s << s.length();`,
    options: { A: "abcdef17", B: "abcde103 8", C: "abcdef1 7", D: "abcdeg6" },
    answer: "D",
    explanation: {
      summary: "Phép **`'f' + 1`** được tính trước hoàn toàn độc lập với `s`: đây là phép cộng số nguyên trên mã ASCII (`102 + 1 = 103`), sau đó `s += 103` gọi nạp chồng **`std::string::operator+=(char)`** ép ngầm `103` về ký tự **`'g'`**!",
      steps: [
        "**Dòng 1:** Khởi tạo `s = \"ab\"`.",
        "**Dòng 2:** Phép `+` kết hợp từ trái sang phải: `s + \"cd\"` tạo `std::string(\"abcd\")`, tiếp tục `+ 'e'` nối thêm ký tự `'e'` → `s` trở thành **`\"abcde\"`**.",
        "**Dòng 3:** Vế phải `'f' + 1` được tính trước do toán tử `+` có độ ưu tiên cao hơn `+=`. Vì `'f'` có mã ASCII là `102`, `'f' + 1` cho kết quả kiểu `int` là `103`. Tiếp theo `s += 103`: lớp `std::string` không có `operator+=(int)` nhưng có `operator+=(char)`, nên số `103` được chuyển đổi ngầm sang `char` là **`'g'`** và nối vào cuối `s` → `s` trở thành **`\"abcdeg\"`**.",
        "**Dòng 4:** `s.length()` bằng **`6`**. Lệnh `cout << s << s.length()` in liền không có dấu cách → **`abcdeg6`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Diễn biến giá trị của std::string s qua từng dòng",
        headers: ["Dòng", "Câu lệnh", "Phân tích biểu thức", "Giá trị s", "s.length()"],
        rows: [
          ["1", "string s = \"ab\";", "Khởi tạo", "\"ab\"", "2"],
          ["2", "s = s + \"cd\" + 'e';", "(\"ab\" + \"cd\") + 'e'", "\"abcde\"", "5"],
          ["3", "s += 'f' + 1;", "'f'(102) + 1 = 103 → ép char thành 'g'", "\"abcdeg\"", "6"],
          ["4", "cout << s << s.length();", "In liền \"abcdeg\" và 6", "KQ: abcdeg6", "6"]
        ]
      },
      distractors: {
        A: "Tưởng `s += 'f' + 1` nối lần lượt `'f'` rồi chữ số `'1'` thành `\"abcdef1\"` (độ dài 7) như nối chuỗi.",
        B: "Tính đúng `'f' + 1 = 103` nhưng tưởng `s += 103` tự đổi số `103` thành chuỗi `\"103\"` (và tự thêm dấu cách trước độ dài 8).",
        C: "Giống phương án A nhưng còn tự thêm một dấu cách không có trong mã nguồn trước số `7`."
      },
      note: "Nếu muốn nối chuỗi biểu diễn số `103` vào `std::string`, phải dùng `s += to_string('f' + 1)`. Còn nếu muốn nối `'f'` rồi `'1'`, phải viết `(s += 'f') += '1'` hoặc `s += \"f1\"`.",
      trap: "Nhầm `s += 'f' + 1` là nối thêm `\"f1\"` hoặc tự chuyển số `103` thành chuỗi `\"103\"`.",
      term: "Operator precedence (+ vs +=), std::string::operator+=(char)",
      slideRef: "C2 – Ký tự là số nguyên (tr. 6)"
    }
  },
  {
    id: "P4-Q18", part: 4, num: 18, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = " Ky thuat lap trinh ";
int cnt = 0;
bool in = false;
for (int i = 0; s[i]; i++) {
  if (s[i] != ' ' && !in) { cnt++; in = true; }
  else if (s[i] == ' ') in = false;
}
cout << cnt;`,
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "B",
    explanation: {
      summary: "Thuật toán **đếm số từ bằng máy trạng thái (state machine)** với cờ `in` (đang ở trong một từ hay ngoài từ): chỉ tăng biến đếm `cnt` đúng **1 lần tại ký tự đầu tiên của mỗi từ** (khi chuyển trạng thái `in: false → true`).",
      steps: [
        "**Dòng 1–3:** Chuỗi `s` là `\" Ky thuat lap trinh \"` (có dấu cách ở cả đầu lẫn cuối). Khởi tạo `cnt = 0` và `in = false` (ban đầu chưa ở trong từ nào).",
        "**Dòng 4:** Vòng lặp chạy chừng nào `s[i]` khác `0` (tức `s[i] != '\\0'`).",
        "**Dòng 5–6:** Khi gặp dấu cách ở `s[0]`, `in` giữ `false`. Gặp `'K'` (`!= ' '` và `!in` đúng) → tăng `cnt = 1`, đặt `in = true`. Các ký tự `'y'` tiếp theo có `in == true` nên không tăng `cnt`. Gặp dấu cách kế tiếp → đặt lại `in = false`.",
        "**Dòng 5–6 (tiếp):** Tương tự, `cnt` tăng lên `2` tại `'t'` (`\"thuat\"`), lên `3` tại `'l'` (`\"lap\"`), và lên `4` tại `'t'` (`\"trinh\"`). Dấu cách ở cuối chỉ đặt `in = false`, không làm tăng `cnt`.",
        "**Dòng 8:** In giá trị `cnt` = **`4`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Chuyển đổi trạng thái biến in và bộ đếm cnt khi duyệt xâu",
        headers: ["Đoạn ký tự", "Ký tự kích hoạt", "Trạng thái in trước → sau", "cnt"],
        rows: [
          ["\" \" (đầu xâu)", "' '", "false → false", "0"],
          ["\"Ky\"", "'K' (rồi 'y')", "false → true (giữ true)", "1"],
          ["\" \"", "' '", "true → false", "1"],
          ["\"thuat\"", "'t' (rồi \"huat\")", "false → true", "2"],
          ["\" lap \"", "'l' (rồi \"ap\")", "false → true → false", "3"],
          ["\"trinh \"", "'t' (rồi \"rinh\", ' ')", "false → true → false", "4"]
        ]
      },
      distractors: {
        A: "Đếm số dấu cách ở giữa các từ (3 dấu cách giữa 4 từ) mà không cộng 1.",
        C: "Đếm tổng số dấu cách trong cả chuỗi (5 dấu cách gồm đầu, giữa và cuối) rồi lấy làm số từ.",
        D: "Lấy tổng số dấu cách cộng 1 (`5 + 1 = 6`) — công thức ngây thơ chỉ đúng khi không có dấu cách ở đầu/cuối và không có dấu cách kép."
      },
      note: "Cách dùng cờ `in` này rất bền vững: xử lý chính xác mọi trường hợp có nhiều dấu cách ở đầu, cuối, nhiều dấu cách liên tiếp ở giữa, hoặc thậm chí chuỗi rỗng `\"\"` (trả về `0`).",
      trap: "Đếm số dấu cách rồi cộng 1 (ra 6) hoặc bỏ quên dấu cách ở đầu và cuối chuỗi.",
      term: "Word counting state machine (in-word flag)",
      slideRef: "C4 – Duyệt xâu ký tự (tr. 12)"
    }
  },
  {
    id: "P4-Q19", part: 4, num: 19, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void removeChar(char *s, char c) {
  int k = 0;
  for (int i = 0; s[i]; i++)
    if (s[i] != c) s[k++] = s[i];
  s[k] = 0;
}
int main() {
  char s[] = "banana";
  removeChar(s, 'a');
  cout << s << " " << sizeof(s);
}`,
    options: { A: "bnn 7", B: "bnn 4", C: "bnnana 7", D: "bnn 3" },
    answer: "A",
    explanation: {
      summary: "Hàm `removeChar` xóa ký tự **tại chỗ (in-place)** bằng kỹ thuật hai chỉ số `i`, `k` rồi đặt `'\\0'` tại `s[k]`. Tuy nhiên, **`sizeof(s)`** được tính ngay tại **thời điểm biên dịch (compile-time)** theo kích thước mảng ban đầu và **không bao giờ thay đổi** khi nội dung chuỗi ngắn đi.",
      steps: [
        "**Dòng 8:** Khai báo `char s[] = \"banana\";` tạo mảng `char[7]` (6 ký tự `'b','a','n','a','n','a'` + 1 byte `'\\0'`). Do đó `sizeof(s)` cố định bằng **`7`**.",
        "**Dòng 9 → Dòng 1–5:** Gọi `removeChar(s, 'a')`. Vòng lặp dùng `i` duyệt đọc từ `0..5`, dùng `k` ghi giữ lại các ký tự khác `'a'`: `s[0]='b'` (`k=1`), bỏ `'a'`, `s[1]='n'` (`k=2`), bỏ `'a'`, `s[2]='n'` (`k=3`), bỏ `'a'`. Sau vòng lặp, dòng 5 gán `s[3] = 0` (`'\\0'`).",
        "**Bộ nhớ của `s` sau khi gọi hàm:** `['b', 'n', 'n', '\\0', 'n', 'a', '\\0']` — mảng vẫn dài 7 byte, chỉ khác là ký tự `'\\0'` đã dời lên chỉ số `3`.",
        "**Dòng 10:** `cout << s` in đến `'\\0'` ở `s[3]` ra **`bnn`**, còn `sizeof(s)` vẫn là **`7`** → in ra **`bnn 7`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Diễn biến kỹ thuật hai con trỏ (i đọc, k ghi) trên s = \"banana\"",
        headers: ["Chỉ số i", "s[i]", "s[i] != 'a'?", "Thao tác ghi", "k sau bước"],
        rows: [
          ["0", "'b'", "Đúng", "s[0] = 'b'", "1"],
          ["1", "'a'", "Sai (bỏ qua)", "—", "1"],
          ["2", "'n'", "Đúng", "s[1] = 'n'", "2"],
          ["3", "'a'", "Sai (bỏ qua)", "—", "2"],
          ["4", "'n'", "Đúng", "s[2] = 'n'", "3"],
          ["5", "'a'", "Sai (bỏ qua)", "—", "3"],
          ["Dòng 5", "—", "Kết thúc chuỗi", "s[3] = '\\0' → s = \"bnn\"", "sizeof(s) vẫn = 7"]
        ]
      },
      distractors: {
        B: "Nghĩ mảng `s` co lại theo chuỗi mới `\"bnn\"` (3 ký tự + `'\\0'` = 4 byte) nên chọn `sizeof(s) = 4`.",
        C: "Quên dòng 5 `s[k] = 0;` nên tưởng các ký tự cũ `'a','n','a'` phía sau vẫn bị in ra thành `bnnana`.",
        D: "Nhầm `sizeof(s)` với `strlen(s)` (= 3) sau khi đã xóa hết chữ `'a'`."
      },
      note: "Nếu trong đề hỏi `strlen(s)` thay vì `sizeof(s)` thì kết quả mới là `3`. Lưu ý thêm: nếu tính `sizeof(s)` **bên trong** hàm `removeChar`, nó sẽ trả về kích thước con trỏ `char*` (8 byte trên 64-bit) chứ không phải 7.",
      trap: "Nhầm lẫn giữa kích thước mảng cấp phát tĩnh (`sizeof(s) = 7`) với độ dài chuỗi hiện tại (`strlen(s) = 3`) hoặc kích thước chuỗi mới + `'\\0'` (`4`).",
      term: "Two-pointer in-place removal, Compile-time sizeof",
      source: "Liên hệ hàm remove() đề 2022.1 (tự luận)",
      slideRef: "C4 – Xâu & sizeof (tr. 12, 26)"
    }
  },
  {
    id: "P4-Q20", part: 4, num: 20, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << toupper('a') << (char)toupper('b');`,
    options: { A: "A66", B: "AB", C: "65B", D: "6566" },
    answer: "C",
    explanation: {
      summary: "Các hàm phân loại/chuyển đổi ký tự trong `<cctype>` như **`toupper(int)`** và **`tolower(int)`** có kiểu trả về là **`int`** (không phải `char`!) để hỗ trợ giá trị đặc biệt `EOF` (-1) theo chuẩn C.",
      steps: [
        "**Dòng 1 (phần 1 – `toupper('a')`):** Chuyển chữ thường `'a'` (97) thành chữ hoa `'A'` (65), nhưng giá trị trả về có kiểu **`int`** là **`65`**. Do đó `cout << toupper('a')` gọi nạp chồng in số nguyên và xuất ra **`65`**.",
        "**Dòng 1 (phần 2 – `(char)toupper('b')`):** `toupper('b')` trả về kiểu `int` là `66`. Phép ép kiểu tường minh `(char)` đổi `66` thành kiểu `char` là **`'B'`**, nên `cout` xuất ra ký tự **`B`**.",
        "**Kết quả in ra:** Ghép liền hai phần (không có dấu cách) được **`65B`**, khớp đáp án **C**."
      ],
      trace: {
        title: "So sánh kiểu trả về và đầu ra của hai lời gọi toupper",
        headers: ["Biểu thức", "Giá trị số (ASCII)", "Kiểu biểu thức", "cout in ra"],
        rows: [
          ["toupper('a')", "65", "int", "65"],
          ["(char)toupper('b')", "66", "char (đã ép kiểu)", "B"],
          ["Tổng hợp dòng 1", "—", "In liền không cách", "65B"]
        ]
      },
      distractors: {
        A: "Nhầm ngược vị trí ép kiểu `(char)` cho `'a'` thay vì `'b'` nên ra `A66`.",
        B: "Lầm tưởng `toupper()` trả về kiểu `char` nên đoán in ra `AB`.",
        D: "Bỏ sót phép ép kiểu `(char)` trước `toupper('b')` nên tưởng cả hai đều in mã ASCII thành `6566`."
      },
      note: "Nếu gán kết quả vào biến `char c = toupper('a');` rồi mới `cout << c;`, thì phép gán sẽ tự ép về `char` và in ra `'A'`. Chỉ khi truyền trực tiếp `toupper(...)` vào `cout <<` mới lộ ra kiểu trả về `int`!",
      trap: "Mặc định nghĩ `toupper('a')` trả về `char` `'A'` nên chọn ngay đáp án `AB`.",
      term: "cctype toupper return type (int)",
      slideRef: "C2 – Kiểu char & int (tr. 6)"
    }
  },
  {
    id: "P4-Q21", part: 4, num: 21, hard: false,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `const char *arr[] = {"one", "three", "seven"};
cout << sizeof(arr) << " " << strlen(arr[1]) << " " << sizeof(arr[2]);`,
    options: { A: "24 5 6", B: "24 5 8", C: "3 5 8", D: "15 5 6" },
    answer: "B",
    explanation: {
      summary: "`const char *arr[]` là **mảng các con trỏ (array of pointers)** chứ KHÔNG phải mảng 2 chiều chứa ký tự. Trên hệ 64-bit, mọi con trỏ `const char*` đều có kích thước cố định là **`8` byte**, bất kể chuỗi mà nó trỏ tới dài hay ngắn.",
      steps: [
        "**Dòng 1:** Khai báo mảng `arr` gồm `3` phần tử, mỗi phần tử có kiểu `const char*` trỏ lần lượt tới 3 hằng xâu `\"one\"`, `\"three\"`, `\"seven\"` nằm ở vùng nhớ hằng.",
        "**Dòng 2 (phần 1 – `sizeof(arr)`):** `arr` là mảng 3 con trỏ `const char*[3]`, trên hệ 64-bit mỗi con trỏ chiếm `8` byte → `sizeof(arr) = 3 × 8 =` **`24`**.",
        "**Dòng 2 (phần 2 – `strlen(arr[1])`):** `arr[1]` trỏ tới `\"three\"`, có 5 ký tự `'t','h','r','e','e'` trước `'\\0'` → `strlen(arr[1]) =` **`5`**.",
        "**Dòng 2 (phần 3 – `sizeof(arr[2])`):** `arr[2]` có kiểu **`const char*`** (một con trỏ), KHÔNG phải mảng `char[6]`! Do đó `sizeof(arr[2]) = sizeof(const char*) =` **`8`**.",
        "**Kết quả in ra:** Ghép lại được **`24 5 8`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Kiểu dữ liệu và kích thước từng thành phần trên hệ 64-bit",
        headers: ["Biểu thức", "Kiểu dữ liệu", "Ý nghĩa", "Giá trị"],
        rows: [
          ["arr", "const char*[3]", "Mảng 3 con trỏ (3 × 8 byte)", "sizeof(arr) = 24"],
          ["arr[1]", "const char*", "Trỏ tới \"three\" (5 ký tự + '\\0')", "strlen(arr[1]) = 5"],
          ["arr[2]", "const char*", "Kích thước bản thân con trỏ 64-bit", "sizeof(arr[2]) = 8"]
        ]
      },
      distractors: {
        A: "Nhầm `sizeof(arr[2])` là kích thước xâu `\"seven\"` (5 ký tự + `'\\0'` = `6` byte) thay vì kích thước con trỏ `8` byte.",
        C: "Nhầm `sizeof(arr)` là số phần tử của mảng (`3`) thay vì tổng số byte (`3 × 8 = 24`).",
        D: "Tính `sizeof(arr)` bằng tổng độ dài các chuỗi (`3 + 5 + 5` hay cộng thêm `'\\0'` ra `15`) và `sizeof(arr[2]) = 6`."
      },
      note: "Nếu đề khai báo mảng 2 chiều `char arr[][6] = {\"one\", \"three\", \"seven\"};`, khi đó mỗi dòng mới thật sự là mảng `char[6]`, nên `sizeof(arr) = 3 × 6 = 18` và `sizeof(arr[2]) = 6`.",
      trap: "Nhầm `sizeof(arr[2])` là kích thước của hằng xâu `\"seven\"` (`6` byte) thay vì kích thước con trỏ (`8` byte trên hệ 64-bit).",
      term: "Array of pointers (const char*[]), Pointer size on 64-bit",
      slideRef: "C4 – Con trỏ & sizeof (tr. 26, 31)"
    }
  },
  {
    id: "P4-Q22", part: 4, num: 22, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "hello";
s.erase(1, 2);
s.insert(0, "Y");
s.replace(2, 1, "XYZ");
cout << s << s.size();`,
    options: { A: "YXYZlo6", B: "YhXYZlo7", C: "YhlXYZ6", D: "YhXYZo6" },
    answer: "D",
    explanation: {
      summary: "Các phương thức chỉnh sửa `std::string` (`erase`, `insert`, `replace`) đều tác động **trực tiếp (in-place)** lên chuỗi `s` theo đúng cặp tham số **`(pos, len)`** — vị trí bắt đầu (tính từ 0) và **số ký tự**.",
      steps: [
        "**Dòng 1:** Khởi tạo `s = \"hello\"` (chỉ số `0:h, 1:e, 2:l, 3:l, 4:o`).",
        "**Dòng 2 – `s.erase(1, 2)`:** Xóa **`2`** ký tự bắt đầu từ chỉ số **`1`** (xóa `'e'` ở vị trí 1 và `'l'` ở vị trí 2) → `s` còn **`\"hlo\"`** (`0:h, 1:l, 2:o`).",
        "**Dòng 3 – `s.insert(0, \"Y\")`:** Chèn chuỗi `\"Y\"` vào trước chỉ số **`0`** → `s` thành **`\"Yhlo\"`** (`0:Y, 1:h, 2:l, 3:o`).",
        "**Dòng 4 – `s.replace(2, 1, \"XYZ\")`:** Thay thế **`1`** ký tự bắt đầu từ chỉ số **`2`** (chính là ký tự `'l'`) bằng chuỗi `\"XYZ\"` → `s` thành **`\"YhXYZo\"`** (độ dài `6`).",
        "**Dòng 5:** `cout << s << s.size()` in chuỗi `\"YhXYZo\"` nối liền với độ dài `6` (không có dấu cách) → **`YhXYZo6`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Diễn biến nội dung và chỉ số của chuỗi s sau từng phương thức",
        headers: ["Dòng", "Thao tác", "Phần bị tác động", "Giá trị s mới", "s.size()"],
        rows: [
          ["1", "s = \"hello\"", "Khởi tạo", "\"hello\"", "5"],
          ["2", "s.erase(1, 2)", "Xóa s[1..2] = \"el\"", "\"hlo\"", "3"],
          ["3", "s.insert(0, \"Y\")", "Chèn \"Y\" vào đầu", "\"Yhlo\"", "4"],
          ["4", "s.replace(2, 1, \"XYZ\")", "Thay s[2] = 'l' bằng \"XYZ\"", "\"YhXYZo\"", "6"],
          ["5", "cout << s << s.size()", "In liền chuỗi và kích thước", "KQ: YhXYZo6", "6"]
        ]
      },
      distractors: {
        A: "Thay nhầm vị trí chỉ số `1` (`'h'`) thay vì chỉ số `2` (`'l'`) ở bước `replace(2, 1, \"XYZ\")` nên ra `YXYZlo6`.",
        B: "Chèn `\"XYZ\"` vào vị trí 2 nhưng quên xóa ký tự `'l'` cũ (coi như `insert` thay vì `replace`), khiến chuỗi dài 7 ký tự `YhXYZlo7`.",
        C: "Thay nhầm ký tự cuối cùng ở chỉ số `3` (`'o'`) thay vì chỉ số `2` (`'l'`) nên ra `YhlXYZ6`."
      },
      note: "Cần chú ý quy tắc nhất quán của `std::string`: cả `substr(pos, len)`, `erase(pos, len)`, và `replace(pos, len, str)` đều dùng tham số thứ 2 là **độ dài `len`**, không phải vị trí kết thúc.",
      trap: "Đánh chỉ số sai sau khi chuỗi đã bị thay đổi độ dài ở các bước `erase`/`insert` trước đó.",
      term: "std::string::erase, insert, replace",
      slideRef: "C4 – Xâu ký tự"
    }
  },
  {
    id: "P4-Q23", part: 4, num: 23, hard: true,
    prompt: "Cho biết kết quả in ra (char có dấu, như g++ trên x86):",
    code: `char c = 200;
cout << (int)c << " " << (c > 100);`,
    options: { A: "200 0", B: "-56 0", C: "200 1", D: "-56 1" },
    answer: "B",
    explanation: {
      summary: "Kiểu **`char` có dấu (`signed char`)** 8-bit chỉ biểu diễn được các số nguyên từ **`-128` đến `127`**. Khi gán `200` (> 127), 8 bit nhị phân `1100 1000₂` có bit dấu bằng `1`, nên theo chuẩn **bù 2 (two's complement)** sẽ mang giá trị âm **`200 - 256 = -56`**.",
      steps: [
        "**Dòng 1:** Số `200` trong nhị phân 8-bit là `1100 1000₂` (`128 + 64 + 8 = 200`). Vì `char` mặc định có dấu trên x86/g++, bit cao nhất (bit 7) là bit dấu với trọng số `-128`: giá trị lưu trong `c` là `-128 + 64 + 8 = -56` (tính nhanh: `200 - 256 = -56`).",
        "**Dòng 2 (phần 1 – `(int)c`):** Ép `c` sang `int` thực hiện **mở rộng dấu (sign extension)**, giữ nguyên giá trị **`-56`** → `cout` in `-56`.",
        "**Dòng 2 (phần 2 – `c > 100`):** So sánh `-56 > 100` là **`false`** → `cout` in **`0`**.",
        "**Kết quả in ra:** **`-56 0`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Biểu diễn 8-bit và giá trị thực của char c = 200",
        headers: ["Giai đoạn", "Biểu diễn 8-bit", "Giá trị diễn giải", "Kết quả in"],
        rows: [
          ["Hằng số nguyên 200", "1100 1000₂ (0xC8)", "200 (vượt max 127 của signed char)", "—"],
          ["Lưu vào signed char c", "1100 1000₂ (bit dấu = 1)", "200 - 256 = -56", "(int)c → -56"],
          ["So sánh (c > 100)", "-56 > 100", "false", "0"]
        ]
      },
      distractors: {
        A: "Vô lý về mặt logic: nếu nghĩ `c = 200` thì `200 > 100` không thể ra `0`.",
        C: "Nhầm `char` luôn không dấu (`0..255` như `unsigned char`) nên tưởng lưu nguyên được `200` và `200 > 100` đúng (`1`).",
        D: "Tính đúng `(int)c = -56` nhưng khi xét `c > 100` lại lấy nhầm giá trị gốc `200 > 100` để ra `1`."
      },
      note: "Công thức quay vòng modulo 256 cho `signed char`: nếu `x` nằm trong `[128, 255]` thì giá trị sau khi gán là `x - 256`. Nếu muốn lưu giá trị `0..255`, phải khai báo rõ `unsigned char c = 200;`.",
      trap: "Khi đếm tần suất ký tự có mã > 127 (như các byte UTF-8 tiếng Việt) bằng mảng `cnt[c]++`, `c` sẽ mang giá trị âm gây tràn bộ nhớ ngược nếu không ép `(unsigned char)c`.",
      term: "Signed char overflow, Two's complement, Sign extension",
      slideRef: "C2 – Vùng giá trị char (tr. 9)"
    }
  },
  {
    id: "P4-Q24", part: 4, num: 24, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << atoi("12abc") + atoi("abc12") << " " << stoi(" -7x");`,
    options: { A: "12 -7", B: "12abc12 -7", C: "24 -7", D: "0 0" },
    answer: "A",
    explanation: {
      summary: "Cả **`atoi`** (C-style) và **`stoi`** (C++11) đều **bỏ qua khoảng trắng đầu**, đọc tùy chọn dấu `+`/`-` và các chữ số liên tiếp, rồi **dừng ngay tại ký tự đầu tiên không phải chữ số** (không báo lỗi với phần hậu tố còn thừa).",
      steps: [
        "**Dòng 1 – `atoi(\"12abc\")`:** Đọc được chữ số `'1'`, `'2'`, gặp `'a'` thì dừng ngay → trả về **`12`**.",
        "**Dòng 1 – `atoi(\"abc12\")`:** Ngay ký tự đầu tiên `'a'` đã không phải khoảng trắng, dấu hay chữ số → không chuyển đổi được. Đặc trưng của `atoi` là **trả về `0`** (KHÔNG ném ngoại lệ) → `12 + 0 =` **`12`**.",
        "**Dòng 1 – `stoi(\" -7x\")`:** Bỏ qua dấu cách đầu `' '`, đọc dấu `'-'` và chữ số `'7'`, gặp `'x'` thì dừng lại → trả về **`-7`**.",
        "**Kết quả in ra:** In `12`, dấu cách, và `-7` → **`12 -7`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Phân tích từng lời gọi chuyển đổi xâu thành số ở dòng 1",
        headers: ["Lời gọi", "Phần bỏ qua đầu", "Phần số đọc được", "Ký tự làm dừng", "Giá trị trả về"],
        rows: [
          ["atoi(\"12abc\")", "(không)", "\"12\"", "'a'", "12"],
          ["atoi(\"abc12\")", "(không)", "(không có)", "'a' ngay đầu", "0"],
          ["stoi(\" -7x\")", "' ' (dấu cách)", "\"-7\"", "'x'", "-7"]
        ]
      },
      distractors: {
        B: "Nhầm phép `+` là nối chuỗi hoặc nghĩ `atoi` không bỏ chữ `\"abc\"` ở giữa.",
        C: "Nghĩ `atoi(\"abc12\")` tự động bỏ qua chữ cái ở đầu để tìm số `12` phía sau (`12 + 12 = 24`); thực chất chỉ bỏ qua **khoảng trắng**, gặp chữ cái là dừng ngay.",
        D: "Nghĩ cả `atoi` lẫn `stoi` đều thất bại và trả `0` khi chuỗi chứa lẫn ký tự chữ cái."
      },
      note: "Khác biệt quan trọng giữa `atoi` và `stoi`: nếu gọi `stoi(\"abc12\")` (không có số ở đầu), chương trình sẽ **ném ngoại lệ `std::invalid_argument`**, trong khi `atoi(\"abc12\")` chỉ âm thầm trả về `0`.",
      trap: "Tưởng `atoi(\"abc12\")` bỏ qua chữ cái ở đầu để trích ra số `12`, hoặc tưởng `stoi(\" -7x\")` lỗi vì có dấu cách ở đầu và `'x'` ở cuối.",
      term: "atoi vs std::stoi, Prefix numeric parsing",
      slideRef: "C4 – Đổi xâu thành số (tr. 13)"
    }
  },
  {
    id: "P4-Q25", part: 4, num: 25, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char hexd(int a) { return a < 10 ? a | 0x30 : a - 10 + 'a'; }
int main() {
  int x = 0xBE;
  cout << hexd(x >> 4) << hexd(x & 15) << hexd(7);
}`,
    options: { A: "11147", B: "BE7", C: "be7", D: "eb7" },
    answer: "C",
    explanation: {
      summary: "Hàm `hexd(a)` chuyển một giá trị 4-bit (`0..15`) thành ký tự **hệ thập lục phân (hexadecimal)** dạng **chữ thường** (`'0'..'9'`, `'a'..'f'`). Phép `x >> 4` lấy **4 bit cao (chữ số hex trái)**, còn `x & 15` lấy **4 bit thấp (chữ số hex phải)**.",
      steps: [
        "**Dòng 1 – Phân tích hàm `hexd(a)`:** Vì mã ASCII của `'0'` là `48 = 0x30 = 0011 0000₂`, với `0 ≤ a ≤ 9` (chỉ dùng 4 bit thấp `0000..1001`), phép **`a | 0x30`** hoàn toàn tương đương `a + '0'` → ra ký tự `'0'..'9'`. Với `10 ≤ a ≤ 15`, biểu thức `a - 10 + 'a'` ánh xạ `10→'a'`, `11→'b'`, ..., `14→'e'`, `15→'f'` (chữ **thường**!).",
        "**Dòng 3:** `x = 0xBE` (`1011 1110₂`), gồm chữ số hex cao là `0xB` (`11`) và chữ số hex thấp là `0xE` (`14`).",
        "**Dòng 4 – `hexd(x >> 4)`:** Dịch phải 4 bit: `0xBE >> 4 = 0x0B = 11`. Vì `11 >= 10` → `11 - 10 + 'a' = 1 + 'a' =` **`'b'`**.",
        "**Dòng 4 – `hexd(x & 15)`:** Mặt nạ AND với `15` (`0x0F = 0000 1111₂`) giữ lại 4 bit thấp: `0xBE & 0x0F = 0x0E = 14`. Vì `14 >= 10` → `14 - 10 + 'a' = 4 + 'a' =` **`'e'`**.",
        "**Dòng 4 – `hexd(7)`:** `7 < 10` đúng → `7 | 0x30 = 0x37 = 55 =` **`'7'`**. Vì kiểu trả về của `hexd` là `char`, `cout` in liền 3 ký tự **`be7`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Tính từng lời gọi hàm hexd() với x = 0xBE (1011 1110₂)",
        headers: ["Lời gọi", "Tham số a", "a < 10?", "Biểu thức tính", "Ký tự trả về"],
        rows: [
          ["hexd(x >> 4)", "0xB = 11", "Sai", "11 - 10 + 'a' = 98", "'b'"],
          ["hexd(x & 15)", "0xE = 14", "Sai", "14 - 10 + 'a' = 101", "'e'"],
          ["hexd(7)", "7", "Đúng", "7 | 0x30 = 0x37 = 55", "'7'"]
        ]
      },
      distractors: {
        A: "Bỏ qua việc hàm chuyển sang ký tự hex mà in trực tiếp các giá trị thập phân `11`, `14`, `7` thành `11147`.",
        B: "Không để ý hàm dùng hằng `'a'` (chữ thường) thay vì `'A'` (chữ hoa) nên chọn nhầm `BE7`.",
        D: "Đảo ngược thứ tự 4 bit cao và 4 bit thấp (tưởng `x >> 4` lấy chữ số cuối `'e'` và `x & 15` lấy chữ số đầu `'b'`)."
      },
      note: "Thủ thuật `a | 0x30` thay cho `a + '0'` rất hay gặp trong lập trình nhúng/hệ thống vì 4 bit cao của `0x30` (`0011`) và 4 bit thấp của `a` (`0..9`) không chồng lấn nhau nên phép OR bitwise nhanh và cho kết quả y hệt phép cộng.",
      trap: "Nhìn `0xBE` viết hoa ở dòng 3 nên theo quán tính chọn `BE7`, quên nhìn dòng 1 dùng `'a'` chữ thường.",
      term: "Hexadecimal nibble extraction (>> 4, & 0xF), Bitwise OR with 0x30",
      source: "Biến thể câu 20 đề 2022.1 (hàm convert)",
      slideRef: "C2 – Hệ cơ số 16 & Bitwise (tr. 6, 19)"
    }
  },
  {
    id: "P4-Q26", part: 4, num: 26, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string a = "10", b = "9";
cout << (a < b) << (stoi(a) < stoi(b));`,
    options: { A: "10", B: "11", C: "01", D: "00" },
    answer: "A",
    explanation: {
      summary: "Toán tử `<` trên `std::string` so sánh theo **thứ tự từ điển (lexicographical order)** từng ký tự từ trái sang phải theo mã ASCII, hoàn toàn **KHÔNG** quan tâm chuỗi đó biểu diễn số lớn hay nhỏ.",
      steps: [
        "**Dòng 1:** Khởi tạo hai chuỗi `a = \"10\"` và `b = \"9\"`.",
        "**Dòng 2 (phần 1 – `a < b`):** So sánh chuỗi `\"10\"` và `\"9\"` bắt đầu từ chỉ số `0`: ký tự `'1'` (mã ASCII `49`) `<` ký tự `'9'` (mã ASCII `57`). Dừng ngay tại vị trí `0` và kết luận `\"10\" < \"9\"` là **`true`** → `cout` in **`1`**.",
        "**Dòng 2 (phần 2 – `stoi(a) < stoi(b)`):** Chuyển hai chuỗi sang số nguyên: `stoi(\"10\") = 10`, `stoi(\"9\") = 9`. So sánh số học `10 < 9` là **`false`** → `cout` in **`0`**.",
        "**Kết quả in ra:** Ghép liền `1` và `0` (không có dấu cách) thành **`10`**, khớp đáp án **A**."
      ],
      trace: {
        title: "So sánh chuỗi vs so sánh số nguyên trên \"10\" và \"9\"",
        headers: ["Biểu thức", "Bản chất so sánh", "Chi tiết đánh giá", "Kết quả (bool)", "In ra"],
        rows: [
          ["a < b", "So sánh chuỗi (từ điển)", "'1' (49) < '9' (57) tại chỉ số 0", "true", "1"],
          ["stoi(a) < stoi(b)", "So sánh số nguyên (int)", "10 < 9", "false", "0"]
        ]
      },
      distractors: {
        B: "Nghĩ cả hai phép so sánh đều đúng (nhầm `10 < 9` là đúng).",
        C: "Nhầm so sánh chuỗi cũng theo giá trị toán học (`10 > 9` nên cho `a < b` là `0`), đồng thời nhầm chiều vế sau.",
        D: "Nhầm `\"10\" < \"9\"` sai vì nghĩ chuỗi dài hơn (2 ký tự) luôn lớn hơn chuỗi ngắn hơn (1 ký tự)."
      },
      note: "Độ dài chuỗi chỉ quyết định kết quả so sánh từ điển khi một chuỗi là **tiền tố** của chuỗi kia (như `\"1\" < \"10\"`). Nếu hai ký tự đầu đã khác nhau (`'1' != '9'`), độ dài hoàn toàn không được xét tới.",
      trap: "Tưởng chuỗi dài hơn (`\"10\"`) sẽ lớn hơn chuỗi ngắn hơn (`\"9\"`) khi so sánh bằng `<`.",
      term: "Lexicographical order vs Numerical order",
      slideRef: "C2 – Mã ASCII (tr. 6)"
    }
  },
  {
    id: "P4-Q27", part: 4, num: 27, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "mississippi";
cout << count(s.begin(), s.end(), 's') << s.find("ss", 3);`,
    options: { A: "35", B: "25", C: "45", D: "42" },
    answer: "C",
    explanation: {
      summary: "Hàm **`std::count(first, last, val)`** đếm tổng số lần `val` xuất hiện trong phạm vi, còn **`s.find(sub, pos)`** tìm vị trí bắt đầu đầu tiên của chuỗi con `sub` có **chỉ số `>= pos`**.",
      steps: [
        "**Dòng 1:** Đánh chỉ số cho `s = \"mississippi\"` (độ dài 11): `m(0) i(1) s(2) s(3) i(4) s(5) s(6) i(7) p(8) p(9) i(10)`.",
        "**Dòng 2 (phần 1 – `count(s.begin(), s.end(), 's')`):** Các ký tự `'s'` xuất hiện tại các chỉ số `2, 3, 5, 6` → tổng cộng **`4`** lần.",
        "**Dòng 2 (phần 2 – `s.find(\"ss\", 3)`):** Tìm chuỗi con `\"ss\"` bắt đầu xét từ chỉ số **`3`** trở đi (tức xét phần đuôi `\"sissippi\"` từ `s[3]`). Ở `s[3..4]` là `\"si\"` (không khớp), ở `s[4..5]` là `\"is\"` (không khớp), đến `s[5..6]` là `\"ss\"` → khớp! Hàm trả về chỉ số tính theo chuỗi gốc `s` là **`5`**.",
        "**Kết quả in ra:** In liền `4` và `5` (không có dấu cách giữa hai toán tử `<<`) → **`45`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Vị trí các chữ 's' và quá trình tìm s.find(\"ss\", 3)",
        headers: ["Chỉ số", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
        rows: [
          ["Ký tự s[i]", "m", "i", "s", "s", "i", "s", "s", "i", "p", "p", "i"],
          ["count('s')", "", "", "#1", "#2", "", "#3", "#4", "", "", "", "Tổng = 4"],
          ["find(\"ss\", 3)", "(bỏ)", "(bỏ)", "(bỏ)", "bắt đầu ('si')", "('is')", "KHỚP \"ss\" → 5", "(s)", "", "", "", "KQ: 45"]
        ]
      },
      distractors: {
        A: "Đếm thiếu 1 chữ `'s'` trong `\"mississippi\"` (ra `3` thay vì `4`).",
        B: "Nhầm `count` đếm số cụm `\"ss\"` (2 cụm) thay vì đếm từng ký tự `'s'` (4 ký tự).",
        D: "Bỏ qua tham số vị trí bắt đầu `3` của `find(\"ss\", 3)` nên lấy lần xuất hiện đầu tiên ở chỉ số `2` (ra `42`), hoặc tưởng `find` trả về vị trí tương đối tính từ `3` (`5 - 3 = 2`)."
      },
      note: "Chú ý hai điểm hay nhầm với `s.find(sub, pos)`: (1) cụm `\"ss\"` ở `s[2..3]` **không** được tính vì nó bắt đầu ở chỉ số `2 < 3`; (2) kết quả trả về **luôn là chỉ số tuyệt đối** tính từ đầu chuỗi `s` (`5`), không phải khoảng cách từ `pos`.",
      trap: "Nhầm `find(\"ss\", 3)` tìm thấy ở chỉ số `2` (vì chữ `'s'` thứ hai nằm ở vị trí `3`), hoặc tưởng kết quả trả về tính tương đối từ vị trí `3`.",
      term: "std::count, std::string::find(sub, pos)",
      slideRef: "C4 – Xâu ký tự"
    }
  },
  {
    id: "P4-Q28", part: 4, num: 28, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `char d[6] = "xxxxx";
strncpy(d, "Hi", 4);
cout << d << " " << d[4];`,
    options: { A: "Hix x", B: "Hixxx x", C: "Hi (d[4] là ký tự rỗng)", D: "Hi x" },
    answer: "D",
    explanation: {
      summary: "Hàm **`strncpy(dst, src, n)`** luôn ghi vào **đúng `n` byte đầu tiên** của `dst`: nếu `src` ngắn hơn `n`, nó sao chép `src` rồi **đệm thêm các byte `'\\0'` (null-padding)** cho đủ `n` byte; mọi byte từ vị trí `n` trở về sau trong `dst` đều **giữ nguyên không đổi**.",
      steps: [
        "**Dòng 1:** Khởi tạo mảng `d[6]` gồm 5 chữ `'x'` và 1 ký tự kết thúc: `d = ['x', 'x', 'x', 'x', 'x', '\\0']`.",
        "**Dòng 2 – `strncpy(d, \"Hi\", 4)`:** Vì `\"Hi\"` chỉ có 2 ký tự (< `n = 4`), `strncpy` ghi `'H'` vào `d[0]`, `'i'` vào `d[1]`, và đệm `'\\0'` vào `d[2]` và `d[3]` cho đủ đúng `4` byte. Các ô từ chỉ số `4` trở đi không bị chạm tới → `d[4]` vẫn là **`'x'`**, `d[5]` vẫn là `'\\0'`.",
        "**Dòng 3:** `cout << d` in từ `d[0]` và dừng ngay khi gặp `'\\0'` tại `d[2]` → in **`Hi`**. Sau dấu cách, `cout << d[4]` in ký tự nằm ở chỉ số `4` là **`x`** → kết quả **`Hi x`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Trạng thái 6 byte của mảng d[6] trước và sau strncpy(d, \"Hi\", 4)",
        headers: ["Chỉ số i", "d[0]", "d[1]", "d[2]", "d[3]", "d[4]", "d[5]"],
        rows: [
          ["Sau dòng 1", "'x'", "'x'", "'x'", "'x'", "'x'", "'\\0'"],
          ["Sau strncpy(..., 4)", "'H'", "'i'", "'\\0' (đệm)", "'\\0' (đệm)", "'x' (giữ nguyên)", "'\\0'"],
          ["Đọc ở dòng 3", "cout << d → 'H'", "'i'", "(dừng cout << d)", "—", "cout << d[4] → 'x'", "—"]
        ]
      },
      distractors: {
        A: "Nghĩ `strncpy` chỉ ghi `'H','i'` vào `d[0..1]` rồi ghi `'\\0'` vào `d[3]` (bỏ sót `d[2]` vẫn là `'x'`) nên ra `Hix x`.",
        B: "Nghĩ `strncpy` KHÔNG ghi `'\\0'` khi nguồn ngắn hơn `n` (nhầm với trường hợp nguồn dài `>= n`), nên tưởng `d` thành `\"Hixxx\"`.",
        C: "Nghĩ `strncpy` xóa trắng toàn bộ mảng đích `d[0..5]` bằng `'\\0'` kể cả sau vị trí `n = 4`."
      },
      note: "Hãy nhớ đủ cả **hai mặt** của `strncpy(d, src, n)`: nếu `strlen(src) < n` thì đệm `'\\0'` cho đủ `n` byte; nhưng ngược lại nếu `strlen(src) >= n` thì nó chép đúng `n` ký tự và **KHÔNG thêm `'\\0'`** (dễ gây lỗi tràn chuỗi khi in).",
      trap: "Nhầm quy tắc `strncpy` ở hai trường hợp `strlen(src) < n` (có đệm `'\\0'` đủ `n` byte) và `strlen(src) >= n` (không tự thêm `'\\0'`).",
      term: "strncpy null-padding behavior",
      slideRef: "C4 – Xâu ký tự (tr. 12)"
    }
  },
  {
    id: "P4-Q29", part: 4, num: 29, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `const char *s = "ABCDE";
cout << s + 2 << " " << *(s + 2) << " " << s[4] - s[0];`,
    options: { A: "CDE C 4", B: "CDE 67 4", C: "CDE C E", D: "C C 4" },
    answer: "A",
    explanation: {
      summary: "Phân biệt 3 kiểu biểu thức từ con trỏ xâu `const char* s`: **`s + 2`** vẫn là con trỏ `const char*` (nên `cout` in cả xâu từ vị trí 2), **`*(s + 2)`** giải tham chiếu ra kiểu `char` (in 1 ký tự), và hiệu hai ký tự **`s[4] - s[0]`** được nâng kiểu thành **`int`**.",
      steps: [
        "**Dòng 1:** `s` trỏ tới đầu hằng xâu `\"ABCDE\"`: `s[0]='A'(65)`, `s[1]='B'(66)`, `s[2]='C'(67)`, `s[3]='D'(68)`, `s[4]='E'(69)`, `s[5]='\\0'`.",
        "**Dòng 2 (phần 1 – `s + 2`):** Phép cộng con trỏ dịch địa chỉ lên 2 phần tử, trỏ tới `s[2]` (`'C'`). Vì `s + 2` có kiểu `const char*`, `cout` in toàn bộ chuỗi con từ `'C'` đến `'\\0'` → **`CDE`**.",
        "**Dòng 2 (phần 2 – `*(s + 2)`):** Giải tham chiếu con trỏ tại `s[2]` cho giá trị kiểu `const char` là `'C'`, nên `cout` in đúng 1 ký tự **`C`**.",
        "**Dòng 2 (phần 3 – `s[4] - s[0]`):** Phép trừ hai biến `char` kích hoạt nâng kiểu lên `int`: `'E' - 'A' = 69 - 65 =` **`4`** (kiểu `int`), nên `cout` in số **`4`**.",
        "**Kết quả in ra:** **`CDE C 4`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Kiểu dữ liệu và giá trị in ra của 3 biểu thức ở dòng 2",
        headers: ["Biểu thức", "Kiểu dữ liệu", "Giá trị / Vùng trỏ tới", "cout in ra"],
        rows: [
          ["s + 2", "const char*", "Trỏ tới s[2] ('C') trong \"ABCDE\"", "CDE"],
          ["*(s + 2)", "const char", "Ký tự tại s[2] = 'C'", "C"],
          ["s[4] - s[0]", "int (promotion)", "'E'(69) - 'A'(65) = 4", "4"]
        ]
      },
      distractors: {
        B: "Nhầm `*(s + 2)` in ra mã ASCII `67` thay vì ký tự `'C'` (quên rằng `*(s + 2)` có kiểu `char`, chưa trải qua phép toán số học nào).",
        C: "Nhầm `s[4] - s[0]` in ra ký tự `'E'` thay vì hiệu số nguyên `4`.",
        D: "Nhầm `s + 2` chỉ in ra 1 ký tự `'C'` giống `*(s + 2)` thay vì in cả chuỗi con `\"CDE\"`."
      },
      note: "Công thức `c - 'A'` (hoặc `c - 'a'`) là cách chuẩn để quy đổi chữ cái về vị trí `0..25` trong bảng chữ cái. Còn muốn in địa chỉ con trỏ `s + 2` thay vì in chuỗi `\"CDE\"`, phải ép sang `(const void*)(s + 2)`.",
      trap: "Nhầm giữa `s + 2` (in cả xâu con `\"CDE\"`) và `*(s + 2)` (chỉ in 1 ký tự `'C'`).",
      term: "Pointer arithmetic on C-strings, Dereferencing, char difference",
      slideRef: "C4 – Con trỏ và xâu ký tự (tr. 31)"
    }
  },
  {
    id: "P4-Q30", part: 4, num: 30, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char buf[20];
sprintf(buf, "%03d|%-3s|%x", 7, "ab", 255);
cout << buf;`,
    options: { A: "007|ab |ff", B: "007|ab |FF", C: "007| ab|255", D: "7|ab|ff" },
    answer: "A",
    explanation: {
      summary: "Hàm **`sprintf(buf, fmt, ...)`** định dạng dữ liệu y hệt `printf` nhưng ghi kết quả vào mảng `buf` (kèm `'\\0'` cuối). Cần nắm 3 cờ định dạng ở đây: **`0`** (đệm số 0), **`-`** (căn lề trái), và **`%x`** (hệ 16 chữ thường).",
      steps: [
        "**Dòng 1:** Khai báo mảng đệm `buf[20]` đủ lớn để chứa chuỗi kết quả.",
        "**Dòng 2 – `%03d` với `7`:** In số nguyên thập phân với độ rộng tối thiểu `3`, cờ `0` yêu cầu đệm số `'0'` vào bên trái → **`\"007\"`**.",
        "**Dòng 2 – `%-3s` với `\"ab\"`:** In chuỗi với độ rộng tối thiểu `3`; vì chuỗi `\"ab\"` chỉ dài `2`, thiếu 1 ký tự. Cờ dấu trừ **`-`** yêu cầu **căn lề TRÁI** (đệm 1 dấu cách ở bên phải) → **`\"ab \"`**.",
        "**Dòng 2 – `%x` với `255`:** Chuyển số `255` (`15 × 16 + 15`) sang hệ cơ số 16. Do chữ `x` viết **thường**, các chữ số hex `a..f` in bằng chữ thường → **`\"ff\"`**.",
        "**Dòng 3:** Ghép kèm hai dấu phân cách `|` ta được `buf = \"007|ab |ff\"` → in **`007|ab |ff`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Phân tích từng đặc tả định dạng trong sprintf",
        headers: ["Đặc tả", "Đối số", "Quy tắc định dạng", "Chuỗi sinh ra"],
        rows: [
          ["%03d", "7", "Số nguyên, rộng 3, đệm '0' bên trái", "\"007\""],
          ["%-3s", "\"ab\"", "Chuỗi, rộng 3, dấu '-' căn TRÁI (đệm ' ' phải)", "\"ab \""],
          ["%x", "255", "Hệ 16 chữ thường (255 = 0xff)", "\"ff\""],
          ["Tổng hợp", "kèm dấu '|'", "Ghi vào buf + '\\0'", "\"007|ab |ff\""]
        ]
      },
      distractors: {
        B: "Nhầm `%x` in chữ hoa `FF`; thực tế phải là `%X` (chữ X hoa) mới in `FF`.",
        C: "Nhầm `%-3s` là căn lề phải (`\" ab\"` – đó là `%3s` không có dấu `-`) và nhầm `%x` vẫn in thập phân `255`.",
        D: "Bỏ qua hoàn toàn các cờ độ rộng `03` và `-3` nên không có số `0` đệm lẫn dấu cách đệm."
      },
      note: "So sánh nhanh: `%3s` với `\"ab\"` → `\" ab\"` (mặc định căn phải); `%-3s` với `\"ab\"` → `\"ab \"` (căn trái); `%x` → `ff`; `%X` → `FF`.",
      trap: "Nhầm hướng căn lề của `%-3s` (dấu `-` là căn trái, đệm khoảng trắng bên phải) hoặc nhầm `%x` (chữ thường) với `%X` (chữ hoa).",
      term: "sprintf format specifiers (%03d, %-3s, %x)",
      slideRef: "C2 – Định dạng vào/ra"
    }
  },
  {
    id: "P4-Q31", part: 4, num: 31, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `printf("%c%d", 66, 'B');`,
    options: { A: "B66", B: "BB", C: "66B", D: "6666" },
    answer: "A",
    explanation: {
      summary: "Khác với `cout` (tự chọn cách in theo kiểu dữ liệu của biến), hàm **`printf`** hoàn toàn tuân theo **đặc tả định dạng (format specifier)** trong chuỗi định dạng: **`%c`** in ký tự ASCII tương ứng với mã số, còn **`%d`** in giá trị số nguyên thập phân.",
      steps: [
        "**Dòng 1 – Đặc tả 1 `%c` với đối số `66`:** Trong bảng mã ASCII, `'A' = 65` nên `66` tương ứng với ký tự **`'B'`**. Đặc tả `%c` diễn giải `66` thành ký tự và in ra **`B`**.",
        "**Dòng 1 – Đặc tả 2 `%d` với đối số `'B'`:** Ký tự `'B'` có mã ASCII là **`66`** (khi truyền vào hàm variadic `printf`, `char` tự động nâng lên `int`). Đặc tả `%d` in giá trị số nguyên này là **`66`**.",
        "**Kết quả in ra:** Vì giữa `%c` và `%d` không có dấu cách, hai phần in liền nhau thành **`B66`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Ánh xạ từng đặc tả định dạng của printf với đối số tương ứng",
        headers: ["Thứ tự", "Đặc tả", "Đối số truyền vào", "Giá trị ASCII", "Kết quả in"],
        rows: [
          ["1", "%c (ký tự)", "66 (int)", "66 ↔ 'B'", "B"],
          ["2", "%d (số nguyên)", "'B' (char)", "'B' ↔ 66", "66"],
          ["Tổng hợp", "\"%c%d\"", "In liền không dấu cách", "—", "B66"]
        ]
      },
      distractors: {
        B: "Nghĩ cả hai đều in ra chữ `'B'` (bỏ qua việc đặc tả thứ hai là `%d`).",
        C: "Tư duy theo kiểu `cout << 66 << 'B'` (in theo kiểu dữ liệu của đối số thay vì theo đặc tả `%c%d`) nên đảo ngược thành `66B`.",
        D: "Nghĩ cả hai đều in ra số `66` (bỏ qua đặc tả `%c` ở đầu)."
      },
      note: "Cực kỳ thú vị khi so sánh: `cout << 66 << 'B';` in ra **`66B`**, trong khi `printf(\"%c%d\", 66, 'B');` lại in ra **`B66`**!",
      trap: "Nhìn thứ tự đối số `(66, 'B')` rồi theo thói quen của `cout` đoán ngay là `66B` mà quên đọc thứ tự đặc tả `\"%c%d\"`.",
      term: "printf format specifiers (%c vs %d), ASCII 'B' = 66",
      slideRef: "C1 (tr. 4) & C2 (tr. 6)"
    }
  },
  {
    id: "P4-Q32", part: 4, num: 32, hard: false,
    prompt: "Người dùng nhập \"abcdefg\" rồi Enter. Cho biết kết quả in ra:",
    code: `char s[5];
cin.getline(s, 5);
cout << s << strlen(s);`,
    options: { A: "abcd4", B: "abcd5", C: "abcde5", D: "abcdefg7" },
    answer: "A",
    explanation: {
      summary: "Hàm **`cin.getline(s, n)`** luôn đọc tối đa **`n - 1` ký tự** để chắc chắn **chừa đúng 1 byte cuối cùng** cho ký tự kết thúc chuỗi `'\\0'`, tránh tràn mảng `char s[n]`.",
      steps: [
        "**Dòng 1:** Khai báo mảng `s` kích thước `5` byte (`s[0..4]`).",
        "**Dòng 2 – `cin.getline(s, 5)`:** Với tham số kích thước `n = 5`, hàm chỉ đọc tối đa `5 - 1 = 4` ký tự đầu tiên từ đầu vào `\"abcdefg\"`, tức là `'a'`, `'b'`, `'c'`, `'d'` vào `s[0..3]`, rồi tự động ghi `'\\0'` vào `s[4]`.",
        "**Dòng 3:** `s` hiện chứa `\"abcd\"` nên `strlen(s)` bằng **`4`**. Lệnh `cout << s << strlen(s)` in liền không dấu cách ra **`abcd4`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Nội dung từng ô của mảng s[5] sau cin.getline(s, 5)",
        headers: ["Chỉ số i", "s[0]", "s[1]", "s[2]", "s[3]", "s[4]", "Ký tự chưa đọc"],
        rows: [
          ["Giá trị", "'a'", "'b'", "'c'", "'d'", "'\\0' (bắt buộc)", "\"efg\\n\" (bị cắt)"],
          ["Đầu ra dòng 3", "cout << s → \"abcd\"", "—", "—", "—", "strlen(s) = 4", "KQ: abcd4"]
        ]
      },
      distractors: {
        B: "Hiểu đúng đọc 4 ký tự `\"abcd\"` nhưng nhầm `strlen(s)` bằng `5` (lấy kích thước mảng `sizeof(s)` thay vì độ dài xâu).",
        C: "Quên quy tắc `n - 1` của `cin.getline`: tưởng tham số `5` là đọc đủ 5 ký tự `\"abcde\"` (nếu vậy sẽ không còn chỗ cho `'\\0'`!).",
        D: "Tưởng `cin.getline` đọc hết cả dòng `\"abcdefg\"` bất chấp giới hạn `5`."
      },
      note: "Một hệ quả phụ đáng lưu ý: khi dữ liệu nhập dài hơn `n - 1` ký tự và chưa gặp `'\\n'`, `cin.getline(s, 5)` sẽ bật cờ lỗi `failbit` trên luồng `cin`; nếu muốn đọc tiếp ở các lệnh sau phải gọi `cin.clear()` và dọn phần thừa `\"efg\\n\"`.",
      trap: "Nghĩ tham số `5` trong `cin.getline(s, 5)` cho phép đọc đúng 5 ký tự (thực chất chỉ đọc tối đa `5 - 1 = 4` ký tự).",
      term: "cin.getline(buf, size) n-1 limit",
      slideRef: "C4 – Nhập xâu cin.getline (tr. 12)"
    }
  },
  {
    id: "P4-Q33", part: 4, num: 33, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `char a[10] = "#########";
const char *s = "Hi!yz";
char *d = a;
while ((*d++ = *s++) != '!');
cout << a;`,
    options: { A: "Hi!yz", B: "Hi!######", C: "Hi!", D: "Hi######" },
    answer: "B",
    explanation: {
      summary: "Biểu thức **`(*d++ = *s++) != '!'`** thực hiện **sao chép ký tự TRƯỚC rồi mới so sánh với `'!'`**; ngay khi vừa chép `'!'` xong vòng lặp dừng lại và **KHÔNG chép ký tự kết thúc `'\\0'`** vào sau `'!'`, nên phần `'#'` cũ của mảng `a` vẫn còn nguyên vẹn.",
      steps: [
        "**Dòng 1–3:** Mảng `a[10]` ban đầu chứa 9 dấu `'#'` ở `a[0..8]` và `'\\0'` ở `a[9]`. Con trỏ `s` trỏ đầu `\"Hi!yz\"`, con trỏ `d` trỏ đầu `a` (`&a[0]`).",
        "**Dòng 4 – Lần lặp 1:** Gán `a[0] = 'H'`, tăng `d` tới `a[1]` và `s` tới `'i'`. Giá trị phép gán là `'H' != '!'` → đúng, lặp tiếp.",
        "**Dòng 4 – Lần lặp 2:** Gán `a[1] = 'i'`, tăng `d` tới `a[2]` và `s` tới `'!'`. Giá trị phép gán là `'i' != '!'` → đúng, lặp tiếp.",
        "**Dòng 4 – Lần lặp 3:** Gán `a[2] = '!'` (dấu `'!'` **đã được chép** vào `a[2]`!), tăng `d` tới `a[3]` và `s` tới `'y'`. Giá trị phép gán là `'!' != '!'` → **sai**, kết thúc vòng lặp ngay lập tức.",
        "**Dòng 5:** Vì vòng lặp không ghi `'\\0'` vào `a[3]`, các ký tự `a[3..8]` vẫn giữ nguyên 6 dấu `'#'` và `a[9]` là `'\\0'`. Lệnh `cout << a` in từ `a[0]` đến `a[9]` ra **`Hi!######`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Diễn biến từng vòng lặp của while ((*d++ = *s++) != '!')",
        headers: ["Lần lặp", "Ghi vào mảng a", "Giá trị biểu thức gán", "!= '!'?", "Nội dung mảng a"],
        rows: [
          ["Ban đầu", "—", "—", "—", "\"#########\" (9 dấu #)"],
          ["1", "a[0] = 'H'", "'H'", "Đúng", "\"H########\""],
          ["2", "a[1] = 'i'", "'i'", "Đúng", "\"Hi#######\""],
          ["3", "a[2] = '!'", "'!'", "Sai (dừng)", "\"Hi!######\" (còn 6 dấu #)"]
        ]
      },
      distractors: {
        A: "Quên điều kiện dừng `!= '!'`, tưởng vòng lặp chép hết toàn bộ chuỗi `\"Hi!yz\"` (và tự thêm `'\\0'`).",
        C: "Tưởng khi dừng vòng lặp sẽ tự động có ký tự `'\\0'` ngay sau `'!'` nên chỉ in ra `\"Hi!\"`.",
        D: "Nhầm rằng gặp `'!'` thì dừng trước khi chép nên dấu `'!'` không được ghi vào `a[2]` (ra `Hi######`, còn 7 dấu `#` nếu không chép)."
      },
      note: "Nếu muốn mảng `a` kết thúc đúng tại `\"Hi!\"`, cần thêm một lệnh `*d = '\\0';` ngay sau vòng lặp `while` (vì khi vòng lặp dừng, `d` đang trỏ sẵn vào `a[3]`).",
      trap: "Tưởng C++ tự chèn `'\\0'` sau khi chép xong một đoạn chuỗi, hoặc tưởng dấu `'!'` không được chép vào `a`.",
      term: "Pointer copy idiom (*d++ = *s++), Missing null terminator",
      slideRef: "C4 – Con trỏ và xâu (tr. 31)"
    }
  },
  {
    id: "P4-Q34", part: 4, num: 34, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int v = 0;
for (char c : string("Education"))
  switch (tolower(c)) {
    case 'a': case 'e': case 'i': case 'o': case 'u':
      v++;
  }
cout << v;`,
    options: { A: "4", B: "1", C: "9", D: "5" },
    answer: "D",
    explanation: {
      summary: "Vòng lặp `range-based for` duyệt từng ký tự của từ `\"Education\"`, dùng **`tolower(c)`** để chuẩn hóa về chữ thường rồi dùng `switch` (gộp các `case` rơi thông nhau – **fall-through**) để đếm số lượng **nguyên âm (`a, e, i, o, u`)**.",
      steps: [
        "**Dòng 1–2:** Khởi tạo `v = 0`. Vòng lặp duyệt qua 9 ký tự của `\"Education\"`: `'E', 'd', 'u', 'c', 'a', 't', 'i', 'o', 'n'`.",
        "**Dòng 3–6:** Với mỗi ký tự `c`, hàm `tolower(c)` đổi chữ hoa thành chữ thường (đặc biệt `'E'` → `'e'`), các chữ thường giữ nguyên. Nếu kết quả khớp bất kỳ nhánh nào trong 5 nhãn `'a', 'e', 'i', 'o', 'u'`, luồng chạy rơi xuống `v++` (tăng `v` thêm 1). Các phụ âm không khớp nhánh nào nên bị bỏ qua.",
        "**Đếm các nguyên âm trong `\"Education\"`:** `'E'` (→ `'e'`, lần 1), `'u'` (lần 2), `'a'` (lần 3), `'i'` (lần 4), `'o'` (lần 5) — thú vị là từ `\"Education\"` chứa đủ cả 5 nguyên âm tiếng Anh!",
        "**Dòng 7:** In giá trị `v =` **`5`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Kiểm tra từng ký tự trong \"Education\"",
        headers: ["Ký tự c", "tolower(c)", "Khớp case nguyên âm?", "v sau bước"],
        rows: [
          ["'E'", "'e'", "Có (case 'e')", "1"],
          ["'d'", "'d'", "Không", "1"],
          ["'u'", "'u'", "Có (case 'u')", "2"],
          ["'c'", "'c'", "Không", "2"],
          ["'a'", "'a'", "Có (case 'a')", "3"],
          ["'t'", "'t'", "Không", "3"],
          ["'i'", "'i'", "Có (case 'i')", "4"],
          ["'o'", "'o'", "Có (case 'o')", "5"],
          ["'n'", "'n'", "Không", "5"]
        ]
      },
      distractors: {
        A: "Bỏ sót chữ `'E'` viết hoa ở đầu từ (quên tác dụng của `tolower(c)` nên chỉ đếm 4 nguyên âm thường `'u','a','i','o'`).",
        B: "Nghĩ câu lệnh `case 'a': case 'e': ...` không có `break` bị lỗi hoặc chỉ khớp riêng chữ `'u'` gần `v++` nhất.",
        C: "Đếm nhầm tổng số ký tự của cả từ `\"Education\"` (`9` ký tự)."
      },
      note: "Vì trong `switch` ở đây chỉ có duy nhất một hành động `v++;` đặt ở cuối danh sách các `case`, nên việc không viết `break;` không gây sai sót. Các `case` viết liền nhau chính là kỹ thuật **intentional fall-through** để diễn đạt điều kiện HOẶC (`||`).",
      trap: "Bỏ quên chữ `'E'` viết hoa ở đầu chuỗi `\"Education\"` mà chọn `4` thay vì `5`.",
      term: "Range-based for, tolower, switch fall-through",
      slideRef: "C4 – Duyệt xâu ký tự"
    }
  },
  {
    id: "P4-Q35", part: 4, num: 35, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `const char *a[] = {"pear", "Apple", "fig"};
for (int i = 0; i < 2; i++)
  for (int j = 0; j < 2 - i; j++)
    if (strcmp(a[j], a[j + 1]) > 0) {
      const char *t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
    }
cout << a[0] << " " << a[2];`,
    options: { A: "Apple fig", B: "pear fig", C: "fig pear", D: "Apple pear" },
    answer: "D",
    explanation: {
      summary: "Đoạn mã dùng thuật toán **sắp xếp nổi bọt (Bubble Sort)** tăng dần trên mảng 3 con trỏ xâu `const char*` dựa vào **`strcmp`** (so sánh theo **mã ASCII**), chỉ hoán đổi địa chỉ con trỏ chứ không sao chép ký tự.",
      steps: [
        "**Dòng 1:** Khởi tạo `a = {\"pear\", \"Apple\", \"fig\"}`. Xét mã ASCII của ký tự đầu mỗi xâu: `'A' = 65`, `'f' = 102`, `'p' = 112` (chữ hoa luôn nhỏ hơn chữ thường).",
        "**Dòng 2–6 (Lượt `i = 0`):** So sánh `j = 0`: `strcmp(\"pear\", \"Apple\") > 0` (`112 > 65`) → hoán đổi → `{\"Apple\", \"pear\", \"fig\"}`. Tiếp `j = 1`: `strcmp(\"pear\", \"fig\") > 0` (`112 > 102`) → hoán đổi → `{\"Apple\", \"fig\", \"pear\"}`.",
        "**Dòng 2–6 (Lượt `i = 1`):** So sánh `j = 0`: `strcmp(\"Apple\", \"fig\") < 0` (`65 < 102`) → không hoán đổi. Mảng hoàn tất sắp xếp tăng dần: `a[0] = \"Apple\"`, `a[1] = \"fig\"`, `a[2] = \"pear\"`.",
        "**Dòng 7:** In `a[0]` và `a[2]` (phần tử nhỏ nhất và lớn nhất, cách nhau 1 dấu cách) → **`Apple pear`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Diễn biến thuật toán Bubble Sort theo thứ tự mã ASCII",
        headers: ["Bước (i, j)", "So sánh strcmp(a[j], a[j+1])", "Hoán đổi?", "Trạng thái mảng a"],
        rows: [
          ["Ban đầu", "—", "—", "{\"pear\", \"Apple\", \"fig\"}"],
          ["i = 0, j = 0", "\"pear\"(112) > \"Apple\"(65)", "Có", "{\"Apple\", \"pear\", \"fig\"}"],
          ["i = 0, j = 1", "\"pear\"(112) > \"fig\"(102)", "Có", "{\"Apple\", \"fig\", \"pear\"}"],
          ["i = 1, j = 0", "\"Apple\"(65) < \"fig\"(102)", "Không", "{\"Apple\", \"fig\", \"pear\"}"]
        ]
      },
      distractors: {
        A: "Đọc nhầm dòng 7 là `a[0]` và `a[1]` (`Apple fig`) thay vì `a[0]` và `a[2]`.",
        B: "Nhầm chiều sắp xếp thành giảm dần (hoặc bỏ qua sắp xếp), lấy `\"pear\"` đứng đầu.",
        C: "Nhầm `\"Apple\"` lớn hơn `\"fig\"` (quên rằng `'A'` mã 65 nhỏ hơn `'f'` mã 102) hoặc nhầm in `a[1]` và `a[2]`."
      },
      note: "Sắp xếp mảng con trỏ `const char* a[]` rất hiệu quả vì mỗi lần hoán đổi chỉ đổi 3 con trỏ 8-byte (`O(1)`) thay vì dùng `strcpy` chép đi chép lại cả chuỗi.",
      trap: "Đọc lướt dòng `cout << a[0] << \" \" << a[2];` thành `a[0]` và `a[1]`, hoặc quên quy tắc chữ HOA nhỏ hơn chữ thường trong `strcmp`.",
      term: "Bubble sort on C-string pointer array, strcmp ASCII order",
      slideRef: "C4 – Sắp xếp & Con trỏ xâu"
    }
  },
  {
    id: "P4-Q36", part: 4, num: 36, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "abc";
cout << s + "d" << " " << "abc" + 1;`,
    options: { A: "abcd b", B: "abcd abc1", C: "Lỗi biên dịch", D: "abcd bc" },
    answer: "D",
    explanation: {
      summary: "Cùng là toán tử **`+`**, nhưng ý nghĩa khác nhau hoàn toàn theo kiểu toán hạng: **`s + \"d\"`** là phép **nối chuỗi** của `std::string`, còn **`\"abc\" + 1`** là **số học con trỏ (pointer arithmetic)** trên hằng xâu `const char[4]`!",
      steps: [
        "**Dòng 1:** Khởi tạo đối tượng `std::string s = \"abc\"`.",
        "**Dòng 2 (phần 1 – `s + \"d\"`):** Toán hạng trái là `std::string`, nên gọi nạp chồng `operator+(const string&, const char*)` → nối thành `std::string(\"abcd\")` → `cout` in **`abcd`**.",
        "**Dòng 2 (phần 2 – `\"abc\" + 1`):** Hằng xâu `\"abc\"` KHÔNG phải `std::string` mà là mảng `const char[4]` (`{'a', 'b', 'c', '\\0'}`). Khi cộng với số nguyên `1`, mảng suy biến thành con trỏ `const char*` trỏ vào `'a'`, cộng thêm `1` làm con trỏ dịch sang phải 1 phần tử để trỏ vào **`'b'`**. Truyền `const char*` trỏ vào `'b'` cho `cout` sẽ in từ `'b'` đến `'\\0'` → **`bc`**.",
        "**Kết quả in ra:** **`abcd bc`**, khớp đáp án **D**."
      ],
      trace: {
        title: "So sánh cơ chế toán tử + ở hai biểu thức của dòng 2",
        headers: ["Biểu thức", "Kiểu toán hạng trái", "Ý nghĩa toán tử +", "Kiểu kết quả", "cout in ra"],
        rows: [
          ["s + \"d\"", "std::string", "Nối chuỗi (operator+)", "std::string", "abcd"],
          ["\"abc\" + 1", "const char[4] → const char*", "Dịch con trỏ sang phần tử chỉ số 1 ('b')", "const char*", "bc"]
        ]
      },
      distractors: {
        A: "Nghĩ `\"abc\" + 1` chỉ trỏ lấy 1 ký tự tại chỉ số `1` là `'b'` (quên rằng con trỏ `const char*` khi đưa vào `cout` sẽ in cả xâu con từ vị trí đó đến `'\\0'`).",
        B: "Áp dụng nhầm quy tắc của Java/JavaScript: tưởng `\"abc\" + 1` nối số `1` vào cuối chuỗi thành `\"abc1\"`.",
        C: "Tưởng C++ cấm cộng chuỗi với số nguyên nên báo lỗi biên dịch (thực ra `string(\"abc\") + 1` mới lỗi biên dịch, còn C-string literal `\"abc\" + 1` hoàn toàn hợp lệ!)."
      },
      note: "Mở rộng cực hay: `\"abc\" + 1` hợp lệ (số học con trỏ), nhưng `\"abc\" + \"def\"` lại **LỖI BIÊN DỊCH** vì C++ không định nghĩa phép cộng hai con trỏ `const char* + const char*`!",
      trap: "Nhầm `\"abc\" + 1` gây lỗi biên dịch hoặc nối ra `\"abc1\"` như trong Java/JS.",
      term: "String literal decay, Pointer arithmetic vs std::string concatenation",
      slideRef: "C4 – Con trỏ và xâu (tr. 24, 31)"
    }
  },
  {
    id: "P4-Q37", part: 4, num: 37, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "aaaa";
for (int i = 0; i < strlen(s); i++) s[i + 1] = '\\0';
cout << s << strlen(s);`,
    options: { A: "aaaa4", B: "a1", C: "aa2", D: "a4" },
    answer: "B",
    explanation: {
      summary: "Biểu thức điều kiện **`i < strlen(s)`** trong vòng lặp `for` được **đánh giá lại ở mỗi lần lặp**. Khi thân vòng lặp ghi `'\\0'` vào `s[1]`, hàm `strlen(s)` ngay lập tức co lại còn `1`, khiến vòng lặp kết thúc sớm ngay sau lần lặp đầu tiên!",
      steps: [
        "**Dòng 1:** Khai báo mảng `s` chứa `['a', 'a', 'a', 'a', '\\0']` (`strlen(s) = 4`).",
        "**Dòng 2 – Lần lặp `i = 0`:** Kiểm tra `0 < strlen(s)` (`0 < 4`) → **đúng**. Thực hiện thân vòng lặp: `s[0 + 1] = s[1] = '\\0'`. Mảng `s` lúc này là `['a', '\\0', 'a', 'a', '\\0']`, tức chuỗi `\"a\"` có độ dài mới `strlen(s) = 1`.",
        "**Dòng 2 – Bước tăng `i = 1`:** Kiểm tra lại điều kiện `1 < strlen(s)` → `1 < 1` là **sai**! Vòng lặp lập tức thoát mà không chạy thêm bước nào.",
        "**Dòng 3:** `s` là `\"a\"` và `strlen(s)` là `1` → in liền không dấu cách thành **`a1`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Diễn biến vòng lặp khi strlen(s) thay đổi động",
        headers: ["Lần kiểm tra", "i", "strlen(s) hiện tại", "i < strlen(s)?", "Hành động / Chuỗi s"],
        rows: [
          ["Vào vòng 1", "0", "4 (\"aaaa\")", "0 < 4 (Đúng)", "Gán s[1] = '\\0' → s = \"a\""],
          ["Vào vòng 2", "1", "1 (\"a\")", "1 < 1 (Sai)", "Thoát vòng lặp"],
          ["Dòng 3", "—", "1", "—", "cout << s << strlen(s) → a1"]
        ]
      },
      distractors: {
        A: "Bỏ qua tác động của `s[i + 1] = '\\0'` nên tưởng chuỗi vẫn là `\"aaaa\"` dài 4.",
        C: "Nhầm chỉ số ghi là `s[2] = '\\0'` hoặc nghĩ vòng lặp chạy thêm một lượt nữa với `i = 1`.",
        D: "Hiểu đúng `s` bị cắt còn `\"a\"`, nhưng nhầm `strlen(s)` vẫn giữ nguyên giá trị ban đầu `4` (tưởng `strlen` là hằng số như `sizeof`)."
      },
      note: "Ngoài bẫy logic ở bài này, việc gọi `strlen(s)` trực tiếp trong điều kiện `for` còn làm độ phức tạp tăng từ `O(n)` lên `O(n²)` vì mỗi bước lặp đều phải quét lại từ đầu chuỗi. Thực tế nên lưu `int n = strlen(s);` trước vòng lặp.",
      trap: "Tưởng `strlen(s)` chỉ được tính một lần duy nhất trước khi vào vòng lặp `for`.",
      term: "Loop condition re-evaluation, Dynamic strlen",
      slideRef: "C4 – Xâu kết thúc NULL (tr. 12)"
    }
  },
  {
    id: "P4-Q38", part: 4, num: 38, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << strlen("") << sizeof("") << ('\\0' == 0) << ("0"[0] == 48);`,
    options: { A: "0110", B: "1111", C: "0111", D: "0011" },
    answer: "C",
    explanation: {
      summary: "Phân biệt rõ ba khái niệm căn bản về chuỗi và ký tự trong C++: **xâu rỗng `\"\"`** (dài `0` nhưng tốn **`1` byte** lưu `'\\0'`), **ký tự NULL `'\\0'`** (có mã số **`0`**), và **ký tự chữ số `'0'`** (có mã ASCII là **`48`**).",
      steps: [
        "**Dòng 1 – Biểu thức 1 `strlen(\"\")`:** Xâu rỗng không có ký tự nào đứng trước `'\\0'` → trả về **`0`**.",
        "**Dòng 1 – Biểu thức 2 `sizeof(\"\")`:** Hằng xâu `\"\"` có kiểu `const char[1]` chứa duy nhất 1 byte `'\\0'` kết thúc chuỗi → kích thước là **`1`**.",
        "**Dòng 1 – Biểu thức 3 `('\\0' == 0)`:** Ký tự `'\\0'` có giá trị số nguyên đúng bằng `0` → phép so sánh cho `true` → in **`1`**.",
        "**Dòng 1 – Biểu thức 4 `(\"0\"[0] == 48)`:** Hằng xâu `\"0\"` là mảng `{'0', '\\0'}`. Phần tử `\"0\"[0]` là ký tự `'0'`, có mã ASCII là `48` (`0x30`) → `48 == 48` là `true` → in **`1`**.",
        "**Kết quả in ra:** Ghép liền 4 giá trị không có dấu cách được **`0111`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Phân tích từng biểu thức trong dòng 1",
        headers: ["Biểu thức", "Bản chất", "Giá trị trung gian", "In ra"],
        rows: [
          ["strlen(\"\")", "Số ký tự trước '\\0'", "0", "0"],
          ["sizeof(\"\")", "Kích thước mảng const char[1] = {'\\0'}", "1 byte", "1"],
          ["'\\0' == 0", "Mã của ký tự NULL", "0 == 0 → true", "1"],
          ["\"0\"[0] == 48", "Mã ASCII của ký tự '0'", "48 == 48 → true", "1"]
        ]
      },
      distractors: {
        A: "Nhầm mã ASCII của ký tự `'0'` là `0` (nhầm `'0'` với `'\\0'`) nên nghĩ `\"0\"[0] == 48` sai (`0`).",
        B: "Nhầm `strlen(\"\") = 1` vì tưởng `strlen` đếm cả ký tự `'\\0'`.",
        D: "Nhầm `sizeof(\"\") = 0` vì nghĩ xâu rỗng không chiếm byte nào trong bộ nhớ."
      },
      note: "Ghi nhớ bộ 3 mốc mã ASCII vàng trong đề thi C++: `'0' = 48`, `'A' = 65`, `'a' = 97`, và `'\\0' = 0`. Ngoài ra `\"0\"[0]` hoàn toàn hợp lệ vì hằng xâu là mảng ký tự có thể lấy chỉ số trực tiếp!",
      trap: "Nhầm lẫn giữa ký tự `'\\0'` (mã 0) và ký tự `'0'` (mã 48), hoặc nghĩ `sizeof(\"\") = 0`.",
      term: "Empty string literal, Null character ('\\0') vs Digit '0' (ASCII 48)",
      slideRef: "C2 – Hằng ký tự & xâu (tr. 6–7, 11)"
    }
  },
  {
    id: "P4-Q39", part: 4, num: 39, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "xyz";
for (int i = 0; s[i]; i++) s[i] = (s[i] - 'a' + 3) % 26 + 'a';
cout << s;`,
    options: { A: "xyz", B: "{|}", C: "ABC", D: "abc" },
    answer: "D",
    explanation: {
      summary: "Biểu thức **`(s[i] - 'a' + 3) % 26 + 'a'`** là công thức **mật mã Caesar (Caesar cipher)** chuẩn: dịch chuyển mỗi chữ cái thường tiến lên `3` vị trí và **quay vòng tròn** trong phạm vi `26` chữ cái (`'a'..'z'`) nhờ phép chia lấy dư **`% 26`**.",
      steps: [
        "**Dòng 1:** Khởi tạo `s = \"xyz\"`. Vị trí tương đối so với `'a'` (từ `0` đến `25`) của 3 chữ cái cuối bảng chữ cái là: `'x' - 'a' = 23`, `'y' - 'a' = 24`, `'z' - 'a' = 25`.",
        "**Dòng 2 (`i = 0`, `'x'`):** `(23 + 3) % 26 + 'a' = 26 % 26 + 'a' = 0 + 'a' =` **`'a'`**.",
        "**Dòng 2 (`i = 1`, `'y'`):** `(24 + 3) % 26 + 'a' = 27 % 26 + 'a' = 1 + 'a' =` **`'b'`**.",
        "**Dòng 2 (`i = 2`, `'z'`):** `(25 + 3) % 26 + 'a' = 28 % 26 + 'a' = 2 + 'a' =` **`'c'`**.",
        "**Dòng 3:** Vòng lặp dừng khi gặp `'\\0'` ở `s[3]`, in ra **`abc`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Áp dụng công thức dịch vòng Caesar (+3 mod 26) trên \"xyz\"",
        headers: ["Chỉ số i", "s[i] gốc", "s[i] - 'a'", "+ 3", "% 26", "+ 'a' (ký tự mới)"],
        rows: [
          ["0", "'x' (120)", "23", "26", "0", "'a' (97)"],
          ["1", "'y' (121)", "24", "27", "1", "'b' (98)"],
          ["2", "'z' (122)", "25", "28", "2", "'c' (99)"]
        ]
      },
      distractors: {
        A: "Nghĩ trừ `'a'` rồi lại cộng `'a'` thì tự triệt tiêu về `\"xyz\"` (quên bước `+ 3` và `% 26`).",
        B: "Bỏ qua phép `% 26` mà chỉ cộng thẳng `s[i] + 3` theo mã ASCII: `120+3=123 ('{')`, `121+3=124 ('|')`, `122+3=125 ('}')`.",
        C: "Nhầm cộng `'A'` (chữ hoa) thay vì `'a'` (chữ thường) ở cuối biểu thức nên chọn `ABC`."
      },
      note: "Nếu muốn **giải mã** Caesar dịch lùi `k` bước trong C++, cần viết `(s[i] - 'a' - k + 26) % 26 + 'a'` (cộng thêm `26` trước khi `% 26`) vì toán tử `%` trong C++ có thể trả về số âm khi số bị chia âm.",
      trap: "Quên tác dụng quay vòng của `% 26` nên cộng thẳng mã ASCII ra `\"{|}\"`.",
      term: "Caesar cipher, Modulo 26 wrap-around",
      slideRef: "C2 – Mã ASCII (tr. 6)"
    }
  },
  {
    id: "P4-Q40", part: 4, num: 40, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "aaa";
size_t p;
while ((p = s.find("aa")) != string::npos) s.replace(p, 2, "b");
cout << s;`,
    options: { A: "ba", B: "bb", C: "aaa", D: "b" },
    answer: "A",
    explanation: {
      summary: "Vòng lặp `while` liên tục tìm lần xuất hiện **đầu tiên từ trái sang phải** của chuỗi con `\"aa\"` và thay thế **2 ký tự không chồng lấn** đó bằng `\"b\"`, cho tới khi `s.find(\"aa\")` trả về `string::npos` (không còn tìm thấy nữa).",
      steps: [
        "**Dòng 1–2:** Khởi tạo `s = \"aaa\"` (3 ký tự `'a'` ở chỉ số `0, 1, 2`) và biến chỉ số `size_t p`.",
        "**Dòng 3 – Lần lặp 1:** `s.find(\"aa\")` tìm thấy cặp `\"aa\"` đầu tiên ở vị trí `p = 0` (`s[0..1]`). Vì `0 != string::npos`, thực hiện `s.replace(0, 2, \"b\")`: thay 2 ký tự `\"aa\"` đầu bằng 1 ký tự `\"b\"`, giữ lại chữ `'a'` cuối cùng → `s` thành **`\"ba\"`**.",
        "**Dòng 3 – Lần lặp 2:** Kiểm tra lại `p = s.find(\"aa\")` trên chuỗi mới `\"ba\"`. Chuỗi `\"ba\"` không còn chứa `\"aa\"` nên `find` trả về `string::npos` → điều kiện `!= string::npos` **sai**, thoát vòng lặp.",
        "**Dòng 4:** In chuỗi `s` là **`ba`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Diễn biến vòng lặp tìm và thay thế \"aa\" bằng \"b\"",
        headers: ["Lần lặp", "Chuỗi s trước", "p = s.find(\"aa\")", "p != npos?", "s sau replace(p, 2, \"b\")"],
        rows: [
          ["1", "\"aaa\"", "0", "Đúng", "\"ba\""],
          ["2", "\"ba\"", "string::npos", "Sai (dừng)", "\"ba\""]
        ]
      },
      distractors: {
        B: "Đếm chồng lấn hai lần xuất hiện của `\"aa\"` trong `\"aaa\"` (ở chỉ số `0..1` và `1..2`) nên tưởng thay được 2 lần thành `\"bb\"`.",
        C: "Tưởng `s.replace(...)` không thay đổi trực tiếp `s` (giống chuỗi bất biến trong Python/Java) nên nghĩ `s` vẫn là `\"aaa\"`.",
        D: "Tưởng `replace` thay toàn bộ chuỗi `'a'` liên tiếp (cả 3 chữ `'a'`) bằng 1 chữ `'b'` duy nhất."
      },
      note: "Chú ý dấu ngoặc bao quanh phép gán `(p = s.find(\"aa\")) != string::npos` là **bắt buộc**, vì toán tử `!=` có độ ưu tiên cao hơn `=`. Nếu bỏ ngoặc, `p` sẽ chỉ nhận giá trị `0` hoặc `1` từ phép so sánh!",
      trap: "Nghĩ trong `\"aaa\"` có 2 cặp `\"aa\"` (chồng lấn) nên thay ra `\"bb\"`, hoặc tưởng `std::string::replace` không sửa trực tiếp `s`.",
      term: "Non-overlapping substring replacement, std::string::find & replace",
      slideRef: "C4 – Xâu ký tự"
    }
  }
]);

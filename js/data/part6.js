// PHẦN VI. TOÁN TỬ BITWISE (40 câu)
window.ET2031_QUESTIONS = (window.ET2031_QUESTIONS || []).concat([
  {
    id: "P6-Q1", part: 6, num: 1, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `unsigned x = 0xA5;
cout << hex << (x & 0x0F << 4) << " " << (x | 1 << 8);`,
    options: { A: "50 a500", B: "a0 1a5", C: "a0 a500", D: "50 1a5" },
    answer: "B",
    explanation: {
      summary: "Toán tử dịch bit (`<<`, `>>`) có **độ ưu tiên (operator precedence) CAO HƠN** các toán tử bitwise (`&`, `^`, `|`), nên phép dịch bit luôn được thực hiện trước khi AND hoặc OR.",
      steps: [
        "**Dòng 1:** Khởi tạo `x = 0xA5` (hệ 16), biểu diễn nhị phân là `1010 0101₂` (165 thập phân).",
        "**Dòng 2 – Vế trái (`x & 0x0F << 4`):** Vì `<<` ưu tiên cao hơn `&`, biểu thức được nhóm thành `x & (0x0F << 4)`. Ta có `0x0F << 4 = 0xF0` (`1111 0000₂`). Tiếp tục AND: `0xA5 & 0xF0 = 1010 0101₂ & 1111 0000₂ = 1010 0000₂ = 0xA0`. Với `cout << hex`, mặc định in chữ thường là **`a0`**.",
        "**Dòng 2 – Vế phải (`x | 1 << 8`):** Tương tự, `<<` ưu tiên cao hơn `|`, nên biểu thức là `x | (1 << 8)`. Ta có `1 << 8 = 256 = 0x100`. Thực hiện OR: `0x0A5 | 0x100 = 0x1A5`, in ở hệ 16 là **`1a5`**.",
        "**Dòng 2 (In kết quả):** Hai vế in cách nhau bởi dấu cách `\" \"` → kết quả **`a0 1a5`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Phân nhóm theo độ ưu tiên và tính từng bước (hệ 16 & nhị phân)",
        headers: ["Biểu thức gốc", "Nhóm đúng ưu tiên", "Phép dịch bit trước", "Phép bitwise sau", "In ra (hex)"],
        rows: [
          ["x & 0x0F << 4", "x & (0x0F << 4)", "0x0F << 4 = 0xF0", "0xA5 & 0xF0 = 0xA0", "a0"],
          ["x | 1 << 8", "x | (1 << 8)", "1 << 8 = 0x100", "0xA5 | 0x100 = 0x1A5", "1a5"]
        ]
      },
      distractors: {
        A: "Sai vì tính thuần từ trái sang phải cho cả hai vế: `(0xA5 & 0x0F) << 4 = 0x05 << 4 = 0x50` (`50`) và `(0xA5 | 1) << 8 = 0xA5 << 8 = 0xA500` (`a500`).",
        C: "Đúng vế trái (`a0`), nhưng vế phải lại tính từ trái sang phải thành `(x | 1) << 8 = 0xA500` (`a500`).",
        D: "Đúng vế phải (`1a5`), nhưng vế trái lại tính từ trái sang phải thành `(x & 0x0F) << 4 = 0x50` (`50`)."
      },
      note: "Thứ tự ưu tiên cần thuộc lòng: `* / %` > `+ -` > `<< >>` > `< <= > >=` > `== !=` > `&` > `^` > `|` > `&&` > `||`. Nếu muốn dịch sau khi AND/OR thì bắt buộc thêm ngoặc như `(x & 0x0F) << 4`.",
      trap: "Thói quen tính từ trái sang phải khiến nhầm `x & 0x0F << 4` thành `(x & 0x0F) << 4 = 0x50`.",
      source: "Nâng cấp câu 9 bài tập trên lớp (độ ưu tiên << và &)",
      slideRef: "C2 – Toán tử & Độ ưu tiên (tr. 14, 19)"
    }
  },
  {
    id: "P6-Q2", part: 6, num: 2, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 6, b = 2;
cout << (a & b == 2) << " " << ((a & b) == 2);`,
    options: { A: "1 1", B: "0 1", C: "2 1", D: "0 0" },
    answer: "B",
    explanation: {
      summary: "Toán tử so sánh bằng (`==`) có **độ ưu tiên CAO HƠN** toán tử bitwise AND (`&`), nên `a & b == 2` được hiểu là `a & (b == 2)` chứ KHÔNG phải `(a & b) == 2`.",
      steps: [
        "**Dòng 1:** Khai báo `a = 6` (`0110₂`) và `b = 2` (`0010₂`).",
        "**Dòng 2 – Vế trái (`a & b == 2`):** Vì `==` ưu tiên cao hơn `&`, trình biên dịch nhóm thành `a & (b == 2)`. Trước hết tính `b == 2` → `2 == 2` cho `true` (giá trị `1`, tức `0001₂`). Sau đó tính `6 & 1 = 0110₂ & 0001₂ = 0000₂ = 0`.",
        "**Dòng 2 – Vế phải (`(a & b) == 2`):** Dấu ngoặc ép tính `a & b` trước: `6 & 2 = 0110₂ & 0010₂ = 0010₂ = 2`. Tiếp theo so sánh `2 == 2` → `true`, in ra **`1`**.",
        "**Dòng 2 (In kết quả):** In `0`, dấu cách `\" \"`, rồi `1` → kết quả **`0 1`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "So sánh hai biểu thức khi thiếu và đủ dấu ngoặc",
        headers: ["Biểu thức", "Thứ tự tính thực tế", "Bước trung gian", "Kết quả"],
        rows: [
          ["a & b == 2", "a & (b == 2)", "6 & (2 == 2) = 6 & 1 = 0110₂ & 0001₂", "0"],
          ["(a & b) == 2", "(a & b) == 2", "(6 & 2) == 2 = (2 == 2)", "1"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `&` ưu tiên cao hơn `==` nên nghĩ hai biểu thức giống hệt nhau và đều ra `1`.",
        C: "Sai vì tính `a & b = 2` ở vế trái nhưng quên so sánh `== 2`, hoặc tưởng biểu thức đầu trả về giá trị của phép `&` là `2`.",
        D: "Sai vì tính nhầm `6 & 2` thành `0` ở vế phải (nhầm nhị phân của `6` là `0110₂` và `2` là `0010₂` có chung bit 1 nên `6 & 2 = 2`, không phải `0`)."
      },
      note: "Đây là lỗi cực kỳ phổ biến khi viết điều kiện kiểm tra bit trong C/C++. Hãy luôn bọc ngoặc như `if ((x & MASK) == val)` để tránh bẫy ưu tiên giữa `&` và `==` / `!=`.",
      trap: "Lỗi kinh điển khi kiểm tra bit: quên bọc ngoặc `(a & b) == 2` vì tưởng `&` ưu tiên cao hơn `==`.",
      source: "Nâng cấp câu 10 bài tập trên lớp (a & b == 2)",
      slideRef: "C2 – Bảng toán tử (tr. 14)"
    }
  },
  {
    id: "P6-Q3", part: 6, num: 3, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void write_to_leds(int n, int reg) {
  n = 1 << (n - 1);
  while (n) { cout << (reg & n ? 'o' : '-'); n >>= 1; }
}
int main() { write_to_leds(6, 0x2C); }`,
    options: { A: "--oo-o", B: "o-o-oo", C: "o-oo--", D: "-o--oo" },
    answer: "C",
    explanation: {
      summary: "Mặt nạ bit (bitmask) `n` được khởi tạo tại bit cao nhất `1 << (n - 1)` rồi dịch phải dần về bit 0, do đó hàm in ra **6 bit thấp của `reg` theo thứ tự từ bit cao xuống bit thấp (MSB → LSB)**.",
      steps: [
        "**Dòng 5:** Gọi `write_to_leds(6, 0x2C)`. Ta đổi `reg = 0x2C` sang nhị phân: `2 = 0010₂`, `C = 12 = 1100₂`, nên `0x2C = 0010 1100₂` (44 thập phân).",
        "**Dòng 2:** Gán lại `n = 1 << (6 - 1) = 1 << 5 = 32` (`100000₂`), tức mặt nạ chỉ bật duy nhất **bit 5**.",
        "**Dòng 3:** Vòng `while (n)` kiểm tra từng bit của `reg` từ bit 5 xuống bit 0 bằng `reg & n`: nếu khác 0 (bit là `1`) in `'o'`, nếu bằng 0 (bit là `0`) in `'-'`, rồi dịch mặt nạ sang phải 1 bit (`n >>= 1`). 6 bit thấp (bit 5..0) của `0010 1100₂` là `1, 0, 1, 1, 0, 0`.",
        "**Kết quả in ra:** Lần lượt in `'o'`, `'-'`, `'o'`, `'o'`, `'-'`, `'-'` liền nhau → **`o-oo--`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến vòng lặp while (n) với reg = 0x2C = 0010 1100₂",
        headers: ["Vòng", "Bit xét", "Mặt nạ n (nhị phân)", "reg & n", "Ký tự in"],
        rows: [
          ["1", "bit 5", "100000₂ (32)", "32 (≠ 0)", "'o'"],
          ["2", "bit 4", "010000₂ (16)", "0", "'-'"],
          ["3", "bit 3", "001000₂ (8)", "8 (≠ 0)", "'o'"],
          ["4", "bit 2", "000100₂ (4)", "4 (≠ 0)", "'o'"],
          ["5", "bit 1", "000010₂ (2)", "0", "'-'"],
          ["6", "bit 0", "000001₂ (1)", "0", "'-'"],
          ["Kết thúc", "—", "000000₂ (0)", "Dừng while", "Chuỗi: o-oo--"]
        ]
      },
      distractors: {
        A: "Sai vì in ngược thứ tự từ bit 0 lên bit 5 (`001101` → `--oo-o`), nhầm với cách kiểm tra `reg & 1` rồi dịch `reg >>= 1`.",
        B: "Sai vì đổi nhầm `0x2C` sang nhị phân (ví dụ nhầm chữ số `C = 12 = 1100₂` thành `1011₂` = `B`, ra `101011` → `o-o-oo`).",
        D: "Sai vì đảo ngược ý nghĩa ký tự `'o'` và `'-'` (bit 1 lại in `'-'`, bit 0 lại in `'o'`)."
      },
      note: "Kỹ thuật dùng mặt nạ `1 << (k - 1)` dịch phải dần là mẫu chuẩn để xuất dữ liệu nhị phân (như dãy đèn LED) đúng chiều đọc tự nhiên từ trái sang phải (MSB trước).",
      trap: "In ngược từ bit thấp lên bit cao thành `--oo-o`, hoặc đổi nhầm `0xC` (12 = `1100₂`).",
      source: "Biến thể câu 13 đề 2022.1",
      slideRef: "C2 – Phép toán bit (tr. 19–20)"
    }
  },
  {
    id: "P6-Q4", part: 6, num: 4, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void Write(int value, int length) {
  while (length)
    cout << (value & (1 << --length) ? '1' : '0');
}
int main() { Write(0xB6, 6); }`,
    options: { A: "10110110", B: "011011", C: "110110", D: "101101" },
    answer: "C",
    explanation: {
      summary: "Toán tử giảm tiền tố (`--length`) giảm `length` **trước** khi thực hiện phép dịch `1 << --length`, nên vòng lặp kiểm tra đúng `length` bit thấp nhất của `value` từ bit `length - 1` xuống bit `0`.",
      steps: [
        "**Dòng 5:** Gọi `Write(0xB6, 6)`. Đổi `0xB6` sang nhị phân: `B = 11 = 1011₂`, `6 = 0110₂` → `0xB6 = 1011 0110₂` (8 bit).",
        "**Dòng 2–3:** Khi `length = 6` (khác 0), `--length` giảm xuống `5` trước rồi mới tính `1 << 5`, kiểm tra bit 5 của `value`. Quá trình tiếp diễn với `length` bằng `4, 3, 2, 1, 0`.",
        "**Dòng 3 (Trích 6 bit thấp):** Trong `1011 0110₂`, 2 bit cao (bit 7 = `1`, bit 6 = `0`) bị bỏ qua; 6 bit từ bit 5 xuống bit 0 là `1, 1, 0, 1, 1, 0`.",
        "**Kết quả in ra:** Khi `length` giảm về `0`, điều kiện `while (length)` ở vòng kế tiếp sai nên dừng → kết quả **`110110`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Theo dõi giá trị --length và từng bit của 0xB6 = 1011 0110₂",
        headers: ["Vòng", "length đầu vòng", "--length", "Mặt nạ (1 << --length)", "Bit tương ứng", "Ký tự in"],
        rows: [
          ["1", "6", "5", "0010 0000₂", "bit 5 = 1", "'1'"],
          ["2", "5", "4", "0001 0000₂", "bit 4 = 1", "'1'"],
          ["3", "4", "3", "0000 1000₂", "bit 3 = 0", "'0'"],
          ["4", "3", "2", "0000 0100₂", "bit 2 = 1", "'1'"],
          ["5", "2", "1", "0000 0010₂", "bit 1 = 1", "'1'"],
          ["6", "1", "0", "0000 0001₂", "bit 0 = 0", "'0'"],
          ["Dừng", "0", "—", "while(0) sai", "—", "Chuỗi: 110110"]
        ]
      },
      distractors: {
        A: "Sai vì in cả 8 bit của `0xB6` (`10110110`) mà bỏ quên tham số `length = 6` chỉ in 6 bit thấp nhất.",
        B: "Sai vì đọc ngược 6 bit thấp từ bit 0 lên bit 5 (`011011`), trong khi `--length` đi từ 5 giảm xuống 0.",
        D: "Sai vì lấy 6 bit CAO (bit 7..2 là `101101`) thay vì 6 bit THẤP (bit 5..0 là `110110`)."
      },
      note: "Nếu sửa `--length` thành hậu tố `length--`, lần lặp đầu sẽ dịch `1 << 6` (bit 6) và lần cuối dịch `1 << 1` (bit 1), tức là in bit 6..1 (`011011`) chứ không chạm tới bit 0!",
      trap: "Nhầm lấy 6 bit cao nhất (`101101`) hoặc in đủ 8 bit của byte `0xB6` (`10110110`).",
      source: "Biến thể câu 4 đề 2023.1 (Write(71, 4))",
      slideRef: "C2 – Phép toán bit (tr. 19–20)"
    }
  },
  {
    id: "P6-Q5", part: 6, num: 5, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void Write(int value, int length) {
  while (length--) {
    cout << (value & 1 ? '1' : '0');
    value >>= 1;
  }
}
int main() { Write(71, 8); }`,
    options: { A: "01000111", B: "00011101", C: "1110001", D: "11100010" },
    answer: "D",
    explanation: {
      summary: "Mỗi lần lặp kiểm tra bit thấp nhất (`value & 1`) rồi dịch phải `value >>= 1`, nên hàm in ra đủ `length` bit theo **thứ tự NGƯỢC (từ bit 0 lên bit 7, tức LSB → MSB)**.",
      steps: [
        "**Dòng 7:** Gọi `Write(71, 8)`. Đổi `71` sang nhị phân 8 bit: `71 = 64 + 4 + 2 + 1 = 2⁶ + 2² + 2¹ + 2⁰ = 0100 0111₂`.",
        "**Dòng 2:** `while (length--)` kiểm tra `length` trước khi giảm, nên với `length = 8` ban đầu, vòng lặp chạy đúng **8 lần** (ứng với `length` trước khi giảm là `8, 7, 6, 5, 4, 3, 2, 1`).",
        "**Dòng 3–4:** Lần 1 in bit 0 của `71` là `1`, rồi `value >>= 1` còn `35`. Tiếp tục in lần lượt bit 1 (`1`), bit 2 (`1`), bit 3 (`0`), bit 4 (`0`), bit 5 (`0`), bit 6 (`1`), và dù `value` đã về `0` ở lần 8 vẫn in thêm bit 7 (`0`).",
        "**Kết quả in ra:** Ghép 8 ký tự in theo đúng thứ tự từ vòng 1 đến vòng 8 → **`11100010`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Diễn biến 8 vòng lặp với value = 71 (0100 0111₂)",
        headers: ["Vòng", "length (đầu vòng)", "value (thập phân)", "value & 1", "Ký tự in", "value sau >>= 1"],
        rows: [
          ["1", "8", "71", "1", "'1'", "35"],
          ["2", "7", "35", "1", "'1'", "17"],
          ["3", "6", "17", "1", "'1'", "8"],
          ["4", "5", "8", "0", "'0'", "4"],
          ["5", "4", "4", "0", "'0'", "2"],
          ["6", "3", "2", "0", "'0'", "1"],
          ["7", "2", "1", "1", "'1'", "0"],
          ["8", "1", "0", "0", "'0'", "0"]
        ]
      },
      distractors: {
        A: "Sai vì viết xuôi biểu diễn nhị phân chuẩn của `71` (`01000111`), quên rằng `value & 1` lấy bit thấp nhất trước nên chuỗi in ra bị đảo ngược.",
        B: "Sai vì đổi nhầm `71` sang nhị phân hoặc dịch sai vị trí các bit `1`.",
        C: "Sai vì thiếu bit `'0'` thứ 8 ở cuối (`1110001` chỉ có 7 ký tự): người học hay tưởng vòng lặp dừng ngay khi `value == 0`, nhưng điều kiện lặp chỉ phụ thuộc `length--` nên chạy đủ 8 lần."
      },
      note: "So sánh với câu P6-Q4: dùng `1 << --length` in từ bit cao xuống thấp (MSB → LSB), còn dùng `value & 1` rồi `value >>= 1` in từ bit thấp lên cao (LSB → MSB).",
      trap: "Viết xuôi `01000111` hoặc dừng sớm khi `value` bằng 0 nên thiếu số `'0'` cuối cùng (`1110001`).",
      source: "Câu 20 đề 2023.2",
      slideRef: "C2 – Phép toán bit (tr. 19–20)"
    }
  },
  {
    id: "P6-Q6", part: 6, num: 6, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 0x1D3;
cout << ((a >> 4) & 7) << ((a >> 2) & 0xF);`,
    options: { A: "35", B: "14", C: "56", D: "54" },
    answer: "D",
    explanation: {
      summary: "Công thức **`(a >> p) & ((1 << k) - 1)`** dùng để **trích xuất (extract)** đúng `k` bit liên tiếp bắt đầu từ vị trí bit `p` của số nguyên `a`.",
      steps: [
        "**Dòng 1:** Đổi `a = 0x1D3` sang nhị phân: `1 = 0001₂`, `D = 13 = 1101₂`, `3 = 0011₂` → `a = 0001 1101 0011₂` (bit 8..0 là `1 1101 0011`).",
        "**Dòng 2 – Biểu thức 1 (`(a >> 4) & 7`):** Dịch phải 4 bit bỏ đi chữ số hex cuối `3` (`0011₂`), còn `0x1D = 0001 1101₂`. Mặt nạ `7 = 0111₂` giữ lại 3 bit thấp nhất: `1101₂ & 0111₂ = 0101₂ = 5`.",
        "**Dòng 2 – Biểu thức 2 (`(a >> 2) & 0xF`):** Dịch phải 2 bit bỏ đi 2 bit cuối `11₂`, từ `0001 1101 0011₂` thu được `0111 0100₂`. Mặt nạ `0xF = 1111₂` giữ lại 4 bit thấp nhất: `0100₂ = 4`.",
        "**Dòng 2 (In kết quả):** `cout` in liên tiếp `5` và `4` không có dấu cách → kết quả **`54`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Trích xuất từng nhóm bit từ a = 0x1D3 = 0001 1101 0011₂",
        headers: ["Biểu thức", "Sau phép dịch >>", "Mặt nạ (&)", "Nhị phân kết quả", "Giá trị thập phân"],
        rows: [
          ["(a >> 4) & 7", "0001 1101₂ (0x1D)", "0000 0111₂ (7)", "0101₂", "5"],
          ["(a >> 2) & 0xF", "0111 0100₂ (0x74)", "0000 1111₂ (15)", "0100₂", "4"]
        ]
      },
      distractors: {
        A: "Sai vì lấy nhầm 3 bit thấp của `0x3` (`3`) cho biểu thức đầu hoặc dịch nhầm số lượng bit.",
        B: "Sai vì nhầm chữ số `D` (13) hoặc chỉ lấy 1 bit khi tính `(a >> 4) & 7` thành `1` thay vì `5`.",
        C: "Sai vì dịch nhầm biểu thức 2 sang phải 1 bit thay vì 2 bit (`0110₂ = 6` thay vì `0100₂ = 4`), hoặc đổi sai `0xD3`."
      },
      note: "Mẹo nhanh với hệ 16: dịch phải `4` bit tương đương bỏ đi `1` chữ số hex ở cuối (`0x1D3 >> 4 = 0x1D`). Còn dịch phải `2` bit cần viết ra nhị phân để không bị lệch biên 4 bit.",
      trap: "Nhầm `a >> 2` là bỏ 2 chữ số hex, hoặc quên rằng `0xD = 13 = 1101₂` nên `13 & 7 = 5`.",
      source: "Biến thể câu 19 đề 2022.1 ((a >> 5) & 3)",
      slideRef: "C2 – Phép toán bit (tr. 19)"
    }
  },
  {
    id: "P6-Q7", part: 6, num: 7, hard: false,
    prompt: "Cho biết giá trị của c:",
    code: `int c = 0;
for (unsigned x = 0xF0F; x; x &= x - 1) c++;
cout << c;`,
    options: { A: "12", B: "4", C: "3", D: "8" },
    answer: "D",
    explanation: {
      summary: "**Thuật toán Brian Kernighan**: phép toán `x &= x - 1` luôn **xóa đúng bit `1` thấp nhất (rightmost set bit)** của `x`, nên vòng lặp chạy đúng bằng **số bit `1` (popcount)** trong biểu diễn nhị phân của `x`.",
      steps: [
        "**Dòng 1:** Khởi tạo bộ đếm `c = 0`.",
        "**Dòng 2 (Phân tích `0xF0F`):** Đổi `0xF0F` sang nhị phân 12 bit: mỗi chữ số `F = 1111₂` (4 bit `1`), chữ số `0 = 0000₂` (0 bit `1`). Do đó `0xF0F = 1111 0000 1111₂` có tổng cộng `4 + 0 + 4 = 8` bit `1`.",
        "**Dòng 2 (Cơ chế `x &= x - 1`):** Khi lấy `x - 1`, bit `1` thấp nhất bị đổi thành `0` và mọi bit `0` bên phải nó đổi thành `1`, còn các bit bên trái giữ nguyên. Vì vậy `x & (x - 1)` xóa sạch đúng bit `1` thấp nhất đó. Sau 8 lần lặp, toàn bộ 8 bit `1` bị xóa về `0`, vòng `for` kết thúc với `c = 8`.",
        "**Dòng 3 (In kết quả):** In giá trị `c` → kết quả **`8`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "8 bước xóa từng bit 1 thấp nhất của x = 0xF0F",
        headers: ["Vòng", "x trước bước cập nhật (nhị phân)", "x (hex)", "c sau c++", "x &= x - 1 (hex)"],
        rows: [
          ["1", "1111 0000 1111₂", "0xF0F", "1", "0xF0E"],
          ["2", "1111 0000 1110₂", "0xF0E", "2", "0xF0C"],
          ["3", "1111 0000 1100₂", "0xF0C", "3", "0xF08"],
          ["4", "1111 0000 1000₂", "0xF08", "4", "0xF00"],
          ["5", "1111 0000 0000₂", "0xF00", "5", "0xE00"],
          ["6", "1110 0000 0000₂", "0xE00", "6", "0xC00"],
          ["7", "1100 0000 0000₂", "0xC00", "7", "0x800"],
          ["8", "1000 0000 0000₂", "0x800", "8", "0x000 (dừng)"]
        ]
      },
      distractors: {
        A: "Sai vì đếm tổng số bit của `0xF0F` (3 chữ số hex × 4 = 12 bit), quên rằng thuật toán chỉ lặp theo số bit `1` chứ không lặp qua các bit `0`.",
        B: "Sai vì chỉ đếm 4 bit `1` của một chữ số `F`, hoặc đếm nhầm số bit `0` ở chữ số giữa (`0000₂`).",
        C: "Sai vì đếm số chữ số hệ 16 trong `0xF0F` (3 chữ số: `F`, `0`, `F`)."
      },
      note: "Ưu điểm của `x &= x - 1` là độ phức tạp `O(số bit 1)` thay vì `O(32)`. Ví dụ với `0x80000000` (chỉ có 1 bit `1`), vòng lặp chỉ chạy đúng 1 lần rồi dừng.",
      trap: "Nhầm `x &= x - 1` với `x >>= 1` (dịch phải từng bit) dẫn đến đếm tổng chiều dài 12 bit và chọn `12`.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q8", part: 6, num: 8, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << ((16 & 15) == 0) << ((24 & 23) == 0);`,
    options: { A: "00", B: "11", C: "10", D: "01" },
    answer: "C",
    explanation: {
      summary: "Với số nguyên dương `x > 0`, biểu thức **`(x & (x - 1)) == 0`** là phép kiểm tra kinh điển xem `x` có phải là **lũy thừa của 2** (`1, 2, 4, 8, 16, ...`) hay không.",
      steps: [
        "**Dòng 1 – Vế trái (`(16 & 15) == 0`):** Số `16 = 2⁴ = 10000₂` chỉ có đúng 1 bit `1`, còn `15 = 01111₂`. Thực hiện AND: `10000₂ & 01111₂ = 00000₂ = 0`. Vì `0 == 0` đúng (`true`), `cout` in ra **`1`**.",
        "**Dòng 1 – Vế phải (`(24 & 23) == 0`):** Số `24 = 16 + 8 = 11000₂` có 2 bit `1` (không phải lũy thừa của 2), còn `23 = 10111₂`. Thực hiện AND: `11000₂ & 10111₂ = 10000₂ = 16 ≠ 0`. Vì `16 == 0` sai (`false`), `cout` in ra **`0`**.",
        "**Dòng 1 (In kết quả):** Hai giá trị bool in liền nhau không có dấu cách → kết quả **`10`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Kiểm tra tính lũy thừa của 2 bằng công thức (x & (x - 1)) == 0",
        headers: ["x", "x (nhị phân)", "x - 1 (nhị phân)", "x & (x - 1)", "(x & (x - 1)) == 0"],
        rows: [
          ["16", "10000₂", "01111₂", "00000₂ (0)", "true → 1"],
          ["24", "11000₂", "10111₂", "10000₂ (16)", "false → 0"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng cả hai đều sai (`0`), thường do nhầm `16 & 15` ra khác 0 hoặc quên `0 == 0` trả về `1` chứ không phải `0`.",
        B: "Sai vì tưởng mọi số chẵn (hoặc bội của 8 như 16 và 24) đều thỏa `x & (x - 1) == 0`.",
        D: "Sai vì đảo ngược kết quả `true`/`false`: nghĩ biểu thức cho `0` thì in `0`, biểu thức khác `0` thì in `1` (quên có phép so sánh `== 0`)."
      },
      note: "Khi dùng trong thực tế cần viết `x > 0 && (x & (x - 1)) == 0`, vì với `x = 0` thì `(0 & -1) == 0` vẫn đúng dù `0` không phải lũy thừa của 2.",
      trap: "Nhầm giá trị của `16 & 15` (`0`) với giá trị của `(16 & 15) == 0` (`1`), dẫn đến chọn ngược thành `01`.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q9", part: 6, num: 9, hard: true,
    prompt: "Cho biết kết quả in ra (int 32 bit, g++):",
    code: `int x = -8;
cout << (x >> 1) << " " << ((unsigned)x >> 28);`,
    options: { A: "-4 15", B: "2147483644 15", C: "-4 -1", D: "-4 1" },
    answer: "A",
    explanation: {
      summary: "Trên `g++` (x86/x64), dịch phải trên số **có dấu âm** dùng **dịch phải số học (arithmetic right shift)** — chèn bit dấu `1` vào bên trái để giữ dấu âm; còn trên `unsigned` dùng **dịch phải logic (logical right shift)** — luôn chèn bit `0` vào bên trái.",
      steps: [
        "**Dòng 1:** `int x = -8` (32 bit, biểu diễn bù 2). Ta có `+8 = 0x00000008`, đảo bit được `0xFFFFFFF7`, cộng 1 thu được `-8 = 0xFFFFFFF8` (4 byte toàn bit `1` ngoại trừ 4 bit thấp là `1000₂`).",
        "**Dòng 2 – Vế trái (`x >> 1`):** `x` là `int` âm nên dịch phải số học 1 bit (chèn `1` ở bit 31): `0xFFFFFFF8 >> 1 = 0xFFFFFFFC`. Đổi bù 2: `~0xFFFFFFFC + 1 = 3 + 1 = 4` → giá trị **`-4`** (bằng `-8 / 2`).",
        "**Dòng 2 – Vế phải (`(unsigned)x >> 28`):** Ép kiểu `(unsigned)x` giữ nguyên mẫu 32 bit `0xFFFFFFF8` nhưng hiểu là số không dấu. Dịch phải logic 28 bit (chèn 28 bit `0` từ trái sang), chỉ giữ lại 4 bit cao nhất (`1111₂`): `0xFFFFFFF8 >> 28 = 0x0000000F = 15`.",
        "**Dòng 2 (In kết quả):** In `-4`, dấu cách `\" \"`, rồi `15` → kết quả **`-4 15`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "So sánh dịch phải số học (int) và dịch phải logic (unsigned) trên x = -8",
        headers: ["Biểu thức", "Kiểu toán hạng", "Mẫu bit 32-bit ban đầu", "Loại dịch phải", "Kết quả hex", "In ra"],
        rows: [
          ["x >> 1", "int (có dấu)", "0xFFFFFFF8", "Số học (chèn bit 1)", "0xFFFFFFFC", "-4"],
          ["(unsigned)x >> 28", "unsigned", "0xFFFFFFF8", "Logic (chèn bit 0)", "0x0000000F", "15"]
        ]
      },
      distractors: {
        B: "Sai vì áp dụng dịch phải logic (chèn bit `0`) cho `x >> 1` thay vì dịch số học: `0xFFFFFFF8u >> 1 = 0x7FFFFFFC = 2147483644`.",
        C: "Sai vì tưởng `(unsigned)x >> 28` vẫn là dịch số học (chèn bit `1`) nên vẫn cho `0xFFFFFFFF = -1`.",
        D: "Sai vì nghĩ chỉ giữ lại 1 bit dấu cao nhất (`1`) thay vì 4 bit cao nhất (`32 - 28 = 4` bit `1111₂ = 15`)."
      },
      note: "Mỗi chữ số hex tương ứng 4 bit, nên dịch phải 28 bit trên số 32-bit sẽ bỏ đi `28 / 4 = 7` chữ số hex cuối cùng (`FFFFFF8`), chỉ còn lại đúng chữ số hex đầu tiên là `0xF = 15`.",
      trap: "Dùng dịch logic cho số có dấu (ra `2147483644`) hoặc quên rằng dịch phải 28 bit trên số 32-bit còn lại 4 bit chứ không phải 1 bit.",
      term: { name: "Bù 2 (two's complement)", desc: "Cách biểu diễn số âm: -x = (~x) + 1. Với 32 bit, -1 = 0xFFFFFFFF, -8 = 0xFFFFFFF8." },
      slideRef: "C2 – Phép toán bit (tr. 19–20)"
    }
  },
  {
    id: "P6-Q10", part: 6, num: 10, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << ~5 << " " << (~0u >> 30) << " " << !5;`,
    options: { A: "-5 3 0", B: "250 3 0", C: "-6 3 0", D: "-6 1 0" },
    answer: "C",
    explanation: {
      summary: "Phân biệt rõ toán tử **đảo bit (`~`, bitwise NOT)** đảo toàn bộ các bit của toán hạng (với số nguyên bù 2 luôn có công thức **`~x = -x - 1`**) với toán tử **phủ định logic (`!`, logical NOT)** chỉ trả về `0` hoặc `1`.",
      steps: [
        "**Dòng 1 – Vế 1 (`~5`):** Hằng `5` có kiểu `int` (32 bit): `0x00000005`. Đảo tất cả 32 bit cho `0xFFFFFFFA`. Trong hệ bù 2, vì `-x = ~x + 1` nên `~x = -x - 1`; do đó `~5 = -5 - 1 = -6`.",
        "**Dòng 1 – Vế 2 (`~0u >> 30`):** Hằng `0u` là `unsigned int` 32 bit (`0x00000000`). Đảo toàn bộ 32 bit được `~0u = 0xFFFFFFFF` (32 bit toàn `1`). Dịch phải logic 30 bit sẽ bỏ 30 bit thấp và chèn 30 bit `0` vào bên trái, còn lại 2 bit `1` thấp nhất: `11₂ = 3`.",
        "**Dòng 1 – Vế 3 (`!5`):** Toán tử logic `!` xem mọi số khác `0` là `true`, phủ định thành `false` → `cout` in ra **`0`**.",
        "**Dòng 1 (In kết quả):** Ghép 3 giá trị cách nhau bởi dấu cách → kết quả **`-6 3 0`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Phân tích từng biểu thức trong lệnh cout",
        headers: ["Biểu thức", "Kiểu dữ liệu", "Biểu diễn 32-bit trung gian", "Kết quả in ra"],
        rows: [
          ["~5", "int (có dấu)", "~0x00000005 = 0xFFFFFFFA", "-6"],
          ["~0u >> 30", "unsigned int", "0xFFFFFFFF >> 30 = 0x00000003 (11₂)", "3"],
          ["!5", "bool", "!(true) = false", "0"]
        ]
      },
      distractors: {
        A: "Sai vì nhầm toán tử đảo bit `~5` với phép đổi dấu `-5` (quên công thức bù 2 là `~x = -x - 1`, chênh 1 đơn vị).",
        B: "Sai vì chỉ đảo 8 bit không dấu của `5` (`255 - 5 = 250`), quên rằng hằng `5` có kiểu `int` 32 bit có dấu.",
        D: "Sai vì đếm nhầm số bit còn lại của `~0u >> 30`: số 32 bit dịch phải 30 bit còn `32 - 30 = 2` bit `1` (`11₂ = 3`), không phải 1 bit (`1`)."
      },
      note: "Công thức **`~x == -x - 1`** đúng cho mọi số nguyên `int` (kể cả số âm, ví dụ `~(-1) = 0`, `~(-6) = 5`). Còn `~0u` là mẹo viết hằng toàn bit `1` không phụ thuộc độ rộng 32 hay 64 bit.",
      trap: "Nhầm `~5` thành `-5` hoặc `250` (chỉ đảo 8 bit), hoặc nhầm `32 - 30` còn 1 bit thay vì 2 bit.",
      slideRef: "C2 – Toán tử logic & bit (tr. 14)"
    }
  },
  {
    id: "P6-Q11", part: 6, num: 11, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `void sw(int &x, int &y) { x ^= y; y ^= x; x ^= y; }
int main() {
  int a = 5, b = 9;
  sw(a, b);
  sw(a, a);
  cout << a << b;
}`,
    options: { A: "90", B: "95", C: "59", D: "05" },
    answer: "D",
    explanation: {
      summary: "Kỹ thuật hoán đổi bằng XOR (`x ^= y; y ^= x; x ^= y;`) sẽ **phá hủy giá trị về `0`** nếu hai tham chiếu `x` và `y` cùng trỏ tới **một biến duy nhất (aliasing)**, bởi vì ngay bước đầu `a ^= a` lập tức xóa `a` thành `0`.",
      steps: [
        "**Dòng 3:** Khởi tạo `a = 5` (`0101₂`) và `b = 9` (`1001₂`).",
        "**Dòng 4 (`sw(a, b)`):** `x` là tham chiếu tới `a`, `y` là tham chiếu tới `b` (hai ô nhớ khác nhau). Bước 1: `a = 5 ^ 9 = 12` (`1100₂`). Bước 2: `b = 9 ^ 12 = 5`. Bước 3: `a = 12 ^ 5 = 9`. Hoán đổi thành công: `a = 9`, `b = 5`.",
        "**Dòng 5 (`sw(a, a)`):** Cả `x` và `y` đều là bí danh của **cùng biến `a`** (đang bằng `9`). Bước 1: `x ^= y` thực chất là `a = a ^ a = 9 ^ 9 = 0`! Lúc này cả `x` lẫn `y` đều mang giá trị `0`. Bước 2: `0 ^= 0` vẫn là `0`. Bước 3: `0 ^= 0` vẫn là `0`. Sau lời gọi này: `a = 0`, `b` không đổi vẫn là `5`.",
        "**Dòng 6 (In kết quả):** `cout << a << b;` in liền `0` rồi `5` (không có dấu cách) → kết quả **`05`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Diễn biến giá trị a, b qua hai lời gọi sw(a, b) và sw(a, a)",
        headers: ["Lời gọi", "Lệnh thực thi", "Tính toán", "a sau lệnh", "b sau lệnh"],
        rows: [
          ["Khởi tạo", "int a = 5, b = 9;", "—", "5", "9"],
          ["sw(a, b)", "x ^= y (a ^= b)", "5 ^ 9 = 12", "12", "9"],
          ["sw(a, b)", "y ^= x (b ^= a)", "9 ^ 12 = 5", "12", "5"],
          ["sw(a, b)", "x ^= y (a ^= b)", "12 ^ 5 = 9", "9", "5"],
          ["sw(a, a)", "x ^= y (a ^= a)", "9 ^ 9 = 0", "0", "5"],
          ["sw(a, a)", "y ^= x; x ^= y;", "0 ^ 0 = 0", "0", "5"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng biến `b` bị xóa về `0` thay vì `a` (nhầm `sw(a, a)` thành `sw(b, b)`).",
        B: "Sai vì nghĩ hoán đổi một biến với chính nó (`sw(a, a)`) thì giá trị `a = 9` phải được giữ nguyên, quên mất hiện tượng aliasing làm `a ^= a` xóa `a` về `0`.",
        C: "Sai vì nghĩ hàm `sw` không đổi được `a, b` (quên tham số là tham chiếu `int &x, int &y`) nên vẫn giữ `a = 5, b = 9`."
      },
      note: "Nếu bắt buộc dùng XOR swap, phải thêm kiểm tra địa chỉ `if (&x == &y) return;` ở đầu hàm. Trong C++ thực tế nên dùng `std::swap(a, b)` hoặc biến tạm `int t = x; x = y; y = t;` vừa an toàn vừa nhanh hơn.",
      trap: "Tưởng `sw(a, a)` giữ nguyên `a = 9` và chọn nhầm `95`.",
      slideRef: "C2 – Toán tử XOR & C5 – Tham chiếu"
    }
  },
  {
    id: "P6-Q12", part: 6, num: 12, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `unsigned char r = 0x5A;
r |= 1 << 0;
r &= ~(1 << 3);
r ^= 0x80;
cout << (int)r;`,
    options: { A: "219", B: "211", C: "83", D: "91" },
    answer: "B",
    explanation: {
      summary: "Bài kiểm tra **3 thao tác mặt nạ bit (bit manipulation)** kinh điển trên thanh ghi 8 bit: `|=` để **bật bit (set)**, `&= ~` để **xóa bit (clear)**, và `^=` để **đảo bit (toggle)**.",
      steps: [
        "**Dòng 1:** Khởi tạo `r = 0x5A`. Đổi sang nhị phân 8 bit: `5 = 0101₂`, `A = 10 = 1010₂` → `r = 0101 1010₂` (90 thập phân).",
        "**Dòng 2 (`r |= 1 << 0`):** Bật bit 0 (mặt nạ `0000 0001₂`): `0101 1010₂ | 0000 0001₂ = 0101 1011₂` (`0x5B = 91`).",
        "**Dòng 3 (`r &= ~(1 << 3)`):** Xóa bit 3. Ta có `1 << 3 = 0000 1000₂`, nên `~(1 << 3)` có 8 bit thấp là `1111 0111₂`. Thực hiện AND: `0101 1011₂ & 1111 0111₂ = 0101 0011₂` (`0x53 = 83`).",
        "**Dòng 4 (`r ^= 0x80`):** Đảo bit 7 (`0x80 = 1000 0000₂`). Bit 7 đang là `0` sẽ đổi thành `1`: `0101 0011₂ ^ 1000 0000₂ = 1101 0011₂ = 0xD3`.",
        "**Dòng 5 (In kết quả):** Ép `(int)r` để in số nguyên thay vì ký tự ASCII: `0xD3 = 13 × 16 + 3 = 208 + 3 = 211` → kết quả **`211`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Biến đổi từng bit của thanh ghi r (8 bit)",
        headers: ["Dòng", "Lệnh", "Tác dụng", "r (nhị phân)", "r (hex)", "r (thập phân)"],
        rows: [
          ["1", "r = 0x5A", "Giá trị đầu", "0101 1010₂", "0x5A", "90"],
          ["2", "r |= 1 << 0", "Bật bit 0", "0101 1011₂", "0x5B", "91"],
          ["3", "r &= ~(1 << 3)", "Xóa bit 3", "0101 0011₂", "0x53", "83"],
          ["4", "r ^= 0x80", "Đảo bit 7", "1101 0011₂", "0xD3", "211"]
        ]
      },
      distractors: {
        A: "Sai vì bỏ sót dòng 3 (không xóa bit 3, tức không trừ đi `2³ = 8`): `211 + 8 = 219` (`0xDB`).",
        C: "Sai vì bỏ sót dòng 4 (không đảo bit 7, tức không cộng thêm `0x80 = 128`): dừng ở `0x53 = 83`.",
        D: "Sai vì chỉ thực hiện đến dòng 2 (`0x5B = 91`), bỏ sót cả dòng 3 và dòng 4."
      },
      note: "Ghi nhớ nhanh bộ 3 công thức thanh ghi: bật bit `k` dùng `r |= (1u << k)`, xóa bit `k` dùng `r &= ~(1u << k)`, đảo bit `k` dùng `r ^= (1u << k)`. Ép `(int)r` là cần thiết vì `cout << unsigned char` sẽ in ký tự ASCII thay vì giá trị số.",
      trap: "Đánh số thứ tự bit nhầm từ 1 thay vì từ 0 (khiến xóa nhầm bit 2 thay vì bit 3).",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q13", part: 6, num: 13, hard: false,
    prompt: "Màu RGB565 lưu trong 16 bit: R (5 bit cao) – G (6 bit) – B (5 bit thấp). Cho biết kết quả in ra:",
    code: `unsigned short c = 0xF81F;
int r = (c >> 11) & 0x1F, g = (c >> 5) & 0x3F, b = c & 0x1F;
cout << r << " " << g << " " << b;`,
    options: { A: "248 0 31", B: "31 0 31", C: "31 0 0", D: "31 63 31" },
    answer: "B",
    explanation: {
      summary: "Định dạng màu **RGB565** nén 3 kênh màu vào 16 bit (bit 15..11 là `R`, bit 10..5 là `G`, bit 4..0 là `B`). Dùng dịch phải kết hợp mặt nạ `0x1F` (5 bit `1`) và `0x3F` (6 bit `1`) để giải nén từng kênh.",
      steps: [
        "**Dòng 1:** Đổi `c = 0xF81F` sang nhị phân 16 bit: `F = 1111₂`, `8 = 1000₂`, `1 = 0001₂`, `F = 1111₂` → `1111 1000 0001 1111₂`. Chia theo ranh giới 5–6–5 bit ta được: `11111 | 000000 | 11111`.",
        "**Dòng 2 – Kênh R (`(c >> 11) & 0x1F`):** Dịch phải 11 bit đưa 5 bit cao nhất xuống vị trí thấp nhất → `11111₂`. AND với `0x1F` (`11111₂`) cho `r = 31`.",
        "**Dòng 2 – Kênh G (`(c >> 5) & 0x3F`):** Dịch phải 5 bit bỏ kênh B, 6 bit tiếp theo là `000000₂`. AND với `0x3F` (`111111₂`) cho `g = 0`.",
        "**Dòng 2 – Kênh B (`c & 0x1F`):** Giữ 5 bit thấp nhất của `c` là `11111₂` → `b = 31`.",
        "**Dòng 3 (In kết quả):** In `r`, `g`, `b` cách nhau bằng dấu cách → kết quả **`31 0 31`** (màu tím đỏ / magenta), khớp với đáp án **B**."
      ],
      trace: {
        title: "Giải nén 3 kênh màu RGB565 từ c = 0xF81F (11111 000000 11111₂)",
        headers: ["Kênh", "Vị trí bit", "Biểu thức trích xuất", "Mặt nạ (nhị phân)", "Giá trị nhị phân", "Thập phân"],
        rows: [
          ["R (5 bit)", "15..11", "(c >> 11) & 0x1F", "0x1F (11111₂)", "11111₂", "31"],
          ["G (6 bit)", "10..5", "(c >> 5) & 0x3F", "0x3F (111111₂)", "000000₂", "0"],
          ["B (5 bit)", "4..0", "c & 0x1F", "0x1F (11111₂)", "11111₂", "31"]
        ]
      },
      distractors: {
        A: "Sai vì lấy luôn byte cao `0xF8 = 248` làm kênh `r` (quên dịch phải thêm 3 bit nữa: dịch 11 bit chứ không phải 8 bit).",
        C: "Sai vì quên trích kênh `b` (nhầm `0x1F` ở cuối là `0`, thực tế `0xF81F` có 5 bit cuối đều là `1`).",
        D: "Sai vì nhìn qua `0xF81F` tưởng tất cả các bit đều là `1` như `0xFFFF` nên cho `g = 63` (thực tế 6 bit giữa đều là `0`)."
      },
      note: "Công thức đóng gói ngược lại từ `(r, g, b)` vào 16-bit RGB565 là `unsigned short c = ((r & 0x1F) << 11) | ((g & 0x3F) << 5) | (b & 0x1F);`.",
      trap: "Nhầm ranh giới 4 bit của chữ số hex với ranh giới 5–6–5 bit của RGB565 (chữ số `8 = 1000₂` đóng góp bit `1` cho kênh R, còn `1 = 0001₂` đóng góp bit `1` cho kênh B).",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q14", part: 6, num: 14, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 2, b = 4;
cout << (a & b) << (a && b) << (a | b) << (a || b);`,
    options: { A: "0161", B: "1161", C: "0061", D: "0101" },
    answer: "A",
    explanation: {
      summary: "Phân biệt hai cặp toán tử dễ nhầm: **toán tử bit (`&`, `|`)** thao tác trên từng cặp bit tương ứng để tạo ra số nguyên mới, còn **toán tử logic (`&&`, `||`)** coi mọi số khác `0` là `true` và luôn trả về `bool` (`0` hoặc `1`).",
      steps: [
        "**Dòng 1:** Khai báo `a = 2` (`010₂`) và `b = 4` (`100₂`). Cả hai đều khác `0` (nên xét theo logic đều là `true`), nhưng không có vị trí bit nào cùng bằng `1`.",
        "**Dòng 2 – `(a & b)`:** Phép AND từng bit: `010₂ & 100₂ = 000₂ = 0`.",
        "**Dòng 2 – `(a && b)`:** Phép AND logic: `(2 != 0) && (4 != 0)` = `true && true` = `true` → in **`1`**.",
        "**Dòng 2 – `(a | b)`:** Phép OR từng bit: `010₂ | 100₂ = 110₂ = 6`.",
        "**Dòng 2 – `(a || b)`:** Phép OR logic: `true || true` = `true` → in **`1`**. Ghép 4 kết quả liền nhau → **`0161`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "So sánh kết quả toán tử bit và toán tử logic với a = 2 (010₂), b = 4 (100₂)",
        headers: ["Biểu thức", "Loại toán tử", "Cách tính", "Kết quả in"],
        rows: [
          ["a & b", "Bitwise AND", "010₂ & 100₂ = 000₂", "0"],
          ["a && b", "Logical AND", "true && true = true", "1"],
          ["a | b", "Bitwise OR", "010₂ | 100₂ = 110₂", "6"],
          ["a || b", "Logical OR", "true || true = true", "1"]
        ]
      },
      distractors: {
        B: "Sai vì tưởng `a & b` giống `a && b` (đều ra `1` khi `a` và `b` khác 0), quên rằng `010₂ & 100₂ = 0`.",
        C: "Sai vì tưởng `a && b` cũng ra `0` giống `a & b`.",
        D: "Sai vì nhầm `a | b` thành `0` (có thể nhầm `|` với phép khác hoặc nhầm `2 | 4`)."
      },
      note: "Với hai số không có bit `1` chung như `2` và `4`, `a & b == 0` (sai) nhưng `a && b == 1` (đúng). Đây là lý do tuyệt đối không viết nhầm `if (a & b)` khi ý muốn kiểm tra cả hai đều khác 0!",
      trap: "Nhầm lẫn giữa `&` với `&&`, hoặc giữa `|` với `||`.",
      slideRef: "C2 – Toán tử logic vs bit (tr. 14, 17)"
    }
  },
  {
    id: "P6-Q15", part: 6, num: 15, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 0, y = 0;
if (x && ++y) {}
if (x & ++y) {}
cout << y;`,
    options: { A: "Lỗi biên dịch", B: "0", C: "2", D: "1" },
    answer: "D",
    explanation: {
      summary: "Toán tử logic `&&` thực hiện **đánh giá ngắn mạch (short-circuit evaluation)** — bỏ qua vế phải ngay khi vế trái đã sai; ngược lại, toán tử bitwise `&` **KHÔNG ngắn mạch** và luôn tính giá trị cả hai toán hạng.",
      steps: [
        "**Dòng 1:** Khởi tạo `x = 0`, `y = 0`.",
        "**Dòng 2 (`if (x && ++y) {}`):** Vế trái là `x = 0` (`false`). Nhờ tính ngắn mạch của `&&`, kết quả chắc chắn là `false` nên vế phải `++y` **không được thực thi**. Giá trị `y` vẫn là **`0`**.",
        "**Dòng 3 (`if (x & ++y) {}`):** Toán tử `&` là phép AND từng bit, bắt buộc phải tính cả hai vế. Do đó `++y` **được thực thi**, làm `y` tăng từ `0` lên **`1`**. Sau đó tính `0 & 1 = 0` (`false`), thân `if` không chạy nhưng tác dụng phụ tăng `y` đã xảy ra.",
        "**Dòng 4 (In kết quả):** In giá trị hiện tại của `y` → kết quả **`1`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "So sánh hiệu ứng phụ ++y giữa && và & khi x = 0",
        headers: ["Dòng", "Biểu thức điều kiện", "Ngắn mạch?", "++y có chạy?", "y sau lệnh"],
        rows: [
          ["1", "int x = 0, y = 0;", "—", "—", "0"],
          ["2", "x && ++y", "Có (x == 0 → dừng)", "Không", "0"],
          ["3", "x & ++y", "Không (tính cả 2 vế)", "Có (y: 0 → 1)", "1"],
          ["4", "cout << y;", "—", "—", "In ra: 1"]
        ]
      },
      distractors: {
        A: "Sai vì `if (x & ++y)` hoàn toàn hợp lệ về cú pháp: biểu thức trả về `int`, tự động chuyển sang `bool` trong điều kiện `if`.",
        B: "Sai vì tưởng toán tử `&` cũng ngắn mạch như `&&` khi `x = 0`, nên cho rằng `++y` không chạy ở cả hai dòng.",
        C: "Sai vì quên tính ngắn mạch của `&&` ở dòng 2, tưởng cả hai lệnh `++y` đều thực thi nên `y = 2`."
      },
      note: "Điều tương tự cũng đúng giữa `||` (ngắn mạch khi vế trái khác `0`) và `|` (luôn tính cả hai vế). Ví dụ nếu `x = 1`, `if (x || ++y)` không tăng `y`, còn `if (x | ++y)` vẫn tăng `y`.",
      trap: "Tưởng `&` cũng ngắn mạch giống `&&` khi vế trái bằng `0`.",
      slideRef: "C2 – Toán tử logic vs bit (tr. 14)"
    }
  },
  {
    id: "P6-Q16", part: 6, num: 16, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `unsigned char c = 0x81;
cout << (c << 1) << " " << (int)(unsigned char)(c << 1);`,
    options: { A: "258 2", B: "2 2", C: "258 258", D: "-254 2" },
    answer: "A",
    explanation: {
      summary: "Trước khi thực hiện phép dịch bit, mọi kiểu nhỏ hơn `int` (như `unsigned char`) đều tự động được **nâng kiểu số nguyên (integral promotion)** lên `int`, nên phép dịch `c << 1` được tính trên 32 bit và **không bị tràn 8 bit** cho đến khi ép ngược về `unsigned char`.",
      steps: [
        "**Dòng 1:** Khởi tạo `unsigned char c = 0x81` (`1000 0001₂ = 129`).",
        "**Dòng 2 – Vế trái (`c << 1`):** `c` được nâng kiểu lên `int` với giá trị `0x00000081` (`129`). Dịch trái 1 bit cho kết quả kiểu `int`: `0x00000081 << 1 = 0x00000102 = 256 + 2 = 258`. Vì kết quả đã là `int`, `cout` in trực tiếp số **`258`**.",
        "**Dòng 2 – Vế phải (`(int)(unsigned char)(c << 1)`):** Kết quả `0x00000102` bị ép kiểu về `unsigned char` (8 bit) nên cắt bỏ các bit cao từ bit 8 trở lên, chỉ giữ lại 8 bit thấp nhất là `0x02 = 2`. Sau đó ép `(int)` để `cout` in số **`2`** thay vì ký tự ASCII mã 2.",
        "**Dòng 2 (In kết quả):** In `258`, dấu cách `\" \"`, rồi `2` → kết quả **`258 2`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Ảnh hưởng của nâng kiểu (integral promotion) và ép cắt 8 bit",
        headers: ["Biểu thức", "Kiểu kết quả", "Giá trị hex", "Nhị phân", "In ra"],
        rows: [
          ["c", "unsigned char", "0x81", "1000 0001₂", "(129)"],
          ["c << 1", "int (đã nâng kiểu)", "0x00000102", "...0001 0000 0010₂", "258"],
          ["(unsigned char)(c << 1)", "unsigned char (cắt 8 bit)", "0x02", "0000 0010₂", "(ký tự 2)"],
          ["(int)(unsigned char)(c << 1)", "int", "0x00000002", "...0000 0010₂", "2"]
        ]
      },
      distractors: {
        B: "Sai vì tưởng `c << 1` thực hiện ngay trong 8 bit của `unsigned char` nên bit 7 bị đẩy mất ngay lập tức thành `2`.",
        C: "Sai vì quên rằng ép về `(unsigned char)` sẽ cắt bớt giá trị modulo `256` (`258 % 256 = 2`), không còn là `258`.",
        D: "Sai vì hiểu nhầm `c` là `signed char` âm (`0x81 = -127` → `-127 << 1 = -254`), quên rằng đề khai báo rõ `unsigned char`."
      },
      note: "Nếu đề viết `c <<= 1;` thì phép gán ngược vào biến `unsigned char c` sẽ tự động cắt xuống 8 bit (`c` thành `2`). Khác biệt nằm ở chỗ `c << 1` chỉ là biểu thức tạm mang kiểu `int`.",
      trap: "Tưởng dịch bit trên `unsigned char` tự động giữ kết quả trong phạm vi 8 bit (chọn nhầm `2 2`).",
      slideRef: "C2 – Kiểu dữ liệu & dịch bit"
    }
  },
  {
    id: "P6-Q17", part: 6, num: 17, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 010, b = 0x10, c = 0b10;
cout << a + b + c;`,
    options: { A: "36", B: "30", C: "12", D: "26" },
    answer: "D",
    explanation: {
      summary: "Trong C++ (từ C++14), **tiền tố (prefix)** của hằng số nguyên quyết định hệ cơ số: **`0`** là hệ 8 (bát phân – octal), **`0x`** là hệ 16 (thập lục phân – hexadecimal), và **`0b`** là hệ 2 (nhị phân – binary).",
      steps: [
        "**Dòng 1 – `a = 010`:** Bắt đầu bằng chữ số `0` nên là hằng **hệ 8 (octal)**: `010₈ = 1 × 8¹ + 0 × 8⁰ = 8`.",
        "**Dòng 1 – `b = 0x10`:** Tiền tố `0x` là hằng **hệ 16 (hex)**: `0x10₁₆ = 1 × 16¹ + 0 × 16⁰ = 16`.",
        "**Dòng 1 – `c = 0b10`:** Tiền tố `0b` là hằng **hệ 2 (binary)**: `0b10₂ = 1 × 2¹ + 0 × 2⁰ = 2`.",
        "**Dòng 2 (In kết quả):** Tính tổng `a + b + c = 8 + 16 + 2 = 26` → kết quả **`26`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Quy đổi từng hằng số nguyên sang hệ thập phân",
        headers: ["Biến", "Hằng gốc", "Tiền tố & Hệ cơ số", "Công thức quy đổi", "Giá trị hệ 10"],
        rows: [
          ["a", "010", "0 → Bát phân (hệ 8)", "1 × 8 + 0", "8"],
          ["b", "0x10", "0x → Thập lục phân (hệ 16)", "1 × 16 + 0", "16"],
          ["c", "0b10", "0b → Nhị phân (hệ 2)", "1 × 2 + 0", "2"],
          ["Tổng", "a + b + c", "Hệ 10", "8 + 16 + 2", "26"]
        ]
      },
      distractors: {
        A: "Sai vì đọc nhầm cả `010` và `0b10` là `10` thập phân (`10 + 16 + 10 = 36`).",
        B: "Sai vì bỏ qua mọi tiền tố và hiểu cả ba số đều là `10` thập phân (`10 + 10 + 10 = 30`).",
        C: "Sai vì hiểu sai hệ cơ số của `0x10` (nhầm `0x10 = 2` nên tính `8 + 2 + 2 = 12`, hoặc quên cộng `b`)."
      },
      note: "Cần đặc biệt cẩn thận khi viết ngày tháng hay mã số có số `0` đứng đầu trong code C/C++: `010` là `8`, còn `08` hoặc `09` sẽ gây **lỗi biên dịch** vì hệ 8 chỉ có các chữ số `0..7`!",
      trap: "Đọc nhầm `010` là số `10` thập phân thay vì `8` ở hệ bát phân.",
      slideRef: "C2 – Hằng số nguyên (tr. 6)"
    }
  },
  {
    id: "P6-Q18", part: 6, num: 18, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 0x11;
cout << (a | 2) << " " << (a ^ 0x13) << " " << (a & ~1);`,
    options: { A: "19 2 16", B: "19 0 17", C: "13 2 16", D: "19 2 17" },
    answer: "A",
    explanation: {
      summary: "Hằng `0x11` là số **hệ 16** có giá trị thập phân là **`17`** (`0001 0001₂`), KHÔNG phải số 11. Sau đó áp dụng lần lượt các phép OR (`|`), XOR (`^`) và xóa bit 0 (`& ~1`).",
      steps: [
        "**Dòng 1:** Đổi `a = 0x11` sang hệ 10 và hệ 2: `0x11 = 1 × 16 + 1 = 17 = 0001 0001₂`.",
        "**Dòng 2 – Vế 1 (`a | 2`):** `2 = 0000 0010₂`. Thực hiện OR: `0001 0001₂ | 0000 0010₂ = 0001 0011₂ = 0x13 = 19`.",
        "**Dòng 2 – Vế 2 (`a ^ 0x13`):** Ta có `0x13 = 0001 0011₂` (19). Thực hiện XOR: `0001 0001₂ ^ 0001 0011₂ = 0000 0010₂ = 2` (chỉ khác nhau đúng ở bit 1).",
        "**Dòng 2 – Vế 3 (`a & ~1`):** `~1 = ...1111 1110₂` là mặt nạ xóa bit 0 (làm chẵn xuống). Do đó `0001 0001₂ & ...1111 1110₂ = 0001 0000₂ = 16`.",
        "**Dòng 2 (In kết quả):** Ghép 3 giá trị cách nhau bởi dấu cách → kết quả **`19 2 16`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Tính từng phép bitwise với a = 0x11 = 17 (0001 0001₂)",
        headers: ["Biểu thức", "Toán hạng 1 (nhị phân)", "Toán hạng 2 (nhị phân)", "Kết quả nhị phân", "In ra (hệ 10)"],
        rows: [
          ["a | 2", "0001 0001₂ (17)", "0000 0010₂ (2)", "0001 0011₂", "19"],
          ["a ^ 0x13", "0001 0001₂ (17)", "0001 0011₂ (19)", "0000 0010₂", "2"],
          ["a & ~1", "0001 0001₂ (17)", "1111 1110₂ (~1)", "0001 0000₂", "16"]
        ]
      },
      distractors: {
        B: "Sai vì tưởng `a` bị gán đổi thành `19` (`0x13`) sau vế 1 nên `a ^ 0x13 = 0`, và tính nhầm `a & ~1` thành `17` (`a | 2` không hề sửa biến `a`!).",
        C: "Sai ở vế 1 vì đọc nhầm `0x11` thành số thập phân `11` rồi cộng `2` thành `13` (thực tế `0x11 = 17`).",
        D: "Sai ở vế 3 vì tưởng `a & ~1` giữ nguyên `17`, quên rằng `~1` có bit 0 bằng `0` nên sẽ xóa bit 0 của số lẻ `17` xuống thành số chẵn `16`."
      },
      note: "Biểu thức `x & ~1` là mẹo xóa bit 0 (biến số lẻ thành số chẵn ngay dưới nó, còn số chẵn giữ nguyên). Và lưu ý `a | 2` không thay đổi giá trị của `a` như `a |= 2`.",
      trap: "Đọc nhầm `0x11` là `11` thập phân, hoặc tưởng `a | 2` làm thay đổi `a` cho các biểu thức phía sau.",
      source: "Biến thể câu 40 đề 2024.1 (0x11 | 2)",
      slideRef: "C2 – Hệ 16 & Phép toán bit (tr. 6, 19)"
    }
  },
  {
    id: "P6-Q19", part: 6, num: 19, hard: true,
    prompt: "Cho biết kết quả in ra (g++, int 32 bit):",
    code: `cout << (-65 >> 3) << " " << (-65 / 8);`,
    options: { A: "-9 -9", B: "-8 -9", C: "-9 -8", D: "-8 -8" },
    answer: "C",
    explanation: {
      summary: "Với số nguyên **ÂM** không chia hết cho `2^k`, phép chia nguyên (`/`) trong C++ **làm tròn về `0` (truncation toward zero)**, còn dịch phải số học (`>>`) luôn **làm tròn xuống về `-∞` (floor)** — hai kết quả chênh nhau 1 đơn vị!",
      steps: [
        "**Dòng 1 – Biểu diễn `-65` ở bù 2 (32 bit):** Ta có `+65 = 64 + 1 = 0x00000041` (`...0100 0001₂`). Đảo bit cộng 1 thu được `-65 = 0xFFFFFFBF` (`...1011 1111₂`).",
        "**Dòng 1 – Vế trái (`-65 >> 3`):** Dịch phải số học 3 bit (chèn 3 bit dấu `1` vào bên trái, bỏ 3 bit thấp `111₂`): `...1011 1111₂ >> 3 = ...1111 0111₂` (`0xFFFFFFF7`). Đổi ngược từ bù 2: `~0xFFFFFFF7 + 1 = 0x00000008 + 1 = 9`, mang dấu âm nên bằng **`-9`**. (Nhanh: `floor(-65 / 8) = floor(-8.125) = -9`).",
        "**Dòng 1 – Vế phải (`-65 / 8`):** Theo chuẩn C++11 trở đi, phép chia nguyên cắt bỏ phần thập phân (làm tròn về `0`): `-65 / 8 = -8.125` → cắt `.125` còn **`-8`**.",
        "**Dòng 1 (In kết quả):** In `-9`, dấu cách `\" \"`, rồi `-8` → kết quả **`-9 -8`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "So sánh -65 >> 3 (làm tròn về -∞) và -65 / 8 (làm tròn về 0)",
        headers: ["Biểu thức", "Cơ chế làm tròn", "Giá trị thực / Biểu diễn bit", "Kết quả in ra"],
        rows: [
          ["-65 >> 3", "Floor (về -∞)", "0xFFFFFFBF >> 3 = 0xFFFFFFF7", "-9"],
          ["-65 / 8", "Truncate (về 0)", "-8.125 cắt phần thập phân", "-8"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng phép chia nguyên `-65 / 8` trong C++ làm tròn xuống thành `-9` giống Python (`-65 // 8 == -9`).",
        B: "Sai vì đảo ngược quy tắc giữa `>> 3` và `/ 8`.",
        D: "Sai vì tin rằng `x >> 3` luôn tương đương `x / 8` cho mọi số nguyên, quên rằng đẳng thức đó chỉ đúng với số không âm hoặc số âm chia hết cho 8 (như `-64`)."
      },
      note: "Nếu số bị chia là bội của `8` (ví dụ `-64`), thì `-64 >> 3 == -8` và `-64 / 8 == -8` trùng nhau. Sự khác biệt chỉ xuất hiện khi số âm **không chia hết** cho `2^k`.",
      trap: "Tưởng `x >> 3` luôn bằng `x / 8` cho cả số âm không chia hết cho 8.",
      slideRef: "C2 – Phép toán số học & dịch bit"
    }
  },
  {
    id: "P6-Q20", part: 6, num: 20, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `const char *s = "1011";
int v = 0;
for (; *s; s++) v = (v << 1) | (*s - '0');
cout << v;`,
    options: { A: "1011", B: "11", C: "4", D: "13" },
    answer: "B",
    explanation: {
      summary: "Đoạn code chuyển đổi một **xâu nhị phân** sang **số nguyên** theo sơ đồ Horner hệ 2: mỗi lần đọc thêm 1 ký tự bit, dịch trái giá trị tích lũy 1 bit (`v << 1`, tức nhân 2) rồi ghép bit mới `(*s - '0')` vào vị trí bit 0 bằng phép `|`.",
      steps: [
        "**Dòng 1–2:** Con trỏ `s` trỏ tới đầu xâu `\"1011\"` (kết thúc bằng ký tự rỗng `'\\0'`), biến tích lũy `v = 0`.",
        "**Dòng 3 – Vòng 1 (`*s = '1'`):** `*s - '0' = 1`. `v = (0 << 1) | 1 = 0 | 1 = 1` (`1₂`).",
        "**Dòng 3 – Vòng 2 (`*s = '0'`):** `*s - '0' = 0`. `v = (1 << 1) | 0 = 2 | 0 = 2` (`10₂`).",
        "**Dòng 3 – Vòng 3 (`*s = '1'`):** `*s - '0' = 1`. `v = (2 << 1) | 1 = 4 | 1 = 5` (`101₂`).",
        "**Dòng 3 – Vòng 4 (`*s = '1'`):** `*s - '0' = 1`. `v = (5 << 1) | 1 = 10 | 1 = 11` (`1011₂`). Sang vòng kế tiếp `*s == '\\0'` (`0`) nên dừng vòng lặp.",
        "**Dòng 4 (In kết quả):** In `v` ở hệ thập phân → kết quả **`11`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Quá trình tích lũy v khi duyệt từng ký tự của xâu \"1011\"",
        headers: ["Vòng", "Ký tự *s", "Bit (*s - '0')", "v << 1", "v mới (nhị phân)", "v mới (hệ 10)"],
        rows: [
          ["1", "'1'", "1", "0", "1₂", "1"],
          ["2", "'0'", "0", "2", "10₂", "2"],
          ["3", "'1'", "1", "4", "101₂", "5"],
          ["4", "'1'", "1", "10", "1011₂", "11"],
          ["Dừng", "'\\0'", "—", "—", "—", "In ra: 11"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng chương trình in lại xâu nhị phân `\"1011\"`, thực chất `v` là `int` nên `cout << v` luôn in ở hệ thập phân (`11`).",
        C: "Sai vì tưởng vòng lặp chỉ đếm độ dài xâu (`4` ký tự).",
        D: "Sai vì đọc ngược thứ tự bit từ phải sang trái thành `1101₂ = 8 + 4 + 1 = 13`."
      },
      note: "Phép `(v << 1) | bit` hoàn toàn tương đương `v * 2 + bit` khi `bit` chỉ nhận giá trị `0` hoặc `1`. Cách viết này hay được dùng để nạp từng bit nối tiếp vào thanh ghi dịch (shift register).",
      trap: "Đọc nhầm trọng số các bit theo chiều ngược thành `1101₂ = 13`, hoặc tưởng `cout << v` in ra `1011`.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q21", part: 6, num: 21, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `unsigned x = 0x1A, r = 0;
for (int i = 0; i < 8; i++) {
  r = (r << 1) | (x & 1);
  x >>= 1;
}
cout << r;`,
    options: { A: "88", B: "26", C: "161", D: "44" },
    answer: "A",
    explanation: {
      summary: "Vòng lặp 8 lần lấy từng bit thấp nhất của `x` (`x & 1`) rồi đẩy dần vào bên phải của `r` (`r = (r << 1) | ...`), tạo ra số có **8 bit bị đảo ngược hoàn toàn (bit reversal)** so với `x`.",
      steps: [
        "**Dòng 1:** Đổi `x = 0x1A` sang nhị phân 8 bit: `1 = 0001₂`, `A = 10 = 1010₂` → `x = 0001 1010₂` (26 thập phân); khởi tạo `r = 0`.",
        "**Dòng 2–5 (Cơ chế đảo 8 bit):** Ở mỗi vòng từ `i = 0` đến `i = 7`, bit thấp nhất của `x` được ghép vào cuối `r`, đồng thời dịch `x` sang phải 1 bit. Thứ tự 8 bit của `x` từ bit 0 lên bit 7 là `0, 1, 0, 1, 1, 0, 0, 0`.",
        "**Dòng 2–5 (Sau đủ 8 vòng):** `r` nhận đúng dãy bit ngược `0101 1000₂ = 0x58`. Lưu ý 3 vòng cuối (`i = 5, 6, 7`) tuy `x` đã về `0` nhưng `r` vẫn tiếp tục dịch trái thêm 3 lần (`11 → 22 → 44 → 88`).",
        "**Dòng 6 (In kết quả):** Đổi `0x58` sang hệ 10: `5 × 16 + 8 = 80 + 8 = 88` → kết quả **`88`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Diễn biến 8 vòng đảo bit với x = 0x1A = 0001 1010₂",
        headers: ["i", "x & 1 (bit lấy ra)", "r sau (r << 1) | bit (nhị phân)", "r (hệ 10)", "x sau x >>= 1"],
        rows: [
          ["0", "0", "0₂", "0", "0000 1101₂ (13)"],
          ["1", "1", "01₂", "1", "0000 0110₂ (6)"],
          ["2", "0", "010₂", "2", "0000 0011₂ (3)"],
          ["3", "1", "0101₂", "5", "0000 0001₂ (1)"],
          ["4", "1", "01011₂", "11", "0"],
          ["5", "0", "010110₂", "22", "0"],
          ["6", "0", "0101100₂", "44", "0"],
          ["7", "0", "01011000₂ (0x58)", "88", "0"]
        ]
      },
      distractors: {
        B: "Sai vì `26` chính là giá trị ban đầu của `0x1A` (chưa đảo bit).",
        C: "Sai vì nhầm đảo bit thành đảo 2 chữ số hex `0x1A → 0xA1 = 10 × 16 + 1 = 161` (sai, mỗi chữ số 4 bit cũng bị đảo bên trong: `1 = 0001₂ ↔ 8 = 1000₂`, `A = 1010₂ ↔ 5 = 0101₂` nên `0x1A ↔ 0x58`).",
        D: "Sai vì chỉ lặp 7 lần thay vì 8 lần (dừng ở `i = 6` với `r = 44`), hoặc đếm thiếu 1 số `0` ở đầu của `0001 1010₂`."
      },
      note: "Mẹo nhẩm nhanh đảo 8 bit theo hệ 16: hoán đổi vị trí 2 chữ số hex **và** đảo 4 bit từng chữ số (`0x1 = 0001₂ ↔ 0x8 = 1000₂`, `0xA = 1010₂ ↔ 0x5 = 0101₂`), nên `0x1A` đảo 8 bit ra ngay `0x58 = 88`.",
      trap: "Đảo nhầm 2 chữ số hex thành `0xA1` (161), hoặc dừng sớm khi `x == 0` khiến thiếu 3 phép dịch trái cuối cùng.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q22", part: 6, num: 22, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `unsigned char x = 0x96;
unsigned char r = (x << 3) | (x >> 5);
cout << (int)r;`,
    options: { A: "1204", B: "176", C: "75", D: "180" },
    answer: "D",
    explanation: {
      summary: "Biểu thức `(x << 3) | (x >> 5)` thực hiện **xoay trái 3 bit (rotate left / ROL)** trên số 8 bit; khi gán vào `unsigned char r`, các bit vượt quá bit 7 sẽ tự động bị **cắt bỏ (truncate)** chỉ giữ lại đúng 8 bit thấp.",
      steps: [
        "**Dòng 1:** Đổi `x = 0x96` sang nhị phân 8 bit: `9 = 1001₂`, `6 = 0110₂` → `x = 1001 0110₂` (150 thập phân).",
        "**Dòng 2 – Tính `(x << 3) | (x >> 5)` trên `int`:** Do nâng kiểu lên `int`, `x << 3 = 0100 1011 0000₂ = 0x4B0` (`1200`), còn `x >> 5 = 0000 0100₂ = 0x04` (`4` — chính là 3 bit cao `100₂` của `x` được đưa xuống vị trí thấp nhất). Ghép OR: `0x4B0 | 0x04 = 0x4B4` (`1204`).",
        "**Dòng 2 – Gán vào `unsigned char r`:** Vì `r` chỉ rộng 8 bit, kết quả `0x4B4` bị cắt phần cao `0x400`, giữ lại đúng 8 bit thấp `0xB4 = 1011 0100₂` (3 bit cao `100` của `1001 0110₂` đã vòng xuống cuối, còn 5 bit `1 0110` trượt lên đầu).",
        "**Dòng 3 (In kết quả):** Đổi `0xB4` sang thập phân: `11 × 16 + 4 = 176 + 4 = 180` → kết quả **`180`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Các bước xoay trái 3 bit trên 8-bit x = 0x96 = 1001 0110₂",
        headers: ["Biểu thức", "Nhị phân (12 bit thấp)", "Hex", "Thập phân"],
        rows: [
          ["x", "0000 1001 0110₂", "0x096", "150"],
          ["x << 3 (trên int)", "0100 1011 0000₂", "0x4B0", "1200"],
          ["x >> 5", "0000 0000 0100₂", "0x004", "4"],
          ["(x << 3) | (x >> 5)", "0100 1011 0100₂", "0x4B4", "1204"],
          ["unsigned char r (cắt 8 bit)", "1011 0100₂", "0xB4", "180"]
        ]
      },
      distractors: {
        A: "Sai vì quên phép gán vào `unsigned char r` sẽ cắt bỏ các bit từ bit 8 trở lên, nên giữ nguyên giá trị `int` là `0x4B4 = 1204`.",
        B: "Sai vì chỉ giữ 8 bit thấp của `x << 3` (`0xB0 = 176`), quên cộng phần `x >> 5` (`0x04 = 4`) sau phép `|`.",
        C: "Sai vì dịch sai số bit (ví dụ lấy `0x4B = 75`, tức dịch phải 1 bit của `x` hoặc cắt nhầm 4 bit thấp của `0x4B4`)."
      },
      note: "Nếu không gán qua biến `unsigned char r` mà in trực tiếp `cout << ((x << 3) | (x >> 5));`, kết quả sẽ là `1204`! Muốn an toàn trong mọi biểu thức xoay 8 bit, nên viết `((x << k) | (x >> (8 - k))) & 0xFF`.",
      trap: "Quên phép gán vào `unsigned char` cắt còn 8 bit nên chọn nhầm `1204`.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q23", part: 6, num: 23, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `enum { READ = 1, WRITE = 2, EXEC = 4 };
int p = READ | EXEC;
cout << (p & WRITE ? 'W' : '-') << (p & EXEC ? 'X' : '-') << p;`,
    options: { A: "-X7", B: "-X4", C: "WX5", D: "-X5" },
    answer: "D",
    explanation: {
      summary: "Đây là mẫu quản lý **cờ bit (bit flags)** cực kỳ phổ biến (giống quyền tập tin `rwx` trên Linux): mỗi quyền ứng với một lũy thừa của 2 (1 bit riêng biệt), dùng `|` để gộp quyền và `&` để kiểm tra quyền.",
      steps: [
        "**Dòng 1:** Định nghĩa 3 cờ độc lập: `READ = 1` (`001₂`, bit 0), `WRITE = 2` (`010₂`, bit 1), `EXEC = 4` (`100₂`, bit 2).",
        "**Dòng 2:** Gộp quyền `READ` và `EXEC` bằng phép OR: `p = 1 | 4 = 001₂ | 100₂ = 101₂ = 5`.",
        "**Dòng 3 – Kiểm tra `WRITE` (`p & WRITE ? 'W' : '-'`):** `5 & 2 = 101₂ & 010₂ = 0` (`false`) → in **`'-'`**.",
        "**Dòng 3 – Kiểm tra `EXEC` (`p & EXEC ? 'X' : '-'`):** `5 & 4 = 101₂ & 100₂ = 4` (khác `0`, tức `true`) → in **`'X'`**.",
        "**Dòng 3 – In `p`:** In số `5` liền ngay sau → kết quả **`-X5`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Kiểm tra từng cờ quyền với p = READ | EXEC = 5 (101₂)",
        headers: ["Biểu thức", "Nhị phân", "Giá trị số", "Đúng/Sai", "Ký tự / Số in"],
        rows: [
          ["p = READ | EXEC", "001₂ | 100₂ = 101₂", "5", "—", "(gán p = 5)"],
          ["p & WRITE", "101₂ & 010₂ = 000₂", "0", "false", "'-'"],
          ["p & EXEC", "101₂ & 100₂ = 100₂", "4", "true", "'X'"],
          ["p", "101₂", "5", "—", "'5'"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `p = 7` (`1 + 2 + 4`, có cả 3 quyền), quên rằng dòng 2 chỉ gộp `READ | EXEC` không có `WRITE`.",
        B: "Sai vì tưởng `p = 4` (chỉ có `EXEC`), quên cộng thêm `READ = 1`.",
        C: "Sai vì kiểm tra nhầm `p & WRITE` là đúng (`'W'`), có thể nhầm `5` có bit 1 bật hoặc nhầm `READ` với `WRITE`."
      },
      note: "Chú ý độ ưu tiên trong toán tử ba ngôi `?:`: toán tử `&` ưu tiên cao hơn `?:`, nên `p & WRITE ? 'W' : '-'` được hiểu đúng là `(p & WRITE) ? 'W' : '-'`. Nếu muốn bật thêm quyền `WRITE`, viết `p |= WRITE;`; muốn gỡ quyền `EXEC`, viết `p &= ~EXEC;`.",
      trap: "Nhầm giá trị của `READ | EXEC` (`1 | 4 = 5`) với `7` hoặc kiểm tra nhầm cờ `WRITE`.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q24", part: 6, num: 24, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << (1 << 3) << " " << 1 << 3;`,
    options: { A: "83 13", B: "8 8", C: "8 13", D: "13 8" },
    answer: "C",
    explanation: {
      summary: "Toán tử `<<` có **tính kết hợp từ trái sang phải (left-to-right associativity)** và được **nạp chồng (overload)** cho `cout` làm toán tử xuất luồng. Khi không có ngoặc bao quanh `1 << 3`, biểu thức `cout << 1 << 3` là **hai phép in liên tiếp** (`1` rồi `3`), KHÔNG phải phép dịch bit!",
      steps: [
        "**Dòng 1 (Nhóm toán tử từ trái sang phải):** Biểu thức được trình biên dịch phân tích thành: `(((cout << (1 << 3)) << \" \") << 1) << 3`.",
        "**Bước 1 – `cout << (1 << 3)`:** Vì có dấu ngoặc đơn, `(1 << 3)` được tính như phép dịch bit trên `int`: `1 << 3 = 8`. Sau đó `cout << 8` in **`8`** và trả về lại đối tượng `cout`.",
        "**Bước 2 – `<< \" \"`:** In dấu cách **` `** và trả về `cout`.",
        "**Bước 3 – `<< 1` rồi `<< 3`:** Vì không có ngoặc bao quanh `1 << 3`, phép `cout << 1` thực hiện trước (in **`1`**, trả về `cout`), tiếp đó `cout << 3` thực hiện sau (in **`3`**).",
        "**Kết quả in ra:** Ghép toàn bộ chuỗi xuất ra màn hình → **`8 13`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Thứ tự thực thi từ trái sang phải của chuỗi toán tử <<",
        headers: ["Bước", "Phép toán", "Ý nghĩa của <<", "Xuất ra màn hình", "Chuỗi tích lũy"],
        rows: [
          ["1", "1 << 3 (trong ngoặc)", "Dịch trái bit (int)", "(giá trị 8)", ""],
          ["2", "cout << 8", "Xuất ra luồng cout", "8", "8"],
          ["3", "cout << \" \"", "Xuất ra luồng cout", "\" \"", "8 "],
          ["4", "cout << 1", "Xuất ra luồng cout", "1", "8 1"],
          ["5", "cout << 3", "Xuất ra luồng cout", "3", "8 13"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng in thêm chữ số `3` sau `8` (`83`), không khớp với cấu trúc biểu thức.",
        B: "Sai vì tưởng `1 << 3` ở phía sau cũng là phép dịch bit bằng `8`, quên rằng `<<` kết hợp từ trái sang phải nên `1` đã gắn với `cout <<` trước!",
        D: "Sai vì đảo ngược kết quả hai vế: tưởng có ngoặc in `13` còn không ngoặc in `8`."
      },
      note: "Quy tắc vàng khi in biểu thức dịch bit hoặc bitwise bằng `cout`: **LUÔN bọc ngoặc đơn** biểu thức dịch bit như `cout << (1 << 3);`, vì `cout << 1 << 3` sẽ in `13` chứ không dịch bit!",
      trap: "Tưởng `1 << 3` ở cuối dòng cũng tính dịch bit ra `8` và chọn nhầm `8 8`.",
      slideRef: "C2 – Vào/ra cout & toán tử << (tr. 12, 14)"
    }
  },
  {
    id: "P6-Q25", part: 6, num: 25, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `unsigned x = 0x12345678;
unsigned y = (x >> 24) | ((x >> 8) & 0xFF00) | ((x << 8) & 0xFF0000) | (x << 24);
cout << hex << y;`,
    options: { A: "56781234", B: "78563412", C: "87654321", D: "12345678" },
    answer: "B",
    explanation: {
      summary: "Biểu thức dài ở dòng 2 là công thức chuẩn để **đảo ngược thứ tự 4 BYTE (byte swap / chuyển đổi Little-Endian ↔ Big-Endian)** của một số nguyên không dấu 32 bit.",
      steps: [
        "**Dòng 1:** `x = 0x12345678` gồm 4 byte (mỗi byte = 8 bit = **2 chữ số hex**): byte 3 là `12`, byte 2 là `34`, byte 1 là `56`, byte 0 là `78`.",
        "**Dòng 2 – Tách và dời từng byte:**",
        "  • `x >> 24` dịch byte 3 (`12`) về vị trí byte 0 → `0x00000012`.",
        "  • `(x >> 8) & 0xFF00` dịch `0x12345678` thành `0x00123456` rồi lọc giữ byte 1 → `0x00003400`.",
        "  • `(x << 8) & 0xFF0000` dịch thành `0x34567800` rồi lọc giữ byte 2 → `0x00560000`.",
        "  • `x << 24` dịch byte 0 (`78`) lên vị trí byte 3 → `0x78000000`.",
        "**Dòng 2–3 (Gộp OR & In hex):** Gộp 4 thành phần: `0x78000000 | 0x00560000 | 0x00003400 | 0x00000012 = 0x78563412`. `cout << hex << y` in chữ thường → **`78563412`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Di chuyển 4 byte của x = 0x12345678 sang vị trí mới trong y",
        headers: ["Thành phần", "Byte mục tiêu", "Giá trị sau dịch", "Sau khi lọc mặt nạ (&)", "Vị trí byte mới"],
        rows: [
          ["x >> 24", "0x12 (byte 3)", "0x00000012", "0x00000012", "byte 0"],
          ["(x >> 8) & 0xFF00", "0x34 (byte 2)", "0x00123456", "0x00003400", "byte 1"],
          ["(x << 8) & 0xFF0000", "0x56 (byte 1)", "0x34567800", "0x00560000", "byte 2"],
          ["x << 24", "0x78 (byte 0)", "0x78000000", "0x78000000", "byte 3"],
          ["Tổng OR (y)", "Cả 4 byte", "—", "0x78563412", "In: 78563412"]
        ]
      },
      distractors: {
        A: "Sai vì đây là kết quả hoán đổi 2 nửa 16-bit (`(x >> 16) | (x << 16)` → `56781234`), không phải đảo từng byte 8-bit.",
        C: "Sai vì đảo ngược từng **chữ số hex** (nibble 4-bit) thành `87654321`, quên rằng dịch 8 bit và 24 bit thao tác trên từng **byte** (cặp 2 chữ số hex).",
        D: "Sai vì tưởng các phép dịch trái/phải triệt tiêu nhau giữ nguyên `12345678`."
      },
      note: "Công thức này chính là cách hàm `htonl()` / `ntohl()` (trong lập trình mạng) hoặc `__builtin_bswap32(x)` chuyển dữ liệu 32-bit giữa thứ tự byte máy tính (Little-Endian) và thứ tự byte mạng (Big-Endian).",
      trap: "Đảo ngược từng chữ số hex thành `87654321` thay vì đảo theo từng cặp 2 chữ số hex (mỗi byte = 8 bit = 2 chữ số hex).",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q26", part: 6, num: 26, hard: false,
    prompt: "Cho biết kết quả in ra (g++, int 32 bit):",
    code: `int a = -5;
cout << ((a >> 31) & 1) << " " << ((a ^ (a >> 31)) - (a >> 31));`,
    options: { A: "-1 5", B: "1 5", C: "0 5", D: "1 -5" },
    answer: "B",
    explanation: {
      summary: "Đoạn code dùng kỹ thuật **lập trình không rẽ nhánh (branchless)** với mặt nạ dấu `mask = a >> 31` (`-1` nếu `a < 0`, `0` nếu `a >= 0`) để trích xuất **bit dấu** và tính **trị tuyệt đối `|a|`** mà không cần lệnh `if`.",
      steps: [
        "**Dòng 1:** `int a = -5` (số âm, biểu diễn bù 2 32-bit là `0xFFFFFFFB`, bit 31 bằng `1`).",
        "**Tính `mask = a >> 31`:** Do dịch phải số học trên `int` 32 bit, bit dấu `1` được nhân bản ra toàn bộ 32 bit → `a >> 31 = 0xFFFFFFFF = -1`.",
        "**Dòng 2 – Vế trái (`(a >> 31) & 1`):** `(-1) & 1 = 0xFFFFFFFF & 0x00000001 = 1` (trích đúng bit dấu của `a`: `1` cho số âm, `0` cho số không âm).",
        "**Dòng 2 – Vế phải (`(a ^ (a >> 31)) - (a >> 31)`):** Thay `a >> 31 = -1`: ta có `a ^ (-1)` chính là đảo toàn bộ 32 bit `~a`. Do đó `(a ^ -1) - (-1) = (~a) + 1 = -a = -(-5) = 5` (theo đúng định nghĩa số bù 2!).",
        "**Dòng 2 (In kết quả):** In `1`, dấu cách `\" \"`, rồi `5` → kết quả **`1 5`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Tính từng bước với a = -5 (0xFFFFFFFB) và mask = a >> 31 = -1 (0xFFFFFFFF)",
        headers: ["Biểu thức", "Giá trị hex (32-bit)", "Giá trị thập phân", "Ý nghĩa"],
        rows: [
          ["a", "0xFFFFFFFB", "-5", "Số ban đầu"],
          ["a >> 31", "0xFFFFFFFF", "-1", "Mặt nạ toàn bit 1 (vì a < 0)"],
          ["(a >> 31) & 1", "0x00000001", "1", "Bit dấu (vế trái)"],
          ["a ^ (a >> 31)", "0x00000004", "4 (= ~a)", "Đảo tất cả các bit của a"],
          ["(a ^ -1) - (-1)", "0x00000005", "5 (= ~a + 1)", "Trị tuyệt đối |a| (vế phải)"]
        ]
      },
      distractors: {
        A: "Sai ở vế trái vì quên phép `& 1` (chỉ tính `a >> 31 = -1` mà không lọc bit 0 để ra `1`).",
        C: "Sai ở vế trái vì tưởng bit dấu của số âm là `0` (hoặc tưởng `a >> 31` là dịch logic ra `0` như số dương).",
        D: "Sai ở vế phải vì nghĩ `(a ^ -1) - (-1)` giữ nguyên `-5` (quên rằng XOR với `-1` là đảo bit `~a`, cộng thêm 1 cho ra `-a = +5`)."
      },
      note: "Thử kiểm tra lại công thức trị tuyệt đối khi `a >= 0` (ví dụ `a = 5`): khi đó `mask = a >> 31 = 0`, nên `(5 ^ 0) - 0 = 5`. Như vậy `(a ^ mask) - mask` luôn trả về `|a|` cho mọi `int` (trừ `INT_MIN` bị tràn).",
      trap: "Quên phép `& 1` ở vế trái nên chọn `-1 5`, hoặc nhầm `a ^ -1` không đảo bit.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q27", part: 6, num: 27, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `unsigned d = (2024 << 9) | (11 << 5) | 28;
cout << (d >> 9) << " " << ((d >> 5) & 0xF) << " " << (d & 0x1F);`,
    options: { A: "2024 11 28", B: "2024 11 12", C: "1012 11 28", D: "2024 27 28" },
    answer: "A",
    explanation: {
      summary: "Kỹ thuật **đóng gói trường bit (bit-field packing)** nén ngày, tháng, năm vào duy nhất một biến `unsigned` theo bố cục không chồng lấn: **ngày** chiếm 5 bit (bit 0..4, chứa 0..31), **tháng** chiếm 4 bit (bit 5..8, chứa 0..15), **năm** chiếm từ bit 9 trở lên.",
      steps: [
        "**Dòng 1 (Kiểm tra không chồng lấn bit):** `28 = 11100₂` nằm gọn trong 5 bit (0..4, vì `28 <= 31`); `11 = 1011₂` nằm gọn trong 4 bit (0..3, vì `11 <= 15`) nên `11 << 5` chiếm đúng bit 5..8; `2024 << 9` chiếm từ bit 9 trở lên. Do các vùng bit tách biệt hoàn toàn, phép `|` ghép chúng lại không làm nhiễu lẫn nhau.",
        "**Dòng 2 – Giải nén năm (`d >> 9`):** Dịch phải 9 bit bỏ đi 5 bit ngày và 4 bit tháng → thu lại đúng **`2024`**.",
        "**Dòng 2 – Giải nén tháng (`(d >> 5) & 0xF`):** Dịch phải 5 bit bỏ 5 bit ngày, rồi AND với mặt nạ 4 bit `0xF` (`1111₂`) để bỏ phần năm phía trên → thu lại đúng **`11`**.",
        "**Dòng 2 – Giải nén ngày (`d & 0x1F`):** AND với mặt nạ 5 bit `0x1F` (`11111₂`) để lấy đúng 5 bit thấp → thu lại đúng **`28`**.",
        "**Dòng 2 (In kết quả):** In 3 giá trị cách nhau bởi dấu cách → kết quả **`2024 11 28`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Bố trí trường bit và giải nén biến d = (2024 << 9) | (11 << 5) | 28",
        headers: ["Trường", "Giá trị gốc", "Vị trí bit", "Biểu thức giải nén", "Mặt nạ", "Kết quả"],
        rows: [
          ["Năm", "2024", "bit 9 trở lên", "d >> 9", "không cần", "2024"],
          ["Tháng (4 bit)", "11 (1011₂)", "bit 8..5", "(d >> 5) & 0xF", "0xF = 1111₂ (max 15)", "11"],
          ["Ngày (5 bit)", "28 (11100₂)", "bit 4..0", "d & 0x1F", "0x1F = 11111₂ (max 31)", "28"]
        ]
      },
      distractors: {
        B: "Sai ở ngày vì nhầm mặt nạ `0x1F` (5 bit = 31) thành `0xF` (4 bit = 15), khiến `28 & 15 = 12`.",
        C: "Sai ở năm vì tưởng dịch phải thừa 1 bit (`2024 / 2 = 1012`), trong khi đóng gói dịch trái 9 bit và giải nén cũng dịch phải đúng 9 bit.",
        D: "Sai ở tháng (`27 = 11 + 16`) vì nhầm mặt nạ tháng sang 5 bit và tưởng bit 9 từ năm tràn vào làm cộng thêm `16` (thực tế mặt nạ là `0xF` chỉ lấy 4 bit nên không bao giờ vượt quá 15)."
      },
      note: "Định dạng ngày DOS/FAT trên hệ điều hành thực tế dùng chính cấu trúc 16-bit này: 5 bit ngày (1–31), 4 bit tháng (1–12), 7 bit năm (tính từ 1980).",
      trap: "Nhầm độ rộng mặt nạ `0xF` (4 bit = 15) với `0x1F` (5 bit = 31).",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q28", part: 6, num: 28, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {4, 1, 2, 1, 2};
int r = 0;
for (int x : a) r ^= x;
cout << r;`,
    options: { A: "2", B: "10", C: "0", D: "4" },
    answer: "D",
    explanation: {
      summary: "Phép XOR (`^`) có 3 tính chất đại số quan trọng: **tự triệt tiêu (`x ^ x = 0`)**, **phần tử trung hòa (`x ^ 0 = x`)**, và **giao hoán / kết hợp**. Nhờ đó, XOR toàn bộ mảng sẽ tự động khử mọi cặp số xuất hiện chẵn lần, chỉ còn lại phần tử xuất hiện lẻ lần duy nhất.",
      steps: [
        "**Dòng 1–2:** Mảng `a` gồm `{4, 1, 2, 1, 2}` (trong đó `1` và `2` xuất hiện 2 lần, chỉ có `4` xuất hiện 1 lần); khởi tạo `r = 0`.",
        "**Dòng 3 (Tính trực tiếp hoặc nhóm cặp):** Do tính giao hoán và kết hợp của XOR: `r = 0 ^ 4 ^ 1 ^ 2 ^ 1 ^ 2 = 4 ^ (1 ^ 1) ^ (2 ^ 2) = 4 ^ 0 ^ 0 = 4`.",
        "**Dòng 4 (In kết quả):** In `r` → kết quả **`4`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Theo dõi giá trị r qua từng phần tử của mảng {4, 1, 2, 1, 2}",
        headers: ["Bước", "x", "Phép tính r ^= x", "Nhị phân", "r mới (hệ 10)"],
        rows: [
          ["Đầu", "—", "r = 0", "000₂", "0"],
          ["1", "4", "0 ^ 4", "000₂ ^ 100₂ = 100₂", "4"],
          ["2", "1", "4 ^ 1", "100₂ ^ 001₂ = 101₂", "5"],
          ["3", "2", "5 ^ 2", "101₂ ^ 010₂ = 111₂", "7"],
          ["4", "1", "7 ^ 1", "111₂ ^ 001₂ = 110₂", "6"],
          ["5", "2", "6 ^ 2", "110₂ ^ 010₂ = 100₂", "4"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `r` giữ lại phần tử cuối cùng của mảng (`2`).",
        B: "Sai vì nhầm toán tử `^=` thành cộng dồn `+=` (`4 + 1 + 2 + 1 + 2 = 10`).",
        C: "Sai vì tưởng XOR một dãy có nhiều phần tử lặp lại sẽ triệt tiêu hết về `0` (quên phần tử `4` chỉ xuất hiện 1 lần)."
      },
      note: "Đây là lời giải kinh điển độ phức tạp thời gian `O(n)`, bộ nhớ `O(1)` cho bài toán phỏng vấn nổi tiếng *Single Number* (tìm phần tử duy nhất xuất hiện 1 lần khi mọi phần tử khác xuất hiện đúng 2 lần).",
      trap: "Nhầm `r ^= x` với `r += x` (ra `10`), hoặc tính nhầm từng bước XOR mà không tận dụng tính chất `x ^ x = 0`.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q29", part: 6, num: 29, hard: false,
    prompt: "Cho biết kết quả in ra (g++):",
    code: `int a = -1, c = 0;
while (a && c < 40) { a >>= 1; c++; }
cout << c;`,
    options: { A: "1", B: "32", C: "40", D: "31" },
    answer: "C",
    explanation: {
      summary: "Với `int` có dấu trên `g++`, `-1` có toàn bộ 32 bit đều là `1` (`0xFFFFFFFF`). Khi **dịch phải số học (`a >>= 1`)**, bit dấu `1` liên tục được chèn vào bên trái nên **`(-1) >> 1` vẫn luôn bằng `-1` mãi mãi** — biến `a` không bao giờ về `0`!",
      steps: [
        "**Dòng 1:** Khởi tạo `a = -1` (`0xFFFFFFFF`, 32 bit toàn `1`) và bộ đếm `c = 0`.",
        "**Dòng 2 (Vòng 1):** Điều kiện `a && c < 40` là `(-1 != 0) && (0 < 40)` → đúng. Lệnh `a >>= 1` dịch phải số học: bỏ bit 0 là `1`, chèn bit dấu `1` ở bit 31 → `a` vẫn là `0xFFFFFFFF = -1`! Tăng `c` lên `1`.",
        "**Dòng 2 (Các vòng tiếp theo):** Vì `a` mãi mãi bằng `-1` (luôn khác `0`), điều kiện `a` luôn đúng. Vòng lặp chỉ dừng khi `c` tăng đủ đến `40`, làm `c < 40` trở thành sai.",
        "**Dòng 3 (In kết quả):** In `c` → kết quả **`40`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến vòng while với a = -1 (int có dấu, dịch phải số học)",
        headers: ["Vòng", "a trước (hex)", "a >>= 1 (hex)", "a sau (hệ 10)", "c sau c++", "Tiếp tục?"],
        rows: [
          ["1", "0xFFFFFFFF", "0xFFFFFFFF", "-1", "1", "a=-1, 1<40 → Có"],
          ["2", "0xFFFFFFFF", "0xFFFFFFFF", "-1", "2", "a=-1, 2<40 → Có"],
          ["...", "...", "...", "...", "...", "..."],
          ["32", "0xFFFFFFFF", "0xFFFFFFFF", "-1", "32", "a=-1, 32<40 → Có"],
          ["40", "0xFFFFFFFF", "0xFFFFFFFF", "-1", "40", "40<40 sai → Dừng"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `a >>= 1` giống `a /= 2` (`-1 / 2 == 0` do làm tròn về 0) nên vòng lặp chỉ chạy đúng 1 lần rồi dừng.",
        B: "Sai vì tưởng dịch phải chèn bit `0` (dịch logic như `unsigned a = -1`), nên sau 32 lần dịch toàn bộ 32 bit `1` bị đẩy hết ra ngoài và `a` về `0` tại `c = 32`.",
        D: "Sai vì tưởng chỉ dịch 31 bit giá trị (chừa bit dấu) rồi `a` về `0` tại `c = 31`."
      },
      note: "So sánh 3 trường hợp với `a = -1`: dùng `a /= 2` thì dừng ở `c = 1` (vì `-1 / 2 = 0`); dùng `unsigned a = -1` với `a >>= 1` thì dừng ở `c = 32`; dùng `int a = -1` với `a >>= 1` thì nếu không có điều kiện chặn `c < 40` sẽ **lặp vô hạn**!",
      trap: "Tưởng `(-1) >> 1` bằng `0` giống `-1 / 2`, hoặc tưởng dịch phải 32 lần sẽ đẩy hết bit `1` ra ngoài như `unsigned`.",
      source: "Liên hệ câu 38 đề 2024.1 (while (a) { a /= 2; ++count; })",
      slideRef: "C2 – Dịch bit số có dấu"
    }
  },
  {
    id: "P6-Q30", part: 6, num: 30, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << (char)('A' | ' ') << (char)('b' & '_');`,
    options: { A: "ab", B: "97 66", C: "aB", D: "Ab" },
    answer: "C",
    explanation: {
      summary: "Trong bảng mã **ASCII**, chữ in hoa (`'A'..'Z'`: `65..90`) và chữ in thường (`'a'..'z'`: `97..122`) chênh nhau đúng `32 = 0x20 = 2⁵` (tức **chỉ khác nhau duy nhất bit 5**). Do đó `| ' '` (bật bit 5) đổi hoa → thường, còn `& '_'` (tắt bit 5) đổi thường → hoa.",
      steps: [
        "**Dòng 1 – Vế trái (`(char)('A' | ' ')`):** Mã ASCII của `'A'` là `65` (`0100 0001₂`), còn dấu cách `' '` là `32` (`0010 0000₂`, chỉ bật bit 5). Thực hiện OR: `0100 0001₂ | 0010 0000₂ = 0110 0001₂ = 97`, chính là ký tự **`'a'`**.",
        "**Dòng 1 – Vế phải (`(char)('b' & '_')`):** Mã ASCII của `'b'` là `98` (`0110 0010₂`), còn dấu gạch dưới `'_'` là `95` (`0101 1111₂`, có bit 5 bằng `0` và các bit khác từ 0..6 đều bằng `1`). Thực hiện AND: `0110 0010₂ & 0101 1111₂ = 0100 0010₂ = 66`, chính là ký tự **`'B'`**.",
        "**Dòng 1 (In kết quả):** Nhờ ép kiểu `(char)`, `cout` in hai ký tự `'a'` và `'B'` liền nhau → kết quả **`aB`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Biến đổi bit 5 trong bảng mã ASCII",
        headers: ["Biểu thức", "Toán hạng 1 (ASCII)", "Toán hạng 2 (ASCII)", "Kết quả nhị phân", "Mã & Ký tự"],
        rows: [
          ["'A' | ' '", "'A' = 65 (0100 0001₂)", "' ' = 32 (0010 0000₂)", "0110 0001₂", "97 → 'a'"],
          ["'b' & '_'", "'b' = 98 (0110 0010₂)", "'_' = 95 (0101 1111₂)", "0100 0010₂", "66 → 'B'"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng cả hai phép toán đều chuyển về chữ thường (`ab`), quên rằng `& '_'` tắt bit 5 nên chuyển `'b'` thành chữ hoa `'B'`.",
        B: "Sai vì quên tác dụng của ép kiểu `(char)` (nếu không có `(char)`, kết quả phép bitwise có kiểu `int` do nâng kiểu mới in số nguyên `97` và `66`, và cũng không có dấu cách giữa chúng).",
        D: "Sai vì đảo ngược chiều tác dụng của `| ' '` và `& '_'`."
      },
      note: "Mẹo bổ sung: phép XOR `c ^ ' '` (tức `c ^ 0x20`) sẽ **đảo hoa ↔ thường** cho mọi chữ cái tiếng Anh! Tuy nhiên trong code thực tế nên dùng `tolower()` / `toupper()` của `<cctype>` để rõ nghĩa và an toàn hơn.",
      trap: "Quên giá trị ASCII của `' '` (`32 = 0x20`) và `'_'` (`95 = 0x5F`), hoặc nhầm rằng kết quả vẫn in ra số nguyên `97 66` dù đã ép `(char)`.",
      slideRef: "C2 – Mã ASCII & Phép toán bit"
    }
  },
  {
    id: "P6-Q31", part: 6, num: 31, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int c = 0, s = 0;
for (int m = 0; m < (1 << 3); m++)
  if ((m & 1) + ((m >> 1) & 1) + ((m >> 2) & 1) == 2) { c++; s += m; }
cout << c << " " << s;`,
    options: { A: "2 9", B: "3 14", C: "3 7", D: "4 14" },
    answer: "B",
    explanation: {
      summary: "Vòng lặp duyệt tất cả các số `m` từ `0` đến `(1 << 3) - 1 = 7` (toàn bộ `2³ = 8` mặt nạ 3 bit), đếm số lượng `c` và tính tổng `s` của các số có **đúng 2 bit bằng `1`**.",
      steps: [
        "**Dòng 1–2:** Khởi tạo `c = 0, s = 0`. Giới hạn vòng `for` là `1 << 3 = 8`, nên `m` chạy qua 8 giá trị `0, 1, 2, 3, 4, 5, 6, 7`.",
        "**Dòng 3 (Ý nghĩa điều kiện `if`):** `m & 1` là bit 0, `(m >> 1) & 1` là bit 1, `(m >> 2) & 1` là bit 2. Tổng 3 số hạng này chính là **số lượng bit `1`** trong 3 bit của `m`. Điều kiện `== 2` chọn đúng các số có 2 bit `1`.",
        "**Dòng 3 (Lọc các giá trị thỏa mãn):** Trong 8 số từ `000₂` đến `111₂`, chỉ có đúng 3 số chứa 2 bit `1`: `m = 3` (`011₂`), `m = 5` (`101₂`), và `m = 6` (`110₂`). Khi đó `c = 3` và `s = 3 + 5 + 6 = 14`.",
        "**Dòng 4 (In kết quả):** In `c`, dấu cách `\" \"`, rồi `s` → kết quả **`3 14`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Duyệt toàn bộ 8 mặt nạ 3 bit từ m = 0 đến m = 7",
        headers: ["m", "m (3 bit)", "Tổng số bit 1", "Thỏa == 2?", "c", "s"],
        rows: [
          ["0", "000₂", "0", "Không", "0", "0"],
          ["1", "001₂", "1", "Không", "0", "0"],
          ["2", "010₂", "1", "Không", "0", "0"],
          ["3", "011₂", "2", "Có", "1", "3"],
          ["4", "100₂", "1", "Không", "1", "3"],
          ["5", "101₂", "2", "Có", "2", "8"],
          ["6", "110₂", "2", "Có", "3", "14"],
          ["7", "111₂", "3", "Không", "3", "14"]
        ]
      },
      distractors: {
        A: "Sai vì bỏ sót một số có 2 bit `1` (ví dụ bỏ sót `m = 5` nên `c = 2`, `s = 3 + 6 = 9`).",
        C: "Sai vì cộng nhầm tổng các số `3 + 5 + 6 = 14` thành `7` (có thể lấy `3 | 5 | 6 = 7` thay vì phép cộng `s += m`).",
        D: "Sai vì đếm nhầm cả `m = 7` (`111₂`, có 3 bit `1`) vào `c` (thành `4`), nhưng lại không cộng `7` vào `s`."
      },
      note: "Số lượng mặt nạ `n` bit có đúng `k` bit `1` luôn bằng tổ hợp `C(n, k)`. Ở đây `C(3, 2) = 3` — một cách kiểm tra nhanh cực tiện khi làm trắc nghiệm!",
      trap: "Nhầm `1 << 3` là `6` (chỉ duyệt đến `5` nên bỏ sót `m = 6`), hoặc đếm nhầm cả `m = 7` (`>= 2` thay vì `== 2`).",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q32", part: 6, num: 32, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << (1 << 2 + 1) << " " << ((1 << 2) + 1);`,
    options: { A: "8 5", B: "8 8", C: "5 5", D: "5 8" },
    answer: "A",
    explanation: {
      summary: "Toán tử số học cộng/trừ (`+`, `-`) có **độ ưu tiên CAO HƠN** toán tử dịch bit (`<<`, `>>`), nên `1 << 2 + 1` được tính phép cộng trước thành `1 << (2 + 1)` chứ KHÔNG phải `(1 << 2) + 1`.",
      steps: [
        "**Dòng 1 – Vế trái (`1 << 2 + 1`):** Vì `+` ưu tiên cao hơn `<<`, biểu thức được nhóm thành `1 << (2 + 1)`. Tính `2 + 1 = 3` trước, sau đó dịch bit `1 << 3 = 2³ = 8`.",
        "**Dòng 1 – Vế phải (`(1 << 2) + 1`):** Dấu ngoặc đơn ép thực hiện phép dịch bit trước: `1 << 2 = 2² = 4`, sau đó cộng thêm `1` → `4 + 1 = 5`.",
        "**Dòng 1 (In kết quả):** In `8`, dấu cách `\" \"`, rồi `5` → kết quả **`8 5`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "So sánh thứ tự tính khi thiếu ngoặc và khi có ngoặc giữa << và +",
        headers: ["Biểu thức", "Nhóm theo độ ưu tiên", "Bước 1", "Bước 2", "Kết quả"],
        rows: [
          ["1 << 2 + 1", "1 << (2 + 1)", "2 + 1 = 3", "1 << 3 = 8", "8"],
          ["(1 << 2) + 1", "(1 << 2) + 1", "1 << 2 = 4", "4 + 1 = 5", "5"]
        ]
      },
      distractors: {
        B: "Sai vì tưởng cả hai đều ra `8`, quên rằng vế phải đã có ngoặc `(1 << 2)` ép tính thành `4` trước khi cộng `1`.",
        C: "Sai vì tưởng `<<` giống phép nhân (`*`) nên ưu tiên cao hơn `+`, dẫn đến tính `1 << 2 + 1` thành `(1 << 2) + 1 = 5`.",
        D: "Sai vì đảo ngược kết quả của hai vế."
      },
      note: "Rất nhiều lập trình viên hay nghĩ `<<` tương đương phép nhân lũy thừa của 2 nên tưởng nó cùng độ ưu tiên với `*`. Thực tế trong C/C++, thứ tự là `* / %` > `+ -` > `<< >>`! Do đó muốn viết `2 * x + 1` bằng dịch bit bắt buộc phải ghi `(x << 1) + 1`.",
      trap: "Viết `x << 1 + 1` với ý \"nhân 2 rồi cộng 1\", nhưng trình biên dịch lại tính thành `x << (1 + 1) = x << 2` (nhân 4)!",
      slideRef: "C2 – Bảng độ ưu tiên toán tử (tr. 14)"
    }
  },
  {
    id: "P6-Q33", part: 6, num: 33, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << (-7 & 3) << " " << (-7 % 4);`,
    options: { A: "-3 -3", B: "1 -3", C: "1 1", D: "3 -3" },
    answer: "B",
    explanation: {
      summary: "Với số **ÂM**, phép lọc bit `x & (2^k - 1)` luôn trả về số dư **không âm** trong `[0, 2^k - 1]` (modulo toán học trên biểu diễn bù 2), còn toán tử `%` trong C/C++ trả về số dư **mang dấu của số bị chia** (tức là số âm)!",
      steps: [
        "**Dòng 1 – Biểu diễn `-7` ở bù 2:** Ta có `+7 = 0000...0111₂` → đảo bit `~7 = 1111...1000₂` → cộng 1 được `-7 = 1111...1001₂` (`0xFFFFFFF9`).",
        "**Dòng 1 – Vế trái (`-7 & 3`):** Số `3 = 0000...0011₂` xóa sạch toàn bộ 30 bit cao (kể cả bit dấu!), chỉ giữ 2 bit thấp nhất của `-7`: `...1001₂ & ...0011₂ = 0001₂ = 1` (khớp modulo toán học: `-7 = 4 × (-2) + 1`).",
        "**Dòng 1 – Vế phải (`-7 % 4`):** Trong C++11+, `(a / b) * b + (a % b) == a` với phép chia làm tròn về `0`. Ta có `-7 / 4 = -1`, suy ra `-7 % 4 = -7 - 4 × (-1) = -3`.",
        "**Dòng 1 (In kết quả):** In `1`, dấu cách `\" \"`, rồi `-3` → kết quả **`1 -3`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "So sánh -7 & 3 và -7 % 4 với số âm",
        headers: ["Biểu thức", "Cơ chế tính", "Bước trung gian", "Kết quả"],
        rows: [
          ["-7 & 3", "Bitwise AND (bù 2)", "0xFFFFFFF9 & 0x00000003 = 0x00000001", "1"],
          ["-7 % 4", "Số dư C++ (cùng dấu số bị chia)", "-7 = 4 × (-1) + (-3)", "-3"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `x & 3` luôn tương đương `x % 4` cho mọi số nguyên nên cho cả hai bằng `-3`.",
        C: "Sai vì tưởng `-7 % 4` trong C++ trả về số dư dương `1` giống toán học hoặc Python (`-7 % 4 == 1`).",
        D: "Sai ở vế trái vì tính nhầm `7 & 3 = 3` (lấy 2 bit thấp của `+7 = 0111₂` mà quên đổi `-7` sang mã bù 2 là `...1001₂`)."
      },
      note: "Công thức tối ưu hóa thay `x % 4` bằng `x & 3` chỉ đúng khi `x >= 0` (hoặc `x` kiểu `unsigned`). Ngược lại, khi làm mảng vòng (circular buffer) cần chỉ số luôn nằm trong `0..3` kể cả khi giảm quá 0, `x & 3` lại cực kỳ hữu ích!",
      trap: "Tưởng `x & 3` luôn bằng `x % 4` khi `x < 0`, hoặc lấy nhầm 2 bit thấp của `+7` (`11₂ = 3`) thay vì `-7` (`01₂ = 1`).",
      slideRef: "C2 – Toán tử % và &"
    }
  },
  {
    id: "P6-Q34", part: 6, num: 34, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char x = -3;
for (int i = 7; i >= 0; i--) cout << ((x >> i) & 1);`,
    options: { A: "10000011", B: "11111101", C: "11111100", D: "00000011" },
    answer: "B",
    explanation: {
      summary: "Máy tính biểu diễn số nguyên âm theo **mã bù 2 (two's complement)**: đảo toàn bộ các bit của giá trị dương rồi cộng thêm `1`. Vòng lặp duyệt `i` từ `7` xuống `0` in ra đúng 8 bit đó từ trái sang phải (MSB → LSB).",
      steps: [
        "**Dòng 1 (Đổi `-3` sang bù 2 8-bit):**",
        "  • Bước 1 – Biểu diễn `+3` trên 8 bit: `0000 0011₂`.",
        "  • Bước 2 – Đảo tất cả 8 bit (bù 1, `~3`): `1111 1100₂`.",
        "  • Bước 3 – Cộng thêm `1` (bù 2): `1111 1100₂ + 1 = 1111 1101₂` (`0xFD`).",
        "**Dòng 2:** Khi `x` tham gia phép dịch `x >> i`, `char x = -3` được nâng kiểu lên `int` (`0xFFFFFFFD`, mở rộng dấu bằng các bit `1` ở bên trái), nhưng 8 bit thấp (bit 7..0) vẫn y nguyên là `1111 1101₂`. Vòng `for` lấy lần lượt `(x >> i) & 1` từ `i = 7` xuống `i = 0`.",
        "**Kết quả in ra:** Chuỗi 8 bit **`11111101`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Các bước lập mã bù 2 cho -3 và 8 bit được in ra",
        headers: ["Bước / Vị trí", "Bit 7..4", "Bit 3..0", "Giá trị / Ý nghĩa"],
        rows: [
          ["+3 (8-bit)", "0000", "0011", "+3 (0x03)"],
          ["Đảo bit (~3)", "1111", "1100", "Bù 1 (= -4)"],
          ["Cộng 1 (-3)", "1111", "1101", "Bù 2 (= -3, 0xFD)"],
          ["In i = 7 → 0", "1111", "1101", "Chuỗi: 11111101"]
        ]
      },
      distractors: {
        A: "Sai vì đây là biểu diễn **dấu – độ lớn (sign-magnitude)**: đặt bit dấu `1` ở đầu và giữ nguyên `3 = 0000011₂`; CPU hiện đại KHÔNG dùng kiểu này cho số nguyên `char`/`int`.",
        C: "Sai vì dừng lại ở **mã bù 1** (`~3 = 1111 1100₂`, thực tế là `-4`), quên bước cộng thêm `1`.",
        D: "Sai vì đây là biểu diễn nhị phân của số dương `+3`, quên dấu âm."
      },
      note: "Cách kiểm tra ngược mã bù 2 nhanh: bit cao nhất có trọng số âm `-128` (`-2⁷`). Với `1111 1101₂`: chỉ thiếu bit 1 (giá trị `2`) so với `1111 1111₂` (`-1`), nên giá trị bằng `-1 - 2 = -3`!",
      trap: "Chọn nhầm `10000011` (dấu – độ lớn) hoặc `11111100` (quên cộng 1 trong quy tắc bù 2).",
      slideRef: "C1 (tr. 4) & C2 (tr. 9)"
    }
  },
  {
    id: "P6-Q35", part: 6, num: 35, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 0x50;
bool b4 = x & (1 << 4), b5 = x & (1 << 5), b6 = x & (1 << 6);
cout << b4 << b5 << b6;`,
    options: { A: "101", B: "011", C: "110", D: "010" },
    answer: "A",
    explanation: {
      summary: "Biểu thức `x & (1 << k)` kiểm tra trạng thái **bit thứ `k`** (đánh số từ 0). Khi gán kết quả số nguyên vào biến kiểu **`bool`**, mọi giá trị khác `0` tự động chuyển thành `true` (in ra `1`), còn `0` thành `false` (in ra `0`).",
      steps: [
        "**Dòng 1:** Đổi `x = 0x50` sang nhị phân 8 bit: `5 = 0101₂`, `0 = 0000₂` → `x = 0101 0000₂` (80 thập phân). Đọc từ phải sang trái (bit 0 → bit 7): các bit 0..3 đều là `0`, **bit 4 = `1`**, **bit 5 = `0`**, **bit 6 = `1`**, bit 7 = `0`.",
        "**Dòng 2 – `b4 = x & (1 << 4)`:** `1 << 4 = 0x10 = 0001 0000₂`. Ta có `0x50 & 0x10 = 0x10` (`16 ≠ 0`) → chuyển sang `bool` là `true` (`1`).",
        "**Dòng 2 – `b5 = x & (1 << 5)`:** `1 << 5 = 0x20 = 0010 0000₂`. Ta có `0x50 & 0x20 = 0` → chuyển sang `bool` là `false` (`0`).",
        "**Dòng 2 – `b6 = x & (1 << 6)`:** `1 << 6 = 0x40 = 0100 0000₂`. Ta có `0x50 & 0x40 = 0x40` (`64 ≠ 0`) → chuyển sang `bool` là `true` (`1`).",
        "**Dòng 3 (In kết quả):** In lần lượt `b4`, `b5`, `b6` liền nhau → kết quả **`101`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Kiểm tra các bit 4, 5, 6 của x = 0x50 = 0101 0000₂",
        headers: ["Biến", "Mặt nạ (1 << k)", "x & mặt nạ", "Giá trị bool", "In ra"],
        rows: [
          ["b4", "0001 0000₂ (0x10)", "0x10 (16 ≠ 0)", "true", "1"],
          ["b5", "0010 0000₂ (0x20)", "0x00 (0)", "false", "0"],
          ["b6", "0100 0000₂ (0x40)", "0x40 (64 ≠ 0)", "true", "1"]
        ]
      },
      distractors: {
        B: "Sai vì đổi nhầm `0x5` thành `0110₂` (thực ra là `6`, không phải `5 = 0101₂`), hoặc nhầm vị trí bit 4, 5, 6.",
        C: "Sai vì đổi nhầm `0x50` thành số thập phân `50 = 0011 0010₂` (bit 4 = `1`, bit 5 = `1`, bit 6 = `0` → `110`)! Đây là bẫy rất tinh tế.",
        D: "Sai vì đánh số thứ tự bit từ `1` thay vì từ `0`, hoặc đảo ngược bit 0 và bit 1."
      },
      note: "Nếu không lưu vào `bool` mà in thẳng `cout << (x & (1 << 4))`, chương trình sẽ in `16` chứ không phải `1`. Để trích ra đúng giá trị `0` hoặc `1` dưới dạng `int`, hãy dùng `(x >> k) & 1`.",
      trap: "Đọc nhầm `0x50` thành số thập phân `50` (`0011 0010₂`) khiến ra `110`, hoặc đánh số bit bắt đầu từ 1.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q36", part: 6, num: 36, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `unsigned a = 3, b = 5;
cout << (a - b > 0) << " " << (int)(a - b);`,
    options: { A: "1 -2", B: "0 4294967294", C: "1 4294967294", D: "0 -2" },
    answer: "A",
    explanation: {
      summary: "Phép toán số học giữa hai số `unsigned` luôn cho kết quả kiểu **`unsigned`** và thực hiện theo **số học modulo `2³²` (wrap-around)** — không bao giờ ra số âm, mà quay vòng thành một số dương rất lớn.",
      steps: [
        "**Dòng 1:** Khai báo `unsigned a = 3, b = 5` (32 bit không dấu).",
        "**Dòng 2 – Tính `a - b`:** `3u - 5u` bị mượn vòng modulo `2³²`: `2³² - 2 = 4294967294u` (mẫu bit 32-bit là `0xFFFFFFFE`).",
        "**Dòng 2 – Vế trái (`a - b > 0`):** So sánh không dấu `4294967294u > 0u` là **`true`** → `cout` in ra **`1`**.",
        "**Dòng 2 – Vế phải (`(int)(a - b)`):** Ép kiểu `0xFFFFFFFE` sang `int` có dấu 32-bit. Theo mã bù 2, `~0xFFFFFFFE + 1 = 0x00000001 + 1 = 2`, bit dấu bằng `1` → giá trị **`-2`**.",
        "**Dòng 2 (In kết quả):** In `1`, dấu cách `\" \"`, rồi `-2` → kết quả **`1 -2`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Diễn biến mẫu bit và kiểu dữ liệu của a - b với a = 3u, b = 5u",
        headers: ["Biểu thức", "Kiểu dữ liệu", "Mẫu bit 32-bit", "Giá trị diễn giải", "In ra"],
        rows: [
          ["a - b", "unsigned int", "0xFFFFFFFE", "4294967294 (2³² - 2)", "—"],
          ["a - b > 0", "bool", "—", "4294967294u > 0u → true", "1"],
          ["(int)(a - b)", "int (bù 2)", "0xFFFFFFFE", "-2", "-2"]
        ]
      },
      distractors: {
        B: "Sai hoàn toàn ngược cả hai vế: nghĩ `a - b > 0` sai (`0`) nhưng lại nghĩ `(int)(a - b)` in ra `4294967294`.",
        C: "Sai ở vế phải vì quên phép ép kiểu `(int)` phía trước: chỉ khi KHÔNG ép `(int)` thì `cout << (a - b)` mới in `4294967294`.",
        D: "Sai ở vế trái vì tính `3 - 5 = -2 < 0` theo số học có dấu thông thường, quên rằng `a` và `b` có kiểu `unsigned`."
      },
      note: "Cùng lý do này, vòng lặp đếm ngược `for (unsigned i = n - 1; i >= 0; i--)` là lỗi kinh điển gây **lặp vô hạn**, vì khi `i = 0`, `i--` quay vòng thành `4294967295u >= 0`!",
      trap: "Tưởng `3 - 5` ra `-2 < 0` ngay cả với `unsigned` (chọn nhầm `0 -2`), hoặc quên tác dụng của ép kiểu `(int)` ở vế phải.",
      slideRef: "C2 – Kiểu unsigned (tr. 9)"
    }
  },
  {
    id: "P6-Q37", part: 6, num: 37, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << (2 ^ 3) << " " << pow(2, 3);`,
    options: { A: "6 8", B: "5 8", C: "1 8", D: "8 8" },
    answer: "C",
    explanation: {
      summary: "Trong C/C++, ký hiệu **`^`** là toán tử **bitwise XOR** (loại trừ từng bit), **KHÔNG PHẢI phép tính lũy thừa** (khác với ký hiệu toán học hay MATLAB/Excel)! Để tính lũy thừa phải dùng hàm `pow(a, b)` trong `<cmath>` (hoặc `1 << n` cho lũy thừa của 2).",
      steps: [
        "**Dòng 1 – Vế trái (`2 ^ 3`):** Đổi hai số sang nhị phân: `2 = 10₂`, `3 = 11₂`. Thực hiện XOR từng bit (hai bit giống nhau cho `0`, khác nhau cho `1`): `10₂ ^ 11₂ = 01₂ = 1`.",
        "**Dòng 1 – Vế phải (`pow(2, 3)`):** Hàm chuẩn tính lũy thừa `2³ = 8.0`; `cout` mặc định bỏ phần `.0` nên in ra **`8`**.",
        "**Dòng 1 (In kết quả):** In `1`, dấu cách `\" \"`, rồi `8` → kết quả **`1 8`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "So sánh 2 ^ 3 (bitwise XOR) và pow(2, 3) (lũy thừa)",
        headers: ["Biểu thức", "Ý nghĩa trong C++", "Phép tính chi tiết", "Kết quả in"],
        rows: [
          ["2 ^ 3", "Bitwise XOR", "10₂ ^ 11₂ = 01₂", "1"],
          ["pow(2, 3)", "Lũy thừa 2³", "2 × 2 × 2 = 8.0", "8"]
        ]
      },
      distractors: {
        A: "Sai vì nhầm `2 ^ 3` thành phép nhân `2 × 3 = 6`.",
        B: "Sai vì nhầm `2 ^ 3` thành phép cộng `2 + 3 = 5`.",
        D: "Sai vì hiểu nhầm `^` là toán tử lũy thừa (`2³ = 8`) như trong toán học phổ thông."
      },
      note: "C/C++ không có toán tử lũy thừa riêng. Với số nguyên `2^n`, dùng `1 << n` (hoặc `1ULL << n` khi `n >= 31`) vừa nhanh vừa chính xác hơn `pow(2, n)` (vốn tính trên số thực `double` có thể sai số làm tròn).",
      trap: "Đọc `2 ^ 3` theo thói quen toán học thành `2³ = 8` và chọn nhầm `8 8`.",
      slideRef: "C2 – Toán tử bit (tr. 14)"
    }
  },
  {
    id: "P6-Q38", part: 6, num: 38, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 12;
cout << (x & -x) << " " << (x & (x - 1));`,
    options: { A: "4 8", B: "8 4", C: "12 11", D: "4 11" },
    answer: "A",
    explanation: {
      summary: "Hai công thức bit kinh điển nhất trong cấu trúc dữ liệu (như Fenwick Tree / BIT): **`x & -x`** trích xuất giá trị của **bit `1` thấp nhất (lowbit)**, còn **`x & (x - 1)`** **xóa bit `1` thấp nhất** đó khỏi `x`.",
      steps: [
        "**Dòng 1:** `x = 12 = 8 + 4 = ...0000 1100₂` (bit `1` thấp nhất nằm ở vị trí bit 2, có trọng số `2² = 4`).",
        "**Dòng 2 – Vế trái (`x & -x`):** Tìm mã bù 2 của `-12`: đảo bit `~12 = ...1111 0011₂`, cộng 1 thu được `-12 = ...1111 0100₂`. Thực hiện AND: `...0000 1100₂ & ...1111 0100₂ = ...0000 0100₂ = 4`.",
        "**Dòng 2 – Vế phải (`x & (x - 1)`):** Ta có `x - 1 = 11 = ...0000 1011₂`. Thực hiện AND: `...0000 1100₂ & ...0000 1011₂ = ...0000 1000₂ = 8` (đúng bằng `12 - 4 = 8`).",
        "**Dòng 2 (In kết quả):** In `4`, dấu cách `\" \"`, rồi `8` → kết quả **`4 8`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "So sánh hai phép toán trên bit 1 thấp nhất với x = 12 (0000 1100₂)",
        headers: ["Biểu thức", "Toán hạng 1 (8 bit thấp)", "Toán hạng 2 (8 bit thấp)", "Kết quả nhị phân", "In ra"],
        rows: [
          ["x & -x", "0000 1100₂ (12)", "1111 0100₂ (-12)", "0000 0100₂", "4 (lowbit)"],
          ["x & (x - 1)", "0000 1100₂ (12)", "0000 1011₂ (11)", "0000 1000₂", "8 (x - lowbit)"]
        ]
      },
      distractors: {
        B: "Sai vì đảo ngược ý nghĩa giữa hai công thức: tưởng `x & -x` xóa bit 1 thấp nhất (`8`) và `x & (x - 1)` giữ bit 1 thấp nhất (`4`).",
        C: "Sai vì không thực hiện phép AND mà lấy nguyên `x = 12` và `x - 1 = 11`.",
        D: "Sai ở vế phải vì tính nhầm `12 & 11` thành `11` (quên rằng bit 2 của `11 = 1011₂` là `0` còn bit 1, 0 của `12 = 1100₂` là `0` nên chỉ còn bit 3 = `8`)."
      },
      note: "Luôn có liên hệ đẹp giữa hai công thức này: `(x & -x) + (x & (x - 1)) == x` (ở đây `4 + 8 == 12`), vì một công thức giữ đúng bit `1` thấp nhất còn công thức kia giữ tất cả các bit `1` còn lại!",
      trap: "Nhầm thứ tự giữa `x & -x` (lấy lowbit = `4`) và `x & (x - 1)` (bỏ lowbit = `8`), dẫn đến chọn `8 4`.",
      slideRef: "C2 – Phép toán bit"
    }
  },
  {
    id: "P6-Q39", part: 6, num: 39, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << (1u << 31) << " " << (int)(1u << 31);`,
    options: { A: "-2147483648 -2147483648", B: "2147483647 -2147483648", C: "2147483648 -2147483648", D: "2147483648 2147483648" },
    answer: "C",
    explanation: {
      summary: "Biểu thức `1u << 31` tạo mẫu bit `0x80000000` (duy nhất bit 31 bằng `1`). Ở kiểu **`unsigned int`**, mẫu bit này là **`+2³¹ = 2147483648`**; khi ép sang **`int` có dấu** (bù 2), bit 31 mang trọng số âm `-2³¹`, tức **`INT_MIN = -2147483648`**.",
      steps: [
        "**Dòng 1 – Vế trái (`1u << 31`):** Hậu tố `u` chỉ định hằng `1u` thuộc kiểu `unsigned int` (32 bit không dấu, miền giá trị `0 .. 4294967295`). Dịch trái 31 bit tạo `0x80000000u = 2³¹ = 2147483648` (hoàn toàn hợp lệ, không tràn số!).",
        "**Dòng 1 – Vế phải (`(int)(1u << 31)`):** Ép cùng mẫu bit `0x80000000` sang `int` có dấu 32 bit (miền `-2147483648 .. 2147483647`). Trong biểu diễn bù 2, `1000...0000₂` có bit dấu bằng `1` và 31 bit còn lại bằng `0` → chính là giá trị nhỏ nhất `INT_MIN = -2147483648`.",
        "**Dòng 1 (In kết quả):** In `2147483648`, dấu cách `\" \"`, rồi `-2147483648` → kết quả **`2147483648 -2147483648`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Cùng một mẫu bit 0x80000000 dưới hai góc nhìn unsigned int và int",
        headers: ["Biểu thức", "Kiểu dữ liệu", "Mẫu 32-bit", "Trọng số bit 31", "Giá trị in ra"],
        rows: [
          ["1u << 31", "unsigned int", "1000...0000₂ (0x80000000)", "+2³¹", "2147483648"],
          ["(int)(1u << 31)", "int (bù 2)", "1000...0000₂ (0x80000000)", "-2³¹", "-2147483648"]
        ]
      },
      distractors: {
        A: "Sai ở vế trái vì bỏ qua hậu tố `u`, tưởng `1u << 31` có kiểu `int` có dấu nên in số âm `-2147483648`.",
        B: "Sai ở vế trái vì nhầm `2³¹` (`2147483648`) với `2³¹ - 1` (`INT_MAX = 2147483647`, tức `0x7FFFFFFF`).",
        D: "Sai ở vế phải vì quên rằng `int` 32 bit chỉ biểu diễn tối đa tới `2147483647`, nên khi ép `(int)` thì `0x80000000` trở thành số âm `-2147483648`."
      },
      note: "Lưu ý quan trọng về chuẩn C++: viết `1 << 31` (không có `u`, trên `int` 32-bit có dấu) là **hành vi không xác định (Undefined Behavior)** trong C++11/14/17 vì dịch bit `1` vào bit dấu của số có dấu. Luôn dùng `1u << 31`!",
      trap: "Nhầm `2³¹ = 2147483648` với `INT_MAX = 2147483647`, hoặc quên tác dụng của hậu tố `u` trong `1u`.",
      slideRef: "C2 – Vùng giá trị int & unsigned (tr. 9)"
    }
  },
  {
    id: "P6-Q40", part: 6, num: 40, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `unsigned x = 0xDEADBEEF;
cout << hex << ((x >> 16) & 0xFF) << " " << (x & 0xF0F);`,
    options: { A: "ad eef", B: "de eef", C: "be e0f", D: "ad e0f" },
    answer: "D",
    explanation: {
      summary: "Trong hệ thập lục phân (hex), **mỗi chữ số tương ứng đúng 4 bit**. Nhờ đó ta có thể nhẩm trực tiếp mà không cần bung ra nhị phân: dịch phải `16` bit = bỏ `4` chữ số hex cuối; mặt nạ `0xF` giữ nguyên chữ số hex tại vị trí đó, còn `0x0` xóa chữ số hex tại vị trí đó về `0`.",
      steps: [
        "**Dòng 1:** `x = 0xDEADBEEF` gồm 8 chữ số hex (32 bit): `D, E, A, D, B, E, E, F`.",
        "**Dòng 2 – Vế trái (`(x >> 16) & 0xFF`):** Dịch phải `16` bit bỏ đi `16 / 4 = 4` chữ số hex cuối (`BEEF`), còn lại `0x0000DEAD`. Áp mặt nạ `0xFF` giữ đúng 2 chữ số hex cuối của `0xDEAD` → thu được `0xAD`. Với `cout << hex`, in chữ thường là **`ad`**.",
        "**Dòng 2 – Vế phải (`x & 0xF0F`):** Viết đủ 8 chữ số hex cho mặt nạ là `0x00000F0F`. Áp lên `0xDEADBEEF`: 5 chữ số đầu bị xóa về `0`; chữ số thứ 2 (`E`) gặp `F` giữ nguyên là `E`; chữ số thứ 1 (`E`) gặp `0` bị xóa thành `0`; chữ số thứ 0 (`F`) gặp `F` giữ nguyên là `F` → thu được `0xE0F`, in là **`e0f`**.",
        "**Dòng 2 (In kết quả):** In `ad`, dấu cách `\" \"`, rồi `e0f` → kết quả **`ad e0f`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Trích xuất và lọc chữ số hex từ x = 0xDEADBEEF",
        headers: ["Biểu thức", "Giá trị trước &", "Mặt nạ hex", "Kết quả hex", "In ra (hex)"],
        rows: [
          ["(x >> 16) & 0xFF", "0x0000DEAD", "0x000000FF", "0x000000AD", "ad"],
          ["x & 0xF0F", "0xDEADBEEF", "0x00000F0F", "0x00000E0F", "e0f"]
        ]
      },
      distractors: {
        A: "Sai ở vế phải vì nhầm mặt nạ `0xF0F` thành `0xFFF` (quên chữ số `0` ở giữa xóa chữ số `E` giữa về `0`).",
        B: "Sai cả hai vế: ở vế trái dịch nhầm 24 bit lấy `de` (thay vì dịch 16 bit lấy `ad`), và ở vế phải nhầm `0xF0F` thành `0xFFF` (`eef`).",
        C: "Sai ở vế trái vì dịch nhầm 8 bit (`0xDEADBE & 0xFF = 0xBE`), quên rằng 16 bit tương ứng bỏ 4 chữ số hex (`BEEF`) chứ không phải 2 chữ số (`EF`)."
      },
      note: "Mẹo cực nhanh với hệ 16: dịch `4k` bit tương đương dịch `k` chữ số hex (`>> 8` bỏ 2 chữ số, `>> 16` bỏ 4 chữ số, `>> 24` bỏ 6 chữ số). Và trong phép `&`, chữ số `F` (`1111₂`) giống cửa sổ mở (giữ nguyên), còn `0` (`0000₂`) giống cửa đóng (xóa về `0`).",
      trap: "Nhầm số bit mỗi chữ số hex (1 chữ số hex = 4 bit, 1 byte = 2 chữ số hex = 8 bit) hoặc nhìn lướt `0xF0F` thành `0xFFF`.",
      slideRef: "C2 – Hệ 16 & Phép toán bit"
    }
  }
]);

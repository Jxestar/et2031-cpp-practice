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
      summary: "Toán tử dịch bit << >> có độ ưu tiên CAO HƠN các toán tử bitwise & ^ |.",
      steps: [
        "x & 0x0F << 4 ≡ x & (0x0F << 4) = 0xA5 & 0xF0 = 0xA0 → hex in \"a0\".",
        "x | 1 << 8 ≡ x | (1 << 8) = 0xA5 | 0x100 = 0x1A5 → hex in \"1a5\".",
        "Mẹo nhớ ưu tiên: * / % > + - > << >> > < <= > >= > == != > & > ^ > | > && > ||."
      ],
      trap: "Tính từ trái sang phải thành (x & 0x0F) << 4 = 0x50.",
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
      summary: "Toán tử so sánh == có độ ưu tiên CAO HƠN toán tử bitwise &!",
      steps: [
        "a & b == 2 ≡ a & (b == 2) = 6 & 1 = 0110₂ & 0001₂ = 0.",
        "(a & b) == 2 = (6 & 2) == 2 = 2 == 2 = 1 → kết quả: 0 1."
      ],
      trap: "Lỗi kinh điển khi kiểm tra bit: luôn bọc ngoặc (x & MASK) == val.",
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
      summary: "Mặt nạ n bắt đầu từ bit 5 (1 << 5) và dịch phải về bit 0 → in 6 bit thấp của reg từ CAO xuống THẤP.",
      steps: [
        "0x2C = 0010 1100₂ → 6 bit thấp từ bit 5 xuống bit 0 là: 1 0 1 1 0 0.",
        "Bit 1 in 'o', bit 0 in '-' → \"o-oo--\"."
      ],
      trap: "In ngược từ bit thấp lên bit cao.",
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
      summary: "--length giảm trước khi dịch nên lần lượt kiểm tra từ bit 5 xuống bit 0 (6 bit thấp từ cao xuống thấp).",
      steps: [
        "0xB6 = 1011 0110₂.",
        "Lấy 6 bit thấp nhất (bit 5..0): 110110."
      ],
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
      summary: "Mỗi vòng in bit thấp nhất (value & 1) rồi dịch phải → in 8 bit theo thứ tự NGƯỢC (từ bit 0 lên bit 7).",
      steps: [
        "71 = 64 + 4 + 2 + 1 = 0100 0111₂.",
        "Đọc từ phải sang trái (bit 0 → bit 7): 11100010."
      ],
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
      summary: "Mẫu trích xuất k bit từ vị trí p: (a >> p) & ((1 << k) - 1).",
      steps: [
        "a = 0x1D3 = 1 1101 0011₂.",
        "(a >> 4) & 7: 0x1D & 0x7 = 1101₂ & 0111₂ = 101₂ = 5.",
        "(a >> 2) & 0xF: 0111 0100₂ & 1111₂ = 0100₂ = 4 → in liền \"54\"."
      ],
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
      summary: "Thuật toán Brian Kernighan: phép x &= x - 1 xóa đúng bit 1 thấp nhất của x, nên số vòng lặp = số bit 1 trong x.",
      steps: [
        "0xF0F = 1111 0000 1111₂ có đúng 4 + 4 = 8 bit 1 → c = 8."
      ],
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
      summary: "Với x > 0, (x & (x - 1)) == 0 kiểm tra xem x có phải lũy thừa của 2 hay không.",
      steps: [
        "16 = 2⁴ (10000 & 01111 = 0) → 1.",
        "24 không phải lũy thừa của 2 (11000 & 10111 = 10000 ≠ 0) → 0. Kết quả: 10."
      ],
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
      summary: "Phân biệt dịch phải số học (giữ bit dấu cho int âm) với dịch phải logic (chèn 0 cho unsigned).",
      steps: [
        "x >> 1 (int âm, dịch số học): -8 >> 1 = -4.",
        "(unsigned)x là 0xFFFFFFF8; dịch logic sang phải 28 bit → 0x0000000F = 15 → in ra: -4 15."
      ],
      trap: "Dùng dịch logic cho số có dấu (ra 2147483644).",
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
      summary: "Phân biệt ~ (đảo từng bit: ~x = -x - 1 trong bù 2) với ! (phủ định logic).",
      steps: [
        "~5 = -5 - 1 = -6 (đảo đủ 32 bit của int).",
        "~0u = 0xFFFFFFFF (unsigned); >> 30 còn 2 bit 1 → 11₂ = 3.",
        "!5 = false = 0 → in ra: -6 3 0."
      ],
      trap: "Nhầm ~5 thành -5 hoặc 250 (chỉ đảo 8 bit).",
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
      summary: "Hoán đổi XOR bị hỏng khi hai tham chiếu trỏ tới CÙNG MỘT BIẾN (aliasing): x ^= x lập tức xóa biến về 0!",
      steps: [
        "sw(a, b): hoán đổi thành công → a = 9, b = 5.",
        "sw(a, a): x và y đều là a → bước đầu a ^= a làm a = 0; hai bước sau 0 ^= 0 vẫn bằng 0.",
        "In a rồi b → \"05\"."
      ],
      trap: "Nghĩ sw(a, a) giữ nguyên a = 9 và chọn \"95\".",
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
      summary: "Ba thao tác mặt nạ bit kinh điển: |= (bật bit), &= ~ (xóa bit), ^= (đảo bit).",
      steps: [
        "Ban đầu: 0x5A = 0101 1010₂.",
        "r |= 1 << 0 (bật bit 0): 0101 1011₂.",
        "r &= ~(1 << 3) (xóa bit 3): 0101 0011₂.",
        "r ^= 0x80 (đảo bit 7): 1101 0011₂ = 0xD3 = 13 × 16 + 3 = 211."
      ],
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
      summary: "Tách 3 trường bit R(5), G(6), B(5) từ số 16-bit 0xF81F.",
      steps: [
        "0xF81F = 11111 000000 11111₂.",
        "R = 11111₂ = 31; G = 000000₂ = 0; B = 11111₂ = 31 → \"31 0 31\"."
      ],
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
      summary: "Phân biệt toán tử bit (&, |) với toán tử logic (&&, ||).",
      steps: [
        "a & b = 010 & 100 = 0.",
        "a && b = true && true = 1.",
        "a | b = 010 | 100 = 110 = 6.",
        "a || b = true || true = 1 → \"0161\"."
      ],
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
      summary: "&& đánh giá ngắn mạch (short-circuit), còn & là phép toán bit nên LUÔN tính cả hai vế!",
      steps: [
        "if (x && ++y): x = 0 (false) → bỏ qua ++y → y vẫn là 0.",
        "if (x & ++y): luôn tính ++y → y tăng lên 1 → in 1."
      ],
      trap: "Tưởng cả & cũng ngắn mạch như &&.",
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
      summary: "Trước khi dịch bit, unsigned char được nâng kiểu lên int (integral promotion) nên không bị cắt 8 bit cho tới khi ép ngược lại.",
      steps: [
        "c << 1 tính trên int: 0x81 << 1 = 0x102 = 258.",
        "(unsigned char)(c << 1) giữ 8 bit thấp = 0x02 = 2 → in ra: 258 2."
      ],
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
      summary: "Tiền tố số nguyên quyết định hệ cơ số: 0 là bát phân, 0x là thập lục phân, 0b là nhị phân.",
      steps: [
        "010 (hệ 8) = 8; 0x10 (hệ 16) = 16; 0b10 (hệ 2) = 2.",
        "Tổng: 8 + 16 + 2 = 26."
      ],
      trap: "Đọc 010 là 10 thập phân.",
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
      summary: "0x11 là số hệ 16 = 17 thập phân = 1 0001₂.",
      steps: [
        "a | 2 = 17 | 2 = 19.",
        "a ^ 0x13 = 0x11 ^ 0x13 = 0x02 = 2.",
        "a & ~1 xóa bit 0 của 17 → 16 → in ra: 19 2 16."
      ],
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
      summary: "Với số ÂM, chia nguyên làm tròn VỀ 0, còn dịch phải số học làm tròn XUỐNG (về -∞)!",
      steps: [
        "-65 / 8 = -8.125 → làm tròn về 0 thành -8.",
        "-65 >> 3 = floor(-65 / 8) = floor(-8.125) = -9.",
        "Kết quả: -9 -8."
      ],
      trap: "Tưởng x >> 3 luôn bằng x / 8 cho cả số âm.",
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
      summary: "Đổi xâu nhị phân sang số nguyên bằng cách dịch trái 1 bit rồi OR bit mới.",
      steps: [
        "1 → 10₂ (2) → 101₂ (5) → 1011₂ = 8 + 2 + 1 = 11."
      ],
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
      summary: "Vòng lặp đảo ngược thứ tự 8 bit của x.",
      steps: [
        "0x1A = 0001 1010₂.",
        "Đảo ngược 8 bit: 0101 1000₂ = 0x58 = 5 × 16 + 8 = 88."
      ],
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
      summary: "Xoay trái 3 bit (rotate left) trên 8 bit; phép gán vào unsigned char r cắt bỏ các bit cao trên bit 7.",
      steps: [
        "x = 0x96 = 1001 0110₂.",
        "Xoay trái 3 bit: 3 bit cao (100) vòng xuống 3 bit thấp → 1011 0100₂ = 0xB4 = 180."
      ],
      trap: "Quên phép gán vào unsigned char cắt còn 8 bit (ra 0x4B4 = 1204).",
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
      summary: "Quản lý cờ quyền (bit flags) bằng các lũy thừa của 2.",
      steps: [
        "p = 1 | 4 = 5 (101₂).",
        "p & WRITE = 5 & 2 = 0 → '-'; p & EXEC = 5 & 4 = 4 (khác 0) → 'X' → in \"-X5\"."
      ],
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
      summary: "Toán tử << kết hợp trái → phải: ngoài ngoặc, cout << 1 << 3 là hai phép XUẤT liên tiếp (in 1 rồi in 3), không phải dịch bit!",
      steps: [
        "(1 << 3) = 8 → in \"8 \".",
        "cout << 1 << 3 in \"1\" rồi in \"3\" → \"8 13\"."
      ],
      trap: "Tưởng 1 << 3 phía sau cũng tính thành 8.",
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
      summary: "Công thức đảo ngược thứ tự 4 BYTE (byte swap / chuyển endian).",
      steps: [
        "4 byte 12, 34, 56, 78 đảo thứ tự thành 78, 56, 34, 12 → 0x78563412."
      ],
      trap: "Đảo từng chữ số hex thành 87654321 (sai, mỗi byte là 2 chữ số hex).",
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
      summary: "Trích xuất bit dấu và tính trị tuyệt đối |a| không dùng lệnh rẽ nhánh if.",
      steps: [
        "a = -5 < 0 → a >> 31 = -1 (0xFFFFFFFF) → (-1) & 1 = 1.",
        "(a ^ -1) - (-1) = (~a) + 1 = -a = 5 → in ra: 1 5."
      ],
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
      summary: "Đóng gói và giải nén ngày (5 bit: 0..4), tháng (4 bit: 5..8), năm (từ bit 9).",
      steps: [
        "d >> 9 = 2024; (d >> 5) & 0xF = 11; d & 0x1F = 28 → \"2024 11 28\"."
      ],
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
      summary: "Tính chất XOR: x ^ x = 0 và x ^ 0 = x. Mọi phần tử xuất hiện chẵn lần tự triệt tiêu nhau.",
      steps: [
        "r = 4 ^ 1 ^ 2 ^ 1 ^ 2 = 4 ^ (1 ^ 1) ^ (2 ^ 2) = 4."
      ],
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
      summary: "Với int có dấu, -1 có 32 bit toàn 1; dịch phải số học chèn thêm bit dấu 1 ở bên trái nên -1 >> 1 vẫn là -1 mãi mãi!",
      steps: [
        "a luôn giữ nguyên bằng -1 (khác 0), nên vòng lặp chỉ dừng khi c đạt 40 → in 40."
      ],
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
      summary: "Mẹo đổi chữ hoa ↔ thường bằng mặt nạ ASCII: ' ' = 0x20 (bật bit 5), '_' = 0x5F (tắt bit 5).",
      steps: [
        "'A' | 0x20 = 'a'; 'b' & 0x5F = 'B' → \"aB\"."
      ],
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
      summary: "Duyệt m từ 0 đến 7 (các mặt nạ 3 bit), đếm và tính tổng các số có đúng 2 bit 1.",
      steps: [
        "Các số có đúng 2 bit 1: 011₂ (3), 101₂ (5), 110₂ (6).",
        "c = 3, s = 3 + 5 + 6 = 14 → in \"3 14\"."
      ],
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
      summary: "Phép cộng + có độ ưu tiên CAO HƠN toán tử dịch bit <<!",
      steps: [
        "1 << 2 + 1 ≡ 1 << (2 + 1) = 1 << 3 = 8.",
        "(1 << 2) + 1 = 4 + 1 = 5 → in ra: 8 5."
      ],
      trap: "Viết x << 1 + 1 với ý \"nhân 2 rồi cộng 1\" nhưng thực tế lại thành x << 2.",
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
      summary: "Với số âm, x & (2^k - 1) luôn cho số không âm (0..2^k-1), còn x % 2^k trong C/C++ mang dấu của số bị chia (âm)!",
      steps: [
        "-7 bù 2 = ...1111 1001₂ → -7 & 3 = 01₂ = 1.",
        "-7 % 4 = -3 (vì -7 = 4 × (-1) + (-3)) → kết quả: 1 -3."
      ],
      trap: "Thay x % 4 bằng x & 3 khi x có thể âm.",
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
      summary: "In biểu diễn nhị phân 8-bit theo bù 2 của -3.",
      steps: [
        "3 = 0000 0011₂ → đảo bit ~3 = 1111 1100₂ → cộng 1 = 1111 1101₂."
      ],
      trap: "Chọn 10000011 (biểu diễn dấu – độ lớn, máy tính không dùng).",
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
      summary: "Kiểm tra các bit 4, 5, 6 của 0x50 và chuyển về kiểu bool (khác 0 → 1, bằng 0 → 0).",
      steps: [
        "0x50 = 0101 0000₂: bit 4 = 1, bit 5 = 0, bit 6 = 1 → \"101\"."
      ],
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
      summary: "Phép trừ hai số unsigned không ra số âm mà quay vòng modulo 2³² thành số dương rất lớn.",
      steps: [
        "a - b = 3u - 5u = 4294967294u (0xFFFFFFFE) > 0 → in 1.",
        "Ép (int)(0xFFFFFFFE) theo bù 2 → -2 → in ra: 1 -2."
      ],
      trap: "Vòng lặp for (unsigned i = n - 1; i >= 0; i--) sẽ lặp vô hạn vì lý do này.",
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
      summary: "Trong C/C++, ^ là toán tử bitwise XOR, KHÔNG phải phép lũy thừa!",
      steps: [
        "2 ^ 3 = 10₂ ^ 11₂ = 01₂ = 1.",
        "pow(2, 3) = 8 → in ra: 1 8."
      ],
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
      summary: "Hai công thức bit rất nổi tiếng: x & -x lấy bit 1 thấp nhất; x & (x - 1) xóa bit 1 thấp nhất.",
      steps: [
        "12 = 1100₂, -12 = ...0100₂ → 12 & -12 = 0100₂ = 4.",
        "12 & 11 = 1100₂ & 1011₂ = 1000₂ = 8 → in ra: 4 8."
      ],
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
      summary: "1u << 31 = 0x80000000: ở kiểu unsigned là 2³¹ = 2147483648; khi ép sang int có dấu thì bit 31 là bit dấu → INT_MIN = -2147483648.",
      steps: [
        "1u << 31 = 2147483648.",
        "(int)(1u << 31) = -2147483648."
      ],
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
      summary: "Mỗi chữ số hex tương ứng 4 bit: dịch 16 bit bỏ 4 chữ số hex cuối; mặt nạ 0xF0F giữ chữ số hex thứ 0 và thứ 2, xóa chữ số giữa.",
      steps: [
        "x >> 16 = 0xDEAD → & 0xFF = 0xAD → \"ad\".",
        "x & 0xF0F = 0xEEF & 0xF0F = 0xE0F → \"e0f\". Kết quả: ad e0f."
      ],
      slideRef: "C2 – Hệ 16 & Phép toán bit"
    }
  }
]);

// PHẦN VIII. (BỔ SUNG) HÀM, THAM CHIẾU, TOÁN TỬ VÀ LUỒNG ĐIỀU KHIỂN (40 câu)
window.ET2031_QUESTIONS = (window.ET2031_QUESTIONS || []).concat([
  {
    id: "P8-Q1", part: 8, num: 1, hard: false,
    prompt: "Cho biết giá trị của m sau đoạn code:",
    code: `int m = 14;
switch (m * m % 10) {
  case 6: m -= 4;
  case 4: m *= 2; break;
  case 9: m = 0;
  default: m++;
}
cout << m;`,
    options: { A: "28", B: "20", C: "21", D: "10" },
    answer: "B",
    explanation: {
      summary: "case 6 không có break nên rơi tiếp xuống case 4 (fall-through) rồi mới dừng ở break.",
      steps: [
        "m * m % 10 = 196 % 10 = 6 → nhảy vào case 6.",
        "case 6: m = 14 - 4 = 10 (không có break).",
        "case 4: m = 10 * 2 = 20 → gặp break thoát switch → in 20."
      ],
      trap: "Dừng ngay ở case 6 và chọn 10.",
      source: "Biến thể câu 2 đề 2022.1",
      slideRef: "C2 – Toán tử & Luồng điều khiển"
    }
  },
  {
    id: "P8-Q2", part: 8, num: 2, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int T = 7;
switch (T % 3) {
  default: T += 100;
  case 0: T *= 2; break;
  case 2: T = -1;
}
cout << T;`,
    options: { A: "14", B: "214", C: "-1", D: "107" },
    answer: "B",
    explanation: {
      summary: "Nhãn default có thể đặt ở bất kỳ vị trí nào trong switch, và nếu thiếu break nó cũng rơi xuống case tiếp theo!",
      steps: [
        "T % 3 = 7 % 3 = 1 (không khớp case 0 hay case 2) → nhảy tới default.",
        "default: T = 7 + 100 = 107 (không có break → rơi xuống case 0).",
        "case 0: T = 107 * 2 = 214 → gặp break → in 214."
      ],
      trap: "Nghĩ default luôn tự dừng.",
      source: "Nâng cấp câu 25 đề 2024.1",
      slideRef: "Luồng điều khiển switch"
    }
  },
  {
    id: "P8-Q3", part: 8, num: 3, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 50, b = 7, c = 0;
while (a >= b) { a -= b; c++; }
int n = 0;
do { n++; } while (n < 0);
cout << c << " " << a << " " << n;`,
    options: { A: "7 1 0", B: "7 1 1", C: "7 0 1", D: "8 -6 1" },
    answer: "B",
    explanation: {
      summary: "Vòng while mô phỏng phép chia nguyên bằng phép trừ; vòng do-while luôn chạy ít nhất 1 lần trước khi kiểm tra điều kiện.",
      steps: [
        "50 = 7 × 7 + 1 → c = 7 (thương), a = 1 (số dư).",
        "do-while chạy 1 lần → n = 1, kiểm tra 1 < 0 sai → dừng → \"7 1 1\"."
      ],
      source: "Biến thể câu 7 đề 2022.1",
      slideRef: "Vòng lặp while / do-while"
    }
  },
  {
    id: "P8-Q4", part: 8, num: 4, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 100;
for (int i = 0, a = 0; i < 5; i++)
  a = a * 2 + 1;
cout << a;`,
    options: { A: "31", B: "15", C: "63", D: "100" },
    answer: "D",
    explanation: {
      summary: "int i = 0, a = 0 trong phần đầu for khai báo MỘT BIẾN a CỤC BỘ MỚI chỉ sống trong vòng lặp, che biến a = 100 bên ngoài!",
      steps: [
        "Vòng lặp tính biến a cục bộ lên 31 rồi hủy khi thoát vòng for.",
        "cout << a in biến a bên ngoài vẫn bằng 100."
      ],
      trap: "Tưởng a = 0 trong for là phép gán lại biến a bên ngoài.",
      source: "Nâng cấp câu 9 đề 2022.1",
      slideRef: "C2 – Phạm vi biến trong khối (tr. 10)"
    }
  },
  {
    id: "P8-Q5", part: 8, num: 5, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 2, b = 0;
if (a = b) cout << "X";
else cout << a;
if (b = 3) cout << b;`,
    options: { A: "03", B: "0", C: "X3", D: "23" },
    answer: "A",
    explanation: {
      summary: "Dấu = là phép GÁN (không phải so sánh ==), và giá trị của biểu thức gán bằng chính giá trị vừa gán.",
      steps: [
        "if (a = b): gán a = 0 → giá trị biểu thức là 0 (false) → vào else in a (0).",
        "if (b = 3): gán b = 3 → giá trị 3 (true) → in b (3) → \"03\"."
      ],
      source: "Biến thể câu 12 đề 2022.1",
      slideRef: "C2 – Phép gán vs so sánh (tr. 14)"
    }
  },
  {
    id: "P8-Q6", part: 8, num: 6, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 6;
int b = --a * 2;
int c = a++ + 1;
cout << a << b << c;`,
    options: { A: "61210", B: "6106", C: "6127", D: "5106" },
    answer: "B",
    explanation: {
      summary: "Tiền tố --a giảm trước rồi mới dùng; hậu tố a++ dùng giá trị cũ rồi mới tăng.",
      steps: [
        "b = --a * 2: a giảm thành 5 → b = 5 * 2 = 10.",
        "c = a++ + 1: dùng a = 5 → c = 6, sau đó a tăng lên 6.",
        "In liền a, b, c → \"6106\"."
      ],
      source: "Biến thể câu 1 đề 2023.1 và câu 11 đề 2023.2",
      slideRef: "C2 – Phép toán tăng/giảm (tr. 16)"
    }
  },
  {
    id: "P8-Q7", part: 8, num: 7, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void f(int &a, int b, int *c) {
  a += b;
  b = 100;
  *c = a + b;
}
int main() {
  int x = 1, y = 2, z = 3;
  f(x, y, &z);
  cout << x << y << z;
}`,
    options: { A: "32103", B: "31003", C: "3105", D: "12103" },
    answer: "A",
    explanation: {
      summary: "So sánh cả 3 cơ chế truyền tham số: tham chiếu (&a đổi x), tham trị (b không đổi y), con trỏ (*c đổi z).",
      steps: [
        "a += b → x = 1 + 2 = 3.",
        "b = 100 (chỉ đổi b cục bộ; y ở main vẫn là 2).",
        "*c = a + b → z = 3 + 100 = 103 → in liền \"32103\"."
      ],
      source: "Biến thể câu 3 đề 2023.1 (Convert(int &a, int b))",
      slideRef: "C5 – Quy tắc truyền đối số (tr. 5, 10–12)"
    }
  },
  {
    id: "P8-Q8", part: 8, num: 8, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 5, y = 7;
int &r = x;
r = y;
r += 1;
int *p = &r;
*p *= 2;
cout << x << " " << y;`,
    options: { A: "5 16", B: "8 14", C: "16 7", D: "5 7" },
    answer: "C",
    explanation: {
      summary: "Tham chiếu r gắn chết với biến x từ lúc khởi tạo; lệnh r = y KHÔNG chuyển r sang y mà GÁN giá trị của y vào x!",
      steps: [
        "r = y → x = 7.",
        "r += 1 → x = 8.",
        "p = &r chính là &x → *p *= 2 → x = 16. y vẫn là 7 → \"16 7\"."
      ],
      trap: "Tưởng r = y đổi tham chiếu r sang trỏ biến y.",
      source: "Nâng cấp câu 10 đề 2024.1",
      slideRef: "C4 – Con trỏ và tham chiếu (tr. 18–19)"
    }
  },
  {
    id: "P8-Q9", part: 8, num: 9, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int f(int &x) { x *= 2; return x + 1; }
int main() {
  int x = 3;
  int y = f(x) + f(x);
  cout << x << " " << y;
}`,
    options: { A: "3 8", B: "12 20", C: "12 26", D: "6 14" },
    answer: "B",
    explanation: {
      summary: "Mỗi lời gọi f(x) nhân đôi chính biến x (do truyền tham chiếu) rồi trả về x + 1.",
      steps: [
        "Lần gọi 1: x = 6, trả 7.",
        "Lần gọi 2: x = 12, trả 13.",
        "y = 7 + 13 = 20 → in ra: 12 20."
      ],
      source: "Biến thể câu 14 đề 2024.1",
      slideRef: "C5 – Tham chiếu (tr. 12)"
    }
  },
  {
    id: "P8-Q10", part: 8, num: 10, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `void show(int) { cout << "A"; }
void show(double) { cout << "B"; }
void show(long) { cout << "C"; }
int main() { show(5); show(5.0f); show('x'); show(5L); }`,
    options: { A: "ABCC", B: "ABAC", C: "ABAA", D: "Lỗi biên dịch do mơ hồ" },
    answer: "B",
    explanation: {
      summary: "Thứ tự ưu tiên phân giải nạp chồng: Khớp chính xác > Nâng kiểu (promotion: char→int, float→double) > Chuyển kiểu (conversion).",
      steps: [
        "show(5) (int) → khớp chính xác → \"A\".",
        "show(5.0f) (float) → nâng kiểu float→double → \"B\".",
        "show('x') (char) → nâng kiểu char→int (ưu tiên hơn char→long là conversion) → \"A\".",
        "show(5L) (long) → khớp chính xác → \"C\" → tổng \"ABAC\"."
      ],
      source: "Nâng cấp câu 18 đề 2024.1 (nạp chồng myPrint)",
      slideRef: "C5 – Các hàm xếp chồng overload (tr. 19–20)"
    }
  },
  {
    id: "P8-Q11", part: 8, num: 11, hard: false,
    prompt: "Cho biết kết quả khi biên dịch và chạy:",
    code: `void myPrint(int a) { cout << a << " "; }
void myPrint(int a, int b = 5) { cout << a << " " << b; }
int main() { myPrint(5); return 0; }`,
    options: {
      A: "Lỗi biên dịch: lời gọi mơ hồ (ambiguous)",
      B: "5",
      C: "5 5 5",
      D: "5 5"
    },
    answer: "A",
    explanation: {
      summary: "Cả hai hàm đều khớp tốt như nhau với lời gọi 1 đối số myPrint(5) (do hàm thứ 2 có tham số mặc định b = 5).",
      steps: [
        "Trình biên dịch không biết chọn hàm nào → LỖI BIÊN DỊCH: \"call of overloaded 'myPrint(int)' is ambiguous\"."
      ],
      source: "Câu 18 đề 2024.1",
      slideRef: "C5 – Tham số mặc định & Overload (tr. 6, 19)"
    }
  },
  {
    id: "P8-Q12", part: 8, num: 12, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 7, b = 2;
double c = a / b, d = (double)a / b, e = a / b * 2.0;
cout << c << " " << d << " " << e;`,
    options: { A: "3 3.5 6", B: "3 3.5 7", C: "3.5 3.5 6", D: "3.5 3.5 7" },
    answer: "A",
    explanation: {
      summary: "Kiểu của phép chia do hai toán hạng của nó quyết định; * và / tính từ trái sang phải.",
      steps: [
        "c = 7 / 2 = 3 (chia nguyên).",
        "d = (double)7 / 2 = 3.5.",
        "e = (7 / 2) * 2.0 = 3 * 2.0 = 6 → in ra: 3 3.5 6."
      ],
      slideRef: "C2 – Phép toán số học (tr. 15)"
    }
  },
  {
    id: "P8-Q13", part: 8, num: 13, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = -7.9;
int y = 7.9;
cout << x << " " << y << " " << (int)(-7.5 + 0.5) << " " << round(-7.5);`,
    options: { A: "-7 7 -8 -7", B: "-8 7 -7 -8", C: "-7 7 -7 -8", D: "-8 8 -7 -7" },
    answer: "C",
    explanation: {
      summary: "Ép số thực sang số nguyên CẮT BỎ phần thập phân (hướng về 0), còn round() làm tròn 0.5 ra xa 0.",
      steps: [
        "x = -7, y = 7.",
        "(int)(-7.5 + 0.5) = (int)(-7.0) = -7.",
        "round(-7.5) = -8 → in ra: -7 7 -7 -8."
      ],
      slideRef: "C2 – Chuyển kiểu số học"
    }
  },
  {
    id: "P8-Q14", part: 8, num: 14, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 0;
int a = (x++, x++, x * 10);
cout << a << x;`,
    options: { A: "100", B: "303", C: "22", D: "202" },
    answer: "D",
    explanation: {
      summary: "Toán tử phẩy (comma operator) đánh giá tuần tự từ trái sang phải và trả về giá trị của biểu thức CUỐI CÙNG.",
      steps: [
        "x++ (x = 1), tiếp x++ (x = 2), cuối cùng x * 10 = 20 → a = 20.",
        "In liền a và x → \"202\"."
      ],
      slideRef: "C2 – Toán tử"
    }
  },
  {
    id: "P8-Q15", part: 8, num: 15, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int i = 1, j = 0;
if (i++ || j++) {}
if (j++ && i++) {}
cout << i << j;`,
    options: { A: "32", B: "22", C: "31", D: "21" },
    answer: "D",
    explanation: {
      summary: "Đánh giá ngắn mạch: || dừng ngay khi vế trái đúng; && dừng ngay khi vế trái sai.",
      steps: [
        "i++ || j++: i++ trả 1 (true, i thành 2) → bỏ qua j++ (j vẫn 0).",
        "j++ && i++: j++ trả 0 (false, j thành 1) → bỏ qua i++ (i vẫn 2).",
        "In i và j → \"21\"."
      ],
      slideRef: "C2 – Toán tử logic (tr. 14, 17)"
    }
  },
  {
    id: "P8-Q16", part: 8, num: 16, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a, num = 40;
a = (num > 10 ? (num <= 39 ? 24 : 14) : 5);
switch (a) {
  case 14: printf("First"); break;
  case 5:  printf("Second"); break;
  case 24: printf("Third"); break;
  default: printf("Hello ");
}`,
    options: { A: "Second", B: "Hello ", C: "Third", D: "First" },
    answer: "D",
    explanation: {
      summary: "Đánh giá toán tử điều kiện ?: lồng nhau rồi rẽ nhánh vào switch.",
      steps: [
        "num = 40 > 10 (đúng) → kiểm tra 40 <= 39 (sai) → a = 14.",
        "case 14 in \"First\" rồi break."
      ],
      source: "Biến thể câu 8 đề 2024.1 (num = 20)",
      slideRef: "C2 – Toán tử điều kiện ?: (tr. 18)"
    }
  },
  {
    id: "P8-Q17", part: 8, num: 17, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int i = 0, c = 0;
while (i++ < 5) c++;
cout << i << c;`,
    options: { A: "55", B: "56", C: "65", D: "66" },
    answer: "C",
    explanation: {
      summary: "i++ < 5 so sánh giá trị cũ rồi LUÔN tăng i — kể cả lần kiểm tra cuối cùng bị sai!",
      steps: [
        "Các giá trị cũ 0, 1, 2, 3, 4 đều < 5 → c tăng 5 lần (c = 5).",
        "Lần 6: so sánh 5 < 5 (sai → thoát vòng), nhưng i++ VẪN tăng i lên 6 → in \"65\"."
      ],
      trap: "Nghĩ vòng lặp dừng thì i = 5.",
      slideRef: "C2 – Phép toán tăng/giảm (tr. 16)"
    }
  },
  {
    id: "P8-Q18", part: 8, num: 18, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int c = 0;
for (int i = 0, j = 10; i < j; i += 3, j -= 2) c++;
cout << c;`,
    options: { A: "4", B: "1", C: "2", D: "3" },
    answer: "C",
    explanation: {
      summary: "Theo dõi từng cặp (i, j) cho tới khi i >= j.",
      steps: [
        "(0, 10): 0 < 10 → c = 1.",
        "(3, 8): 3 < 8 → c = 2.",
        "(6, 6): 6 < 6 sai → dừng → in 2."
      ],
      slideRef: "Vòng lặp for"
    }
  },
  {
    id: "P8-Q19", part: 8, num: 19, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int s = 0;
for (int i = 1; i <= 10; i++) {
  if (i % 3 == 0) continue;
  if (i > 7) break;
  s += i;
}
cout << s;`,
    options: { A: "22", B: "27", C: "37", D: "19" },
    answer: "D",
    explanation: {
      summary: "continue bỏ qua các bội của 3 (3, 6); break thoát hẳn vòng lặp khi i = 8.",
      steps: [
        "Các giá trị i được cộng vào s: 1, 2, 4, 5, 7.",
        "s = 1 + 2 + 4 + 5 + 7 = 19."
      ],
      slideRef: "continue & break"
    }
  },
  {
    id: "P8-Q20", part: 8, num: 20, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int c = 0;
for (int i = 0; i < 4; i++)
  for (int j = i; j < 4; j++) {
    if (j == 2) break;
    c++;
  }
cout << c;`,
    options: { A: "10", B: "4", C: "3", D: "6" },
    answer: "B",
    explanation: {
      summary: "Lệnh break chỉ thoát vòng lặp TRONG CÙNG (vòng j).",
      steps: [
        "i=0: j=0, 1 (c=2), j=2 break.",
        "i=1: j=1 (c=3), j=2 break.",
        "i=2: j=2 break ngay.",
        "i=3: j=3 (c=4). Tổng c = 4."
      ],
      slideRef: "Vòng lặp lồng nhau & break"
    }
  },
  {
    id: "P8-Q21", part: 8, num: 21, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 100, i;
for (i = 0; a > 1; i++, a /= 3);
cout << i << " " << a;`,
    options: { A: "5 0", B: "4 3", C: "4 1", D: "3 3" },
    answer: "C",
    explanation: {
      summary: "Vòng lặp thân rỗng, chia nguyên a cho 3 mỗi bước cho tới khi a <= 1.",
      steps: [
        "a = 100 (i=0) → 33 (i=1) → 11 (i=2) → 3 (i=3) → 1 (i=4).",
        "Kiểm tra 1 > 1 sai → dừng → in \"4 1\"."
      ],
      source: "Biến thể câu 21 đề 2024.1",
      slideRef: "Vòng lặp for"
    }
  },
  {
    id: "P8-Q22", part: 8, num: 22, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `float f = 0.1f;
double d = 0.1;
cout << (f == d) << (0.1 + 0.2 == 0.3) << (0.5 + 0.25 == 0.75);`,
    options: { A: "001", B: "000", C: "011", D: "111" },
    answer: "A",
    explanation: {
      summary: "Trong hệ nhị phân IEEE-754, 0.1 và 0.2 là số tuần hoàn vô hạn nên có sai số làm tròn khác nhau giữa float và double; còn 0.5 = 2⁻¹ và 0.25 = 2⁻² biểu diễn CHÍNH XÁC.",
      steps: [
        "f == d: sai (0) vì float (24 bit định trị) và double (53 bit) làm tròn 0.1 khác nhau.",
        "0.1 + 0.2 == 0.3: sai (0) vì 0.1 + 0.2 ≈ 0.30000000000000004.",
        "0.5 + 0.25 == 0.75: đúng (1) → \"001\"."
      ],
      trap: "Áp dụng toán học thập phân thông thường cho phép so sánh == số thực.",
      slideRef: "C2 – Kiểu số thực float / double (tr. 9)"
    }
  },
  {
    id: "P8-Q23", part: 8, num: 23, hard: false,
    prompt: "Cho biết kết quả in ra (short 16 bit):",
    code: `unsigned char c = 250;
c += 10;
short s = 32767;
s++;
cout << (int)c << " " << s;`,
    options: { A: "4 -32768", B: "260 32768", C: "260 -32768", D: "4 32768" },
    answer: "A",
    explanation: {
      summary: "Tràn số quay vòng theo kích thước kiểu dữ liệu (unsigned char mod 256; short 16-bit quay sang -32768).",
      steps: [
        "c = (250 + 10) % 256 = 4.",
        "s = 32767 + 1 (tính trên int = 32768) rồi ép về short 16-bit bù 2 → -32768 → \"4 -32768\"."
      ],
      slideRef: "C2 – Vùng giá trị kiểu nguyên (tr. 9)"
    }
  },
  {
    id: "P8-Q24", part: 8, num: 24, hard: true,
    prompt: "Cho biết kết quả in ra (C++):",
    code: `int i = 5;
cout << sizeof(i++) << " " << i << " "
     << sizeof('a') << sizeof(3.0f) << sizeof(3.0);`,
    options: { A: "4 6 148", B: "4 6 444", C: "4 5 148", D: "4 5 448" },
    answer: "C",
    explanation: {
      summary: "sizeof chỉ kiểm tra KIỂU của biểu thức lúc biên dịch, KHÔNG thực thi biểu thức bên trong!",
      steps: [
        "sizeof(i++) = 4, và i++ KHÔNG chạy → i vẫn bằng 5!",
        "Trong C++: sizeof('a') = 1 (trong C là 4!), sizeof(3.0f) = 4 (float), sizeof(3.0) = 8 (double).",
        "Kết quả: \"4 5 148\"."
      ],
      trap: "Tưởng i++ được chạy trong sizeof (ra 6) hoặc nhớ nhầm sizeof('a') = 4 của ngôn ngữ C.",
      slideRef: "C2 – Toán tử sizeof & hằng số (tr. 6, 11)"
    }
  },
  {
    id: "P8-Q25", part: 8, num: 25, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int &counter() { static int c = 0; return c; }
int main() {
  counter() += 5;
  counter()++;
  cout << counter();
}`,
    options: { A: "1", B: "6", C: "0", D: "5" },
    answer: "B",
    explanation: {
      summary: "Hàm trả về tham chiếu tới biến static cho phép đứng bên trái phép gán để sửa trực tiếp biến c.",
      steps: [
        "counter() += 5 → c = 5.",
        "counter()++ → c = 6 → in 6."
      ],
      slideRef: "C5 – Hàm trả về tham chiếu (tr. 18)"
    }
  },
  {
    id: "P8-Q26", part: 8, num: 26, hard: false,
    prompt: "Cho biết kết quả in ra (C++):",
    code: `int a = 1, b = 2;
(a > b ? a : b) = 10;
cout << a << b;`,
    options: { A: "102", B: "12", C: "110", D: "Lỗi biên dịch" },
    answer: "C",
    explanation: {
      summary: "Trong C++, khi cả hai nhánh của ?: là lvalue cùng kiểu, kết quả cũng là lvalue nên có thể gán trực tiếp!",
      steps: [
        "a > b (1 > 2) sai → biểu thức chọn biến b → b = 10.",
        "a = 1, b = 10 → in \"110\". (Lưu ý: trong C thuần đoạn này là lỗi biên dịch.)"
      ],
      slideRef: "C2 – Toán tử điều kiện ?: (tr. 18)"
    }
  },
  {
    id: "P8-Q27", part: 8, num: 27, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int next() { static int n = 0; return ++n; }
void f(int a = next()) { cout << a; }
int main() { f(); f(); f(10); f(); }`,
    options: { A: "12103", B: "12104", C: "11101", D: "11111" },
    answer: "A",
    explanation: {
      summary: "Biểu thức tham số mặc định được ĐÁNH GIÁ LẠI mỗi lần gọi hàm mà thiếu đối số (và KHÔNG chạy khi đã truyền đối số).",
      steps: [
        "f() → gọi next() = 1 → in \"1\".",
        "f() → gọi next() = 2 → in \"2\".",
        "f(10) → KHÔNG gọi next() → in \"10\".",
        "f() → gọi next() = 3 → in \"3\". Tổng: \"12103\"."
      ],
      trap: "Nghĩ next() chỉ gọi 1 lần (ra 11101) hoặc vẫn gọi khi truyền 10 (ra 12104).",
      slideRef: "C5 – Tham số mặc định (tr. 6)"
    }
  },
  {
    id: "P8-Q28", part: 8, num: 28, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void sw(int &a, int &b) { int t = a; a = b; b = t; }
int main() {
  int a[] = {1, 2, 3, 4};
  for (int i = 0; i < 3; i++) sw(a[i], a[i + 1]);
  for (int x : a) cout << x;
}`,
    options: { A: "2341", B: "2143", C: "4321", D: "4123" },
    answer: "A",
    explanation: {
      summary: "Hoán đổi lần lượt các cặp kề nhau đẩy phần tử đầu (1) về cuối mảng (xoay trái 1 vị trí).",
      steps: [
        "i=0: {2, 1, 3, 4} → i=1: {2, 3, 1, 4} → i=2: {2, 3, 4, 1} → \"2341\"."
      ],
      slideRef: "C5 – Tham chiếu & C4 – Mảng"
    }
  },
  {
    id: "P8-Q29", part: 8, num: 29, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 2, b = 0;
if (a > 3)
  if (b > 0) cout << "X";
else
  cout << "Y";
cout << "!";`,
    options: { A: "Y!", B: "XY!", C: "!", D: "X!" },
    answer: "C",
    explanation: {
      summary: "Quy tắc \"dangling else\": từ khóa else LUÔN gắn với lệnh if GẦN NHẤT chưa có else (bất kể thụt lề!).",
      steps: [
        "else gắn với if (b > 0), nằm hoàn toàn bên trong if (a > 3).",
        "Vì a > 3 (2 > 3) sai, toàn bộ khối if trong và else đều bị bỏ qua → chỉ in \"!\"."
      ],
      trap: "Tin vào thụt lề và nghĩ else đi với if (a > 3).",
      slideRef: "C1 – Cú pháp C/C++ (tr. 13)"
    }
  },
  {
    id: "P8-Q30", part: 8, num: 30, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << (true ? 1 : 2.5) << " " << (false ? 'A' : 66);`,
    options: { A: "1.0 B", B: "1 B", C: "1 66", D: "1 A" },
    answer: "C",
    explanation: {
      summary: "Hai nhánh của toán tử ?: luôn được đưa về MỘT kiểu chung trước khi trả kết quả.",
      steps: [
        "(true ? 1 : 2.5): kiểu chung của int và double là double → 1.0 (cout mặc định in \"1\").",
        "(false ? 'A' : 66): kiểu chung của char và int là int → 66 kiểu int → cout in số \"66\" (không phải 'B')."
      ],
      trap: "Nghĩ nhánh 'A' làm kết quả có kiểu char nên in 'B'.",
      slideRef: "C2 – Toán tử điều kiện ?: (tr. 18)"
    }
  },
  {
    id: "P8-Q31", part: 8, num: 31, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 10, b = 3;
cout << a % b * 2 + a / b - -b << " " << -a % b;`,
    options: { A: "8 -1", B: "8 1", C: "-2 -1", D: "8 2" },
    answer: "A",
    explanation: {
      summary: "%, *, / cùng độ ưu tiên, kết hợp trái → phải; phép % giữ dấu của số bị chia.",
      steps: [
        "(10 % 3) * 2 = 1 * 2 = 2; 10 / 3 = 3; - (-3) = +3 → 2 + 3 + 3 = 8.",
        "-10 % 3 = -1 → in ra: 8 -1."
      ],
      slideRef: "C2 – Phép toán số học (tr. 14–15)"
    }
  },
  {
    id: "P8-Q32", part: 8, num: 32, hard: false,
    prompt: "Điều gì xảy ra với vòng lặp sau?",
    code: `for (unsigned char c = 250; c < 256; c++)
  cout << (int)c << " ";`,
    options: {
      A: "Lỗi biên dịch",
      B: "Không in gì",
      C: "In 250 ... 255 rồi dừng",
      D: "Lặp vô hạn"
    },
    answer: "D",
    explanation: {
      summary: "unsigned char chỉ chứa giá trị 0..255: khi c = 255, c++ quay vòng về 0 nên điều kiện c < 256 LUÔN ĐÚNG.",
      steps: [
        "Vòng lặp chạy mãi mãi (250..255, 0..255, 0..255, ...) → lặp vô hạn."
      ],
      slideRef: "C2 – Vùng giá trị kiểu dữ liệu (tr. 9)"
    }
  },
  {
    id: "P8-Q33", part: 8, num: 33, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int g = 1;
int f(int x) {
  int g = x * 2;
  return g + ::g;
}
int main() { cout << f(5) << g; }`,
    options: { A: "112", B: "1010", C: "61", D: "111" },
    answer: "D",
    explanation: {
      summary: "Trong hàm f, biến cục bộ g che biến toàn cục; toán tử ::g truy cập trực tiếp biến toàn cục g.",
      steps: [
        "f(5): g cục bộ = 10, ::g = 1 → trả 11.",
        "Ở main: g toàn cục = 1 → in liền \"111\"."
      ],
      slideRef: "C2 – Phạm vi biến & toán tử :: (tr. 10, 14)"
    }
  },
  {
    id: "P8-Q34", part: 8, num: 34, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `constexpr int sq(int x) { return x * x; }
int main() {
  int arr[sq(3)];
  bool b = 5;
  int c = b + true + (3 > 2) + (2 > 3);
  cout << sizeof(arr) / sizeof(int) << b << c;
}`,
    options: { A: "914", B: "913", C: "953", D: "313" },
    answer: "B",
    explanation: {
      summary: "constexpr cho phép tính kích thước mảng lúc biên dịch; mọi số khác 0 gán vào bool đều thành true (1).",
      steps: [
        "sizeof(arr) / sizeof(int) = sq(3) = 9.",
        "b = true (in 1).",
        "c = 1 + 1 + 1 + 0 = 3 → in liền \"913\"."
      ],
      slideRef: "C2 – Kiểu bool & biểu thức so sánh (tr. 14)"
    }
  },
  {
    id: "P8-Q35", part: 8, num: 35, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `auto a = 5 / 2;
auto b = 5 / 2.0;
auto c = 'a' + 1;
cout << a << " " << b << " " << c << " " << sizeof(c);`,
    options: { A: "2 2.5 b 1", B: "2.5 2.5 b 1", C: "2 2.5 98 1", D: "2 2.5 98 4" },
    answer: "D",
    explanation: {
      summary: "auto suy diễn kiểu chính xác của biểu thức khởi tạo; lưu ý 'a' + 1 được nâng kiểu lên int!",
      steps: [
        "a: 5 / 2 → int = 2.",
        "b: 5 / 2.0 → double = 2.5.",
        "c: 'a' + 1 → int = 98 (không phải char 'b'!), nên cout in 98 và sizeof(c) = 4 → \"2 2.5 98 4\"."
      ],
      trap: "Nghĩ 'a' + 1 có kiểu char 'b' kích thước 1.",
      slideRef: "C2 – Kiểu dữ liệu & Integral promotion"
    }
  },
  {
    id: "P8-Q36", part: 8, num: 36, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 5, b = 10;
a = a + b;
b = a - b;
a = b - a;
cout << a << " " << b;`,
    options: { A: "5 10", B: "-5 5", C: "10 5", D: "-10 5" },
    answer: "D",
    explanation: {
      summary: "Cẩn thận đọc kỹ dòng cuối: a = b - a bị đảo thứ tự trừ so với công thức hoán đổi chuẩn (a = a - b)!",
      steps: [
        "a = 5 + 10 = 15.",
        "b = 15 - 10 = 5.",
        "a = b - a = 5 - 15 = -10 → in ra: -10 5."
      ],
      trap: "Nhìn thoáng qua tưởng thuật toán hoán đổi không dùng biến tạm và chọn \"10 5\".",
      source: "Biến thể câu 37 đề 2024.1 (hoán đổi không dùng biến tạm)",
      slideRef: "C1 – Lỗi logic (tr. 7)"
    }
  },
  {
    id: "P8-Q37", part: 8, num: 37, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a = 1, cnt = 0;
do {
  a *= 3;
  cnt++;
} while (a < 100);
cout << cnt << " " << a;`,
    options: { A: "4 81", B: "5 243", C: "4 243", D: "5 81" },
    answer: "B",
    explanation: {
      summary: "Chạy từng bước vòng lặp do-while cho đến khi điều kiện a < 100 sai.",
      steps: [
        "cnt=1: a=3; cnt=2: a=9; cnt=3: a=27; cnt=4: a=81 (vẫn < 100 → lặp tiếp!).",
        "cnt=5: a=243 (>= 100 → dừng) → in \"5 243\"."
      ],
      source: "Liên hệ câu 38 đề 2024.1 (đếm số lần lặp)",
      slideRef: "Vòng lặp do-while"
    }
  },
  {
    id: "P8-Q38", part: 8, num: 38, hard: false,
    prompt: "Đoạn mã nào tính ĐÚNG tổng S các số nguyên dương LẺ nhỏ hơn 100 (S khởi tạo bằng 0)?",
    code: `(A) for (int i = 1; i < 100; i += 2) S += i;
(B) for (int i = 1; i <= 100; i += 2) S += i + 1;
(C) for (int i = 0; i < 100; i++) if (i % 2 == 0) S += i;
(D) for (int i = 1; i < 100; i++, i++) S += i; S -= 1;`,
    options: { A: "(A)", B: "(B)", C: "(C)", D: "(D)" },
    answer: "A",
    explanation: {
      summary: "Tổng cần tìm là 1 + 3 + 5 + ... + 99 = 2500.",
      steps: [
        "(A) Duyệt đúng 1, 3, 5, ..., 99 → S = 2500 (ĐÚNG).",
        "(B) Cộng các số chẵn 2..100 (2550).",
        "(C) Cộng các số chẵn 0..98 (2450).",
        "(D) Cộng đúng 2500 nhưng lệnh S -= 1 sau vòng lặp làm sai thành 2499."
      ],
      source: "Biến thể câu 35 đề 2024.1",
      slideRef: "Vòng lặp for"
    }
  },
  {
    id: "P8-Q39", part: 8, num: 39, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void f(int &x) { cout << "L"; }
void f(const int &x) { cout << "C"; }
int main() {
  int a = 1;
  const int b = 2;
  f(a); f(b); f(3); f(a + 1);
}`,
    options: { A: "LLCC", B: "LCLL", C: "Lỗi biên dịch", D: "LCCC" },
    answer: "D",
    explanation: {
      summary: "Tham chiếu thường int& chỉ gắn được với lvalue KHÔNG const; còn const int& gắn được với cả biến const và giá trị tạm (rvalue).",
      steps: [
        "f(a): cả hai khớp, ưu tiên int& không const → \"L\".",
        "f(b): b là const → bắt buộc const int& → \"C\".",
        "f(3) và f(a + 1): giá trị tạm (rvalue) → chỉ const int& nhận được → \"C\", \"C\" → \"LCCC\"."
      ],
      slideRef: "C5 – Tham chiếu & const (tr. 5, 12)"
    }
  },
  {
    id: "P8-Q40", part: 8, num: 40, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 10;
int y = x++ + 5;
int z = ++x * 2;
x -= y-- - --z;
cout << x << " " << y << " " << z;`,
    options: { A: "20 15 24", B: "4 14 23", C: "20 14 23", D: "-8 14 23" },
    answer: "C",
    explanation: {
      summary: "Tính lần lượt từng câu lệnh chú ý tiền tố vs hậu tố (mỗi lệnh chỉ sửa mỗi biến tối đa 1 lần nên hoàn toàn xác định).",
      steps: [
        "y = x++ + 5: dùng x = 10 → y = 15, sau đó x = 11.",
        "z = ++x * 2: tăng x lên 12 trước → z = 24.",
        "x -= y-- - --z: y-- dùng giá trị cũ 15 (rồi y = 14); --z giảm trước thành 23; hiệu = 15 - 23 = -8.",
        "x = 12 - (-8) = 20 → in ra: 20 14 23."
      ],
      trap: "Dùng y sau khi giảm (14) hoặc z trước khi giảm (24).",
      slideRef: "C2 – Phép toán tăng/giảm (tr. 16)"
    }
  }
]);

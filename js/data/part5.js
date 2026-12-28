// PHẦN V. STRUCT VÀ UNION (40 câu)
window.ET2031_QUESTIONS = (window.ET2031_QUESTIONS || []).concat([
  {
    id: "P5-Q1", part: 5, num: 1, hard: true,
    prompt: "Cho biết kết quả in ra (int 4 byte, short 2 byte):",
    code: `struct A { char a; int b; char c; };
struct B { char a; char c; int b; };
struct C { char a; short b; char c; int d; };
int main() { cout << sizeof(A) << " " << sizeof(B) << " " << sizeof(C); }`,
    options: { A: "12 12 12", B: "12 8 12", C: "12 8 8", D: "6 6 8" },
    answer: "B",
    explanation: {
      summary: "Quy tắc căn lề (alignment): mỗi thành viên đặt ở offset chia hết cho alignof của nó; kích thước struct làm tròn lên bội của alignof lớn nhất.",
      steps: [
        "A: a@0, (đệm 3), b@4..7, c@8 → 9 → làm tròn bội 4 → 12.",
        "B: a@0, c@1, (đệm 2), b@4..7 → 8.",
        "C: a@0, (đệm 1), b@2..3, c@4, (đệm 3), d@8..11 → 12."
      ],
      trap: "Cộng trực tiếp kích thước các thành viên mà quên padding.",
      source: "Nâng cấp câu 6 bài tập trên lớp",
      slideRef: "C7 – Struct & Kiểu dữ liệu"
    }
  },
  {
    id: "P5-Q2", part: 5, num: 2, hard: false,
    prompt: "Cho biết sizeof(SV):",
    code: `struct SV {
  char ten[30];
  float gpa;
  int id;
  char lop[5];
};`,
    options: { A: "43", B: "44", C: "48", D: "45" },
    answer: "C",
    explanation: {
      summary: "Mảng char căn lề 1, float và int căn lề 4 → kích thước struct làm tròn lên bội của 4.",
      steps: [
        "ten[30]: offset 0..29.",
        "gpa (float, căn 4): chèn 2 byte đệm → offset 32..35.",
        "id (int, căn 4): offset 36..39.",
        "lop[5]: offset 40..44 → tổng 45 byte → làm tròn lên bội của 4 → 48."
      ],
      source: "Biến thể câu 30 đề 2024.1 (sizeof Student)",
      slideRef: "C2 – sizeof & C7 – struct"
    }
  },
  {
    id: "P5-Q3", part: 5, num: 3, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `union U { char c[7]; short s; int i; };
union V { char c[9]; double d; };
struct W { char x; U u; };
int main() { cout << sizeof(U) << " " << sizeof(V) << " " << sizeof(W); }`,
    options: { A: "8 16 9", B: "7 9 8", C: "8 16 12", D: "13 17 14" },
    answer: "C",
    explanation: {
      summary: "Kích thước union = kích thước thành viên LỚN NHẤT, làm tròn lên bội của alignof lớn nhất trong các thành viên.",
      steps: [
        "U: lớn nhất 7 byte, căn lề 4 (int) → 8.",
        "V: lớn nhất 9 byte, căn lề 8 (double) → 16.",
        "W: x@0, đệm 3, u@4..11 (vì alignof(U) = 4) → 12."
      ],
      trap: "Cộng kích thước các thành viên của union như struct (ra 13, 17).",
      source: "Nâng cấp câu 8 bài tập trên lớp (sizeof union)",
      slideRef: "C2 – sizeof & Struct/Union"
    }
  },
  {
    id: "P5-Q4", part: 5, num: 4, hard: false,
    prompt: "(Ngôn ngữ C, little-endian) Cho biết kết quả in ra:",
    code: `union { int i; char c[4]; } u;
u.i = 0x41424344;
printf("%c%c", u.c[0], u.c[3]);`,
    options: { A: "AB", B: "DA", C: "AD", D: "DC" },
    answer: "B",
    explanation: {
      summary: "Các thành viên union dùng chung địa chỉ bắt đầu. Trên máy little-endian, byte thấp nhất nằm ở c[0], byte cao nhất nằm ở c[3].",
      steps: [
        "0x41424344 lưu theo thứ tự byte: c[0] = 0x44 ('D'), c[1] = 0x43 ('C'), c[2] = 0x42 ('B'), c[3] = 0x41 ('A').",
        "In c[0] và c[3] → \"DA\"."
      ],
      slideRef: "C1 (tr. 4) & C4 (tr. 6)"
    }
  },
  {
    id: "P5-Q5", part: 5, num: 5, hard: true,
    prompt: "(Ngôn ngữ C, float theo chuẩn IEEE-754) Cho biết kết quả in ra:",
    code: `union { int i; float f; } n;
n.i = 0;
n.f = 1.0f;
printf("%X", n.i);`,
    options: { A: "3F800000", B: "0", C: "1", D: "10000000" },
    answer: "A",
    explanation: {
      summary: "Union không chuyển đổi giá trị mà cho phép đọc trực tiếp chuỗi bit IEEE-754 của 1.0f dưới dạng số nguyên hex.",
      steps: [
        "IEEE-754 single precision cho 1.0f = +1.0 × 2⁰:",
        "Bit dấu = 0; Số mũ lệch = 0 + 127 = 127 = 0111 1111₂; Phần định trị = 0.",
        "Ghép 32 bit: 0 01111111 00000000000000000000000₂ = 0x3F800000."
      ],
      trap: "Nghĩ n.i = 1 vì tưởng union ép kiểu float sang int.",
      slideRef: "C1 – Mã nhị phân (tr. 4) & C2 (tr. 9)"
    }
  },
  {
    id: "P5-Q6", part: 5, num: 6, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct S { int a[3]; };
S x = {{1, 2, 3}};
S y = x;
y.a[0] = 9;
cout << x.a[0] << y.a[0];`,
    options: { A: "19", B: "11", C: "Lỗi biên dịch: không gán được mảng", D: "99" },
    answer: "A",
    explanation: {
      summary: "Dù không thể gán trực tiếp mảng trần, nhưng mảng nằm BÊN TRONG struct được sao chép toàn bộ từng phần tử khi sao chép struct.",
      steps: [
        "S y = x; tạo bản sao độc lập của mảng a.",
        "Sửa y.a[0] = 9 không ảnh hưởng x.a[0] (= 1) → in \"19\"."
      ],
      slideRef: "C4 (tr. 25) & C7 (tr. 5)"
    }
  },
  {
    id: "P5-Q7", part: 5, num: 7, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct P { int x; };
void f1(P p) { p.x = 10; }
void f2(P *p) { p->x = 20; }
void f3(P &p) { p.x += 5; }
int main() {
  P a = {1};
  f1(a); cout << a.x;
  f2(&a); f3(a); cout << a.x;
}`,
    options: { A: "1015", B: "120", C: "125", D: "1025" },
    answer: "C",
    explanation: {
      summary: "Struct truyền theo giá trị (f1) không làm đổi biến gốc; truyền con trỏ (f2) và tham chiếu (f3) sửa trực tiếp biến gốc.",
      steps: [
        "f1(a): sửa bản sao → a.x vẫn là 1 → in \"1\".",
        "f2(&a) đặt a.x = 20; f3(a) cộng 5 → a.x = 25 → in \"25\". Tổng: \"125\"."
      ],
      slideRef: "C5 – Quy tắc truyền đối số (tr. 12)"
    }
  },
  {
    id: "P5-Q8", part: 5, num: 8, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct N { int v; N *next; };
N c = {3, nullptr}, b = {2, &c}, a = {1, &b};
N *p = &a;
cout << p->next->v << " " << ++p->v << " " << (*p).next->next->v;`,
    options: { A: "3 2 3", B: "2 2 3", C: "2 3 3", D: "2 2 2" },
    answer: "B",
    explanation: {
      summary: "Toán tử -> và . có độ ưu tiên cao hơn ++ tiền tố: ++p->v ≡ ++(p->v), tức tăng a.v chứ không dịch con trỏ p.",
      steps: [
        "p->next->v = b.v = 2.",
        "++p->v tăng a.v từ 1 lên 2 → in 2.",
        "(*p).next->next->v = c.v = 3 → kết quả: 2 2 3."
      ],
      slideRef: "C2 – Toán tử (tr. 14) & C7 (tr. 11)"
    }
  },
  {
    id: "P5-Q9", part: 5, num: 9, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct N { int v; N *next; };
N c = {3, nullptr}, b = {2, &c}, a = {1, &b};
int s = 0;
for (N *p = &a; p; p = p->next) s += p->v;
a.next = b.next;
int t = 0;
for (N *p = &a; p != nullptr; p = p->next) t += p->v;
cout << s << " " << t;`,
    options: { A: "6 5", B: "6 4", C: "6 6", D: "3 4" },
    answer: "B",
    explanation: {
      summary: "Duyệt danh sách liên kết đơn trước và sau khi nối tắt bỏ qua nút b.",
      steps: [
        "Ban đầu a(1) → b(2) → c(3) → nullptr: s = 1 + 2 + 3 = 6.",
        "a.next = b.next nối a thẳng tới c: a(1) → c(3) → nullptr: t = 1 + 3 = 4. Kết quả: 6 4."
      ],
      slideRef: "C7 – Cấu trúc móc nối (tr. 36)"
    }
  },
  {
    id: "P5-Q10", part: 5, num: 10, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct T { int a; double b; char c[4]; };
T t = {5};
cout << t.a << " " << t.b << " " << strlen(t.c);`,
    options: { A: "5 0 4", B: "5 giá trị rác giá trị rác", C: "5 0 0", D: "5 5 0" },
    answer: "C",
    explanation: {
      summary: "Khởi tạo tổng hợp (aggregate initialization) thiếu giá trị: mọi thành viên còn lại được khởi tạo về 0.",
      steps: [
        "t.a = 5, t.b = 0.0, t.c = {'\\0','\\0','\\0','\\0'}.",
        "strlen(t.c) = 0 → in ra: 5 0 0."
      ],
      slideRef: "C4 (tr. 5) & C7 (tr. 7)"
    }
  },
  {
    id: "P5-Q11", part: 5, num: 11, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct Pt { int x, y; };
struct Rect { Pt tl, br; }; // tl: góc trên trái, br: góc dưới phải
Rect r = {{0, 10}, {5, 0}};
int area = (r.br.x - r.tl.x) * (r.tl.y - r.br.y);
Pt c = {(r.tl.x + r.br.x) / 2, (r.tl.y + r.br.y) / 2};
cout << area << " " << c.x << " " << c.y;`,
    options: { A: "50 2.5 5", B: "50 5 2", C: "50 2 5", D: "-50 2 5" },
    answer: "C",
    explanation: {
      summary: "Tính diện tích và tọa độ tâm nguyên của struct hình chữ nhật lồng nhau.",
      steps: [
        "area = (5 - 0) * (10 - 0) = 50.",
        "c.x = (0 + 5) / 2 = 2 (chia nguyên!); c.y = (10 + 0) / 2 = 5 → in ra: 50 2 5."
      ],
      source: "Liên hệ câu 1 tự luận đề 2023.2 (struct point/rect)",
      slideRef: "C7 – Ví dụ Rectangle (tr. 4–5)"
    }
  },
  {
    id: "P5-Q12", part: 5, num: 12, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct S { char name[10]; int score; };
S a[] = {{"An", 7}, {"Binh", 9}, {"Chi", 7}};
for (int i = 0; i < 2; i++)
  for (int j = 0; j < 2 - i; j++)
    if (a[j].score < a[j + 1].score) swap(a[j], a[j + 1]);
for (auto &s : a) cout << s.name << " ";`,
    options: { A: "Binh An Chi ", B: "An Chi Binh ", C: "Chi An Binh ", D: "Binh Chi An " },
    answer: "A",
    explanation: {
      summary: "Bubble sort sắp xếp giảm dần theo score với điều kiện < chặt nên giữ ổn định thứ tự tương đối của các phần tử bằng điểm.",
      steps: [
        "Binh (9) lên vị trí 0; An (7) và Chi (7) không đổi chỗ nhau → Binh An Chi."
      ],
      slideRef: "C4 – Sắp xếp mảng (tr. 8)"
    }
  },
  {
    id: "P5-Q13", part: 5, num: 13, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `struct Date {
  unsigned short d : 5;
  unsigned short m : 4;
  unsigned short y : 7;
};
int main() {
  Date x;
  x.d = 31; x.m = 13; x.y = 130;
  cout << x.d << " " << x.m << " " << x.y << " " << sizeof(x);
}`,
    options: { A: "31 1 2 2", B: "31 13 2 2", C: "31 13 130 6", D: "31 13 2 6" },
    answer: "B",
    explanation: {
      summary: "Bit-field đóng gói 5 + 4 + 7 = 16 bit gọn vào đúng 1 unsigned short (2 byte). Giá trị vượt phạm vi không dấu bị lấy modulo 2^k.",
      steps: [
        "d (5 bit, 0..31) = 31.",
        "m (4 bit, 0..15) = 13.",
        "y (7 bit, 0..127): 130 mod 128 = 2.",
        "sizeof(x) = 2 byte → in ra: 31 13 2 2."
      ],
      source: "Liên hệ câu 14 đề 2022.1 (số byte ít nhất lưu ngày/tháng/năm)",
      slideRef: "C2 – Kiểu dữ liệu (tr. 9)"
    }
  },
  {
    id: "P5-Q14", part: 5, num: 14, hard: false,
    prompt: "(Ngôn ngữ C) Khai báo biến nào gây LỖI BIÊN DỊCH?",
    code: `struct P { int x; };
typedef struct { int y; } Q;
struct P a; // (1)
P b;        // (2)
Q c;        // (3)`,
    options: { A: "(1)", B: "(2)", C: "(3)", D: "Không có dòng nào lỗi" },
    answer: "B",
    explanation: {
      summary: "Khác biệt quan trọng giữa C và C++: trong ngôn ngữ C thuần, tên thẻ struct phải đi kèm từ khóa struct trừ khi đã typedef.",
      steps: [
        "(1) struct P a; → hợp lệ trong C.",
        "(2) P b; → LỖI biên dịch trong C (chỉ hợp lệ trong C++).",
        "(3) Q c; → hợp lệ nhờ typedef."
      ],
      slideRef: "C1 – Khác biệt C và C++ (tr. 8–9)"
    }
  },
  {
    id: "P5-Q15", part: 5, num: 15, hard: false,
    prompt: "Đoạn code sau có lỗi gì?",
    code: `struct P { int x, y; };
int main() {
  P a = {1, 2}, b = {1, 2};
  if (a == b) cout << "equal";
}`,
    options: {
      A: "Lỗi biên dịch: struct không có sẵn toán tử ==",
      B: "Không lỗi, không in gì vì a, b khác địa chỉ",
      C: "Lỗi khi chạy",
      D: "Không lỗi, in \"equal\""
    },
    answer: "A",
    explanation: {
      summary: "Struct được tự sinh phép gán = và sao chép, nhưng KHÔNG có sẵn toán tử so sánh == (trước C++20 defaulted).",
      steps: [
        "Muốn so sánh a == b phải tự định nghĩa operator== hoặc so sánh từng thành viên.",
        "Không nên dùng memcmp để so struct vì các byte padding có thể chứa rác."
      ],
      slideRef: "C7 – Nạp chồng toán tử (tr. 41)"
    }
  },
  {
    id: "P5-Q16", part: 5, num: 16, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct S {
  int a;
  static int cnt;
  void f() {}
  char c;
};
int main() { cout << sizeof(S); }`,
    options: { A: "16", B: "8", C: "5", D: "24" },
    answer: "B",
    explanation: {
      summary: "Biến static và hàm thành viên không ảo KHÔNG nằm trong bộ nhớ của từng đối tượng struct.",
      steps: [
        "Chỉ có int a (offset 0..3) và char c (offset 4) chiếm chỗ → 5 byte.",
        "Làm tròn lên bội của alignof(int) = 4 → sizeof(S) = 8."
      ],
      slideRef: "C7 – Thành phần static (tr. 51–52)"
    }
  },
  {
    id: "P5-Q17", part: 5, num: 17, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct V { int x, y; };
V make(int a) { return {a, a * 2}; }
int main() {
  cout << make(3).y + make(4).x << " ";
  V v = make(2);
  V *p = &v;
  p->x += p->y;
  cout << v.x << v.y;
}`,
    options: { A: "10 24", B: "7 64", C: "10 62", D: "10 64" },
    answer: "D",
    explanation: {
      summary: "Hàm trả về struct và thao tác qua con trỏ struct.",
      steps: [
        "make(3) = {3, 6} → .y = 6; make(4) = {4, 8} → .x = 4 → 6 + 4 = 10.",
        "v = make(2) = {2, 4}; p->x += p->y → v.x = 6, v.y = 4 → in \"64\". Tổng: \"10 64\"."
      ],
      slideRef: "C7 – Truy cập đối tượng bằng . và -> (tr. 11)"
    }
  },
  {
    id: "P5-Q18", part: 5, num: 18, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `#pragma pack(push, 1)
struct P { char a; int b; double c; };
#pragma pack(pop)
struct Q { char a; int b; double c; };
int main() { cout << sizeof(P) << " " << sizeof(Q); }`,
    options: { A: "16 16", B: "13 13", C: "16 24", D: "13 16" },
    answer: "D",
    explanation: {
      summary: "#pragma pack(push, 1) tắt padding (căn lề 1 byte); #pragma pack(pop) khôi phục căn lề mặc định.",
      steps: [
        "P (pack 1): 1 + 4 + 8 = 13 byte.",
        "Q (mặc định): a@0, (đệm 3), b@4..7, c@8..15 → 16 byte. Kết quả: 13 16."
      ],
      slideRef: "C2 – sizeof & Struct Alignment"
    }
  },
  {
    id: "P5-Q19", part: 5, num: 19, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct S { char a; double b; int c; };
int main() { cout << offsetof(S, c) << " " << sizeof(S); }`,
    options: { A: "16 20", B: "16 24", C: "12 24", D: "9 13" },
    answer: "B",
    explanation: {
      summary: "offsetof(S, c) trả về độ lệch theo byte của thành viên c tính từ đầu struct S.",
      steps: [
        "a@0, đệm 7 byte (1..7), b@8..15 (căn 8), c@16..19 → offsetof(S, c) = 16.",
        "Tổng 20 byte, làm tròn lên bội của 8 (alignof(double)) → sizeof(S) = 24."
      ],
      slideRef: "Struct Alignment"
    }
  },
  {
    id: "P5-Q20", part: 5, num: 20, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct Value {
  int type;
  union { int i; double d; };
};
int main() {
  Value v;
  v.type = 1;
  v.d = 2.5;
  cout << sizeof(v) << " " << v.d * v.type;
}`,
    options: { A: "16 2.5", B: "24 2.5", C: "12 2.5", D: "16 2" },
    answer: "A",
    explanation: {
      summary: "Mẫu tagged union với union ẩn danh: truy cập trực tiếp v.d như thành viên của Value.",
      steps: [
        "type (int) @ 0..3; union ẩn danh kích thước 8, căn lề 8 → đặt tại offset 8..15 (đệm 4 byte).",
        "sizeof(v) = 16; v.d * v.type = 2.5 * 1 = 2.5 → in ra: 16 2.5."
      ],
      slideRef: "Struct & Union"
    }
  },
  {
    id: "P5-Q21", part: 5, num: 21, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct S { char *name; };
char buf[] = "An";
S a = {buf};
S b = a;
b.name[0] = 'B';
cout << a.name;`,
    options: { A: "Lỗi biên dịch", B: "B", C: "An", D: "Bn" },
    answer: "D",
    explanation: {
      summary: "Sao chép struct chứa con trỏ chỉ là sao chép nông (chép địa chỉ), nên a.name và b.name cùng trỏ tới mảng buf.",
      steps: [
        "b.name[0] = 'B' sửa trực tiếp buf[0] thành 'B' → buf thành \"Bn\".",
        "cout << a.name in ra \"Bn\"."
      ],
      slideRef: "C4 – Con trỏ & C7 – Shallow copy"
    }
  },
  {
    id: "P5-Q22", part: 5, num: 22, hard: false,
    prompt: "Khai báo nào HỢP LỆ?",
    code: `struct N1 { int v; N1 next; };   // (1)
struct N2 { int v; N2 *next; };  // (2)
struct N3 { int v; N3 arr[2]; }; // (3)`,
    options: { A: "Chỉ (2)", B: "Cả ba", C: "Chỉ (1)", D: "(1) và (2)" },
    answer: "A",
    explanation: {
      summary: "Một struct không thể chứa trực tiếp một thành viên (hoặc mảng) có kiểu chính nó vì kích thước sẽ vô hạn.",
      steps: [
        "(1) và (3) lỗi \"incomplete type\".",
        "(2) Con trỏ N2* luôn có kích thước cố định (8 byte) → hoàn toàn hợp lệ (nền tảng danh sách liên kết, cây)."
      ],
      slideRef: "C7 – Cấu trúc móc nối (tr. 36)"
    }
  },
  {
    id: "P5-Q23", part: 5, num: 23, hard: true,
    prompt: "Cho biết kết quả in ra (short 2 byte):",
    code: `struct S { short a; char b; };
S arr[5];
cout << sizeof(arr) << " " << (char*)&arr[3].b - (char*)arr;`,
    options: { A: "20 11", B: "15 14", C: "15 11", D: "20 14" },
    answer: "D",
    explanation: {
      summary: "Đừng quên byte đệm cuối struct (tail padding) để phần tử kế tiếp trong mảng vẫn căn lề đúng!",
      steps: [
        "sizeof(S): a@0..1, b@2 → 3 → làm tròn bội 2 → 4 byte.",
        "sizeof(arr) = 5 × 4 = 20.",
        "&arr[3].b cách arr: 3 × 4 + 2 = 14 byte → in ra: 20 14."
      ],
      trap: "Bỏ qua tail padding và tính sizeof(S) = 3.",
      slideRef: "Struct Alignment"
    }
  },
  {
    id: "P5-Q24", part: 5, num: 24, hard: false,
    prompt: "(Ngôn ngữ C99) Cho biết kết quả in ra:",
    code: `struct P { int x, y, z; };
struct P p = {.y = 5, 7};
printf("%d %d %d", p.x, p.y, p.z);`,
    options: { A: "0 5 7", B: "5 7 0", C: "7 5 0", D: "0 5 0" },
    answer: "A",
    explanation: {
      summary: "Trong C99 designated initializer, giá trị không ghi tên đứng ngay sau .y = 5 sẽ khởi tạo thành viên kế tiếp (z); các thành viên chưa nêu nhận 0.",
      steps: [
        ".y = 5 → p.y = 5.",
        "7 (kế tiếp y) → p.z = 7.",
        "p.x không được liệt kê → 0. Kết quả: 0 5 7."
      ],
      slideRef: "Struct Initialization (C99)"
    }
  },
  {
    id: "P5-Q25", part: 5, num: 25, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct S { int a[3]; };
S s = {{1, 2, 3}};
S *p = &s;
cout << p->a[1] + *(p->a + 2) + (*p).a[0] << " ";
int *q = p->a;
q++;
*q *= 10;
cout << s.a[1];`,
    options: { A: "6 20", B: "6 2", C: "6 30", D: "5 20" },
    answer: "A",
    explanation: {
      summary: "Truy cập mảng bên trong struct thông qua con trỏ struct và con trỏ phần tử.",
      steps: [
        "p->a[1] + *(p->a + 2) + (*p).a[0] = 2 + 3 + 1 = 6.",
        "q = p->a (&s.a[0]); q++ (&s.a[1]); *q *= 10 → s.a[1] = 20 → in ra: 6 20."
      ],
      slideRef: "C4 – Con trỏ & Mảng"
    }
  },
  {
    id: "P5-Q26", part: 5, num: 26, hard: true,
    prompt: "(Ngôn ngữ C, IEEE-754) Cho biết kết quả in ra:",
    code: `union { float f; unsigned u; } x;
x.f = -0.0f;
printf("%u %d", x.u >> 31, x.f == 0.0f);`,
    options: { A: "0 1", B: "1 0", C: "0 0", D: "1 1" },
    answer: "D",
    explanation: {
      summary: "Chuẩn IEEE-754 có cả +0.0 và -0.0 khác nhau ở bit dấu (bit 31), nhưng phép so sánh -0.0 == 0.0 trả về đúng (1).",
      steps: [
        "-0.0f có biểu diễn bit 0x80000000 → x.u >> 31 = 1.",
        "x.f == 0.0f trả về 1 (true) → in ra: 1 1."
      ],
      trap: "Nghĩ -0.0f không bằng 0.0f hoặc bit dấu của -0.0f bằng 0.",
      slideRef: "IEEE-754 & Union"
    }
  },
  {
    id: "P5-Q27", part: 5, num: 27, hard: false,
    prompt: "(Ngôn ngữ C, little-endian) Cho biết kết quả in ra:",
    code: `union Reg {
  unsigned int all;
  struct { unsigned char lo, hi, b2, b3; } bytes;
} r;
r.all = 0x12345678;
printf("%X %X", r.bytes.lo, r.bytes.hi);`,
    options: { A: "34 12", B: "12 34", C: "56 78", D: "78 56" },
    answer: "D",
    explanation: {
      summary: "Little-endian đặt byte thấp nhất ở địa chỉ nhỏ nhất (lo = 0x78), byte kế tiếp ở hi = 0x56.",
      steps: [
        "Trong bộ nhớ: lo = 0x78, hi = 0x56, b2 = 0x34, b3 = 0x12.",
        "In %X %X → \"78 56\"."
      ],
      slideRef: "Union & Little-endian"
    }
  },
  {
    id: "P5-Q28", part: 5, num: 28, hard: true,
    prompt: "(Ngôn ngữ C, little-endian) Cho biết kết quả in ra:",
    code: `union { int i; char c; } u;
u.i = 300;
u.c = 1;
printf("%d", u.i);`,
    options: { A: "257", B: "1", C: "301", D: "300" },
    answer: "A",
    explanation: {
      summary: "Ghi u.c = 1 chỉ ghi đè ĐÚNG 1 byte thấp nhất của u.i, 3 byte còn lại giữ nguyên!",
      steps: [
        "300 = 0x0000012C (byte 0 = 0x2C, byte 1 = 0x01, byte 2 = 0x00, byte 3 = 0x00).",
        "u.c = 1 thay byte 0 thành 0x01 → u.i thành 0x00000101 = 256 + 1 = 257."
      ],
      trap: "Nghĩ gán u.c = 1 sẽ xóa toàn bộ 4 byte của u.i thành 1.",
      slideRef: "Union & Little-endian"
    }
  },
  {
    id: "P5-Q29", part: 5, num: 29, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct P { int x = 5; int y; };
int main() {
  P p{};
  P q{7};
  cout << p.x << p.y << q.x << q.y;
}`,
    options: { A: "0070", B: "5079", C: "5070", D: "5075" },
    answer: "C",
    explanation: {
      summary: "Khởi tạo ngoặc nhọn {} dùng giá trị mặc định của thành viên nếu có (x = 5), thành viên còn lại khởi tạo 0 (y = 0).",
      steps: [
        "p{}: x = 5, y = 0.",
        "q{7}: x = 7 (ghi đè 5), y = 0 → in \"5070\"."
      ],
      slideRef: "C7 – Struct & Khởi tạo"
    }
  },
  {
    id: "P5-Q30", part: 5, num: 30, hard: false,
    prompt: "Dòng nào gây LỖI BIÊN DỊCH?",
    code: `struct S { int x; };
class C { int x; };
struct D : C {};
int main() {
  S s; s.x = 1; // (1)
  C c; c.x = 1; // (2)
  D d;          // (3)
}`,
    options: { A: "(1)", B: "(2)", C: "(3)", D: "(1) và (2)" },
    answer: "B",
    explanation: {
      summary: "Trong C++, struct mặc định public còn class mặc định private.",
      steps: [
        "(1) S::x là public → hợp lệ.",
        "(2) C::x là private → truy cập ngoài class gây LỖI BIÊN DỊCH.",
        "(3) Tạo đối tượng D không cần truy cập x → hợp lệ."
      ],
      slideRef: "C7 – struct vs class (tr. 5–6, 13)"
    }
  },
  {
    id: "P5-Q31", part: 5, num: 31, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct P { char n[20]; int age; };
P list[] = {{"A", 20}, {"B", 21}, {"C", 19}};
int n = sizeof(list) / sizeof(list[0]);
int k = 0;
for (int i = 1; i < n; i++)
  if (list[i].age < list[k].age) k = i;
cout << n << " " << list[k].n;`,
    options: { A: "72 C", B: "3 A", C: "3 C", D: "24 C" },
    answer: "C",
    explanation: {
      summary: "sizeof(list) / sizeof(list[0]) tính số phần tử (3) bất kể kích thước mỗi struct (24 byte).",
      steps: [
        "n = 3; người nhỏ tuổi nhất là C (19 tuổi) → in \"3 C\"."
      ],
      slideRef: "C4 – Kích thước mảng (tr. 26)"
    }
  },
  {
    id: "P5-Q32", part: 5, num: 32, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `struct S { double d; char c; };
S arr[2];
cout << sizeof(S) << " " << sizeof(arr) << " "
     << (char*)&arr[1] - (char*)&arr[0].c;`,
    options: { A: "9 18 1", B: "16 32 8", C: "9 18 8", D: "16 32 1" },
    answer: "B",
    explanation: {
      summary: "Struct có 7 byte đệm CUỐI (tail padding) để tổng kích thước chia hết cho 8 (căn lề của double).",
      steps: [
        "S: d@0..7, c@8, đệm 7 byte (9..15) → sizeof(S) = 16; sizeof(arr) = 32.",
        "&arr[1] ở byte 16; &arr[0].c ở byte 8 → hiệu = 16 - 8 = 8. Kết quả: 16 32 8."
      ],
      trap: "Nghĩ padding chỉ nằm giữa các thành viên.",
      slideRef: "Struct Alignment"
    }
  },
  {
    id: "P5-Q33", part: 5, num: 33, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct point { int x, y; };
int distance2(point a, point b) {
  return (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y);
}
double distance(point a, point b) { return sqrt(distance2(a, b)); }
int main() {
  point A = {0, 0}, B = {3, 4}, C = {-3, 4};
  cout << distance2(A, B) << " " << distance(A, B)
       << " " << (distance2(A, B) == distance2(A, C));
}`,
    options: { A: "25 5 0", B: "25 25 1", C: "7 2.64575 1", D: "25 5 1" },
    answer: "D",
    explanation: {
      summary: "So sánh bình phương khoảng cách bằng số nguyên tránh sai số dấu phẩy động của sqrt.",
      steps: [
        "distance2(A, B) = 3² + 4² = 25; distance(A, B) = sqrt(25) = 5.",
        "distance2(A, C) = (-3)² + 4² = 25 → bằng nhau → 1. Kết quả: 25 5 1."
      ],
      source: "Câu 1 tự luận đề 2023.2 (distance2, distance, tam giác cân)",
      slideRef: "C7 – Point (tr. 18–19)"
    }
  },
  {
    id: "P5-Q34", part: 5, num: 34, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct S { int v; };
S a[3] = {{1}, {2}, {3}};
S *p = a;
(p + 1)->v += (p + 2)->v;
p[2].v = p->v++;
cout << a[0].v << a[1].v << a[2].v;`,
    options: { A: "153", B: "152", C: "251", D: "252" },
    answer: "C",
    explanation: {
      summary: "p->v++ áp dụng hậu tố ++ lên thành viên v (chứ không phải con trỏ p).",
      steps: [
        "(p + 1)->v += (p + 2)->v → a[1].v = 2 + 3 = 5.",
        "p[2].v = p->v++: lấy giá trị cũ của a[0].v (= 1) gán cho a[2].v = 1, sau đó tăng a[0].v lên 2.",
        "In a[0].v, a[1].v, a[2].v → \"251\"."
      ],
      slideRef: "C4 – Con trỏ struct"
    }
  },
  {
    id: "P5-Q35", part: 5, num: 35, hard: false,
    prompt: "(Ngôn ngữ C) Cho biết kết quả in ra:",
    code: `union U { char c; int i; };
union U u = {65}; /* biến toàn cục */
int main(void) {
  printf("%c %d", u.c, u.i);
  return 0;
}`,
    options: { A: "65 65", B: "A 0", C: "A giá trị rác", D: "A 65" },
    answer: "D",
    explanation: {
      summary: "Khởi tạo union bằng {65} gán cho thành viên ĐẦU TIÊN (c = 65 = 'A'); vì u là biến toàn cục, 3 byte còn lại của union được khởi tạo bằng 0.",
      steps: [
        "u.c = 65 → %c in 'A'.",
        "4 byte của u (little-endian): 0x41 0x00 0x00 0x00 → u.i = 65 → %d in 65."
      ],
      slideRef: "Union"
    }
  },
  {
    id: "P5-Q36", part: 5, num: 36, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `struct In { char a; double b; };
struct Out { char x; In in; char y; };
int main() { cout << sizeof(In) << " " << sizeof(Out); }`,
    options: { A: "9 11", B: "16 18", C: "16 24", D: "16 32" },
    answer: "D",
    explanation: {
      summary: "Struct lồng nhau giữ nguyên kích thước và căn lề riêng của nó (không trộn padding với struct ngoài).",
      steps: [
        "In: a@0, đệm 7, b@8..15 → sizeof(In) = 16, alignof(In) = 8.",
        "Out: x@0, đệm 7, in@8..23 (16 byte), y@24 → 25 byte → làm tròn lên bội 8 → 32."
      ],
      slideRef: "Struct Alignment"
    }
  },
  {
    id: "P5-Q37", part: 5, num: 37, hard: false,
    prompt: "(Ngôn ngữ C, hệ 64-bit) Cho biết kết quả in ra:",
    code: `typedef struct Node { int v; struct Node *next; } Node, *PNode;
PNode p = (PNode)malloc(sizeof(Node));
printf("%zu %zu", sizeof(PNode), sizeof(*p));
free(p);`,
    options: { A: "16 8", B: "16 16", C: "8 16", D: "8 12" },
    answer: "C",
    explanation: {
      summary: "PNode là kiểu con trỏ struct Node* (8 byte); *p có kiểu struct Node (16 byte do padding).",
      steps: [
        "sizeof(PNode) = 8 (hệ 64-bit).",
        "sizeof(Node): v (4 byte) @ 0, đệm 4 byte, next (8 byte) @ 8..15 → 16. Kết quả: 8 16."
      ],
      trap: "Cộng 4 + 8 = 12 mà quên 4 byte đệm trước con trỏ next.",
      slideRef: "Struct Alignment & typedef"
    }
  },
  {
    id: "P5-Q38", part: 5, num: 38, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `struct Arr { int d[3]; };
Arr inc(Arr a) {
  for (int &x : a.d) x++;
  return a;
}
int main() {
  Arr a = {{1, 2, 3}};
  Arr b = inc(a);
  cout << a.d[0] << b.d[2];
}`,
    options: { A: "14", B: "13", C: "23", D: "24" },
    answer: "A",
    explanation: {
      summary: "Khác với mảng trần (decay thành con trỏ), mảng bọc trong struct truyền theo giá trị sẽ được sao chép toàn bộ.",
      steps: [
        "inc(a) tăng bản sao thành {2, 3, 4} rồi trả về gán cho b.",
        "a gốc không đổi (a.d[0] = 1); b.d[2] = 4 → in \"14\"."
      ],
      slideRef: "C5 – Truyền tham trị (tr. 12)"
    }
  },
  {
    id: "P5-Q39", part: 5, num: 39, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct P { int x; int y; };
P *ps = new P[3]{{1, 2}, {3, 4}};
cout << ps[1].y + (ps + 2)->x + (*ps).y;
delete[] ps;`,
    options: { A: "9", B: "Giá trị không xác định", C: "6", D: "7" },
    answer: "C",
    explanation: {
      summary: "Phần tử thứ 3 trong new P[3]{{1,2},{3,4}} thiếu giá trị khởi tạo nên tự khởi tạo về {0, 0}.",
      steps: [
        "ps[1].y = 4.",
        "(ps + 2)->x = ps[2].x = 0.",
        "(*ps).y = ps[0].y = 2 → 4 + 0 + 2 = 6."
      ],
      slideRef: "C4 – Cấp phát động (tr. 29)"
    }
  },
  {
    id: "P5-Q40", part: 5, num: 40, hard: false,
    prompt: "(Ngôn ngữ C, little-endian) Cho biết kết quả in ra:",
    code: `union Color {
  unsigned int rgb;
  struct { unsigned char b, g, r, a; } ch;
} c;
c.rgb = 0;
c.ch.r = 255;
c.ch.b = 0x10;
printf("%06X", c.rgb);`,
    options: { A: "FF10", B: "10FF00", C: "1000FF", D: "FF0010" },
    answer: "D",
    explanation: {
      summary: "Trên máy little-endian, thứ tự byte từ thấp đến cao là b (byte 0), g (byte 1), r (byte 2), a (byte 3).",
      steps: [
        "c.rgb = (a << 24) | (r << 16) | (g << 8) | b = 0x00FF0010.",
        "%06X in hệ 16 chữ hoa, tối thiểu 6 ký tự, đệm 0 → \"FF0010\"."
      ],
      slideRef: "Union & Little-endian"
    }
  }
]);

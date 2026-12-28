// PHẦN VII. TEMPLATE, ĐỆ QUY, ALIGNMENT, MACRO, ENUM, TYPEDEF, STATIC (40 câu)
window.ET2031_QUESTIONS = (window.ET2031_QUESTIONS || []).concat([
  {
    id: "P7-Q1", part: 7, num: 1, hard: true,
    prompt: "Có bao nhiêu hàm calc khác nhau được trình biên dịch sinh ra (instantiate)?",
    code: `template <class T> T calc(T a) { return a < 0 ? -a : a; }
int main() {
  cout << calc<char>(65) << calc('A') << calc(4) << calc(4u) << calc<int>('B');
}`,
    options: { A: "3", B: "5", C: "4", D: "2" },
    answer: "A",
    explanation: {
      summary: "Mỗi KIỂU T khác nhau sinh ra đúng 1 phiên bản hàm; lời gọi trùng kiểu T dùng lại phiên bản đã sinh.",
      steps: [
        "calc<char>(65) → T = char (mới #1).",
        "calc('A') → T = char (dùng lại #1).",
        "calc(4) → T = int (mới #2).",
        "calc(4u) → T = unsigned int (mới #3 — chú ý hậu tố u!).",
        "calc<int>('B') → T = int (dùng lại #2). Tổng: 3 hàm."
      ],
      trap: "Đếm theo số lời gọi (5) hoặc quên 4u là unsigned int khác int.",
      source: "Nâng cấp câu 15 đề 2022.1 và câu 2 đề 2023.1",
      slideRef: "C5 – Hàm mẫu template (tr. 21)"
    }
  },
  {
    id: "P7-Q2", part: 7, num: 2, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `template <class T> T Max(T a, T b) { return a > b ? a : b; }
int main() {
  cout << sizeof(Max(2, 3) + Max('a', 'b')) << " "
       << Max<double>(2, 3.5) << " " << Max('a', 'B');
}`,
    options: { A: "4 3 a", B: "4 3.5 97", C: "1 3.5 a", D: "4 3.5 a" },
    answer: "D",
    explanation: {
      summary: "Xác định kiểu trả về của từng lời gọi template Max<T>.",
      steps: [
        "Max(2, 3) (int) + Max('a', 'b') (char) → kết quả kiểu int → sizeof = 4.",
        "Max<double>(2, 3.5): chỉ định T = double → 3.5.",
        "Max('a', 'B'): T = char, 'a'(97) > 'B'(66) → trả char 'a' → in 'a'. Kết quả: 4 3.5 a."
      ],
      source: "Biến thể câu 13 đề 2023.2 (sizeof(Count(2.0) + ...))",
      slideRef: "C5 – Hàm mẫu template (tr. 21)"
    }
  },
  {
    id: "P7-Q3", part: 7, num: 3, hard: false,
    prompt: "Lời gọi nào gây LỖI BIÊN DỊCH?",
    code: `template <class T> T Max(T a, T b) { return a > b ? a : b; }
Max(2, 3);            // (1)
Max(2, 3.5);          // (2)
Max<double>(2, 3.5);  // (3)
Max('x', 'y');        // (4)`,
    options: { A: "(2)", B: "(4)", C: "(1)", D: "(3)" },
    answer: "A",
    explanation: {
      summary: "Khi tự suy diễn kiểu T cho template, trình biên dịch KHÔNG tự chuyển đổi kiểu ngầm giữa các đối số.",
      steps: [
        "(2) Max(2, 3.5): đối số 1 suy ra T = int, đối số 2 suy ra T = double → mâu thuẫn → LỖI BIÊN DỊCH.",
        "(3) Max<double>(2, 3.5): đã chỉ định T = double tường minh nên 2 chuyển sang 2.0 hợp lệ."
      ],
      slideRef: "C5 – Hàm mẫu template (tr. 21)"
    }
  },
  {
    id: "P7-Q4", part: 7, num: 4, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `template <class T> struct C {
  static int n;
  C() { n++; }
};
template <class T> int C<T>::n = 0;
int main() {
  C<int> a, b;
  C<double> c;
  C<int> d;
  cout << C<int>::n << C<double>::n << C<char>::n;
}`,
    options: { A: "440", B: "400", C: "310", D: "311" },
    answer: "C",
    explanation: {
      summary: "C<int>, C<double>, C<char> là BA LỚP ĐỘC LẬP, mỗi lớp sở hữu bản sao biến static n riêng!",
      steps: [
        "C<int> tạo 3 đối tượng (a, b, d) → C<int>::n = 3.",
        "C<double> tạo 1 đối tượng (c) → C<double>::n = 1.",
        "C<char> chưa tạo đối tượng nào → C<char>::n = 0 → in \"310\"."
      ],
      trap: "Nghĩ biến static n dùng chung giữa mọi kiểu T.",
      slideRef: "C5 (tr. 21) & C7 – static (tr. 52)"
    }
  },
  {
    id: "P7-Q5", part: 7, num: 5, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `template <class T> string type(T) { return "T"; }
template <> string type<int>(int) { return "int"; }
string type(double) { return "dbl"; }
int main() {
  cout << type(1) << type(1.0) << type('c') << type(1.0f);
}`,
    options: { A: "intdblTT", B: "intdblintdbl", C: "intdblTdbl", D: "TdblTT" },
    answer: "A",
    explanation: {
      summary: "Ưu tiên phân giải nạp chồng: khớp chính xác > chuyển kiểu; nếu hàm thường và template khớp tốt ngang nhau thì chọn hàm thường.",
      steps: [
        "type(1) (int): template chuyên biệt T=int khớp chính xác → \"int\".",
        "type(1.0) (double): hàm thường type(double) khớp chính xác → \"dbl\".",
        "type('c') (char): template T=char khớp chính xác → \"T\".",
        "type(1.0f) (float): template T=float khớp chính xác (còn type(double) cần nâng kiểu float→double) → chọn template → \"T\". Tổng: \"intdblTT\"."
      ],
      trap: "Nghĩ float sẽ đi vào hàm thường type(double).",
      slideRef: "C5 – Overload & Template (tr. 19–21)"
    }
  },
  {
    id: "P7-Q6", part: 7, num: 6, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `template <int N> int twice() { return N * 2; }
template <int N> struct Fact { enum { v = N * Fact<N - 1>::v }; };
template <> struct Fact<0> { enum { v = 1 }; };
int main() { cout << Fact<5>::v << " " << twice<3>(); }`,
    options: { A: "120 6", B: "120 3", C: "5 6", D: "Lỗi biên dịch" },
    answer: "A",
    explanation: {
      summary: "Template nhận tham số hằng số nguyên (non-type template parameter) và tính giai thừa lúc biên dịch (metaprogramming).",
      steps: [
        "Fact<5>::v = 5! = 120 (dừng tại Fact<0>::v = 1).",
        "twice<3>() = 3 × 2 = 6 → in ra: 120 6."
      ],
      slideRef: "C5 – Template (tr. 21)"
    }
  },
  {
    id: "P7-Q7", part: 7, num: 7, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `template <class T, int N> int len(T (&)[N]) { return N; }
int main() {
  int a[7];
  char s[] = "hi";
  cout << len(a) << len(s);
}`,
    options: { A: "22", B: "73", C: "83", D: "72" },
    answer: "B",
    explanation: {
      summary: "Tham chiếu tới mảng T (&)[N] giữ nguyên kích thước mảng để template suy ra N (kể cả ký tự '\\0' của xâu).",
      steps: [
        "len(a) = 7.",
        "s = \"hi\" có 3 phần tử ('h', 'i', '\\0') → len(s) = 3 → in \"73\"."
      ],
      trap: "Nghĩ len(s) = strlen(s) = 2.",
      slideRef: "C4 (tr. 12) & C5 (tr. 21)"
    }
  },
  {
    id: "P7-Q8", part: 7, num: 8, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `void loop() {
  static int v = 0;
  if (v < 3) {
    cout << ++v;
    loop();
    cout << v;
  }
}
int main() { loop(); }`,
    options: { A: "123333", B: "123321", C: "123", D: "111222" },
    answer: "A",
    explanation: {
      summary: "v là biến static dùng CHUNG cho mọi tầng đệ quy (không có bản riêng cho từng tầng).",
      steps: [
        "Đi xuống: v lần lượt tăng 1, 2, 3 → in \"1\", \"2\", \"3\".",
        "Tầng 4 thấy v == 3 → không vào if, quay lui.",
        "Khi 3 tầng trên quay lui, lệnh cout << v đều đọc giá trị HIỆN TẠI của v (= 3) → in \"3\", \"3\", \"3\". Tổng: \"123333\"."
      ],
      trap: "Nghĩ mỗi tầng nhớ giá trị v cũ (ra 123321 – chỉ đúng nếu v là biến cục bộ thường/tham số).",
      source: "Nâng cấp câu 11 đề 2022.1",
      slideRef: "C7 – Biến static (tr. 52)"
    }
  },
  {
    id: "P7-Q9", part: 7, num: 9, hard: false,
    prompt: "Cho biết giá trị f(13):",
    code: `int f(int v) {
  if (v == 0) return 0;
  return 1 + (v & 1 ? f(v - 1) : f(v / 2));
}`,
    options: { A: "13", B: "7", C: "4", D: "6" },
    answer: "D",
    explanation: {
      summary: "Đếm số bước đưa v về 0: lẻ (v & 1 == 1) thì trừ 1, chẵn thì chia đôi.",
      steps: [
        "13 → 12 → 6 → 3 → 2 → 1 → 0: đúng 6 bước → f(13) = 6."
      ],
      source: "Biến thể câu 34 đề 2024.1 (func(7))",
      slideRef: "C2 (tr. 4) & C5 – Đệ quy"
    }
  },
  {
    id: "P7-Q10", part: 7, num: 10, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void p(int n) {
  if (n == 0) return;
  cout << n;
  p(n - 1);
  cout << n;
}
int main() { p(3); }`,
    options: { A: "321321", B: "3210123", C: "123321", D: "321123" },
    answer: "D",
    explanation: {
      summary: "Lệnh in trước lời gọi chạy theo thứ tự đi xuống (3, 2, 1); lệnh in sau lời gọi chạy khi quay lui (1, 2, 3).",
      steps: [
        "p(3): in 3 → p(2): in 2 → p(1): in 1 → p(0) return → in 1 → in 2 → in 3 → \"321123\"."
      ],
      slideRef: "C5 – Đệ quy"
    }
  },
  {
    id: "P7-Q11", part: 7, num: 11, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int calls = 0;
int fib(int n) {
  calls++;
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}
int main() {
  int r = fib(5);
  cout << r << " " << calls;
}`,
    options: { A: "8 15", B: "5 9", C: "5 15", D: "5 5" },
    answer: "C",
    explanation: {
      summary: "Tính giá trị fib(5) và tổng số lần gọi hàm theo công thức truy hồi C(n) = 1 + C(n-1) + C(n-2).",
      steps: [
        "fib: fib(0)=0, fib(1)=1, fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=5.",
        "Số lần gọi: C(0)=1, C(1)=1, C(2)=3, C(3)=5, C(4)=9, C(5)=1+9+5=15 → \"5 15\"."
      ],
      slideRef: "C5 – Đệ quy"
    }
  },
  {
    id: "P7-Q12", part: 7, num: 12, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void f(int n, int s) {
  if (n == 0) return;
  s += n;
  f(n - 1, s);
  cout << s << " ";
}
int main() { f(3, 0); }`,
    options: { A: "6 6 6 ", B: "3 5 6 ", C: "3 3 3 ", D: "6 5 3 " },
    answer: "D",
    explanation: {
      summary: "s truyền theo giá trị nên mỗi tầng giữ giá trị s riêng; lệnh in nằm sau lời gọi đệ quy nên tầng sâu nhất in trước.",
      steps: [
        "Tầng n=3: s = 3; tầng n=2: s = 5; tầng n=1: s = 6.",
        "Quay lui in lần lượt: 6 5 3."
      ],
      slideRef: "C5 – Tham trị & Đệ quy"
    }
  },
  {
    id: "P7-Q13", part: 7, num: 13, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int rev(int n, int r = 0) {
  return n == 0 ? r : rev(n / 10, r * 10 + n % 10);
}
int main() { cout << rev(1230); }`,
    options: { A: "3210", B: "321", C: "1230", D: "0321" },
    answer: "B",
    explanation: {
      summary: "Đệ quy đuôi đảo ngược chữ số nguyên; chữ số 0 đứng đầu tự động biến mất ở kiểu int.",
      steps: [
        "(1230, 0) → (123, 0) → (12, 3) → (1, 32) → (0, 321) → trả 321."
      ],
      slideRef: "C5 – Tham số mặc định & Đệ quy"
    }
  },
  {
    id: "P7-Q14", part: 7, num: 14, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int isEven(int n);
int isOdd(int n) { return n == 0 ? 0 : isEven(n - 1); }
int isEven(int n) { return n == 0 ? 1 : isOdd(n - 1); }
int main() { cout << isEven(4) << isOdd(7) << isOdd(4); }`,
    options: { A: "111", B: "010", C: "110", D: "101" },
    answer: "C",
    explanation: {
      summary: "Đệ quy tương hỗ (mutual recursion) sử dụng prototype int isEven(int n); để hai hàm gọi lẫn nhau.",
      steps: [
        "isEven(4) = 1, isOdd(7) = 1, isOdd(4) = 0 → \"110\"."
      ],
      slideRef: "C5 – Prototype của hàm (tr. 4, 14)"
    }
  },
  {
    id: "P7-Q15", part: 7, num: 15, hard: false,
    prompt: "Điều gì xảy ra khi gọi f(5)?",
    code: `int f(int n) {
  if (n == 0) return 0;
  return n + f(n - 2);
}`,
    options: { A: "Trả về 8", B: "Trả về 0", C: "Trả về 9", D: "Đệ quy không dừng dẫn tới tràn stack" },
    answer: "D",
    explanation: {
      summary: "n giảm 2 mỗi bước: 5 → 3 → 1 → -1 → -3 ... nhảy vọt qua điều kiện dừng n == 0!",
      steps: [
        "Đệ quy vô hạn gây tràn bộ nhớ stack (stack overflow).",
        "Điều kiện dừng an toàn phải là: if (n <= 0) return 0;."
      ],
      slideRef: "C5 – Đệ quy"
    }
  },
  {
    id: "P7-Q16", part: 7, num: 16, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void bin(int n) {
  if (n > 1) bin(n / 2);
  cout << n % 2;
}
int main() { bin(10); cout << " "; bin(1); }`,
    options: { A: "1010 01", B: "1010 1", C: "101 1", D: "0101 1" },
    answer: "B",
    explanation: {
      summary: "Đệ quy in biểu diễn nhị phân từ bit cao xuống bit thấp (nhờ gọi đệ quy trước rồi mới in phần dư).",
      steps: [
        "bin(10): 10 → 5 → 2 → 1, quay lui in: 1, 0, 1, 0 → \"1010\".",
        "bin(1): không gọi đệ quy, in \"1\" → \"1010 1\"."
      ],
      slideRef: "C5 – Đệ quy"
    }
  },
  {
    id: "P7-Q17", part: 7, num: 17, hard: false,
    prompt: "Số lần di chuyển đĩa tối thiểu của bài toán Tháp Hà Nội với 5 đĩa, theo hàm sau:",
    code: `int moves(int n) { return n == 0 ? 0 : 2 * moves(n - 1) + 1; }`,
    options: { A: "25", B: "31", C: "32", D: "10" },
    answer: "B",
    explanation: {
      summary: "Hệ thức truy hồi M(n) = 2·M(n-1) + 1 với M(0) = 0 có nghiệm M(n) = 2ⁿ - 1.",
      steps: [
        "M(5) = 2⁵ - 1 = 32 - 1 = 31."
      ],
      slideRef: "C5 – Đệ quy"
    }
  },
  {
    id: "P7-Q18", part: 7, num: 18, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int sum(int *a, int n) { return n == 0 ? 0 : a[n - 1] + sum(a, n - 1); }
int mx(int *a, int n) {
  if (n == 1) return a[0];
  int m = mx(a + 1, n - 1);
  return a[0] > m ? a[0] : m;
}
int main() {
  int a[] = {3, 9, 2, 7};
  cout << sum(a, 4) << " " << mx(a, 4);
}`,
    options: { A: "12 9", B: "21 9", C: "21 3", D: "21 7" },
    answer: "B",
    explanation: {
      summary: "Hai cách đệ quy trên mảng: giảm kích thước n ở cuối (sum) hoặc dịch con trỏ a + 1 ở đầu (mx).",
      steps: [
        "sum = 3 + 9 + 2 + 7 = 21.",
        "mx = max(3, 9, 2, 7) = 9 → in \"21 9\"."
      ],
      slideRef: "C4 & C5 – Đệ quy trên mảng"
    }
  },
  {
    id: "P7-Q19", part: 7, num: 19, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void r(const char *s) {
  if (*s) { r(s + 1); cout << *s; }
}
int main() { r("abc"); }`,
    options: { A: "a", B: "abc", C: "cba", D: "cbaabc" },
    answer: "C",
    explanation: {
      summary: "Gọi đệ quy tiến tới cuối xâu ('\\0') trước, sau đó in ký tự khi quay lui → in ngược xâu.",
      steps: [
        "Đi xuống 'a' → 'b' → 'c' → '\\0' dừng; quay lui in 'c', 'b', 'a' → \"cba\"."
      ],
      slideRef: "C4 – Con trỏ xâu & Đệ quy"
    }
  },
  {
    id: "P7-Q20", part: 7, num: 20, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `struct S { char c; double d; };
struct alignas(32) A { int x; };
int main() { cout << alignof(S) << " " << sizeof(S) << " " << sizeof(A); }`,
    options: { A: "8 16 4", B: "1 9 4", C: "8 16 32", D: "8 9 32" },
    answer: "C",
    explanation: {
      summary: "alignof(S) là yêu cầu căn lề lớn nhất trong các thành viên; alignas(32) buộc kích thước cũng làm tròn thành bội của 32.",
      steps: [
        "alignof(S) = alignof(double) = 8; sizeof(S) = 16.",
        "alignas(32) làm sizeof(A) tăng từ 4 lên 32 → \"8 16 32\"."
      ],
      slideRef: "Alignment (alignof / alignas)"
    }
  },
  {
    id: "P7-Q21", part: 7, num: 21, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct T { char a[3]; short b; char c; };
int main() { cout << sizeof(T) << " " << alignof(T); }`,
    options: { A: "6 1", B: "7 2", C: "8 4", D: "8 2" },
    answer: "D",
    explanation: {
      summary: "Căn lề lớn nhất trong T là alignof(short) = 2.",
      steps: [
        "a[3]@0..2, đệm 1 byte, b@4..5, c@6 → 7 byte → làm tròn lên bội 2 → sizeof(T) = 8.",
        "alignof(T) = 2 → \"8 2\"."
      ],
      slideRef: "Struct Alignment"
    }
  },
  {
    id: "P7-Q22", part: 7, num: 22, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct X { char a; double b; char c; int d; };
struct Y { double b; int d; char a; char c; };
int main() { cout << sizeof(X) << " " << sizeof(Y); }`,
    options: { A: "16 16", B: "24 16", C: "24 24", D: "14 14" },
    answer: "B",
    explanation: {
      summary: "Cùng các thành viên nhưng sắp xếp từ lớn đến nhỏ giúp giảm đáng kể padding.",
      steps: [
        "X: a@0, đệm 7, b@8..15, c@16, đệm 3, d@20..23 → 24.",
        "Y: b@0..7, d@8..11, a@12, c@13 → 14 → làm tròn bội 8 → 16. Kết quả: 24 16."
      ],
      slideRef: "Struct Alignment"
    }
  },
  {
    id: "P7-Q23", part: 7, num: 23, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `#define SQ(x) x * x
#define SQ2(x) ((x) * (x))
int main() {
  cout << SQ(2 + 3) << " " << 100 / SQ2(5) << " " << 100 / SQ(5);
}`,
    options: { A: "25 4 100", B: "11 4 100", C: "25 4 4", D: "11 4 4" },
    answer: "B",
    explanation: {
      summary: "Macro chỉ là THAY THẾ VĂN BẢN thuần túy ở giai đoạn tiền xử lý, không bọc ngoặc sẵn.",
      steps: [
        "SQ(2 + 3) → 2 + 3 * 2 + 3 = 2 + 6 + 3 = 11.",
        "100 / SQ2(5) → 100 / ((5) * (5)) = 100 / 25 = 4.",
        "100 / SQ(5) → 100 / 5 * 5 = (100 / 5) * 5 = 100 → \"11 4 100\"."
      ],
      trap: "Tính 2+3=5 trước rồi thay vào SQ, hoặc quên thiếu ngoặc ngoài của SQ(5).",
      slideRef: "Tiền xử lý Macro #define"
    }
  },
  {
    id: "P7-Q24", part: 7, num: 24, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `#define MAX(a, b) ((a) > (b) ? (a) : (b))
int main() {
  int x = 5, y = 3;
  int z = MAX(x++, y);
  cout << x << z;
}`,
    options: { A: "65", B: "75", C: "66", D: "76" },
    answer: "D",
    explanation: {
      summary: "Macro đánh giá tham số nhiều lần gây lỗi tác dụng phụ (side effect) khi truyền x++!",
      steps: [
        "Khai triển: int z = ((x++) > (y) ? (x++) : (y));",
        "Lần 1 ở điều kiện: 5 > 3 (đúng), sau đó x tăng lên 6.",
        "Lần 2 ở nhánh true: trả về 6 cho z, sau đó x tăng lên 7 → x = 7, z = 6 → \"76\"."
      ],
      trap: "Tính như hàm thật (std::max chỉ đánh giá x++ đúng 1 lần nên ra x=6, z=5).",
      slideRef: "Macro #define vs inline (C5 tr. 16)"
    }
  },
  {
    id: "P7-Q25", part: 7, num: 25, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `#define STR(x) #x
#define CAT(a, b) a##b
int main() {
  int xy = 7;
  cout << STR(1 + 2) << CAT(x, y);
}`,
    options: { A: "37", B: "3xy", C: "1 + 27", D: "1 + 2xy" },
    answer: "C",
    explanation: {
      summary: "Toán tử tiền xử lý # biến tham số thành xâu nguyên văn; ## dán hai token thành một định danh.",
      steps: [
        "STR(1 + 2) → \"1 + 2\" (không tính thành 3!).",
        "CAT(x, y) → xy → giá trị biến xy = 7 → in liền \"1 + 27\"."
      ],
      slideRef: "Tiền xử lý Macro (# và ##)"
    }
  },
  {
    id: "P7-Q26", part: 7, num: 26, hard: false,
    prompt: "Cho biết giá trị của r:",
    code: `#define ABS(x) x < 0 ? -x : x
int main() {
  int r = ABS(-3 + 1);
  cout << r;
}`,
    options: { A: "4", B: "2", C: "-2", D: "-4" },
    answer: "A",
    explanation: {
      summary: "Thiếu ngoặc quanh tham số x làm dấu trừ chỉ đổi dấu số hạng đầu tiên.",
      steps: [
        "Khai triển: r = -3 + 1 < 0 ? - -3 + 1 : -3 + 1.",
        "Điều kiện -2 < 0 đúng → chọn -(-3) + 1 = 3 + 1 = 4!"
      ],
      slideRef: "Tiền xử lý Macro #define"
    }
  },
  {
    id: "P7-Q27", part: 7, num: 27, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `#define DEBUG 0
int main() {
#if DEBUG
  cout << "D";
#endif
#ifdef DEBUG
  cout << "E";
#endif
#ifndef RELEASE
  cout << "R";
#endif
}`,
    options: { A: "DER", B: "ER", C: "R", D: "E" },
    answer: "B",
    explanation: {
      summary: "#if kiểm tra GIÁ TRỊ biểu thức (0 là sai), còn #ifdef chỉ kiểm tra macro ĐÃ ĐƯỢC ĐỊNH NGHĨA hay chưa (bất kể giá trị 0).",
      steps: [
        "#if DEBUG (0 → sai): bỏ qua \"D\".",
        "#ifdef DEBUG (đã định nghĩa → đúng): in \"E\".",
        "#ifndef RELEASE (chưa định nghĩa → đúng): in \"R\" → \"ER\"."
      ],
      slideRef: "Biên dịch có điều kiện (#if / #ifdef)"
    }
  },
  {
    id: "P7-Q28", part: 7, num: 28, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `#define N 2 + 3
const int M = 2 + 3;
int main() { cout << N * 2 << " " << M * 2; }`,
    options: { A: "8 8", B: "10 10", C: "8 10", D: "10 8" },
    answer: "C",
    explanation: {
      summary: "#define thay văn bản trực tiếp nên dính bẫy độ ưu tiên; const int tính sẵn giá trị 5.",
      steps: [
        "N * 2 → 2 + 3 * 2 = 2 + 6 = 8.",
        "M * 2 = 5 * 2 = 10 → in ra: 8 10."
      ],
      slideRef: "Macro #define vs const"
    }
  },
  {
    id: "P7-Q29", part: 7, num: 29, hard: false,
    prompt: "Đoạn code sau có vấn đề gì?",
    code: `#define PRINT(x) cout << x;
int main() {
  if (1) PRINT(1); else PRINT(2);
}`,
    options: {
      A: "In ra 1",
      B: "Lỗi biên dịch: else không khớp với if",
      C: "In ra 2",
      D: "In ra 12"
    },
    answer: "B",
    explanation: {
      summary: "Dấu chấm phẩy thừa trong macro biến câu lệnh thành if (1) cout << 1;; else ..., làm đứt liên kết giữa if và else.",
      steps: [
        "Dấu ; thứ hai là câu lệnh rỗng kết thúc hoàn toàn lệnh if.",
        "else đứng sau trở thành \"else mồ côi\" → LỖI BIÊN DỊCH."
      ],
      slideRef: "Tiền xử lý Macro #define"
    }
  },
  {
    id: "P7-Q30", part: 7, num: 30, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `enum Color { RED = 2, GREEN, BLUE = 0, WHITE, BLACK = GREEN + WHITE };
int main() { cout << GREEN << WHITE << BLACK; }`,
    options: { A: "311", B: "324", C: "314", D: "213" },
    answer: "C",
    explanation: {
      summary: "Hằng enum không gán tường minh có giá trị bằng hằng ngay trước nó cộng thêm 1.",
      steps: [
        "RED = 2 → GREEN = 3.",
        "BLUE = 0 → WHITE = 1.",
        "BLACK = GREEN + WHITE = 3 + 1 = 4 → in \"314\"."
      ],
      source: "Biến thể câu 8, 19 đề 2023.1/2023.2 và câu 6 đề 2024.1",
      slideRef: "Kiểu liệt kê enum"
    }
  },
  {
    id: "P7-Q31", part: 7, num: 31, hard: false,
    prompt: "Dòng nào gây LỖI BIÊN DỊCH?",
    code: `enum Old { A1 = 1, B1 };
enum class New { A = 1, B };
int main() {
  int x = B1;          // (1)
  int y = (int)New::B; // (2)
  New e = New::A;      // (3)
  int z = e;           // (4)
}`,
    options: { A: "(4)", B: "(1)", C: "(2)", D: "(3)" },
    answer: "A",
    explanation: {
      summary: "enum class (C++11) có kiểu mạnh: KHÔNG tự chuyển đổi ngầm sang int, bắt buộc phải ép kiểu tường minh.",
      steps: [
        "(1) enum thường tự chuyển sang int → hợp lệ.",
        "(2) ép tường minh (int)New::B → hợp lệ.",
        "(4) int z = e; cố chuyển ngầm New sang int → LỖI BIÊN DỊCH."
      ],
      slideRef: "enum vs enum class"
    }
  },
  {
    id: "P7-Q32", part: 7, num: 32, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `enum Day { MON, TUE, WED };
int main() {
  Day d = WED;
  d = (Day)(d + 1);
  cout << d << " " << sizeof(d);
}`,
    options: { A: "0 4", B: "3 1", C: "3 4", D: "MON 4" },
    answer: "C",
    explanation: {
      summary: "Hằng enum đầu tiên mặc định bằng 0 (MON=0, TUE=1, WED=2); cộng 1 không tự quay vòng về MON; kích thước nền thường bằng sizeof(int) = 4.",
      steps: [
        "d = (Day)(2 + 1) = (Day)3 → cout in số 3.",
        "sizeof(d) = 4 → \"3 4\"."
      ],
      slideRef: "Kiểu liệt kê enum"
    }
  },
  {
    id: "P7-Q33", part: 7, num: 33, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `enum State { IDLE, RUN, STOP };
int main() {
  State s = RUN;
  switch (s) {
    case IDLE: cout << "I";
    case RUN:  cout << "R";
    case STOP: cout << "S";
    default:   cout << "D";
  }
}`,
    options: { A: "RSD", B: "IRSD", C: "RD", D: "R" },
    answer: "A",
    explanation: {
      summary: "switch không có câu lệnh break nên xảy ra fall-through: chạy từ case RUN xuống hết cả case STOP và default.",
      steps: [
        "Nhảy vào case RUN → in \"R\" → rơi xuống case STOP → in \"S\" → rơi xuống default → in \"D\" → \"RSD\"."
      ],
      slideRef: "switch fall-through"
    }
  },
  {
    id: "P7-Q34", part: 7, num: 34, hard: true,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `typedef char *PCHAR;
#define PCH char *
int main() {
  PCHAR a, b;
  PCH c, d;
  cout << sizeof(a) << sizeof(b) << sizeof(c) << sizeof(d);
}`,
    options: { A: "8811", B: "1111", C: "8881", D: "8888" },
    answer: "C",
    explanation: {
      summary: "Sự khác biệt kinh điển giữa typedef (tạo tên kiểu thật sự) và #define (thay văn bản).",
      steps: [
        "PCHAR a, b; → cả a và b đều là char* (8 byte, 8 byte).",
        "PCH c, d; → khai triển thành char * c, d; → c là char* (8 byte), còn d chỉ là char (1 byte)!",
        "In ra: \"8881\"."
      ],
      trap: "Tưởng PCH c, d cũng tạo 2 con trỏ như PCHAR a, b.",
      source: "Liên hệ typedef PCHAR trong đề 2023.1 (tự luận)",
      slideRef: "typedef vs #define"
    }
  },
  {
    id: "P7-Q35", part: 7, num: 35, hard: true,
    prompt: "Dòng nào gây LỖI BIÊN DỊCH?",
    code: `typedef char *PCHAR;
char buf[] = "abc";
int main() {
  const PCHAR p = buf;
  p[0] = 'X'; // (1)
  p++;        // (2)
}`,
    options: { A: "Chỉ (2)", B: "Không dòng nào lỗi", C: "Chỉ (1)", D: "Cả (1) và (2)" },
    answer: "A",
    explanation: {
      summary: "const PCHAR KHÔNG tương đương const char*! const áp lên cả kiểu PCHAR (tức là con trỏ) → char *const (con trỏ hằng).",
      steps: [
        "p là char *const: ĐƯỢC sửa dữ liệu *p / p[0] = 'X' → (1) hợp lệ.",
        "KHÔNG được thay đổi địa chỉ con trỏ p++ → (2) LỖI BIÊN DỊCH."
      ],
      trap: "Thay văn bản const PCHAR thành const char* như macro (sai hoàn toàn vì PCHAR là typedef).",
      source: "Liên hệ typedef const PCHAR LPCHAR trong đề 2023.1",
      slideRef: "typedef & const pointer"
    }
  },
  {
    id: "P7-Q36", part: 7, num: 36, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `typedef int Row[3];
int main() {
  Row m[2] = {{1, 2, 3}, {4, 5, 6}};
  cout << sizeof(Row) << " " << m[1][2] << " " << sizeof(m);
}`,
    options: { A: "12 6 12", B: "12 6 24", C: "3 6 6", D: "4 6 8" },
    answer: "B",
    explanation: {
      summary: "typedef đặt tên cho kiểu mảng: Row là int[3] (12 byte), nên Row m[2] tương đương int m[2][3] (24 byte).",
      steps: [
        "sizeof(Row) = 3 × 4 = 12.",
        "m[1][2] = 6.",
        "sizeof(m) = 2 × 12 = 24 → \"12 6 24\"."
      ],
      slideRef: "C4 – Mảng 2 chiều & typedef"
    }
  },
  {
    id: "P7-Q37", part: 7, num: 37, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int f() { static int c = 10; return c--; }
int main() {
  int a = f() + f();
  cout << a << " " << f();
}`,
    options: { A: "19 9", B: "21 8", C: "20 10", D: "19 8" },
    answer: "D",
    explanation: {
      summary: "Biến static c giữ giá trị giữa các lần gọi; hậu tố c-- trả giá trị cũ rồi mới giảm.",
      steps: [
        "Lần 1 trả 10 (c=9), lần 2 trả 9 (c=8) → a = 10 + 9 = 19.",
        "Lần 3 trả 8 (c=7) → in ra: 19 8."
      ],
      slideRef: "C7 – Biến static (tr. 52)"
    }
  },
  {
    id: "P7-Q38", part: 7, num: 38, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int g(int x) {
  static int s = x * 2;
  s += x;
  return s;
}
int main() { cout << g(1) << " " << g(5) << " " << g(10); }`,
    options: { A: "2 7 17", B: "3 10 20", C: "3 15 30", D: "3 8 18" },
    answer: "D",
    explanation: {
      summary: "Biến static cục bộ chỉ chạy dòng khởi tạo ĐÚNG MỘT LẦN ở lần gọi đầu tiên (với x = 1); các lần gọi sau bỏ qua hoàn toàn dòng khởi tạo!",
      steps: [
        "g(1): khởi tạo s = 1 * 2 = 2, rồi s += 1 → s = 3.",
        "g(5): bỏ qua dòng static, chạy s += 5 → s = 8.",
        "g(10): chạy s += 10 → s = 18 → in ra: 3 8 18."
      ],
      trap: "Tưởng dòng static int s = x * 2; chạy lại với mỗi x mới (ra 3 15 30).",
      slideRef: "C7 – Biến static (tr. 52)"
    }
  },
  {
    id: "P7-Q39", part: 7, num: 39, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 1;
namespace N { int x = 2; }
int main() {
  int x = 3;
  {
    int x = 4;
    cout << x << ::x << N::x;
  }
  cout << x;
}`,
    options: { A: "4124", B: "1123", C: "4323", D: "4123" },
    answer: "D",
    explanation: {
      summary: "Phạm vi khối trong che khối ngoài; ::x truy cập biến toàn cục; N::x truy cập biến trong namespace N.",
      steps: [
        "Trong khối { }: x = 4, ::x = 1, N::x = 2 → \"412\".",
        "Ra ngoài khối: x của main = 3 → \"4123\"."
      ],
      slideRef: "C2 – Phạm vi khối (tr. 10)"
    }
  },
  {
    id: "P7-Q40", part: 7, num: 40, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `template <class T = int, int N = 3> struct Arr { T d[N]; };
int main() {
  cout << sizeof(Arr<>) << " " << sizeof(Arr<char, 5>) << " " << sizeof(Arr<double>);
}`,
    options: { A: "12 5 24", B: "12 5 12", C: "12 20 24", D: "3 5 3" },
    answer: "A",
    explanation: {
      summary: "Class template có thể khai báo giá trị mặc định cho các tham số kiểu và hằng số.",
      steps: [
        "Arr<> = Arr<int, 3> → 3 × 4 = 12.",
        "Arr<char, 5> → 5 × 1 = 5.",
        "Arr<double> = Arr<double, 3> → 3 × 8 = 24 → \"12 5 24\"."
      ],
      slideRef: "C5 – Template (tr. 21)"
    }
  }
]);

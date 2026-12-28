// PHẦN III. LẬP TRÌNH HƯỚNG ĐỐI TƯỢNG (CLASS) (40 câu)
window.ET2031_QUESTIONS = (window.ET2031_QUESTIONS || []).concat([
  {
    id: "P3-Q1", part: 3, num: 1, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class X {
  int id;
public:
  X(int i) : id(i) { cout << id; }
  ~X() { cout << id; }
};
int main() {
  X a(1);
  { X b(2); }
  X c(3);
}`,
    options: { A: "122133", B: "123321", C: "122313", D: "122331" },
    answer: "D",
    explanation: {
      summary: "Đối tượng cục bộ bị hủy ngay khi ra khỏi khối { } chứa nó, theo thứ tự NGƯỢC với thứ tự tạo (LIFO).",
      steps: [
        "X a(1) tạo → in 1.",
        "Vào khối trong: X b(2) tạo → in 2; hết khối → b hủy → in 2.",
        "X c(3) tạo → in 3.",
        "Hết main: c hủy trước (3), rồi a hủy sau (1) → chuỗi: 122331."
      ],
      source: "Biến thể câu 4 đề 2024.1",
      slideRef: "C7 – Constructor & Destructor (tr. 22–25)"
    }
  },
  {
    id: "P3-Q2", part: 3, num: 2, hard: true,
    prompt: "Cho biết kết quả in ra toàn bộ chương trình:",
    code: `class X {
public:
  X() { cout << "1"; }
  ~X() { cout << "0"; }
};
X g;
int main() {
  X a[2];
  {
    static X s;
    X t;
  }
  X *p = new X;
}`,
    options: { A: "11110100000", B: "111110100000", C: "1111100000", D: "11111010000" },
    answer: "D",
    explanation: {
      summary: "Xác định chính xác thời điểm tạo và hủy của từng loại đối tượng (toàn cục, mảng cục bộ, static cục bộ, cấp phát động).",
      steps: [
        "g toàn cục tạo trước main → \"1\" (hủy cuối cùng sau main).",
        "a[2] tạo 2 đối tượng → \"11\" (hủy khi hết main).",
        "Vào khối: s static cục bộ tạo lần đầu → \"1\" (hủy sau main, trước g); t cục bộ tạo → \"1\".",
        "Hết khối: t bị hủy ngay → \"0\".",
        "new X tạo 1 đối tượng → \"1\", KHÔNG có delete nên KHÔNG bao giờ gọi destructor!",
        "Hết main: a[1], a[0] hủy (\"00\"), rồi s hủy (\"0\"), cuối cùng g hủy (\"0\") → tổng 6 số 1, 5 số 0: 11111010000."
      ],
      trap: "Tính cả destructor cho đối tượng tạo bằng new X (ra 6 số 0).",
      source: "Nâng cấp câu 4 đề 2024.1",
      slideRef: "C7 – Constructor, Destructor & static (tr. 22–23, 52)"
    }
  },
  {
    id: "P3-Q3", part: 3, num: 3, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `class N {
  int v;
public:
  N(int v = 0) : v(v) { cout << v; }
  ~N() { cout << v; }
};
int main() {
  N a(1), b = 2, c = a;
}`,
    options: { A: "1212", B: "12121", C: "12211", D: "121121" },
    answer: "B",
    explanation: {
      summary: "c = a gọi copy constructor ngầm định do trình biên dịch tự sinh (nó chỉ sao chép thành viên v, KHÔNG chạy code in của constructor N(int)).",
      steps: [
        "a(1): gọi N(1) → in 1.",
        "b = 2: chuyển đổi ngầm gọi N(2) → in 2.",
        "c = a: gọi copy constructor mặc định → c.v = 1, KHÔNG in gì.",
        "Hết main, hủy ngược thứ tự: c (in 1), b (in 2), a (in 1) → tổng: 12121."
      ],
      trap: "Nghĩ c = a cũng in ra 1 (ra 121121).",
      term: { name: "Copy constructor ngầm định", desc: "Nếu không tự viết, trình biên dịch sinh constructor sao chép từng thành viên (memberwise copy); nó không chạy code của các constructor bạn viết." },
      source: "Nâng cấp câu 3 đề 2022.1",
      slideRef: "C7 – Copy constructor (tr. 26–28)"
    }
  },
  {
    id: "P3-Q4", part: 3, num: 4, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class A { public: A() { cout << "A"; } ~A() { cout << "~A"; } };
class B : public A { public: B() { cout << "B"; } ~B() { cout << "~B"; } };
class C : public B {
  A a;
public:
  C() { cout << "C"; }
  ~C() { cout << "~C"; }
};
int main() { C c; }`,
    options: { A: "AABC~C~B~A~A", B: "ABAC~C~A~B~A", C: "ABAC~A~B~C~A", D: "CABA~A~B~A~C" },
    answer: "B",
    explanation: {
      summary: "Thứ tự xây dựng đối tượng: (1) Các lớp CƠ SỞ từ gốc → (2) Các THÀNH VIÊN theo thứ tự khai báo → (3) Thân constructor. Hủy theo thứ tự đúng NGƯỢC LẠI.",
      steps: [
        "Tạo c: lớp cơ sở B (gọi A trước → \"A\", rồi B → \"B\") → thành viên a (\"A\") → thân C (\"C\") = \"ABAC\".",
        "Hủy c: thân ~C → thành viên ~a (~A) → ~B → ~A = \"~C~A~B~A\"."
      ],
      slideRef: "C7 – Kế thừa & Constructor/Destructor (tr. 3, 22–23)"
    }
  },
  {
    id: "P3-Q5", part: 3, num: 5, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `class Base {
public:
  void f() { cout << "Bf "; }
  virtual void g() { cout << "Bg "; }
  void h() { f(); g(); }
};
class Der : public Base {
public:
  void f() { cout << "Df "; }
  void g() override { cout << "Dg "; }
};
int main() {
  Base *p = new Der;
  p->f(); p->g(); p->h();
}`,
    options: { A: "Bf Dg Bf Dg", B: "Df Dg Df Dg", C: "Bf Bg Bf Bg", D: "Bf Dg Df Dg" },
    answer: "A",
    explanation: {
      summary: "Hàm thường (non-virtual) chọn theo kiểu con trỏ lúc biên dịch (static binding); hàm virtual chọn theo kiểu đối tượng thật lúc chạy (dynamic binding).",
      steps: [
        "p->f(): f không ảo, p kiểu Base* → \"Bf \".",
        "p->g(): g là ảo, đối tượng thật là Der → \"Dg \".",
        "p->h(): bên trong Base::h(), this có kiểu Base* → f() gọi Base::f() (\"Bf \"); g() là hàm ảo → gọi Der::g() (\"Dg \")."
      ],
      trap: "Tưởng gọi thông qua hàm h() của Base thì cả g() cũng gọi Base::g().",
      term: { name: "Dynamic binding (liên kết động)", desc: "Cơ chế chọn hàm ảo theo kiểu thực của đối tượng khi chạy, thông qua bảng hàm ảo (vtable)." },
      source: "Nâng cấp câu 36 đề 2024.1",
      slideRef: "C7 – Kế thừa & Đa hình"
    }
  },
  {
    id: "P3-Q6", part: 3, num: 6, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `class A {
public:
  A() { show(); }
  virtual void show() { cout << "A"; }
};
class B : public A {
public:
  B() { show(); }
  void show() override { cout << "B"; }
};
int main() { B b; }`,
    options: { A: "BB", B: "BA", C: "AA", D: "AB" },
    answer: "D",
    explanation: {
      summary: "Gọi hàm ảo bên trong constructor/destructor KHÔNG đi xuống lớp dẫn xuất.",
      steps: [
        "Khi constructor A() chạy, phần B của đối tượng chưa được khởi tạo → đối tượng đang có kiểu động là A → gọi A::show() in \"A\".",
        "Sau đó constructor B() chạy, đối tượng đã là B → gọi B::show() in \"B\" → kết quả \"AB\"."
      ],
      trap: "Áp dụng máy móc \"virtual luôn gọi bản của lớp con\" → chọn BB.",
      slideRef: "C7 – Constructor & Hàm ảo"
    }
  },
  {
    id: "P3-Q7", part: 3, num: 7, hard: false,
    prompt: "Chương trình sau gặp lỗi gì khi chạy?",
    code: `class Array {
  int *data;
public:
  Array(int n) { data = new int[n]; }
  ~Array() { delete[] data; }
};
int main() {
  Array A(10), B(5);
  B = A;
}`,
    options: {
      A: "Không lỗi vì B đã được cấp phát vùng nhớ riêng",
      B: "Lỗi biên dịch vì chưa định nghĩa operator=",
      C: "Chỉ rò rỉ bộ nhớ, không có lỗi khác",
      D: "Vùng nhớ của A bị giải phóng 2 lần, vùng nhớ ban đầu của B bị rò rỉ"
    },
    answer: "D",
    explanation: {
      summary: "Toán tử gán = mặc định chỉ sao chép nông (shallow copy): gán B.data = A.data.",
      steps: [
        "Hậu quả 1: Địa chỉ mảng 5 phần tử ban đầu của B bị ghi đè mất → rò rỉ bộ nhớ (memory leak).",
        "Hậu quả 2: A.data và B.data cùng trỏ tới mảng 10 phần tử → khi hết main, cả ~B() và ~A() cùng delete[] vùng nhớ này → double free!",
        "Cách sửa: Tuân thủ Quy tắc 3 (Rule of Three) – tự viết destructor, copy constructor và operator= sao chép sâu."
      ],
      term: { name: "Shallow copy / Deep copy", desc: "Sao chép nông chỉ chép giá trị con trỏ (hai đối tượng dùng chung vùng nhớ); sao chép sâu cấp phát vùng mới và chép nội dung." },
      source: "Biến thể câu 8 đề 2022.1",
      slideRef: "C7 – DynamicArray & Copy (tr. 46–49)"
    }
  },
  {
    id: "P3-Q8", part: 3, num: 8, hard: false,
    prompt: "Dòng nào gây LỖI BIÊN DỊCH?",
    code: `class N {
  int v;
public:
  N(int v = 0) : v(v) {}
  N operator+(const N &o) const { return N(v + o.v); }
};
int main() {
  N a(1);
  N b = a + 5; // (1)
  N c = 5 + a; // (2)
  N d = a + a; // (3)
}`,
    options: { A: "(1)", B: "(3)", C: "(2)", D: "Không có dòng nào lỗi" },
    answer: "C",
    explanation: {
      summary: "Khi operator+ là HÀM THÀNH VIÊN, toán hạng bên TRÁI bắt buộc phải là đối tượng kiểu N (trình biên dịch không chuyển đổi ngầm toán hạng trái).",
      steps: [
        "(1) a + 5 ≡ a.operator+(N(5)) → hợp lệ nhờ constructor chuyển đổi ngầm N(int).",
        "(2) 5 + a ≡ 5.operator+(a) → int không có hàm thành viên → LỖI BIÊN DỊCH.",
        "Cách sửa (giống Program 9.5 trong Slide C7): khai báo friend N operator+(const N&, const N&)."
      ],
      source: "Biến thể câu 4 đề 2022.1 (friend operator+)",
      slideRef: "C7 – Nạp chồng toán tử, Program 9.5 (tr. 41–44)"
    }
  },
  {
    id: "P3-Q9", part: 3, num: 9, hard: false,
    prompt: "Đoạn chương trình sau có lỗi gì?",
    code: `class A {
  int x = 1;
protected:
  int y = 2;
public:
  int z = 3;
};
class B : public A {
public:
  int sum() { return x + y + z; }
};`,
    options: {
      A: "Lỗi biên dịch: x là private của A, B không truy cập được",
      B: "Lỗi biên dịch: B thiếu constructor",
      C: "Không lỗi, sum() trả về 6",
      D: "Lỗi biên dịch: y là protected nên B không truy cập được"
    },
    answer: "A",
    explanation: {
      summary: "Trong class, các thành viên khai báo trước nhãn truy cập mặc định là private. Lớp con KHÔNG truy cập trực tiếp được thành viên private của lớp cha.",
      steps: [
        "x là private của A → B không truy cập được (dù kế thừa public) → Lỗi biên dịch.",
        "y là protected và z là public → B truy cập được."
      ],
      slideRef: "C7 – Bảng quyền truy cập (tr. 13)"
    }
  },
  {
    id: "P3-Q10", part: 3, num: 10, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class C {
public:
  static int n;
  C() { n++; }
  C(const C &) { n += 10; }
  ~C() { n--; }
};
int C::n = 0;
void f(C c) {}
int main() {
  C a;
  f(a);
  C b = a;
  cout << C::n;
}`,
    options: { A: "12", B: "20", C: "2", D: "21" },
    answer: "B",
    explanation: {
      summary: "Truyền đối tượng theo giá trị vào hàm f(C c) sẽ gọi copy constructor khi vào hàm và gọi destructor khi kết thúc hàm.",
      steps: [
        "C a; → C() → n = 1.",
        "f(a); → tạo tham số c bằng copy constructor (n = 11), hết f thì ~c() hủy (n = 10).",
        "C b = a; → copy constructor → n = 20.",
        "In C::n = 20 (a và b chỉ bị hủy sau khi in, lúc hết main)."
      ],
      trap: "Quên rằng truyền theo giá trị tạo và hủy một bản sao.",
      slideRef: "C7 – Copy constructor & static (tr. 26, 52)"
    }
  },
  {
    id: "P3-Q11", part: 3, num: 11, hard: false,
    prompt: "Đoạn code sau có lỗi gì?",
    code: `class P {
  int x = 5;
public:
  int get() { return x; }
};
void show(const P &p) { cout << p.get(); }`,
    options: {
      A: "Lỗi biên dịch: gọi hàm không const trên đối tượng const",
      B: "Lỗi biên dịch: không thể truyền tham chiếu const",
      C: "Không lỗi, in ra 5",
      D: "Lỗi khi chạy: p là tham chiếu treo"
    },
    answer: "A",
    explanation: {
      summary: "Trên một đối tượng/tham chiếu const, chỉ được gọi các hàm thành viên có từ khóa const ở cuối chữ ký.",
      steps: [
        "p có kiểu const P&, nhưng get() không được đánh dấu const → trình biên dịch từ chối (dù thực tế get() không sửa x).",
        "Sửa: int get() const { return x; }."
      ],
      slideRef: "C7 – Hàm thành viên & const"
    }
  },
  {
    id: "P3-Q12", part: 3, num: 12, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class A { public: virtual void who() { cout << "A"; } };
class B : public A { public: void who() override { cout << "B"; } };
void f(A a) { a.who(); }
void g(A &a) { a.who(); }
int main() {
  B b;
  f(b); g(b);
  A x = b; x.who();
}`,
    options: { A: "BBA", B: "BBB", C: "ABA", D: "AAA" },
    answer: "C",
    explanation: {
      summary: "Đa hình chỉ hoạt động qua CON TRỎ hoặc THAM CHIẾU. Truyền/gán theo giá trị vào lớp cha gây ra hiện tượng cắt lát đối tượng (object slicing).",
      steps: [
        "f(b): truyền theo giá trị A a → cắt lát, a là đối tượng A thật → in \"A\".",
        "g(b): truyền tham chiếu A& → liên kết động tới B → in \"B\".",
        "A x = b: sao chép theo giá trị → cắt lát → x.who() in \"A\". Kết quả: ABA."
      ],
      term: { name: "Object slicing", desc: "Khi gán/chép đối tượng lớp con vào biến kiểu lớp cha (không phải con trỏ/tham chiếu), phần riêng của lớp con bị cắt bỏ." },
      slideRef: "C7 – Kế thừa & Đa hình"
    }
  },
  {
    id: "P3-Q13", part: 3, num: 13, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class Base {
public:
  virtual ~Base() { cout << "~Base "; }
};
class Der : public Base {
  int *buf;
public:
  Der() { buf = new int[10]; }
  ~Der() { delete[] buf; cout << "~Der "; }
};
int main() {
  Base *p = new Der;
  delete p;
}`,
    options: { A: "~Der ~Base ", B: "~Der ", C: "~Base ", D: "~Base ~Der " },
    answer: "A",
    explanation: {
      summary: "Nhờ virtual ~Base(), lệnh delete p qua con trỏ lớp cha sẽ gọi đúng destructor của lớp con Der trước, rồi tự động gọi ~Base().",
      steps: [
        "~Der() giải phóng buf và in \"~Der \".",
        "Tiếp theo ~Base() chạy và in \"~Base \".",
        "Lưu ý: nếu bỏ virtual ở ~Base(), delete p là UB (thường chỉ chạy ~Base và rò rỉ buf)."
      ],
      slideRef: "C7 – Destructor & Kế thừa (tr. 23)"
    }
  },
  {
    id: "P3-Q14", part: 3, num: 14, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `class Counter {
  int v = 0;
public:
  Counter &inc() { v++; return *this; }
  Counter add() { v += 10; return *this; }
  int get() { return v; }
};
int main() {
  Counter c;
  c.inc().inc().add().inc();
  cout << c.get();
}`,
    options: { A: "3", B: "12", C: "2", D: "13" },
    answer: "B",
    explanation: {
      summary: "Phân biệt trả về tham chiếu Counter& (trả chính c) với trả về giá trị Counter (trả bản sao tạm).",
      steps: [
        "c.inc() → c.v = 1 (trả về c).",
        ".inc() → c.v = 2 (trả về c).",
        ".add() → tăng c.v lên 12, nhưng trả về một BẢN SAO tạm thời (v = 12).",
        ".inc() cuối cùng tăng v trên BẢN SAO tạm (lên 13), rồi bản sao bị hủy → c.v vẫn là 12!"
      ],
      trap: "Không để ý add() thiếu dấu & ở kiểu trả về.",
      slideRef: "C7 – Con trỏ this (tr. 31–33) & C5 (tr. 18)"
    }
  },
  {
    id: "P3-Q15", part: 3, num: 15, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class Digit {
  int v;
public:
  Digit(int v = 0) : v(v) {}
  friend ostream &operator<<(ostream &out, const Digit &d) {
    if (d.v < 10) out << '0';
    return out << d.v;
  }
};
int main() { cout << Digit(5) << ":" << Digit(12) << ":" << 7; }`,
    options: { A: "05:12:07", B: "05:12:7", C: "5:12:7", D: "05:012:07" },
    answer: "B",
    explanation: {
      summary: "operator<< nạp chồng cho Digit chỉ được gọi khi in đối tượng kiểu Digit, không áp dụng cho số int thuần túy.",
      steps: [
        "Digit(5): 5 < 10 → in \"05\".",
        "Digit(12): 12 >= 10 → in \"12\".",
        "7 là int thường → dùng operator<< chuẩn của int → in \"7\". Tổng: \"05:12:7\"."
      ],
      trap: "Nghĩ số 7 cuối cũng tự động thành 07.",
      source: "Lớp Digit trong đề 2023.1 (tự luận)",
      slideRef: "C7 – Friend operator<< (tr. 42–43)"
    }
  },
  {
    id: "P3-Q16", part: 3, num: 16, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class C {
  int v;
public:
  C(int v) : v(v) {}
  C &operator++() { ++v; return *this; }
  C operator++(int) { C t = *this; v += 10; return t; }
  int get() const { return v; }
};
int main() {
  C a(1);
  C b = a++;
  C c = ++a;
  cout << a.get() << " " << b.get() << " " << c.get();
}`,
    options: { A: "12 1 2", B: "12 1 12", C: "12 11 12", D: "3 1 3" },
    answer: "B",
    explanation: {
      summary: "operator++(int) có tham số giả int là toán tử HẬU TỐ (a++); operator++() không tham số là TIỀN TỐ (++a).",
      steps: [
        "C b = a++: gọi bản hậu tố → lưu t = 1, tăng a.v += 10 (a.v = 11), trả về t → b.v = 1.",
        "C c = ++a: gọi bản tiền tố → tăng a.v lên 12, trả về *this → c.v = 12.",
        "In ra: 12 1 12."
      ],
      slideRef: "C7 – Nạp chồng toán tử (tr. 41, 59)"
    }
  },
  {
    id: "P3-Q17", part: 3, num: 17, hard: true,
    prompt: "Cho biết kết quả khi chạy:",
    code: `class P {
  int b, a;
public:
  P(int x) : a(x), b(a * 2) {}
  void show() { cout << a << " " << b; }
};
int main() { P p(5); p.show(); }`,
    options: { A: "a = 5, b có giá trị không xác định", B: "Lỗi biên dịch vì sai thứ tự khởi tạo", C: "10 5", D: "5 10" },
    answer: "A",
    explanation: {
      summary: "Các thành viên được khởi tạo theo THỨ TỰ KHAI BÁO trong lớp (b trước, a sau), KHÔNG theo thứ tự viết trong danh sách khởi tạo!",
      steps: [
        "b khai báo trước a, nên b(a * 2) chạy TRƯỚC khi a được khởi tạo.",
        "Lúc đó a chứa giá trị rác → b nhận giá trị không xác định (UB).",
        "Sau đó a(x) gán a = 5. (Trình biên dịch chỉ cảnh báo với -Wall, không báo lỗi biên dịch.)"
      ],
      trap: "Đọc từ trái sang phải a(x), b(a * 2) rồi kết luận ra 5 10.",
      slideRef: "C7 – Constructor"
    }
  },
  {
    id: "P3-Q18", part: 3, num: 18, hard: false,
    prompt: "Đoạn code sau có lỗi gì?",
    code: `class A {
  int x = 1;
public:
  static int f() { return x; }
};`,
    options: {
      A: "Lỗi biên dịch: x là private",
      B: "Lỗi khi chạy vì chưa có đối tượng",
      C: "Lỗi biên dịch: hàm static không truy cập được thành viên không static",
      D: "Không lỗi, A::f() trả về 1"
    },
    answer: "C",
    explanation: {
      summary: "Hàm thành viên static thuộc về LỚP, không gắn với đối tượng cụ thể nào nên không có con trỏ this.",
      steps: [
        "Do không có this, hàm static không thể truy cập thành viên dữ liệu không static như x → lỗi biên dịch.",
        "Hàm static chỉ truy cập được các biến/hàm static khác (hoặc qua một đối tượng truyền vào)."
      ],
      slideRef: "C7 – Các hàm static trong class (tr. 53)"
    }
  },
  {
    id: "P3-Q19", part: 3, num: 19, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `class A {
public:
  void f(int) { cout << "Ai "; }
  void f(double) { cout << "Ad "; }
};
class B : public A {
public:
  void f(int) { cout << "Bi "; }
};
int main() {
  B b;
  b.f(2.5);
  b.A::f(2.5);
}`,
    options: { A: "Ad Ad", B: "Bi Ad", C: "Lỗi biên dịch", D: "Bi Bi" },
    answer: "B",
    explanation: {
      summary: "Hiện tượng CHE TÊN (name hiding): định nghĩa hàm f trong B sẽ che toàn bộ các hàm cùng tên f của lớp cha A, bất kể danh sách tham số.",
      steps: [
        "b.f(2.5): trình biên dịch chỉ thấy B::f(int) → ép 2.5 thành 2 → in \"Bi \".",
        "b.A::f(2.5): chỉ định rõ phạm vi lớp A → chọn đúng A::f(double) → in \"Ad \".",
        "Muốn \"mở che\" trong B phải thêm: using A::f;."
      ],
      trap: "Nghĩ nạp chồng hàm (overload) tự động hoạt động xuyên qua lớp cha – con.",
      slideRef: "C7 – Kế thừa & Phạm vi lớp (tr. 5)"
    }
  },
  {
    id: "P3-Q20", part: 3, num: 20, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class T {
public:
  T() { cout << "+"; }
  ~T() { cout << "-"; }
};
int main() {
  T t;
  T *a = new T[2];
  delete[] a;
  cout << "|";
}`,
    options: { A: "+++---|", B: "+++--|-", C: "++-|-", D: "+++-|-" },
    answer: "B",
    explanation: {
      summary: "new T[2] gọi constructor 2 lần; delete[] a gọi destructor cho từng phần tử trước khi in \"|\".",
      steps: [
        "T t; → \"+\".",
        "new T[2] → \"++\".",
        "delete[] a → \"--\".",
        "cout << \"|\" → \"|\".",
        "Hết main, t bị hủy → \"-\". Tổng: \"+++--|-\"."
      ],
      slideRef: "C7 (tr. 22–23) & C4 – new[]/delete[] (tr. 29)"
    }
  },
  {
    id: "P3-Q21", part: 3, num: 21, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class C {
public:
  C() { cout << "D"; }
  C(const C &) { cout << "C"; }
};
void f(C x) {}
void g(const C &x) {}
int main() {
  C a;
  f(a);
  g(a);
  C b = a;
  C c(a);
}`,
    options: { A: "DCCCC", B: "DDCC", C: "DCCC", D: "DCC" },
    answer: "C",
    explanation: {
      summary: "Đếm chính xác các tình huống gọi Copy Constructor.",
      steps: [
        "C a; → constructor mặc định (\"D\").",
        "f(a): truyền theo giá trị → copy constructor (\"C\").",
        "g(a): truyền tham chiếu const → KHÔNG sao chép.",
        "C b = a và C c(a): đều là khởi tạo sao chép → \"C\" và \"C\". Tổng: \"DCCC\"."
      ],
      slideRef: "C7 – Copy constructor (tr. 26–28)"
    }
  },
  {
    id: "P3-Q22", part: 3, num: 22, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class Number {
protected:
  int value;
public:
  Number(int v = 0) { cout << (value = v); }
};
class Square : public Number {
public:
  Square(int v = 0) : Number(v * 2) { cout << value * v; }
};
int main() { Square a(3); }`,
    options: { A: "69", B: "Lỗi biên dịch: value là protected", C: "618", D: "39" },
    answer: "C",
    explanation: {
      summary: "Constructor lớp cha chạy trước; thành viên protected được lớp con truy cập bình thường.",
      steps: [
        "Square(3) gọi Number(3 * 2) = Number(6): gán value = 6 và in \"6\".",
        "Thân Square(3): value = 6, v = 3 → value * v = 18 → in \"18\".",
        "Kết quả liền nhau: \"618\"."
      ],
      source: "Biến thể câu 5 đề 2022.1",
      slideRef: "C7 – Quyền protected & Kế thừa (tr. 13)"
    }
  },
  {
    id: "P3-Q23", part: 3, num: 23, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `class A {
public:
  virtual void f(int x = 1) { cout << "A" << x; }
};
class B : public A {
public:
  void f(int x = 2) override { cout << "B" << x; }
};
int main() {
  A *p = new B;
  p->f();
}`,
    options: { A: "B2", B: "A2", C: "B1", D: "A1" },
    answer: "C",
    explanation: {
      summary: "Hàm ảo được chọn ĐỘNG lúc chạy (B::f), nhưng GIÁ TRỊ MẶC ĐỊNH của tham số được gắn TĨNH lúc biên dịch theo kiểu của con trỏ (A*).",
      steps: [
        "Kiểu động của *p là B → gọi B::f.",
        "Kiểu tĩnh của p là A* → lấy tham số mặc định từ A::f là x = 1.",
        "Kết quả: \"B1\"."
      ],
      trap: "Nghĩ gọi B::f nên lấy luôn x = 2 (chọn B2).",
      slideRef: "C5 (tr. 6) & C7 – Hàm ảo"
    }
  },
  {
    id: "P3-Q24", part: 3, num: 24, hard: false,
    prompt: "Dòng nào gây LỖI BIÊN DỊCH?",
    code: `class Shape { public: virtual double area() = 0; };
class Circle : public Shape {
public:
  double area() override { return 3.14; }
};
int main() {
  Circle c;
  Shape *p = &c; // (1)
  Shape &r = c;  // (2)
  Shape s;       // (3)
}`,
    options: { A: "Không có dòng nào lỗi", B: "(2)", C: "(1)", D: "(3)" },
    answer: "D",
    explanation: {
      summary: "Lớp chứa hàm thuần ảo (= 0) là lớp trừu tượng (abstract class): không thể khởi tạo đối tượng trực tiếp.",
      steps: [
        "(3) Shape s; cố tạo đối tượng của lớp trừu tượng → LỖI BIÊN DỊCH.",
        "(1) Shape* và (2) Shape& hoàn toàn hợp lệ – đây chính là cách dùng đa hình."
      ],
      slideRef: "C7 – Lớp trừu tượng"
    }
  },
  {
    id: "P3-Q25", part: 3, num: 25, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `class N {
  int v;
public:
  N(int v) : v(v) { cout << "C" << v << " "; }
  ~N() { cout << "D" << v << " "; }
};
int main() {
  N a = 1;
  a = 2;
  cout << "| ";
}`,
    options: { A: "C1 C2 D2 | D2 ", B: "C1 C2 D2 | D1 ", C: "C1 C2 | D2 D1 ", D: "C1 | D1 " },
    answer: "A",
    explanation: {
      summary: "a = 2 là phép GÁN: trình biên dịch tạo đối tượng tạm N(2), gán sang a, rồi hủy ngay đối tượng tạm ở cuối câu lệnh.",
      steps: [
        "N a = 1;: khởi tạo trực tiếp → \"C1 \".",
        "a = 2;: tạo đối tượng tạm N(2) (\"C2 \"), gán a.v = 2, hủy đối tượng tạm (\"D2 \").",
        "In \"| \".",
        "Hết main: hủy a (lúc này a.v đã là 2!) → \"D2 \". Tổng: \"C1 C2 D2 | D2 \"."
      ],
      trap: "Nghĩ a vẫn giữ v = 1 khi bị hủy.",
      slideRef: "C7 – Constructor & Destructor (tr. 22–23)"
    }
  },
  {
    id: "P3-Q26", part: 3, num: 26, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class A { public: A() { cout << "A"; } };
class B { public: B() { cout << "B"; } };
class C : public B, public A {
  A a;
  B b;
public:
  C() : b(), a(), A(), B() { cout << "C"; }
};
int main() { C c; }`,
    options: { A: "ABABC", B: "CBAAB", C: "BAABC", D: "BABAC" },
    answer: "C",
    explanation: {
      summary: "Thứ tự viết trong danh sách khởi tạo : b(), a(), A(), B() KHÔNG quyết định thứ tự thực thi.",
      steps: [
        "(1) Lớp cơ sở theo thứ tự khai báo kế thừa (: public B, public A) → B, rồi A (\"BA\").",
        "(2) Thành viên theo thứ tự khai báo trong class (A a; B b;) → a, rồi b (\"AB\").",
        "(3) Thân constructor C() → \"C\". Tổng: \"BAABC\"."
      ],
      slideRef: "C7 – Kế thừa & Constructor"
    }
  },
  {
    id: "P3-Q27", part: 3, num: 27, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class A {
  int x = 5;
public:
  int &get() { return x; }
  int val() const { return x; }
};
int main() {
  A a;
  a.get() = 10;
  a.get()++;
  cout << a.val();
}`,
    options: { A: "Lỗi biên dịch", B: "5", C: "10", D: "11" },
    answer: "D",
    explanation: {
      summary: "Hàm get() trả về THAM CHIẾU int& tới thành viên x, nên a.get() là lvalue – có thể gán và tăng trực tiếp.",
      steps: [
        "a.get() = 10 → x = 10.",
        "a.get()++ → x = 11.",
        "a.val() trả 11."
      ],
      slideRef: "C5 – Hàm trả về tham chiếu (tr. 18)"
    }
  },
  {
    id: "P3-Q28", part: 3, num: 28, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class L { public: L() { cout << "L"; } };
void f() {
  static L l;
  cout << "f";
}
int main() { f(); f(); f(); }`,
    options: { A: "Lfff", B: "fff", C: "LLLfff", D: "LfLfLf" },
    answer: "A",
    explanation: {
      summary: "Đối tượng static cục bộ trong hàm chỉ được khởi tạo ĐÚNG MỘT LẦN khi luồng thực thi đi qua nó lần đầu.",
      steps: [
        "Lần 1: tạo l (\"L\"), in \"f\".",
        "Lần 2 & 3: bỏ qua khởi tạo l, chỉ in \"f\" và \"f\" → \"Lfff\"."
      ],
      slideRef: "C7 – Biến static (tr. 52)"
    }
  },
  {
    id: "P3-Q29", part: 3, num: 29, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class Shape { public: virtual int area() const { return 0; } };
class Sq : public Shape {
  int a;
public:
  Sq(int a) : a(a) {}
  int area() const override { return a * a; }
};
class Rect : public Shape {
  int w, h;
public:
  Rect(int w, int h) : w(w), h(h) {}
  int area() const { return w * h; }
};
int main() {
  Shape *arr[] = {new Sq(2), new Rect(2, 3), new Shape};
  int s = 0;
  for (Shape *p : arr) s += p->area();
  cout << s;
}`,
    options: { A: "4", B: "10", C: "0", D: "6" },
    answer: "B",
    explanation: {
      summary: "Ở lớp con, từ khóa override/virtual là tùy chọn: miễn ĐÚNG chữ ký (kể cả const) thì hàm vẫn ghi đè hàm ảo lớp cha.",
      steps: [
        "Sq(2)->area() = 2 × 2 = 4.",
        "Rect(2, 3)->area() = 2 × 3 = 6 (dù không viết override vẫn ghi đè thành công).",
        "Shape->area() = 0. Tổng s = 4 + 6 + 0 = 10."
      ],
      slideRef: "C7 – Kế thừa & Đa hình"
    }
  },
  {
    id: "P3-Q30", part: 3, num: 30, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class A {
public:
  A() { cout << "1"; }
  A(const A &) { cout << "2"; }
  A &operator=(const A &) { cout << "3"; return *this; }
};
int main() {
  A a;
  A b = a;
  A c;
  c = a;
  A d(a);
}`,
    options: { A: "12122", B: "13132", C: "12132", D: "11332" },
    answer: "C",
    explanation: {
      summary: "Phân biệt KHỞI TẠO (gọi copy constructor) với PHÉP GÁN trên đối tượng đã tồn tại (gọi operator=).",
      steps: [
        "A a; → default ctor (1).",
        "A b = a; → đang khai báo biến mới → copy ctor (2), KHÔNG phải operator=!",
        "A c; → default ctor (1).",
        "c = a; → c đã tồn tại → operator= (3).",
        "A d(a); → copy ctor (2). Tổng: 12132."
      ],
      slideRef: "C7 – Copy constructor & operator= (tr. 26)"
    }
  },
  {
    id: "P3-Q31", part: 3, num: 31, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `class A {
public:
  virtual void f() const { cout << "A"; }
};
class B : public A {
public:
  void f() { cout << "B"; }
};
int main() {
  A *p = new B;
  p->f();
  B b;
  b.f();
}`,
    options: { A: "Lỗi biên dịch", B: "AA", C: "BB", D: "AB" },
    answer: "D",
    explanation: {
      summary: "B::f() thiếu từ khóa const so với A::f() const → hai chữ ký KHÁC NHAU → B::f() KHÔNG ghi đè mà tạo hàm mới che tên A::f.",
      steps: [
        "p->f(): tìm theo giao diện A* → hàm ảo A::f() const chưa bị ghi đè → in \"A\".",
        "b.f(): gọi trực tiếp B::f() → in \"B\". Kết quả: \"AB\".",
        "Đây là lý do luôn nên ghi override để trình biên dịch bắt lỗi thiếu const."
      ],
      trap: "Bỏ qua từ khóa const và tưởng B::f() đã ghi đè A::f().",
      slideRef: "C7 – Đa hình & const"
    }
  },
  {
    id: "P3-Q32", part: 3, num: 32, hard: false,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `class A { int x; };
class B { int x; virtual void f() {} };
class C {};
int main() { cout << sizeof(A) << " " << sizeof(B) << " " << sizeof(C); }`,
    options: { A: "4 16 1", B: "4 12 1", C: "4 4 0", D: "4 8 0" },
    answer: "A",
    explanation: {
      summary: "Hàm ảo thêm một con trỏ vptr ẩn (8 byte trên hệ 64-bit); lớp rỗng vẫn có kích thước tối thiểu 1 byte.",
      steps: [
        "sizeof(A) = 4 (chỉ có 1 int).",
        "sizeof(B): vptr (8 byte) + int x (4 byte) = 12, làm tròn lên bội của 8 → 16.",
        "sizeof(C) = 1 (để mỗi đối tượng rỗng có một địa chỉ phân biệt)."
      ],
      term: { name: "vptr / vtable", desc: "Mỗi lớp có hàm ảo có một bảng địa chỉ hàm (vtable); mỗi đối tượng giữ một con trỏ ẩn (vptr) trỏ tới bảng đó." },
      slideRef: "C7 – Lớp & Đa hình"
    }
  },
  {
    id: "P3-Q33", part: 3, num: 33, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class Arr {
  int d[3] = {1, 2, 3};
public:
  int operator[](int i) const { return d[i]; }
  int &at(int i) { return d[i]; }
};
int main() {
  Arr a;
  a.at(0) = 9;
  cout << a[0] + a[2];
}`,
    options: { A: "10", B: "Lỗi biên dịch", C: "4", D: "12" },
    answer: "D",
    explanation: {
      summary: "at() trả về tham chiếu int& nên gán được; operator[] trả về giá trị int nên đọc được bình thường.",
      steps: [
        "a.at(0) = 9 sửa d[0] thành 9.",
        "a[0] + a[2] = 9 + 3 = 12.",
        "(Nếu viết a[0] = 5 mới bị lỗi biên dịch vì operator[] trả giá trị tạm.)"
      ],
      slideRef: "C7 – Nạp chồng toán tử (tr. 41)"
    }
  },
  {
    id: "P3-Q34", part: 3, num: 34, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class P {
  int x, y;
public:
  P() : P(1) { cout << "A"; }
  P(int x) : P(x, x * 2) { cout << "B"; }
  P(int x, int y) : x(x), y(y) { cout << "C"; }
  int sum() { return x + y; }
};
int main() { P p; cout << p.sum(); }`,
    options: { A: "CBA0", B: "ABC3", C: "A3", D: "CBA3" },
    answer: "D",
    explanation: {
      summary: "Constructor ủy quyền (delegating constructor, C++11): constructor đích chạy XONG hoàn toàn rồi thân constructor gọi nó mới chạy.",
      steps: [
        "P() ủy quyền P(1) → P(1) ủy quyền P(1, 2).",
        "P(1, 2) gán x=1, y=2 và in \"C\" → quay về P(1) in \"B\" → quay về P() in \"A\".",
        "p.sum() = 1 + 2 = 3 → tổng: \"CBA3\"."
      ],
      slideRef: "C7 – Constructor (tr. 22)"
    }
  },
  {
    id: "P3-Q35", part: 3, num: 35, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class S {
public:
  static int c;
  int id;
  S() { id = ++c; }
};
int S::c = 0;
int main() {
  S a, b;
  S arr[3];
  cout << a.id << b.id << arr[2].id << S::c << a.c;
}`,
    options: { A: "12555", B: "11111", C: "12533", D: "12355" },
    answer: "A",
    explanation: {
      summary: "Thành viên static c dùng chung cho toàn bộ đối tượng của lớp S; S::c và a.c truy cập cùng một biến.",
      steps: [
        "Tạo 5 đối tượng: a (id=1), b (id=2), arr[0] (3), arr[1] (4), arr[2] (id=5).",
        "Lúc này S::c = a.c = 5 → in liền: 1 2 5 5 5 → \"12555\"."
      ],
      slideRef: "C7 – Thành phần static (tr. 51–55)"
    }
  },
  {
    id: "P3-Q36", part: 3, num: 36, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `class N {
  int value;
public:
  N(int value) { value = value; }
  int get() { return value; }
};
N g(5);
int main() { cout << g.get(); }`,
    options: { A: "5", B: "Lỗi biên dịch", C: "Giá trị rác", D: "0" },
    answer: "D",
    explanation: {
      summary: "Tham số value che thành viên value cùng tên: lệnh value = value chỉ tự gán tham số cho chính nó!",
      steps: [
        "Thành viên g.value không hề được gán 5.",
        "Vì g là đối tượng TOÀN CỤC nên bộ nhớ của g được khởi tạo bằng 0 trước khi constructor chạy → g.get() trả về 0! (Nếu g là biến cục bộ thì sẽ là giá trị rác.)",
        "Cách sửa: this->value = value; hoặc dùng danh sách khởi tạo : value(value)."
      ],
      trap: "Bẫy kép: 1) tưởng value = value gán cho thuộc tính; 2) quên rằng g là biến toàn cục nên bằng 0 chứ không phải giá trị rác.",
      source: "Liên hệ câu 3 đề 2022.1 (dùng this->value)",
      slideRef: "C7 – Con trỏ this, Program 9.3 (tr. 31–33)"
    }
  },
  {
    id: "P3-Q37", part: 3, num: 37, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class A { public: virtual int f() { return 1; } };
class B : public A { public: int f() override { return A::f() + 10; } };
class C : public B { public: int f() override { return B::f() * 2; } };
int main() {
  A *p = new C;
  cout << p->f();
}`,
    options: { A: "1", B: "22", C: "2", D: "11" },
    answer: "B",
    explanation: {
      summary: "p->f() gọi ảo tới C::f(); các lời gọi có toán tử phạm vi B::f() và A::f() gọi tĩnh trực tiếp lớp chỉ định.",
      steps: [
        "A::f() trả 1.",
        "B::f() = 1 + 10 = 11.",
        "C::f() = 11 × 2 = 22."
      ],
      source: "Liên hệ câu 26 đề 2024.1 (gọi A::func() trong lớp con)",
      slideRef: "C7 – Gọi hàm lớp cơ sở (tr. 5–6)"
    }
  },
  {
    id: "P3-Q38", part: 3, num: 38, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class Box {
public:
  int *p;
  Box(int v) { p = new int(v); }
};
int main() {
  Box a(1);
  Box b = a;
  *b.p = 5;
  cout << *a.p;
}`,
    options: { A: "1", B: "Lỗi biên dịch", C: "5", D: "Giá trị rác" },
    answer: "C",
    explanation: {
      summary: "Copy constructor mặc định thực hiện sao chép nông (shallow copy): b.p = a.p nên cả hai trỏ chung 1 ô nhớ.",
      steps: [
        "*b.p = 5 thay đổi giá trị trong ô nhớ dùng chung → *a.p cũng trở thành 5.",
        "(Do không có destructor nên không bị double free, nhưng bị rò rỉ bộ nhớ.)"
      ],
      slideRef: "C7 – Copy constructor (tr. 26)"
    }
  },
  {
    id: "P3-Q39", part: 3, num: 39, hard: false,
    prompt: "Dòng nào gây LỖI BIÊN DỊCH?",
    code: `class A {
  int s = 7;
  friend class B;
};
class B {
public:
  int get(A &a) { return a.s * 2; } // (1)
};
class C : public B {
public:
  int get2(A &a) { return a.s; }    // (2)
  int get3(A &a) { return get(a); } // (3)
};`,
    options: { A: "(2)", B: "(3)", C: "Không có dòng nào lỗi", D: "(1)" },
    answer: "A",
    explanation: {
      summary: "Quan hệ bạn bè (friend) KHÔNG được kế thừa và KHÔNG có tính bắc cầu.",
      steps: [
        "(1) B là bạn của A → truy cập a.s hợp lệ.",
        "(2) C kế thừa B nhưng C KHÔNG phải bạn của A → truy cập a.s gây LỖI BIÊN DỊCH.",
        "(3) C gọi hàm public get(a) của B → hợp lệ."
      ],
      slideRef: "C7 – Hàm/lớp bạn (tr. 37–39)"
    }
  },
  {
    id: "P3-Q40", part: 3, num: 40, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `class T {
public:
  static int c;
  T() { c += 1; }
  T(int) { c += 10; }
};
int T::c = 0;
int main() {
  T arr[4] = {T(1), 2};
  cout << T::c;
}`,
    options: { A: "4", B: "40", C: "22", D: "13" },
    answer: "C",
    explanation: {
      summary: "Đếm số lần gọi T(int) và T() khi khởi tạo mảng đối tượng (C++17 đảm bảo copy elision cho T(1)).",
      steps: [
        "arr[0] = T(1): gọi T(int) → +10.",
        "arr[1] = 2: chuyển đổi ngầm qua T(int) → +10.",
        "arr[2], arr[3] không có giá trị → gọi constructor mặc định T() 2 lần → +1 + 1.",
        "Tổng T::c = 10 + 10 + 1 + 1 = 22."
      ],
      slideRef: "C7 – Constructor & static (tr. 22, 51)"
    }
  }
]);

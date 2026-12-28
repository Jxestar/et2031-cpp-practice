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
      summary: "Đối tượng cục bộ (biến tự động trên **stack**) được tạo khi gặp khai báo và bị hủy **ngay khi ra khỏi khối `{ }` gần nhất chứa nó**, theo thứ tự ngược với lúc tạo (**LIFO – Last In, First Out**).",
      steps: [
        "**Dòng 4–5:** Constructor `X(int i)` gán `id = i` rồi in `id`; Destructor `~X()` cũng in `id` khi đối tượng bị hủy (không có dấu cách).",
        "**Dòng 8:** Tạo đối tượng cục bộ `a(1)` thuộc phạm vi `main` → gọi `X(1)` → in `1` (chuỗi hiện tại: `1`).",
        "**Dòng 9:** Bước vào khối `{ }` bên trong: tạo `b(2)` → gọi `X(2)` → in `2`. Ngay khi gặp dấu `}` ở cuối dòng 9, khối này kết thúc nên `b` bị hủy ngay lập tức → gọi `~X()` của `b` → in `2` (chuỗi hiện tại: `122`).",
        "**Dòng 10:** Tạo `c(3)` thuộc phạm vi `main` → gọi `X(3)` → in `3` (chuỗi hiện tại: `1223`).",
        "**Dòng 11 (Hết `main`):** Hai đối tượng còn sống trong `main` là `a` (tạo trước) và `c` (tạo sau) bị hủy theo thứ tự ngược: `c` hủy trước (in `3`), rồi `a` hủy sau (in `1`) → tổng kết quả **`122331`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Vòng đời tạo và hủy đối tượng theo từng dòng",
        headers: ["Dòng", "Sự kiện", "Hàm chạy", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["8", "Tạo `a(1)` trong `main`", "`X(1)`", "`1`", "`1`"],
          ["9 (vào `{`)", "Tạo `b(2)` trong khối con", "`X(2)`", "`2`", "`12`"],
          ["9 (ra `}`)", "Hết khối con → hủy `b`", "`~X()` của `b`", "`2`", "`122`"],
          ["10", "Tạo `c(3)` trong `main`", "`X(3)`", "`3`", "`1223`"],
          ["11 (hết `main`)", "Hủy `c` trước (LIFO)", "`~X()` của `c`", "`3`", "`12233`"],
          ["11 (hết `main`)", "Hủy `a` sau cùng", "`~X()` của `a`", "`1`", "`122331`"]
        ]
      },
      distractors: {
        A: "Nhầm rằng `a` cũng bị hủy ngay sau khối `{ }` hoặc mỗi đối tượng tự hủy ngay sau dòng khai báo (`122133`), quên rằng `a` sống đến hết hàm `main`.",
        B: "Bỏ qua cặp ngoặc nhọn `{ }` ở dòng 9, tưởng cả `a, b, c` đều sống đến hết `main` rồi mới hủy theo thứ tự `c, b, a` (`123321`).",
        C: "Đúng thời điểm hủy `b`, nhưng lúc hết `main` lại hủy theo thứ tự FIFO (`a` trước rồi `c` sau thành `...13` thay vì `...31`)."
      },
      note: "Cặp dấu `{ }` tạo ra một **khối lệnh (block scope)** độc lập; mọi biến cục bộ khai báo bên trong nó đều bị hủy tại dấu `}` đóng khối đó, rất hữu ích trong kỹ thuật **RAII** (giải phóng tài nguyên sớm).",
      trap: "Quên tác dụng giới hạn vòng đời của khối `{ X b(2); }` hoặc hủy `a` và `c` theo thứ tự tạo thay vì thứ tự ngược LIFO.",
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
      summary: "Mỗi loại lưu trữ (**toàn cục**, **cục bộ**, **`static` cục bộ**, **cấp phát động `new`**) có thời điểm gọi constructor và destructor hoàn toàn khác nhau; đặc biệt đối tượng tạo bằng `new` sẽ **không bao giờ tự gọi destructor** nếu thiếu `delete`.",
      steps: [
        "**Dòng 3–4:** Mỗi lần tạo đối tượng `X` sẽ in `1`, mỗi lần hủy đối tượng `X` sẽ in `0`.",
        "**Dòng 6 (Trước khi vào `main`):** Biến toàn cục `g` được khởi tạo đầu tiên → in `1` (chỉ bị hủy khi chương trình kết thúc, sau `main`).",
        "**Dòng 8:** Khai báo mảng cục bộ `X a[2]` gồm 2 phần tử `a[0]` và `a[1]` → gọi constructor 2 lần → in `11` (tích lũy: `111`).",
        "**Dòng 9–12:** Vào khối `{ }`: tạo `static X s` lần đầu → in `1` (`s` có vòng đời tĩnh nên **không** bị hủy khi ra khỏi khối); tạo biến cục bộ `X t` → in `1` (tích lũy: `11111`). Ra khỏi dấu `}` ở dòng 12, chỉ có `t` bị hủy ngay → in `0` (tích lũy: `111110`).",
        "**Dòng 13:** `X *p = new X;` cấp phát động 1 đối tượng `X` trên **heap** → gọi constructor → in `1` (tích lũy: `1111101`). Khi `main` kết thúc, chỉ biến con trỏ `p` biến mất, còn đối tượng trên heap không được `delete p` nên **không gọi `~X()`** (rò rỉ bộ nhớ).",
        "**Dòng 14 (Hết `main` và kết thúc chương trình):** Hủy mảng cục bộ `a[1]`, `a[0]` → in `00`; sau khi thoát `main`, hủy các đối tượng tĩnh theo thứ tự ngược lúc tạo: `s` trước → in `0`, rồi `g` sau cùng → in `0`. Tổng cộng 6 số `1` và 5 số `0`: **`11111010000`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Dòng thời gian tạo (in `1`) và hủy (in `0`) của 6 đối tượng",
        headers: ["Thời điểm / Dòng", "Đối tượng", "Loại lưu trữ", "Hành động", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["Trước `main` (Dòng 6)", "`g`", "Toàn cục (static)", "Tạo", "`1`", "`1`"],
          ["Dòng 8", "`a[0]`, `a[1]`", "Mảng cục bộ (stack)", "Tạo 2 phần tử", "`11`", "`111`"],
          ["Dòng 10", "`s`", "`static` cục bộ", "Tạo lần đầu", "`1`", "`1111`"],
          ["Dòng 11", "`t`", "Cục bộ (stack)", "Tạo", "`1`", "`11111`"],
          ["Dòng 12 (hết `{ }`)", "`t`", "Cục bộ (stack)", "Hủy ngay", "`0`", "`111110`"],
          ["Dòng 13", "`*p` (`new X`)", "Heap (động)", "Tạo (thiếu `delete`!)", "`1`", "`1111101`"],
          ["Dòng 14 (hết `main`)", "`a[1]`, `a[0]`", "Mảng cục bộ", "Hủy 2 phần tử", "`00`", "`111110100`"],
          ["Sau `main`", "`s`, rồi `g`", "Tĩnh (LIFO)", "Hủy `s` rồi `g`", "`00`", "`11111010000`"]
        ]
      },
      distractors: {
        A: "Chỉ có 5 số `1` và 6 số `0` (`11110100000`) — đếm thiếu 1 đối tượng khi tạo (ví dụ quên biến toàn cục `g` hoặc tưởng `a[2]` chỉ gọi 1 lần) lại đếm thừa destructor.",
        B: "Có 6 số `1` và 6 số `0` (`111110100000`) — mắc đúng cái bẫy kinh điển: tưởng đối tượng tạo bằng `new X` cũng tự động gọi destructor khi hết `main`.",
        C: "Thiếu số `1` ở dòng 13 (`1111100000`) — quên rằng `new X` vẫn gọi constructor (in `1`), hoặc tưởng `X *p = new X` chỉ khai báo con trỏ không tạo đối tượng."
      },
      note: "Nếu thêm dòng `delete p;` trước dấu `}` của `main`, đối tượng trên heap sẽ bị hủy (in thêm 1 số `0` trước khi hủy `a`), khi đó kết quả mới thành `111110100000` (6 số `1`, 6 số `0`).",
      trap: "Tính cả destructor cho đối tượng tạo bằng `new X` dù chương trình không có lệnh `delete p`, hoặc tưởng `static X s` bị hủy ngay khi ra khỏi khối `{ }`.",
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
      summary: "Lớp `N` không tự định nghĩa **copy constructor**, nên trình biên dịch tự sinh **copy constructor ngầm định (implicitly-declared copy constructor)**. Khi khởi tạo `c = a`, hàm tự sinh này chỉ sao chép thành viên `v` mà **không chạy câu lệnh `cout << v` trong `N(int)`**.",
      steps: [
        "**Dòng 4–5:** Constructor `N(int v = 0)` gán thuộc tính `this->v = v` và in `v`; Destructor `~N()` cũng in `v` khi đối tượng bị hủy.",
        "**Dòng 8 (`N a(1)`):** Khởi tạo trực tiếp gọi `N(1)` → `a.v = 1`, in `1` (tích lũy: `1`).",
        "**Dòng 8 (`b = 2`):** Khởi tạo sao chép từ `int` → chuyển đổi ngầm qua `N(2)` → `b.v = 2`, in `2` (tích lũy: `12`).",
        "**Dòng 8 (`c = a`):** Khởi tạo từ một đối tượng cùng kiểu `N` → gọi **copy constructor mặc định** `N(const N&)` do trình biên dịch sinh ra → sao chép `c.v = a.v = 1`, **không in gì cả** (tích lũy vẫn là `12`).",
        "**Dòng 9 (Hết `main`):** Hủy 3 đối tượng theo thứ tự ngược (LIFO): `~c()` in `1` (`c.v = 1`), `~b()` in `2` (`b.v = 2`), `~a()` in `1` (`a.v = 1`) → tổng kết quả **`12121`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Diễn biến khởi tạo và hủy của `a`, `b`, `c`",
        headers: ["Bước / Dòng", "Đối tượng", "Hàm được gọi", "Giá trị `v`", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["Dòng 8: `a(1)`", "`a`", "`N(int)` với `v=1`", "`a.v = 1`", "`1`", "`1`"],
          ["Dòng 8: `b = 2`", "`b`", "`N(int)` với `v=2`", "`b.v = 2`", "`2`", "`12`"],
          ["Dòng 8: `c = a`", "`c`", "Copy ctor mặc định", "`c.v = 1`", "(không in)", "`12`"],
          ["Dòng 9: hủy `c`", "`c`", "`~N()`", "`c.v = 1`", "`1`", "`121`"],
          ["Dòng 9: hủy `b`", "`b`", "`~N()`", "`b.v = 2`", "`2`", "`1212`"],
          ["Dòng 9: hủy `a`", "`a`", "`~N()`", "`a.v = 1`", "`1`", "`12121`"]
        ]
      },
      distractors: {
        A: "Quên không hủy `c` (hoặc nghĩ `c` chỉ là tham chiếu tới `a` chứ không phải đối tượng riêng), nên chỉ có 2 lần gọi destructor (`1212`).",
        C: "Đúng là `c = a` không in, nhưng khi hủy lại hủy nhầm thứ tự `b, a, c` hoặc `b, c, a` (`12211`) thay vì đúng thứ tự ngược LIFO `c, b, a`.",
        D: "Mắc bẫy nghĩ `c = a` cũng gọi constructor `N(int)` để in ra `1` lúc tạo, dẫn đến 3 ký tự tạo (`121`) + 3 ký tự hủy (`121`) = `121121`."
      },
      note: "Nếu bạn tự viết thêm `N(const N &o) : v(o.v) { cout << v; }` vào lớp `N`, khi đó `c = a` mới in ra `1` và kết quả toàn bài trở thành `121121`.",
      trap: "Nghĩ `c = a` cũng chạy thân constructor `N(int)` và in ra `1` (chọn nhầm `121121`).",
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
      summary: "Thứ tự khởi tạo một đối tượng lớp dẫn xuất luôn cố định theo 3 bước: **(1) Lớp cơ sở** (từ gốc xuống) → **(2) Các thành viên dữ liệu** (theo thứ tự khai báo trong class) → **(3) Thân constructor của chính lớp đó**. Thứ tự hủy là **đúng ngược lại hoàn toàn**.",
      steps: [
        "**Dòng 9 (Tạo `C c` – Bước 1: Lớp cơ sở):** `C` kế thừa `B`, `B` kế thừa `A` (dòng 2–3). Vì vậy phần lớp cơ sở `B` được tạo trước, kéo theo `A()` chạy đầu tiên (in `A`), rồi đến thân `B()` (in `B`). Chuỗi hiện tại: `AB`.",
        "**Dòng 9 (Tạo `C c` – Bước 2: Thành viên của `C`):** Sau khi xong lớp cơ sở `B`, thành viên `A a;` ở dòng 4 được khởi tạo → gọi `A()` → in `A`. Chuỗi hiện tại: `ABA`.",
        "**Dòng 9 (Tạo `C c` – Bước 3: Thân `C()`):** Cuối cùng chạy thân `C()` ở dòng 6 → in `C`. Kết thúc khởi tạo: **`ABAC`**.",
        "**Dòng 9 (Hết `main`, hủy `c`):** Chạy ngược đúng từng bước đã tạo: thân `~C()` (in `~C`) → hủy thành viên `a` bằng `~A()` (in `~A`) → hủy lớp cơ sở `B` bằng `~B()` (in `~B`) → hủy lớp cơ sở `A` bằng `~A()` (in `~A`). Phần hủy: **`~C~A~B~A`**.",
        "**Kết luận:** Ghép hai giai đoạn tạo và hủy ta được **`ABAC~C~A~B~A`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Trình tự xây dựng và phá hủy đối tượng `C c`",
        headers: ["Giai đoạn", "Thứ tự", "Thành phần thực thi", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["Khởi tạo", "1a", "Lớp cơ sở gốc `A` (của `B`)", "`A`", "`A`"],
          ["Khởi tạo", "1b", "Lớp cơ sở trực tiếp `B`", "`B`", "`AB`"],
          ["Khởi tạo", "2", "Thành viên dữ liệu `C::a`", "`A`", "`ABA`"],
          ["Khởi tạo", "3", "Thân constructor `C()`", "`C`", "`ABAC`"],
          ["Hủy (ngược)", "4", "Thân destructor `~C()`", "`~C`", "`ABAC~C`"],
          ["Hủy (ngược)", "5", "Hủy thành viên `C::a` (`~A`)", "`~A`", "`ABAC~C~A`"],
          ["Hủy (ngược)", "6", "Hủy lớp cơ sở `B` (`~B`)", "`~B`", "`ABAC~C~A~B`"],
          ["Hủy (ngược)", "7", "Hủy lớp cơ sở gốc `A` (`~A`)", "`~A`", "`ABAC~C~A~B~A`"]
        ]
      },
      distractors: {
        A: "Nhầm rằng tất cả đối tượng kiểu `A` (cả lớp cơ sở lẫn thành viên `a`) tạo liền nhau trước `B` (`AABC...`), sai nguyên tắc lớp cơ sở `B` phải hoàn tất trước khi tạo thành viên của `C`.",
        C: "Đúng phần khởi tạo `ABAC`, nhưng phần hủy lại chạy sai thứ tự từ gốc lên (`~A~B~C...`) thay vì hủy lớp con `~C` trước.",
        D: "Đảo ngược hoàn toàn quy tắc: tưởng constructor lớp con `C` chạy trước rồi mới gọi lớp cơ sở (`CABA...`)."
      },
      note: "Mẹo kiểm tra nhanh khi làm trắc nghiệm: nếu giai đoạn tạo là chuỗi sự kiện `1 → 2 → 3 → 4`, thì giai đoạn hủy **luôn là hình ảnh phản chiếu ngược lại** `~4 → ~3 → ~2 → ~1`. Với `A, B, A, C`, đảo ngược ngay lập tức ra `~C, ~A, ~B, ~A`!",
      trap: "Nhầm vị trí của thành viên `A a`: quên rằng `a` tạo **sau** `B` và hủy **trước** `B`.",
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
      summary: "Hàm thành viên không ảo (**non-virtual**) dùng **liên kết tĩnh (static binding)** — chọn theo kiểu của con trỏ lúc biên dịch; hàm **`virtual`** dùng **liên kết động (dynamic binding)** — chọn theo kiểu đối tượng thật lúc chạy, kể cả khi được gọi gián tiếp qua `this` bên trong hàm của lớp cha.",
      steps: [
        "**Dòng 3–4 & 9–10:** Trong `Base`, `f()` là hàm thường (không `virtual`), còn `g()` là hàm `virtual` và được `Der` ghi đè (`override`).",
        "**Dòng 13:** Con trỏ `p` có **kiểu tĩnh (static type)** là `Base*`, nhưng trỏ tới đối tượng có **kiểu động (dynamic type)** là `Der`.",
        "**Dòng 14 (`p->f()`):** `f()` không phải hàm ảo → trình biên dịch gắn cứng theo kiểu tĩnh `Base*` → gọi `Base::f()` → in `Bf `.",
        "**Dòng 14 (`p->g()`):** `g()` là hàm ảo → tra bảng hàm ảo (`vtable`) của đối tượng thật `Der` → gọi `Der::g()` → in `Dg `.",
        "**Dòng 14 (`p->h()`):** Gọi `Base::h()` (dòng 5). Bên trong `Base::h()`, con trỏ ẩn `this` cũng có kiểu tĩnh `Base*` và trỏ tới đối tượng thật `Der`. Do đó: `this->f()` là liên kết tĩnh → gọi `Base::f()` (in `Bf `); `this->g()` là liên kết động → gọi `Der::g()` (in `Dg `). Tổng kết quả: **`Bf Dg Bf Dg`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Phân loại liên kết (Static vs Dynamic Binding) cho từng lời gọi",
        headers: ["Lời gọi", "Con trỏ gọi", "Là `virtual`?", "Kiểu liên kết", "Hàm thực thi", "In ra"],
        rows: [
          ["`p->f()`", "`p` (`Base*` → `Der`)", "Không", "Tĩnh (theo `Base*`)", "`Base::f()`", "`Bf `"],
          ["`p->g()`", "`p` (`Base*` → `Der`)", "Có", "Động (theo `Der`)", "`Der::g()`", "`Dg `"],
          ["`p->h()` → `f()`", "`this` (`Base*` → `Der`)", "Không", "Tĩnh (theo `Base*`)", "`Base::f()`", "`Bf `"],
          ["`p->h()` → `g()`", "`this` (`Base*` → `Der`)", "Có", "Động (theo `Der`)", "`Der::g()`", "`Dg `"]
        ]
      },
      distractors: {
        B: "Nghĩ mọi hàm trong C++ đều có tính đa hình như Java/Python (chọn `Df Dg Df Dg`), quên rằng trong C++ chỉ hàm có từ khóa `virtual` mới liên kết động.",
        C: "Bỏ qua hoàn toàn tác dụng của từ khóa `virtual`, cho rằng mọi lời gọi qua con trỏ `Base*` đều chạy bản của `Base` (`Bf Bg Bf Bg`).",
        D: "Hiểu đúng `p->f()` và `p->g()`, nhưng đến `p->h()` lại tưởng khi đã nhảy vào đối tượng `Der` thì `f()` bên trong `h()` sẽ gọi `Der::f()` (`... Df Dg`)."
      },
      note: "Kỹ thuật một hàm không ảo của lớp cha (`h()`) gọi các hàm ảo (`g()`) để lớp con tùy biến hành vi gọi là mẫu thiết kế **Template Method Pattern** rất phổ biến trong OOP.",
      trap: "Tưởng rằng khi gọi qua hàm `Base::h()`, lời gọi `g()` bên trong sẽ gọi `Base::g()` (hoặc ngược lại tưởng `f()` gọi `Der::f()`).",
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
      summary: "Trong C++, gọi hàm `virtual` bên trong **constructor** hoặc **destructor** sẽ **KHÔNG bao giờ điều phối xuống lớp dẫn xuất**; tại thời điểm constructor lớp nào đang chạy thì đối tượng có kiểu động là đúng lớp đó.",
      steps: [
        "**Dòng 11:** Khai báo `B b;` → theo thứ tự khởi tạo kế thừa, constructor lớp cơ sở `A()` (dòng 3) phải chạy **trước** constructor lớp con `B()` (dòng 8).",
        "**Dòng 3 (Đang trong `A()`):** Lúc này phần dữ liệu của lớp `B` **chưa hề được khởi tạo**. Con trỏ bảng hàm ảo (`vptr`) đang trỏ tới `vtable` của `A`. Vì vậy, lời gọi `show()` gọi `A::show()` (dòng 4) → in **`A`**.",
        "**Dòng 8 (Đang trong `B()`):** Sau khi `A()` hoàn tất, `vptr` được cập nhật sang `vtable` của `B` và thân `B()` bắt đầu chạy. Lúc này đối tượng đã chính thức là `B`, nên lời gọi `show()` gọi `B::show()` (dòng 9) → in **`B`**.",
        "**Kết luận:** Hai ký tự in ra liên tiếp là **`AB`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Trạng thái `vptr` và kiểu động của `b` trong quá trình khởi tạo",
        headers: ["Bước", "Constructor đang chạy", "Phần `B` đã tạo?", "Kiểu động hiện tại", "Hàm `show()` được gọi", "In ra"],
        rows: [
          ["1", "`A()` (dòng 3)", "Chưa", "`A`", "`A::show()`", "`A`"],
          ["2", "`B()` (dòng 8)", "Đang tạo (`vptr` → `B`)", "`B`", "`B::show()`", "`B`"]
        ]
      },
      distractors: {
        A: "Áp dụng máy móc quy tắc \"hàm `virtual` luôn gọi bản ghi đè của lớp con\" (`BB`), quên rằng khi `A()` đang chạy thì phần `B` chưa tồn tại (nếu gọi `B::show()` truy cập biến của `B` sẽ gây lỗi nghiêm trọng).",
        B: "Nhầm thứ tự thực thi constructor: tưởng `B()` chạy trước `A()` nên in `BA`.",
        C: "Quên rằng ở dòng 8 `B::show()` đã ghi đè `A::show()` và `vptr` đã trỏ sang `B`, tưởng cả hai lần đều gọi `A::show()` (`AA`)."
      },
      note: "Quy tắc tương tự cũng đúng với **destructor**: khi `~B()` chạy xong thì phần `B` đã bị hủy, nên khi vào `~A()` nếu gọi hàm ảo thì sẽ chỉ gọi phiên bản của `A`. Thực tế tốt nhất: **tránh gọi hàm ảo trong constructor và destructor**.",
      trap: "Áp dụng máy móc \"`virtual` luôn gọi bản của lớp con\" mà bỏ qua quy tắc an toàn khởi tạo của C++ → chọn nhầm `BB`.",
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
      summary: "Lớp `Array` quản lý bộ nhớ động (`int *data`) nhưng không tự viết `operator=`, nên trình biên dịch dùng **toán tử gán mặc định (sao chép nông – shallow copy)**: chỉ chép địa chỉ con trỏ `B.data = A.data`.",
      steps: [
        "**Dòng 8:** `Array A(10)` cấp phát mảng động 10 phần tử (giả sử tại địa chỉ `0x100`, `A.data = 0x100`); `Array B(5)` cấp phát mảng động 5 phần tử (giả sử tại `0x200`, `B.data = 0x200`).",
        "**Dòng 9 (`B = A;`):** Phép gán mặc định thực hiện `B.data = A.data`, khiến `B.data` bị ghi đè thành `0x100`. Hậu quả 1: không còn con trỏ nào giữ địa chỉ `0x200` → mảng 5 phần tử ban đầu của `B` bị **rò rỉ bộ nhớ (memory leak)**.",
        "**Dòng 10 (Hết `main`):** Destructor `~Array()` chạy cho `B` trước: `delete[] B.data` giải phóng vùng `0x100`. Tiếp theo destructor chạy cho `A`: `delete[] A.data` lại giải phóng **lần thứ hai** đúng vùng `0x100` đã bị thu hồi → lỗi **giải phóng 2 lần (double free / crash)**!",
        "**Kết luận:** Cả hai lỗi đều xảy ra → khớp hoàn toàn với đáp án **D**."
      ],
      trace: {
        title: "Trạng thái con trỏ `data` và các vùng nhớ trên Heap",
        headers: ["Dòng", "`A.data`", "`B.data`", "Vùng `0x100` (10 int)", "Vùng `0x200` (5 int)"],
        rows: [
          ["8", "`0x100`", "`0x200`", "Đang dùng (bởi `A`)", "Đang dùng (bởi `B`)"],
          ["9 (`B = A`)", "`0x100`", "`0x100`", "Bị trỏ chung bởi `A` & `B`", "**Rò rỉ** (mất địa chỉ!)"],
          ["10 (`~B()`)", "`0x100`", "(đã hủy)", "Đã `delete[]` lần 1", "Vẫn rò rỉ"],
          ["10 (`~A()`)", "(đã hủy)", "(đã hủy)", "**Lỗi `delete[]` lần 2!**", "Vẫn rò rỉ"]
        ]
      },
      distractors: {
        A: "Sai vì phép gán mặc định không hề chép nội dung phần tử vào vùng nhớ cũ của `B`, mà chép đè luôn địa chỉ con trỏ `B.data` bằng `A.data`.",
        B: "Sai vì C++ luôn tự động sinh `operator=` mặc định (copy assignment operator) cho mọi lớp nếu lập trình viên không tự viết (và không bị xóa).",
        C: "Thiếu lỗi nghiêm trọng nhất: ngoài rò rỉ vùng nhớ ban đầu của `B`, khi kết thúc `main` cả `~B()` và `~A()` đều gọi `delete[]` trên cùng địa chỉ `A.data` gây **double free**."
      },
      note: "Để tránh lỗi này, khi lớp quản lý tài nguyên động hãy tuân thủ **Quy tắc 3 (Rule of Three)**: tự viết đủ **Destructor**, **Copy Constructor** và **Copy Assignment (`operator=`)** thực hiện **sao chép sâu (deep copy)** (và nhớ kiểm tra tự gán `if (this == &other) return *this;`).",
      trap: "Tưởng `B = A` chỉ chép giá trị phần tử hoặc chỉ gây rò rỉ bộ nhớ mà quên mất `~B()` và `~A()` sẽ giải phóng chung một vùng nhớ 2 lần.",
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
      summary: "Khi nạp chồng toán tử hai ngôi `operator+` dưới dạng **hàm thành viên (member function)**, toán hạng bên **trái** đóng vai trò con trỏ `this` nên **bắt buộc phải thuộc kiểu `N`** — trình biên dịch không thực hiện ép kiểu ngầm cho toán hạng bên trái.",
      steps: [
        "**Dòng 4–5:** `N(int v = 0)` không có `explicit` nên cho phép chuyển đổi ngầm từ `int` sang `N`. `operator+` ở dòng 5 là hàm thành viên nên lời gọi `x + y` được dịch thành `x.operator+(y)`.",
        "**Dòng 9 – (1) `a + 5`:** Dịch thành `a.operator+(5)`. Vì `a` đã là `N`, tham số `o` kiểu `const N&` nhận đối tượng tạm `N(5)` chuyển đổi ngầm từ `5` → **hợp lệ**, `b.v = 6`.",
        "**Dòng 10 – (2) `5 + a`:** Dịch thành `5.operator+(a)`. Số `5` có kiểu cơ sở `int`, không phải đối tượng `N` nên không có hàm thành viên `operator+` và cũng không có hàm `operator+(int, N)` tự do nào → **LỖI BIÊN DỊCH**.",
        "**Dòng 11 – (3) `a + a`:** Dịch thành `a.operator+(a)` — cả hai toán hạng đều là `N` → **hợp lệ**, `d.v = 2`. Vậy dòng lỗi là **(2)**, khớp đáp án **C**."
      ],
      trace: {
        title: "Kiểm tra cách trình biên dịch diễn giải từng biểu thức cộng",
        headers: ["Dòng", "Biểu thức", "Diễn giải của compiler", "Hợp lệ?", "Lý do"],
        rows: [
          ["9 – (1)", "`a + 5`", "`a.operator+(N(5))`", "Có", "`a` là `N`; `5` ép ngầm sang `N(5)` cho tham số `const N&`"],
          ["10 – (2)", "`5 + a`", "`5.operator+(a)`", "**LỖI**", "`5` là `int`, không có hàm thành viên; không ép ngầm vế trái"],
          ["11 – (3)", "`a + a`", "`a.operator+(a)`", "Có", "Khớp trực tiếp chữ ký `N::operator+(const N&)`"]
        ]
      },
      distractors: {
        A: "Nhầm rằng `a + 5` không cộng được `N` với `int`, quên rằng constructor `N(int v = 0)` hỗ trợ chuyển đổi ngầm cho tham số vế phải `const N &o`.",
        B: "`a + a` là trường hợp chuẩn nhất của `N::operator+(const N&)`, hoàn toàn hợp lệ.",
        D: "Tưởng tính giao hoán của phép cộng khiến `5 + a` cũng tự ép `5` thành `N(5)` như `a + 5`; điều này chỉ đúng nếu `operator+` là hàm tự do (`friend`)."
      },
      note: "Để cả `a + 5` và `5 + a` đều biên dịch được (như Program 9.5 trong Slide C7), hãy nạp chồng bằng **hàm bạn (non-member `friend`)**: `friend N operator+(const N &x, const N &y) { return N(x.v + y.v); }` — khi đó cả hai tham số đều được chuyển đổi ngầm bình đẳng.",
      trap: "Nghĩ rằng có constructor chuyển đổi ngầm `N(int)` là đủ để `5 + a` chạy được với `operator+` dạng hàm thành viên.",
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
      summary: "Trong `class` của C++, mọi thành viên khai báo trước nhãn truy cập đầu tiên đều có quyền mặc định là **`private`**. Lớp dẫn xuất `B` (kể cả khi kế thừa `public`) **không được phép truy cập trực tiếp thành viên `private`** của lớp cha `A`.",
      steps: [
        "**Dòng 1–2:** Vì dùng từ khóa `class` (không phải `struct`) và dòng 2 không có nhãn truy cập phía trên, nên `int x = 1;` mang quyền **`private`** trong `A`.",
        "**Dòng 3–6:** `y` là `protected` (truy cập được trong `A` và các lớp con của `A`), còn `z` là `public` (truy cập được từ mọi nơi).",
        "**Dòng 8–10:** Trong `B::sum()`, biểu thức `x + y + z` truy cập `y` (hợp lệ vì `protected`), `z` (hợp lệ vì `public`), nhưng truy cập trực tiếp `x` (`private` của `A`) → **LỖI BIÊN DỊCH** (`'int A::x' is private within this context`), khớp đáp án **A**."
      ],
      trace: {
        title: "Kiểm tra quyền truy cập của từng thành viên lớp `A` từ bên trong lớp con `B`",
        headers: ["Thành viên", "Dòng", "Quyền trong `A`", "Lớp con `B` truy cập được?", "Ghi chú"],
        rows: [
          ["`x`", "2", "`private` (mặc định của `class`)", "**Không (LỖI)**", "Chỉ `A` và `friend` của `A` truy cập được"],
          ["`y`", "4", "`protected`", "Có", "Dành riêng cho lớp cha và các lớp kế thừa"],
          ["`z`", "6", "`public`", "Có", "Truy cập được ở mọi nơi"]
        ]
      },
      distractors: {
        B: "Sai vì C++ tự sinh constructor mặc định cho cả `A` và `B` (các biến đã có giá trị khởi tạo sẵn ngay trong class từ C++11).",
        C: "Nhầm quy tắc `class` với `struct` (trong `struct` mặc định là `public`), hoặc tưởng kế thừa `public` cho phép lớp con dùng cả `private` của lớp cha.",
        D: "Hiểu nhầm ý nghĩa của `protected`: `protected` ngăn **bên ngoài** (như `main`) truy cập, nhưng **cho phép** lớp con `B` truy cập bình thường."
      },
      note: "Chú ý: đối tượng `B` vẫn **chứa** vùng nhớ của `A::x` bên trong nó, chỉ là code của `B` không được đọc/ghi trực tiếp tên `x`. Muốn `B` đọc `x`, lớp `A` cần cung cấp hàm `protected`/`public` như `int getX() const { return x; }`.",
      trap: "Quên rằng quyền mặc định trong `class` là `private`, hoặc nhầm lẫn giữa giới hạn của `private` và `protected` trong kế thừa.",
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
      summary: "Biến `static int n` được dùng chung cho mọi đối tượng `C`. Khi truyền đối tượng **theo giá trị (pass-by-value)** vào `f(C c)`, tham số `c` được tạo bằng **copy constructor** (`+10`) và bị hủy bằng **destructor** (`-1`) ngay khi thoát hàm `f`.",
      steps: [
        "**Dòng 4–6 & 8:** Ban đầu `C::n = 0`. Quy ước biến đổi: constructor mặc định `C()` cộng `1`, copy constructor `C(const C&)` cộng `10`, destructor `~C()` trừ `1`.",
        "**Dòng 11 (`C a;`):** Gọi constructor mặc định `C()` → `n = 0 + 1 = 1`.",
        "**Dòng 12 (`f(a);`):** Tham số `C c` của hàm `f` (dòng 9) truyền theo giá trị: lúc gọi hàm, tạo bản sao `c` từ `a` bằng **copy constructor** → `n = 1 + 10 = 11`. Ngay khi hàm `f` kết thúc, biến cục bộ `c` bị hủy bằng **destructor** → `n = 11 - 1 = 10`.",
        "**Dòng 13 (`C b = a;`):** Khởi tạo đối tượng mới `b` từ `a` → gọi **copy constructor** → `n = 10 + 10 = 20`.",
        "**Dòng 14 (`cout << C::n;`):** In ra giá trị hiện tại của `C::n` là **`20`** (hai đối tượng `a` và `b` chỉ bị hủy ở dòng 15, sau lệnh `cout`) → khớp đáp án **B**."
      ],
      trace: {
        title: "Theo dõi giá trị biến dùng chung `C::n` theo từng câu lệnh",
        headers: ["Dòng", "Sự kiện", "Hàm chạy", "Thay đổi `n`", "Giá trị `C::n`"],
        rows: [
          ["8", "Khởi tạo biến tĩnh", "—", "`= 0`", "`0`"],
          ["11", "Tạo `a`", "`C()`", "`+1`", "`1`"],
          ["12 (vào `f`)", "Truyền giá trị tạo tham số `c`", "`C(const C&)`", "`+10`", "`11`"],
          ["12 (thoát `f`)", "Hủy tham số `c`", "`~C()`", "`-1`", "`10`"],
          ["13", "Khởi tạo `b = a`", "`C(const C&)`", "`+10`", "`20`"],
          ["14", "In `C::n` (`a`, `b` chưa hủy)", "`cout`", "`0`", "**`20`**"]
        ]
      },
      distractors: {
        A: "Quên rằng `f(a)` gọi copy constructor và destructor (hoặc tưởng `C b = a` gọi constructor mặc định `+1`), tính sai ra `12`.",
        C: "Đếm số đối tượng `a, b` đang sống (`2`) thay vì tính theo công thức `+1`, `+10`, `-1` đã định nghĩa trong class.",
        D: "Nhớ rằng `f(a)` tạo bản sao (`+10`) và `C b = a` tạo bản sao (`+10`) thành `1 + 10 + 10 = 21`, nhưng **quên trừ `1`** khi tham số `c` bị hủy lúc thoát hàm `f`."
      },
      note: "Nếu sửa dòng 9 thành truyền tham chiếu `void f(const C &c) {}`, sẽ không có bản sao nào được tạo hay hủy khi gọi `f(a)`, lúc đó `C::n` in ra `1 + 10 = 11`.",
      trap: "Quên rằng truyền đối tượng theo giá trị vừa gọi copy constructor lúc vào hàm (`+10`), vừa gọi destructor lúc ra khỏi hàm (`-1`).",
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
      summary: "Thông qua một đối tượng hoặc tham chiếu **`const`**, trình biên dịch **chỉ cho phép gọi các hàm thành viên có từ khóa `const`** đặt ở cuối chữ ký (để đảm bảo hàm cam kết không thay đổi trạng thái đối tượng).",
      steps: [
        "**Dòng 4:** Hàm `int get() { return x; }` không có từ khóa `const` ở cuối. Với trình biên dịch, con trỏ ẩn của hàm này là `P *const this` (cho phép sửa thành viên), bất kể thân hàm thực tế chỉ đọc `x`.",
        "**Dòng 6:** Tham số `const P &p` là tham chiếu hằng — nó chỉ có thể truyền con trỏ `const P*` làm `this`. Lời gọi `p.get()` cố bỏ tính `const` của `p` để truyền cho `P*` → **LỖI BIÊN DỊCH** (`passing 'const P' as 'this' argument discards qualifiers`), khớp đáp án **A**."
      ],
      trace: {
        title: "So sánh tương thích kiểu của con trỏ `this`",
        headers: ["Thành phần", "Dòng", "Kiểu con trỏ `this`", "Tương thích?"],
        rows: [
          ["Tham số `p` trong `show`", "6", "`const P*` (chỉ đọc)", "—"],
          ["Hàm `int get()` hiện tại", "4", "`P*` (có thể ghi)", "**Không → LỖI BIÊN DỊCH**"],
          ["Nếu sửa `int get() const`", "4 (sửa)", "`const P*` (cam kết chỉ đọc)", "Có → biên dịch bình thường"]
        ]
      },
      distractors: {
        B: "Sai: truyền tham chiếu hằng `const P &p` là cách viết chuẩn mực và phổ biến nhất trong C++ để tránh sao chép đối tượng.",
        C: "Mắc bẫy suy luận bằng mắt thường: thấy thân `get()` chỉ `return x` không sửa `x` nên tưởng hợp lệ, quên rằng trình biên dịch kiểm tra dựa trên **chữ ký hàm (signature)** chứ không phân tích thân hàm.",
        D: "Tham chiếu treo (dangling reference) chỉ xảy ra khi trả về tham chiếu tới biến cục bộ đã hủy; ở đây `show` nhận tham chiếu đầu vào và thậm chí không biên dịch qua được."
      },
      note: "Cách sửa chuẩn: thêm từ khóa `const` vào sau danh sách tham số của hàm getter: `int get() const { return x; }`. Nguyên tắc vàng: mọi hàm thành viên không sửa dữ liệu đối tượng đều nên đánh dấu `const`.",
      trap: "Thấy `get()` không thay đổi `x` nên chủ quan nghĩ gọi được trên `const P &p`.",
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
      summary: "Trong C++, tính đa hình động (dynamic polymorphism) **chỉ hoạt động thông qua con trỏ (`A*`) hoặc tham chiếu (`A&`)**. Khi truyền hoặc gán đối tượng lớp con **theo giá trị** vào biến kiểu lớp cha `A`, hiện tượng **cắt lát đối tượng (object slicing)** xảy ra và phần `B` bị cắt bỏ hoàn toàn.",
      steps: [
        "**Dòng 1–2:** `A::who()` là hàm `virtual` (in `A`), được `B::who()` ghi đè (in `B`).",
        "**Dòng 6:** Khai báo đối tượng `B b;` có kiểu thực là `B`.",
        "**Dòng 7 – `f(b)`:** Hàm `void f(A a)` (dòng 3) nhận tham số `A` **theo giá trị**. Một đối tượng mới kiểu `A` (chỉ sao chép phần cơ sở `A` của `b`, bị **cắt lát**) được tạo ra → `a.who()` gọi `A::who()` → in **`A`**.",
        "**Dòng 7 – `g(b)`:** Hàm `void g(A &a)` (dòng 4) nhận **tham chiếu `A&`** trỏ thẳng tới đối tượng `b` thật sự (không tạo bản sao, không cắt lát) → liên kết động gọi `B::who()` → in **`B`**.",
        "**Dòng 8 – `A x = b; x.who();`:** Khởi tạo biến giá trị `x` kiểu `A` từ `b` cũng gây **cắt lát đối tượng** — `x` là một đối tượng thuần `A` → `x.who()` gọi `A::who()` → in **`A`**. Tổng kết quả: **`ABA`**, khớp đáp án **C**."
      ],
      trace: {
        title: "So sánh 3 cách sử dụng đối tượng `b` dưới giao diện lớp cha `A`",
        headers: ["Dòng / Lệnh", "Kiểu nhận", "Có bị Object Slicing?", "Kiểu động thực tế", "Hàm gọi", "In ra"],
        rows: [
          ["Dòng 7: `f(b)`", "`A` (giá trị)", "**Có** (tạo bản sao thuần `A`)", "`A`", "`A::who()`", "`A`"],
          ["Dòng 7: `g(b)`", "`A&` (tham chiếu)", "Không (tham chiếu tới `b`)", "`B`", "`B::who()`", "`B`"],
          ["Dòng 8: `A x = b; x.who()`", "`A` (giá trị)", "**Có** (tạo biến thuần `A`)", "`A`", "`A::who()`", "`A`"]
        ]
      },
      distractors: {
        A: "Hiểu `A x = b` bị cắt lát (in `A`), nhưng nhầm rằng truyền tham số `f(b)` vẫn giữ được đa hình (tưởng `f(b)` in `B` → `BBA`).",
        B: "Nghĩ cứ có `virtual` là mọi cách truyền/gán `b` đều gọi `B::who()` (`BBB`), bỏ qua sự khác biệt cốt lõi giữa truyền giá trị và truyền tham chiếu trong C++.",
        D: "Bỏ qua từ khóa `virtual`, tưởng mọi lời gọi qua biến/tham chiếu kiểu `A` đều gọi `A::who()` (`AAA`)."
      },
      note: "Đây là lý do trong C++, các hàm xử lý đa hình luôn viết tham số dạng `const A &a` hoặc `A *a`, không bao giờ viết `A a` theo giá trị.",
      trap: "Nhầm lẫn giữa truyền giá trị `void f(A a)` (gây cắt lát đối tượng) và truyền tham chiếu `void g(A &a)` (giữ nguyên đa hình).",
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
      summary: "Khai báo **destructor ảo (`virtual ~Base()`)** ở lớp cơ sở đảm bảo khi thực hiện `delete p` qua con trỏ lớp cha `Base*`, C++ sẽ gọi đúng destructor của lớp con `Der` trước rồi tự động nối tiếp gọi `~Base()`.",
      steps: [
        "**Dòng 3:** `Base` khai báo `virtual ~Base()`, nên destructor tham gia vào cơ chế liên kết động (`vtable`).",
        "**Dòng 12:** `Base *p = new Der;` cấp phát đối tượng `Der` trên heap; constructor `Der()` (dòng 8) cấp phát mảng động `buf = new int[10]`.",
        "**Dòng 13 (`delete p;`):** Nhờ `~Base()` là `virtual`, trình biên dịch tra `vtable` của đối tượng thật `Der` và gọi **`~Der()` trước** (dòng 9): giải phóng an toàn `delete[] buf` rồi in `~Der `.",
        "**Bước tự động sau `~Der()`:** Theo cơ chế hủy kế thừa (ngược với lúc tạo), ngay sau khi `~Der()` kết thúc, **`~Base()` tự động được gọi** (dòng 3) → in `~Base `. Tổng kết quả: **`~Der ~Base `**, khớp đáp án **A**."
      ],
      trace: {
        title: "Chuỗi thực thi khi chạy `delete p` (có `virtual ~Base()`)",
        headers: ["Bước", "Hàm chạy", "Tác vụ thực hiện", "In ra"],
        rows: [
          ["1 (Dòng 12)", "`Base()` → `Der()`", "Khởi tạo `Base`, cấp phát `buf = new int[10]`", "(không in)"],
          ["2 (Dòng 13)", "`~Der()` (qua `vtable`)", "Chạy `delete[] buf` (không rò rỉ)", "`~Der `"],
          ["3 (Dòng 13)", "`~Base()` (tự động)", "Dọn dẹp phần lớp cơ sở `Base`", "`~Base `"]
        ]
      },
      distractors: {
        B: "Nghĩ rằng khi `~Der()` ghi đè `~Base()` thì `~Base()` bị thay thế hoàn toàn không chạy nữa; thực tế destructor lớp cha **luôn** được gọi tự động sau destructor lớp con.",
        C: "Là hành vi thường thấy nếu **thiếu** `virtual` ở `~Base()` (khi đó `delete p` là Undefined Behavior và thường chỉ chạy `~Base()`, làm rò rỉ `buf`). Ở bài này đã có `virtual`.",
        D: "Đảo ngược thứ tự hủy: tưởng lớp cha `~Base` hủy trước lớp con `~Der` (đó là thứ tự của constructor, còn destructor luôn hủy lớp con trước)."
      },
      note: "Quy tắc vàng OOP trong C++: **Bất kỳ lớp nào được thiết kế để kế thừa đa hình đều phải có `virtual` destructor** (hoặc `protected` non-virtual destructor để cấm `delete` qua con trỏ lớp cha).",
      trap: "Nhầm thứ tự hủy cha–con (`~Base ~Der`) hoặc tưởng ghi đè destructor thì `~Base()` không còn được gọi nữa.",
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
      summary: "Khi gọi chuỗi hàm (**method chaining**), hàm trả về **tham chiếu (`Counter&`)** trả lại chính đối tượng gốc `c`, còn hàm trả về **giá trị (`Counter`, không có `&`)** tạo ra một **bản sao tạm thời**; mọi thao tác tiếp theo chỉ sửa trên bản sao tạm đó chứ không ảnh hưởng đến `c`.",
      steps: [
        "**Dòng 4–5:** Chú ý kỹ dấu `&`: `inc()` trả về `Counter&` (tham chiếu tới `*this`), trong khi `add()` trả về `Counter` (sao chép giá trị `*this` thành một đối tượng tạm thời).",
        "**Dòng 9:** Tạo `Counter c;` với `c.v = 0`.",
        "**Dòng 10 – Bước 1 (`c.inc()`):** Tăng `c.v` từ `0` lên `1`, trả về **tham chiếu tới `c`**.",
        "**Dòng 10 – Bước 2 (`.inc()`):** Gọi trên chính `c` → tăng `c.v` từ `1` lên `2`, trả về **tham chiếu tới `c`**.",
        "**Dòng 10 – Bước 3 (`.add()`):** Gọi trên chính `c` → tăng `c.v` từ `2` lên `12`, rồi **tạo một bản sao tạm `temp`** có `temp.v = 12` và trả về `temp`.",
        "**Dòng 10 – Bước 4 (`.inc()` cuối):** Gọi trên **bản sao tạm `temp`**, tăng `temp.v` từ `12` lên `13`; cuối dòng 10, `temp` bị hủy → **`c.v` vẫn giữ nguyên là `12`**!",
        "**Dòng 11:** `cout << c.get();` in ra **`12`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Diễn biến giá trị `c.v` và đối tượng tạm `temp.v` trong chuỗi lệnh dòng 10",
        headers: ["Lời gọi", "Thực thi trên", "Trả về", "`c.v` sau lệnh", "`temp.v` sau lệnh"],
        rows: [
          ["Khởi tạo `Counter c`", "`c`", "—", "`0`", "(chưa có)"],
          ["1. `c.inc()`", "`c`", "`Counter&` (chính `c`)", "`1`", "(chưa có)"],
          ["2. `.inc()`", "`c`", "`Counter&` (chính `c`)", "`2`", "(chưa có)"],
          ["3. `.add()`", "`c`", "`Counter` (bản sao `temp`)", "`12`", "`12`"],
          ["4. `.inc()`", "**`temp`** (bản sao!)", "`Counter&` (tới `temp`)", "**`12`** (không đổi)", "`13` (rồi bị hủy)"]
        ]
      },
      distractors: {
        A: "Bỏ sót tác dụng của `.add()` (`+10`), chỉ đếm 3 lần `.inc()` ra `3`.",
        C: "Tưởng `.add()` trả về giá trị nên bản thân phép cộng `v += 10` cũng không tác động vào `c` (sai: `v += 10` chạy trên `c` trước khi `return *this` sao chép ra bản sao!).",
        D: "Mắc đúng bẫy: không để ý `add()` thiếu dấu `&`, tưởng cả 4 lời gọi đều tác động trực tiếp lên `c` nên tính `0 + 1 + 1 + 10 + 1 = 13`."
      },
      note: "Nếu sửa dòng 5 thành `Counter &add() { v += 10; return *this; }`, cả chuỗi đều trả về tham chiếu tới `c` và kết quả sẽ là `13`.",
      trap: "Đọc lướt dòng 5 mà không nhận ra `Counter add()` thiếu dấu `&` so với `Counter &inc()` ở dòng 4.",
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
      summary: "Toán tử `operator<<` nạp chồng cho lớp `Digit` chỉ được chọn khi toán hạng bên phải có kiểu **`Digit`**; với kiểu cơ sở `int` như số `7`, trình biên dịch luôn ưu tiên khớp chính xác với **`operator<<(ostream&, int)`** chuẩn của thư viện.",
      steps: [
        "**Dòng 5–8:** Hàm bạn `operator<<(ostream&, const Digit&)` kiểm tra: nếu `d.v < 10` thì in thêm ký tự `'0'` phía trước, sau đó in giá trị `d.v` và trả về tham chiếu `out` để nối chuỗi `<<`.",
        "**Dòng 10 – `cout << Digit(5)`:** Toán hạng là `Digit(5)`, `5 < 10` đúng → in `'0'` rồi `5` → **`05`**.",
        "**Dòng 10 – `<< \":\" << Digit(12)`:** In dấu `:` rồi gọi `operator<<` của `Digit(12)`. Vì `12 < 10` sai → chỉ in `12` → chuỗi hiện tại: **`05:12`**.",
        "**Dòng 10 – `<< \":\" << 7`:** In dấu `:`, tiếp theo `7` là kiểu `int` thuần (không bọc trong `Digit(...)`). Vì `ostream` đã có sẵn bản nạp chồng khớp chính xác cho `int` nên **không** ép kiểu ngầm sang `Digit` → in thẳng **`7`**. Tổng kết quả: **`05:12:7`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Phân giải từng phép toán `<<` ở dòng 10",
        headers: ["Toán hạng", "Kiểu dữ liệu", "Hàm `operator<<` được chọn", "Điều kiện `< 10`", "In ra"],
        rows: [
          ["`Digit(5)`", "`Digit`", "`operator<<(ostream&, const Digit&)`", "`5 < 10` (đúng)", "`05`"],
          ["`\":\"`", "`const char*`", "Hàm chuẩn thư viện", "—", "`:`"],
          ["`Digit(12)`", "`Digit`", "`operator<<(ostream&, const Digit&)`", "`12 < 10` (sai)", "`12`"],
          ["`\":\"`", "`const char*`", "Hàm chuẩn thư viện", "—", "`:`"],
          ["`7`", "`int`", "Hàm chuẩn cho `int` (khớp chính xác!)", "—", "`7`"]
        ]
      },
      distractors: {
        A: "Mắc bẫy tưởng số `7` ở cuối cũng đi qua `operator<<` của `Digit` để thêm số `0` thành `07` (sai vì `7` là `int`, khớp trực tiếp hàm chuẩn, không hề chuyển đổi ngầm sang `Digit`).",
        C: "Bỏ qua câu lệnh `if (d.v < 10) out << '0';` ở dòng 6 nên không có số `0` đứng trước `5`.",
        D: "Nhầm rằng `operator<<` luôn in `'0'` bất kể `d.v < 10` hay không (nên `12` thành `012`) và nhầm luôn cả số `7`."
      },
      note: "Muốn in số `7` thành `07`, phải viết tường minh `cout << ... << Digit(7);`. Trong giải quyết nạp chồng (overload resolution), khớp chính xác (`int`) luôn thắng chuyển đổi do người dùng định nghĩa (`int → Digit`).",
      trap: "Tưởng constructor chuyển đổi ngầm `Digit(int)` sẽ tự biến số `7` thành `Digit(7)` khi in bằng `cout << 7`.",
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
      summary: "Trong C++, quy ước phân biệt hai dạng nạp chồng toán tử `++`: **`operator++()` không tham số là tiền tố (`++a`)**, còn **`operator++(int)` có một tham số giả kiểu `int` là hậu tố (`a++`)**.",
      steps: [
        "**Dòng 5–6:** Tiền tố `++a` tăng `v` thêm `1` (`++v`) rồi trả về chính `*this` (giá trị **mới**). Hậu tố `a++` lưu bản sao cũ `t = *this`, tăng `v` thêm **`10`** (`v += 10`), rồi trả về bản sao **cũ** `t`.",
        "**Dòng 10 (`C a(1);`):** Khởi tạo `a.v = 1`.",
        "**Dòng 11 (`C b = a++;`):** Dùng hậu tố → gọi `operator++(int)` (dòng 6): lưu `t.v = 1`, tăng `a.v` lên `1 + 10 = 11`, trả về `t` → `b.v = 1` (lúc này `a.v = 11`, `b.v = 1`).",
        "**Dòng 12 (`C c = ++a;`):** Dùng tiền tố → gọi `operator++()` (dòng 5): tăng `a.v` từ `11` lên `12`, trả về `*this` → khởi tạo `c.v = 12` (lúc này `a.v = 12`, `b.v = 1`, `c.v = 12`).",
        "**Dòng 13:** In `a.get()`, `b.get()`, `c.get()` cách nhau bởi dấu cách → **`12 1 12`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Trạng thái `v` của `a`, `b`, `c` sau từng dòng",
        headers: ["Dòng", "Câu lệnh", "Hàm chạy", "`a.v`", "`b.v`", "`c.v`"],
        rows: [
          ["10", "`C a(1);`", "`C(int)`", "`1`", "—", "—"],
          ["11", "`C b = a++;`", "`operator++(int)` (hậu tố, `+10`)", "`11`", "`1` (bản sao cũ)", "—"],
          ["12", "`C c = ++a;`", "`operator++()` (tiền tố, `+1`)", "`12`", "`1`", "`12`"],
          ["13", "`cout << ...`", "`get()`", "**`12`**", "**`1`**", "**`12`**"]
        ]
      },
      distractors: {
        A: "Nhầm ngược hai bản nạp chồng (tưởng `a++` tăng `1` còn `++a` tăng `10`, hoặc tính nhầm `c` từ bản sao `b` thay vì `a`) nên ra `12 1 2`.",
        C: "Nhầm giá trị trả về của hậu tố `a++`: tưởng `b` nhận giá trị sau khi tăng (`11`) thay vì bản sao cũ `t` (`1`).",
        D: "Đọc lướt không để ý dòng 6 cố tình viết `v += 10` thay vì `v++`, nên tính như `++` thông thường ra `3 1 3`."
      },
      note: "Tham số `int` trong `operator++(int)` chỉ là **tham số giả (dummy parameter)** để trình biên dịch phân biệt chữ ký giữa hậu tố và tiền tố; bình thường hậu tố cũng hay dùng `++v`, nhưng trong đề thi giáo viên cố tình viết `v += 10` để kiểm tra xem bạn có nhận diện đúng phiên bản nào chạy không!",
      trap: "Nhầm lẫn giữa `operator++()` (tiền tố) và `operator++(int)` (hậu tố), hoặc bỏ sót chi tiết `v += 10` trong bản hậu tố.",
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
      summary: "Trong **danh sách khởi tạo thành viên (member initializer list)**, các thuộc tính luôn được khởi tạo theo **thứ tự khai báo trong định nghĩa `class`**, hoàn toàn **bỏ qua thứ tự viết sau dấu `:`**.",
      steps: [
        "**Dòng 2:** Trong lớp `P`, thành viên `b` được khai báo **trước**, còn `a` được khai báo **sau** (`int b, a;`).",
        "**Dòng 4 (`P(int x) : a(x), b(a * 2) {}`):** Dù ta viết `a(x)` đứng trước `b(a * 2)`, trình biên dịch vẫn thực thi theo thứ tự dòng 2: chạy **`b(a * 2)` trước**, rồi mới chạy **`a(x)` sau**.",
        "**Dòng 7 (`P p(5)`):** Khi tính `b(a * 2)`, biến cục bộ `p.a` **chưa được khởi tạo** (chứa giá trị rác chưa xác định → **Undefined Behavior**), nên `b` nhận giá trị không xác định. Sau đó `a(5)` mới gán `a = 5`.",
        "**Dòng 7 (`p.show()`):** `a` chắc chắn là `5`, còn `b` có giá trị không xác định (lưu ý C++ không coi đây là lỗi biên dịch mà chỉ phát cảnh báo với `-Wall -Wreorder`) → khớp đáp án **A**."
      ],
      trace: {
        title: "So sánh thứ tự viết vs thứ tự thực thi thật của danh sách khởi tạo",
        headers: ["Thứ tự chạy thực tế", "Mục khởi tạo", "Trạng thái `a` lúc đó", "Kết quả gán"],
        rows: [
          ["Bước 1 (vì `b` khai báo trước ở dòng 2)", "`b(a * 2)`", "Chưa khởi tạo (rác!)", "`b` = giá trị không xác định (UB)"],
          ["Bước 2 (vì `a` khai báo sau ở dòng 2)", "`a(x)` với `x = 5`", "Đang được khởi tạo", "`a = 5`"]
        ]
      },
      distractors: {
        B: "Sai vì chuẩn C++ **không** coi việc viết lệch thứ tự danh sách khởi tạo là lỗi biên dịch; trình biên dịch vẫn biên dịch thành công (chỉ cảnh báo nếu bật `-Wreorder`).",
        C: "Nhầm thứ tự in trong `show()` (`cout << a << \" \" << b` in `a` trước `b`) và đồng thời bỏ qua lỗi chưa khởi tạo.",
        D: "Mắc đúng cái bẫy kinh điển: đọc danh sách khởi tạo từ trái sang phải `a(5)` rồi `b(5 * 2)` nên kết luận ra `5 10`."
      },
      note: "Luôn viết danh sách khởi tạo theo **đúng thứ tự khai báo thành viên** trong class (hoặc sửa dòng 2 thành `int a, b;`), hoặc dùng tham số trực tiếp `: b(x * 2), a(x)` để không phụ thuộc biến thành viên khác.",
      trap: "Đọc từ trái sang phải `a(x), b(a * 2)` rồi tưởng `a` chạy trước `b` → chọn nhầm `5 10`.",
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
      summary: "Hàm thành viên **`static`** gắn với **bản thân lớp `A`** chứ không gắn với đối tượng cụ thể nào, nên bên trong nó **không tồn tại con trỏ `this`** và không thể truy cập trực tiếp thành viên không `static`.",
      steps: [
        "**Dòng 2:** `int x = 1;` là **thành viên không `static`** (instance member) — mỗi đối tượng của `A` có một bản sao `x` riêng.",
        "**Dòng 4:** `static int f()` là hàm thành viên `static`, có thể gọi thẳng qua `A::f()` mà không cần tạo bất kỳ đối tượng `A` nào. Khi `return x;` chạy, trình biên dịch không biết phải lấy `x` của đối tượng nào (vì không có `this->x`) → **LỖI BIÊN DỊCH** (`invalid use of member 'A::x' in static member function`), khớp đáp án **C**."
      ],
      trace: {
        title: "Khả năng truy cập từ bên trong hàm `static int f()` của lớp `A`",
        headers: ["Đối tượng truy cập", "Hợp lệ trong `static f()`?", "Lý do"],
        rows: [
          ["Biến không `static` (`x`)", "**Không (LỖI biên dịch)**", "Cần con trỏ `this`, mà hàm `static` không có `this`"],
          ["Biến `static` (vd: `static int s`)", "Có", "Dùng chung toàn lớp, không cần `this`"],
          ["`obj.x` (nhận `A obj` làm tham số)", "Có", "Đã chỉ rõ đối tượng cụ thể và `f()` thuộc lớp `A` nên vẫn thấy `private`"]
        ]
      },
      distractors: {
        A: "Sai lý do: hàm `f()` nằm **bên trong** lớp `A` nên vẫn có quyền truy cập `private` của `A` (nếu viết `static int f(const A &a) { return a.x; }` thì hoàn toàn hợp lệ!). Lỗi ở đây là vì `x` không phải `static`.",
        B: "Trình biên dịch bắt lỗi ngay ở bước biên dịch (compile-time), không bao giờ biên dịch được để chạy.",
        D: "Nhầm rằng vì `x = 1` có sẵn giá trị mặc định nên `A::f()` trả về `1`; thực chất `x = 1` chỉ là giá trị khởi tạo cho từng đối tượng khi được tạo, không biến `x` thành biến lớp."
      },
      note: "Nếu đổi dòng 2 thành `static inline int x = 1;` (C++17) hoặc khai báo `static int x;` rồi định nghĩa `int A::x = 1;` ngoài class, khi đó `A::f()` sẽ biên dịch hợp lệ và trả về `1`.",
      trap: "Nhầm lỗi thành \"`x` là `private`\" (đáp án A) thay vì bản chất \"hàm `static` không có con trỏ `this` nên không truy cập được thành viên không `static`\".",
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
      summary: "C++ áp dụng quy tắc **che tên (name hiding)**: khi lớp con `B` định nghĩa một hàm tên `f`, nó sẽ **che khuất toàn bộ mọi hàm trùng tên `f`** của lớp cha `A` (bất kể khác kiểu tham số) — quá trình tìm tên dừng lại ngay ở phạm vi lớp `B` trước khi xét nạp chồng.",
      steps: [
        "**Dòng 3–4 & 8:** Lớp `A` có hai bản nạp chồng `f(int)` và `f(double)`. Lớp `B` kế thừa `A` và khai báo `void f(int)` (dòng 8), làm **che khuất cả `A::f(int)` lẫn `A::f(double)`** khi gọi trên đối tượng `B`.",
        "**Dòng 12 (`b.f(2.5);`):** Trình biên dịch tìm tên `f` trong phạm vi lớp `B` trước → tìm thấy duy nhất `B::f(int)` và **dừng tìm kiếm** (không leo lên lớp `A` để thấy `A::f(double)`). Sau đó ép kiểu ngầm `2.5` (kiểu `double`) thành `2` (`int`) để gọi `B::f(int)` → in **`Bi `**.",
        "**Dòng 13 (`b.A::f(2.5);`):** Dùng toán tử định phạm vi `A::` để chỉ định rõ tìm trong lớp `A`. Trong `A` có cả `f(int)` và `f(double)` → khớp chính xác `A::f(double)` → in **`Ad `**.",
        "**Kết luận:** Hai chuỗi in ra liên tiếp là **`Bi Ad`** (có dấu cách cuối), khớp đáp án **B**."
      ],
      trace: {
        title: "Quá trình tìm tên (Name Lookup) và chọn hàm (Overload Resolution)",
        headers: ["Dòng", "Lời gọi", "Tập ứng viên tìm thấy", "Hàm được chọn", "Ép kiểu?", "In ra"],
        rows: [
          ["12", "`b.f(2.5)`", "Chỉ `{ B::f(int) }` (`A::f` bị che)", "`B::f(int)`", "`2.5 → 2`", "`Bi `"],
          ["13", "`b.A::f(2.5)`", "`{ A::f(int), A::f(double) }`", "`A::f(double)`", "Không (khớp sẵn)", "`Ad `"]
        ]
      },
      distractors: {
        A: "Nhầm rằng nạp chồng hàm (function overloading) hoạt động tự động xuyên qua ranh giới kế thừa cha–con (tưởng `b.f(2.5)` sẽ gọi `A::f(double)` → `Ad Ad`).",
        C: "Tưởng `b.f(2.5)` lỗi biên dịch vì không khớp `int` hoặc tưởng `b.A::f(2.5)` sai cú pháp; thực tế `double` ép ngầm sang `int` hợp lệ và `obj.Base::func()` là cú pháp chuẩn C++.",
        D: "Nhầm rằng dù đã chỉ rõ `A::f`, lời gọi vẫn bị chuyển sang `B::f` (`Bi Bi`); toán tử phạm vi `A::` luôn bắt buộc gọi đúng hàm trong phạm vi `A`."
      },
      note: "Nếu muốn kéo các bản nạp chồng của `A::f` vào phạm vi của `B` để `b.f(2.5)` gọi được `A::f(double)`, chỉ cần thêm dòng `using A::f;` bên trong phần `public:` của `class B`.",
      trap: "Nghĩ rằng `A::f(double)` và `B::f(int)` sẽ tự động nạp chồng nhau thay vì `B::f` che khuất toàn bộ `A::f`.",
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
      summary: "Toán tử `new T[2]` cấp phát động mảng 2 đối tượng và gọi constructor **2 lần**; `delete[] a` giải phóng mảng động và gọi destructor **2 lần ngay tại dòng đó** (trước khi in `|`), còn đối tượng cục bộ `t` chỉ bị hủy khi kết thúc `main`.",
      steps: [
        "**Dòng 3–4:** Constructor `T()` in `+`, Destructor `~T()` in `-`.",
        "**Dòng 7 (`T t;`):** Tạo 1 đối tượng cục bộ `t` trên stack → gọi `T()` → in **`+`** (tích lũy: `+`).",
        "**Dòng 8 (`T *a = new T[2];`):** Cấp phát mảng động gồm 2 phần tử `a[0]` và `a[1]` trên heap → gọi `T()` 2 lần → in **`++`** (tích lũy: `+++`).",
        "**Dòng 9 (`delete[] a;`):** Giải phóng toàn bộ mảng động `a` → gọi `~T()` cho cả `a[1]` và `a[0]` ngay tại đây → in **`--`** (tích lũy: `+++--`).",
        "**Dòng 10 (`cout << \"|\";`):** In dấu **`|`** (tích lũy: `+++--|`).",
        "**Dòng 11 (Hết `main`):** Biến cục bộ `t` ra khỏi phạm vi → gọi `~T()` → in **`-`** (tích lũy: **`+++--|-`**), khớp đáp án **B**."
      ],
      trace: {
        title: "Diễn biến tạo (`+`), hủy (`-`) và in `|` theo từng dòng",
        headers: ["Dòng", "Câu lệnh", "Đối tượng tác động", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["7", "`T t;`", "Tạo `t` (stack)", "`+`", "`+`"],
          ["8", "`T *a = new T[2];`", "Tạo `a[0]`, `a[1]` (heap)", "`++`", "`+++`"],
          ["9", "`delete[] a;`", "Hủy `a[1]`, `a[0]` (heap)", "`--`", "`+++--`"],
          ["10", "`cout << \"|\";`", "In ký tự phân cách", "`|`", "`+++--|`"],
          ["11", "Hết `main`", "Hủy `t` (stack)", "`-`", "**`+++--|-`**"]
        ]
      },
      distractors: {
        A: "Nghĩ `t` cũng bị hủy trước lệnh `cout << \"|\"` (`+++---|`), quên rằng đối tượng cục bộ `t` sống đến dấu `}` đóng hàm `main` ở dòng 11.",
        C: "Đếm thiếu 1 phần tử trong `new T[2]` hoặc quên biến `T t`, khiến chỉ có 2 dấu `+` và 2 dấu `-` (`++-|-`).",
        D: "Nhầm `delete[] a` chỉ gọi destructor 1 lần thay vì 2 lần cho cả 2 phần tử của mảng (`+++-|-`)."
      },
      note: "Luôn ghép cặp đúng **`new[]` với `delete[]`** (và `new` đơn với `delete` đơn). Nếu viết nhầm `delete a;` thay vì `delete[] a;` cho mảng động sẽ gây **Undefined Behavior** (thường rò rỉ hoặc crash).",
      trap: "Quên vị trí dấu `-` của biến cục bộ `t` (nằm **sau** dấu `|`) hoặc đếm nhầm số lần gọi destructor của `delete[] a`.",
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
      summary: "**Copy constructor** (`C(const C&)`) được gọi khi truyền đối tượng **theo giá trị** vào hàm, hoặc khi **khởi tạo** một đối tượng mới từ đối tượng cùng kiểu (`C b = a;` và `C c(a);`); ngược lại, truyền **tham chiếu (`const C&`)** hoàn toàn **không** tạo bản sao.",
      steps: [
        "**Dòng 3–4:** Constructor mặc định `C()` in `D` (Default); Copy constructor `C(const C&)` in `C` (Copy).",
        "**Dòng 9 (`C a;`):** Tạo `a` không tham số → gọi constructor mặc định `C()` → in **`D`** (tích lũy: `D`).",
        "**Dòng 10 (`f(a);`):** Hàm `f(C x)` ở dòng 6 nhận tham số **theo giá trị** → phải sao chép `a` vào `x` bằng copy constructor → in **`C`** (tích lũy: `DC`).",
        "**Dòng 11 (`g(a);`):** Hàm `g(const C &x)` ở dòng 7 nhận **tham chiếu hằng** → `x` chỉ là bí danh của `a`, **không gọi constructor nào** (tích lũy vẫn là `DC`).",
        "**Dòng 12–13 (`C b = a;` và `C c(a);`):** Cả hai đều là cú pháp khởi tạo đối tượng mới từ `a` (copy-initialization và direct-initialization) → đều gọi copy constructor → in **`C`** rồi **`C`** → tổng kết quả **`DCCC`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Phân loại constructor được gọi tại từng dòng trong `main`",
        headers: ["Dòng", "Câu lệnh", "Cơ chế", "Constructor chạy", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["9", "`C a;`", "Khởi tạo mặc định", "`C()`", "`D`", "`D`"],
          ["10", "`f(a);`", "Truyền theo giá trị `C x`", "`C(const C&)`", "`C`", "`DC`"],
          ["11", "`g(a);`", "Truyền tham chiếu `const C&`", "(không gọi)", "(không in)", "`DC`"],
          ["12", "`C b = a;`", "Khởi tạo sao chép", "`C(const C&)`", "`C`", "`DCC`"],
          ["13", "`C c(a);`", "Khởi tạo trực tiếp từ `a`", "`C(const C&)`", "`C`", "**`DCCC`**"]
        ]
      },
      distractors: {
        A: "Tưởng cả `g(a)` (truyền tham chiếu `const C&`) cũng gọi copy constructor nên thừa 1 chữ `C` (`DCCCC`).",
        B: "Nhầm rằng `C b = a;` gọi constructor mặc định rồi mới gán (`DDCC`), hoặc đếm sai số lần copy.",
        D: "Bỏ sót lời gọi copy constructor khi truyền theo giá trị ở `f(a)` (chỉ đếm `C b = a` và `C c(a)` → `DCC`)."
      },
      note: "Chú ý sự khác biệt hiệu năng giữa `f(a)` và `g(a)`: với các đối tượng lớn (như `std::vector`, `std::string`), luôn ưu tiên truyền `const T&` như `g(a)` để tránh gọi copy constructor tốn kém.",
      trap: "Quên rằng truyền theo giá trị `f(a)` gọi copy constructor, hoặc nhầm rằng `g(a)` với `const C&` cũng sao chép.",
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
      summary: "Trong kế thừa, **constructor lớp cha chạy trước** thân constructor lớp con; thành viên `protected` của lớp cha (`value`) hoàn toàn **được lớp con truy cập trực tiếp**, và chú ý phân biệt biến thành viên `value` với tham số cục bộ `v`.",
      steps: [
        "**Dòng 11 (`Square a(3);`):** Gọi constructor `Square(int v = 0)` với tham số **`v = 3`**.",
        "**Dòng 9 (Danh sách khởi tạo `: Number(v * 2)`):** Trước khi chạy thân `Square`, constructor lớp cơ sở `Number(3 * 2)` tức `Number(6)` được gọi.",
        "**Dòng 5 (Thân `Number(6)`):** Biểu thức `(value = v)` gán thuộc tính `this->value = 6` và trả về giá trị `6` → `cout << 6` in **`6`**.",
        "**Dòng 9 (Thân `Square(3)`):** Quay lại thân `Square`: lúc này thuộc tính `value` (quyền `protected`, nên `Square` đọc bình thường) bằng **`6`**, còn tham số `v` của `Square` vẫn là **`3`**. Do đó `value * v = 6 * 3 = 18` → `cout << 18` in **`18`**.",
        "**Kết luận:** Hai số in liền nhau không có dấu cách tạo thành **`618`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Theo dõi giá trị tham số `v` và thuộc tính `value` qua từng constructor",
        headers: ["Bước", "Constructor chạy", "Tham số `v`", "Thuộc tính `value`", "Biểu thức in", "Chuỗi tích lũy"],
        rows: [
          ["1", "`Number(v * 2)` = `Number(6)` (dòng 5)", "`6`", "gán thành `6`", "`value = 6` → `6`", "`6`"],
          ["2", "Thân `Square(3)` (dòng 9)", "`3`", "đang là `6`", "`value * v = 6 * 3 = 18`", "**`618`**"]
        ]
      },
      distractors: {
        A: "Tính nhầm thân `Square` thành `v * v = 3 * 3 = 9` (vì tên lớp là `Square` nên đọc lướt thành bình phương `v`!) thay vì đọc kỹ biểu thức `value * v = 6 * 3 = 18`.",
        B: "Hiểu sai quyền `protected`: `protected` chính là để **cho phép lớp con** (`Square`) truy cập trực tiếp `value`, chỉ cấm bên ngoài lớp truy cập.",
        D: "Bỏ sót biểu thức `v * 2` ở danh sách khởi tạo `: Number(v * 2)` (tưởng `Number(3)` in `3` rồi `3 * 3 = 9` → `39`)."
      },
      note: "Nếu trong `main()` bạn cố viết `cout << a.value;` thì mới bị lỗi biên dịch vì `main()` ở bên ngoài hệ kế thừa không được truy cập thành viên `protected`.",
      trap: "Thấy tên lớp `Square` nên tự suy diễn thân hàm in `v * v` (`3 * 3 = 9` → chọn nhầm `69`) mà không tính kỹ `value * v = 6 * 3 = 18`.",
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
      summary: "Quy tắc kinh điển trong C++: **hàm ảo (`virtual`) được liên kết động (dynamic binding)** theo kiểu thực của đối tượng lúc chạy, nhưng **giá trị mặc định của tham số (default argument) luôn được liên kết tĩnh (static binding)** theo kiểu con trỏ lúc biên dịch!",
      steps: [
        "**Dòng 3 & 7:** `A::f` là hàm ảo có tham số mặc định `x = 1`; `B::f` ghi đè `A::f` nhưng đổi tham số mặc định thành `x = 2`.",
        "**Dòng 10:** Con trỏ `p` có **kiểu tĩnh** là `A*` và trỏ tới đối tượng có **kiểu động** là `B`.",
        "**Dòng 11 (`p->f();` – Lúc biên dịch):** Trình biên dịch chỉ biết kiểu tĩnh `A*`, nên nó điền sẵn đối số mặc định từ khai báo `A::f(int x = 1)` — biến câu lệnh thành tương đương `p->f(1);`.",
        "**Dòng 11 (`p->f(1);` – Lúc chạy):** Vì `f` là hàm `virtual`, chương trình tra `vtable` của đối tượng thật `B` và nhảy vào thân hàm `B::f(int x)` với `x = 1` → in `\"B\"` và `1` → **`B1`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Tách bạch hai giai đoạn: Liên kết tĩnh tham số vs Liên kết động thân hàm",
        headers: ["Thành phần cần xác định", "Thời điểm quyết định", "Dựa vào kiểu nào?", "Kết quả chọn"],
        rows: [
          ["Giá trị mặc định của `x`", "Lúc biên dịch (Compile-time)", "Kiểu tĩnh của `p` (`A*`)", "`x = 1` (từ `A::f`)"],
          ["Thân hàm `f` thực thi", "Lúc chạy (Run-time)", "Kiểu động của `*p` (`B`)", "`B::f()` (từ `vtable` của `B`)"],
          ["Kết quả cuối cùng", "Chạy `B::f(1)`", "—", "**`B1`**"]
        ]
      },
      distractors: {
        A: "Mắc đúng bẫy lớn nhất: nghĩ vì gọi `B::f` nên đương nhiên lấy luôn tham số mặc định `x = 2` của `B::f` (`B2`).",
        B: "Đảo ngược cả hai quy tắc: tưởng thân hàm chọn tĩnh (`A`) còn tham số chọn động (`2`) → `A2`.",
        D: "Bỏ qua từ khóa `virtual`, tưởng mọi thứ đều chọn theo lớp `A` (`A1`)."
      },
      note: "Trong thực tế lập trình C++ (Effective C++, Item 37): **không bao giờ thay đổi giá trị mặc định của tham số khi `override` hàm ảo**, vì nó tạo ra hành vi rất dễ gây hiểu nhầm như câu hỏi này.",
      trap: "Nghĩ gọi `B::f()` thì lấy luôn tham số mặc định `x = 2` của `B::f` (chọn nhầm `B2`).",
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
      summary: "Lớp chứa ít nhất một **hàm thuần ảo (`= 0`)** là **lớp trừu tượng (abstract class)**: ta **không thể tạo đối tượng trực tiếp** thuộc lớp trừu tượng, nhưng vẫn **hoàn toàn hợp lệ** khi khai báo **con trỏ (`Shape*`)** hoặc **tham chiếu (`Shape&`)** trỏ tới đối tượng lớp con cụ thể.",
      steps: [
        "**Dòng 1:** `virtual double area() = 0;` biến `Shape` thành lớp trừu tượng.",
        "**Dòng 2–5:** `Circle` kế thừa `Shape` và đã cài đặt hoàn chỉnh `area()` → `Circle` là lớp cụ thể (concrete class), nên dòng 7 `Circle c;` hợp lệ.",
        "**Dòng 8 – (1) `Shape *p = &c;`:** Khai báo con trỏ kiểu lớp cơ sở trừu tượng trỏ tới đối tượng `Circle` → **hợp lệ** (cách chuẩn để dùng đa hình).",
        "**Dòng 9 – (2) `Shape &r = c;`:** Khai báo tham chiếu kiểu lớp cơ sở trừu tượng gắn vào `c` → **hợp lệ**.",
        "**Dòng 10 – (3) `Shape s;`:** Cố gắng khởi tạo một đối tượng trực tiếp của lớp trừu tượng `Shape` → **LỖI BIÊN DỊCH** (`cannot declare variable 's' to be of abstract type 'Shape'`), khớp đáp án **D**."
      ],
      trace: {
        title: "Kiểm tra tính hợp lệ của từng khai báo với lớp trừu tượng `Shape`",
        headers: ["Dòng", "Khai báo", "Hợp lệ?", "Lý do"],
        rows: [
          ["7", "`Circle c;`", "Có", "`Circle` đã `override` hết hàm thuần ảo nên là lớp cụ thể"],
          ["8 – (1)", "`Shape *p = &c;`", "Có", "Được phép tạo con trỏ lớp trừu tượng trỏ tới lớp con"],
          ["9 – (2)", "`Shape &r = c;`", "Có", "Được phép tạo tham chiếu lớp trừu tượng tới lớp con"],
          ["10 – (3)", "`Shape s;`", "**LỖI**", "Không thể khởi tạo trực tiếp đối tượng của lớp trừu tượng"]
        ]
      },
      distractors: {
        A: "Bỏ qua ký hiệu `= 0` ở dòng 1 (tưởng `Shape` là lớp bình thường có thể tạo đối tượng `Shape s;`).",
        B: "Hiểu nhầm rằng lớp trừu tượng cũng cấm luôn cả tham chiếu `Shape&`; thực tế `Shape&` không tạo đối tượng `Shape` mới mà chỉ tham chiếu tới `c`.",
        C: "Hiểu nhầm rằng lớp trừu tượng cấm khai báo con trỏ `Shape*`; nếu cấm cả `Shape*` và `Shape&` thì lớp trừu tượng sẽ hoàn toàn vô dụng cho đa hình!"
      },
      note: "Nếu một lớp con `Ellipse : public Shape` **quên** cài đặt hàm thuần ảo `area()`, thì bản thân `Ellipse` cũng tự động trở thành lớp trừu tượng và không thể tạo đối tượng `Ellipse e;`.",
      trap: "Nhầm lẫn giữa việc cấm **tạo đối tượng** (`Shape s;`) với việc cho phép dùng **con trỏ / tham chiếu** (`Shape*`, `Shape&`).",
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
      summary: "Dòng `N a = 1;` là **khởi tạo**, còn dòng `a = 2;` là **phép gán**: trình biên dịch chuyển đổi ngầm số `2` thành **đối tượng tạm `N(2)`**, gán `a.v = temp.v` (làm `a.v` đổi thành `2`!), rồi **hủy ngay đối tượng tạm ở cuối câu lệnh `a = 2;`**.",
      steps: [
        "**Dòng 4–5:** Constructor `N(int v)` gán `this->v = v` và in `C<v> `; Destructor `~N()` in `D<v> `. Vì không tự viết `operator=`, lớp dùng toán tử gán mặc định (sao chép `a.v = other.v`, không in gì).",
        "**Dòng 8 (`N a = 1;`):** Khởi tạo trực tiếp đối tượng `a` bằng `N(1)` → `a.v = 1`, in **`C1 `**.",
        "**Dòng 9 (`a = 2;`):** Thực hiện 3 bước nối tiếp nhau ngay trong dòng 9: (1) gọi `N(2)` tạo đối tượng tạm `temp` (`temp.v = 2`) → in **`C2 `**; (2) gọi `a.operator=(temp)` sao chép `a.v = 2`; (3) kết thúc câu lệnh `;`, đối tượng tạm `temp` bị hủy ngay → gọi `~N()` của `temp` → in **`D2 `**.",
        "**Dòng 10 (`cout << \"| \";`):** In **`| `** (tích lũy: `C1 C2 D2 | `).",
        "**Dòng 11 (Hết `main`):** Hủy biến cục bộ `a`. Lưu ý lúc này **`a.v` đã bị gán thành `2`** ở dòng 9 (không còn là `1`!), nên `~N()` của `a` in **`D2 `**. Tổng kết quả: **`C1 C2 D2 | D2 `**, khớp đáp án **A**."
      ],
      trace: {
        title: "Vòng đời của `a` và đối tượng tạm `temp` theo từng dòng",
        headers: ["Dòng", "Sự kiện", "`a.v`", "`temp.v`", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["8", "Khởi tạo `N a = 1` (`N(1)`)", "`1`", "—", "`C1 `", "`C1 `"],
          ["9 (bước 1)", "Tạo tạm `N(2)` cho vế phải", "`1`", "`2`", "`C2 `", "`C1 C2 `"],
          ["9 (bước 2)", "Gán mặc định `a = temp`", "**`2`**", "`2`", "(không in)", "`C1 C2 `"],
          ["9 (bước 3)", "Hết lệnh `;` → hủy `temp`", "`2`", "(đã hủy)", "`D2 `", "`C1 C2 D2 `"],
          ["10", "In phân cách `| `", "`2`", "—", "`| `", "`C1 C2 D2 | `"],
          ["11", "Hết `main` → hủy `a` (có `v = 2`!)", "(đã hủy)", "—", "`D2 `", "**`C1 C2 D2 | D2 `**"]
        ]
      },
      distractors: {
        B: "Hiểu đúng đối tượng tạm bị hủy ở dòng 9 (`D2`), nhưng đến cuối `main` lại **quên rằng phép gán `a = 2` đã đổi `a.v` từ `1` thành `2`**, nên tưởng hủy `a` in `D1` (`... | D1 `).",
        C: "Quên quy tắc đối tượng tạm (temporary object) bị hủy ngay ở cuối full-expression (`;`), tưởng cả hai sống đến hết `main` mới hủy (`... | D2 D1 `).",
        D: "Nghĩ `a = 2` chỉ sửa trực tiếp biến nguyên `v` mà không tạo đối tượng tạm `N(2)` (`C1 | D1 `)."
      },
      note: "Nếu thêm từ khóa **`explicit`** trước constructor (`explicit N(int v)`), thì cả `N a = 1;` và `a = 2;` đều sẽ **lỗi biên dịch** vì `explicit` cấm chuyển đổi ngầm từ `int` sang `N` (phải viết `N a(1); a = N(2);`).",
      trap: "Quên hai điểm cùng lúc: (1) đối tượng tạm `N(2)` bị hủy ngay tại dấu `;` của dòng 9 (trước `|`), và (2) lúc hủy `a` ở cuối `main` thì `a.v` đã là `2` nên in `D2` chứ không phải `D1`.",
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
      summary: "Thứ tự viết trong danh sách khởi tạo `: b(), a(), A(), B()` **hoàn toàn bị bỏ qua**; C++ luôn khởi tạo theo đúng 3 tầng cố định: **(1) Các lớp cơ sở** theo thứ tự khai báo kế thừa → **(2) Các thành viên** theo thứ tự khai báo trong class → **(3) Thân constructor**.",
      steps: [
        "**Dòng 3 (Tầng 1 – Lớp cơ sở):** Danh sách kế thừa là `class C : public B, public A` → **`B` đứng trước `A`**. Do đó `B()` chạy trước (in `B`), rồi `A()` chạy sau (in `A`) → phần lớp cơ sở in **`BA`**.",
        "**Dòng 4–5 (Tầng 2 – Thành viên dữ liệu):** Khai báo thành viên trong `C` lần lượt là `A a;` (dòng 4) rồi `B b;` (dòng 5) → **`a` tạo trước `b`**. Do đó `A()` chạy (in `A`), rồi `B()` chạy (in `B`) → phần thành viên in **`AB`**.",
        "**Dòng 7 (Tầng 3 – Thân `C()`):** Cuối cùng chạy thân `C()` → in **`C`**. (Lưu ý chuỗi `: b(), a(), A(), B()` cố tình viết đảo lộn để đánh lừa!)",
        "**Kết luận:** Ghép 3 tầng: `BA` + `AB` + `C` = **`BAABC`**, khớp đáp án **C**."
      ],
      trace: {
        title: "So sánh thứ tự viết đánh lừa ở dòng 7 vs Thứ tự thực thi chuẩn C++",
        headers: ["Tầng", "Thứ tự thực thi", "Nguồn quy định", "Constructor chạy", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["1. Lớp cơ sở", "1", "Dòng 3: `public B` đầu tiên", "`B()`", "`B`", "`B`"],
          ["1. Lớp cơ sở", "2", "Dòng 3: `public A` thứ hai", "`A()`", "`A`", "`BA`"],
          ["2. Thành viên", "3", "Dòng 4: `A a;` khai báo trước", "`A()`", "`A`", "`BAA`"],
          ["2. Thành viên", "4", "Dòng 5: `B b;` khai báo sau", "`B()`", "`B`", "`BAAB`"],
          ["3. Thân hàm", "5", "Dòng 7: thân `C()`", "`C()`", "`C`", "**`BAABC`**"]
        ]
      },
      distractors: {
        A: "Nhầm thứ tự khai báo lớp cơ sở theo bảng chữ cái `A` rồi `B` (`ABABC`), bỏ qua dòng 3 viết `public B, public A`.",
        B: "Đọc sai từ thân `C()` ra rồi chạy ngược danh sách khởi tạo (`CBAAB`).",
        D: "Đọc đúng lớp cơ sở `BA`, nhưng đến phần thành viên lại đọc theo danh sách khởi tạo `b(), a()` ở dòng 7 thay vì thứ tự khai báo `A a; B b;` ở dòng 4–5 (`BABAC`)."
      },
      note: "Mẹo chống bẫy: mỗi khi thấy câu hỏi có danh sách khởi tạo `: ...`, hãy **gạch bỏ ngay thứ tự trong dấu `:`** trong đầu và chỉ nhìn vào **dòng khai báo kế thừa** + **thứ tự khai báo biến trong thân class**.",
      trap: "Tin vào thứ tự viết cố tình đảo lộn `: b(), a(), A(), B()` ở dòng 7.",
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
      summary: "Hàm `int &get()` trả về **tham chiếu (`int&`)** trực tiếp tới thành viên `a.x`, biến lời gọi `a.get()` thành một **lvalue** (biểu thức có địa chỉ ô nhớ thực) nên hoàn toàn có thể đặt ở vế trái phép gán `=` và áp dụng toán tử `++`.",
      steps: [
        "**Dòng 2 & 4:** Thành viên `x` khởi tạo sẵn bằng `5`. Hàm `int &get()` trả về chính tham chiếu tới biến `x` của đối tượng gọi nó (chứ không phải bản sao tạm).",
        "**Dòng 8 (`A a;`):** Tạo đối tượng `a` với `a.x = 5`.",
        "**Dòng 9 (`a.get() = 10;`):** Vì `a.get()` là bí danh trực tiếp của `a.x`, câu lệnh này tương đương `a.x = 10;` → `a.x` đổi từ `5` thành **`10`**.",
        "**Dòng 10 (`a.get()++;`):** Tương đương `a.x++;` → `a.x` tăng từ `10` lên **`11`**.",
        "**Dòng 11 (`cout << a.val();`):** Hàm `val()` trả về giá trị hiện tại của `a.x` là **`11`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Diễn biến giá trị `a.x` qua từng lời gọi tham chiếu `a.get()`",
        headers: ["Dòng", "Câu lệnh", "Tương đương với", "`a.x` sau lệnh"],
        rows: [
          ["8", "`A a;`", "Khởi tạo mặc định", "`5`"],
          ["9", "`a.get() = 10;`", "`a.x = 10;`", "`10`"],
          ["10", "`a.get()++;`", "`a.x++;`", "`11`"],
          ["11", "`cout << a.val();`", "In `a.x`", "**`11`**"]
        ]
      },
      distractors: {
        A: "Quen nhìn hàm trả về giá trị (`int get()`), thấy lời gọi hàm đứng bên trái dấu `=` (`a.get() = 10`) và có `++` nên vội kết luận lỗi biên dịch — quên để ý dấu `&` ở `int &get()`!",
        B: "Tưởng `a.get() = 10` chỉ gán vào bản sao tạm nên `a.x` vẫn là `5` (sai vì `get()` trả về tham chiếu `&`, còn nếu trả về giá trị thì thậm chí lỗi biên dịch chứ không chạy ra `5`).",
        C: "Quên dòng 10 (`a.get()++`) hoặc tưởng hậu tố `++` không cập nhật `a.x` trước dòng 11."
      },
      note: "Lưu ý thiết kế OOP: trả về tham chiếu không `const` (`int&`) tới biến `private` thực chất làm phá vỡ tính đóng gói (encapsulation) vì bên ngoài sửa được `x` tùy ý. Kỹ thuật này thường chỉ nên dùng có chủ đích cho `operator[]` của lớp mảng/vector.",
      trap: "Thấy lời gọi hàm đứng ở vế trái phép gán `a.get() = 10` liền tưởng lỗi biên dịch mà không để ý kiểu trả về là `int&`.",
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
      summary: "Đối tượng **`static` cục bộ** bên trong một hàm chỉ được khởi tạo **duy nhất 1 lần** khi luồng thực thi đi qua dòng khai báo đó lần đầu tiên; ở các lần gọi hàm tiếp theo, đối tượng đã tồn tại sẵn nên constructor **không chạy lại**.",
      steps: [
        "**Dòng 1:** Constructor `L()` in ký tự `L`.",
        "**Dòng 6 – Lần gọi 1 (`f()`):** Luồng chạy đi vào dòng 3 lần đầu → khởi tạo `static L l;` → gọi `L()` in **`L`**. Tiếp theo dòng 4 in **`f`** (chuỗi hiện tại: `Lf`).",
        "**Dòng 6 – Lần gọi 2 (`f()`):** Biến tĩnh `l` đã được khởi tạo trước đó → bỏ qua hoàn toàn dòng 3 → dòng 4 chỉ in **`f`** (chuỗi hiện tại: `Lff`).",
        "**Dòng 6 – Lần gọi 3 (`f()`):** Tương tự lần 2, bỏ qua dòng 3 → dòng 4 chỉ in **`f`** → tổng kết quả **`Lfff`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Theo dõi 3 lần gọi hàm `f()`",
        headers: ["Lần gọi", "Dòng 3: `static L l;`", "Dòng 4: `cout << \"f\"`", "Chuỗi tích lũy"],
        rows: [
          ["Lần 1 (`f()`)", "Khởi tạo lần đầu → in `L`", "In `f`", "`Lf`"],
          ["Lần 2 (`f()`)", "Đã tồn tại → bỏ qua", "In `f`", "`Lff`"],
          ["Lần 3 (`f()`)", "Đã tồn tại → bỏ qua", "In `f`", "**`Lfff`**"]
        ]
      },
      distractors: {
        B: "Tưởng đối tượng `static` cục bộ không gọi constructor (hoặc khởi tạo ngầm không in `L`) → `fff`.",
        C: "Nghĩ cả 3 lần gọi đều tạo `L` trước rồi mới in 3 chữ `f` (`LLLfff`) — vừa sai tính chất `static`, vừa sai thứ tự câu lệnh tuần tự.",
        D: "Quên mất từ khóa `static` ở dòng 3, tưởng `L l;` là biến cục bộ thường được tạo lại ở mỗi lần gọi hàm (`LfLfLf`)."
      },
      note: "Kỹ thuật khai báo `static T instance;` bên trong một hàm chính là cách cài đặt mẫu thiết kế **Meyers' Singleton** cực kỳ an toàn và gọn gàng trong C++11 trở lên (đảm bảo khởi tạo lười – lazy initialization và an toàn luồng – thread-safe).",
      trap: "Bỏ qua từ khóa `static` ở dòng 3 và chọn nhầm `LfLfLf`.",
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
      summary: "Khi lớp cha đã khai báo `virtual int area() const`, ở lớp con **cả từ khóa `virtual` lẫn `override` đều là tùy chọn**: chỉ cần **trùng khớp hoàn toàn chữ ký** (tên, danh sách tham số, và hậu tố `const`), hàm lớp con sẽ tự động ghi đè hàm ảo của lớp cha.",
      steps: [
        "**Dòng 1, 6, 12:** `Shape::area() const` là hàm ảo. Cả `Sq::area() const override` (dòng 6) lẫn `Rect::area() const` (dòng 12, dù không ghi `override` hay `virtual`) đều trùng khớp 100% chữ ký `int area() const` → cả hai đều ghi đè thành công!",
        "**Dòng 15:** Mảng con trỏ đa hình `Shape *arr[]` chứa 3 con trỏ trỏ lần lượt tới `Sq(2)`, `Rect(2, 3)` và `Shape`.",
        "**Dòng 17 (Vòng lặp `for`):** Cộng dồn `p->area()` qua liên kết động: phần tử 0 gọi `Sq::area()` = `2 * 2 = 4`; phần tử 1 gọi `Rect::area()` = `2 * 3 = 6`; phần tử 2 gọi `Shape::area()` = `0`.",
        "**Dòng 18:** Tổng `s = 4 + 6 + 0 = 10` → in ra **`10`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Liên kết động trong vòng lặp `for (Shape *p : arr)`",
        headers: ["Phần tử `arr[i]`", "Kiểu động của `*p`", "Ghi đè `Shape::area() const`?", "Giá trị `p->area()`", "Tổng tích lũy `s`"],
        rows: [
          ["`arr[0]` (`new Sq(2)`)", "`Sq`", "Có (có ghi `override`)", "`2 * 2 = 4`", "`4`"],
          ["`arr[1]` (`new Rect(2, 3)`)", "`Rect`", "Có (trùng chữ ký `const`!)", "`2 * 3 = 6`", "`10`"],
          ["`arr[2]` (`new Shape`)", "`Shape`", "Bản gốc của lớp cha", "`0`", "**`10`**"]
        ]
      },
      distractors: {
        A: "Mắc bẫy nghĩ `Rect::area() const` không ghi từ khóa `override` (hoặc `virtual`) nên không ghi đè được `Shape::area()`, tính `4 + 0 + 0 = 4`.",
        C: "Quên tính đa hình của `virtual`, tưởng mọi con trỏ `Shape*` đều gọi `Shape::area()` trả về `0 + 0 + 0 = 0`.",
        D: "Tính sót `Sq(2)` (chỉ lấy `Rect(2, 3)` ra `6`), hoặc nhầm `Sq(2)` có diện tích `2` và cộng nhầm."
      },
      note: "Dù `override` không bắt buộc về mặt cú pháp, bạn nên **luôn viết `override`** ở lớp con (như lớp `Sq`) để trình biên dịch tự động báo lỗi nếu bạn lỡ gõ sai chữ ký (ví dụ quên `const` như ở câu **P3-Q31**).",
      trap: "Tưởng `Rect::area() const` thiếu từ khóa `override` nên không có tính đa hình (chọn nhầm `4`).",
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
      summary: "Phân biệt rõ **khởi tạo đối tượng mới** (dù viết dấu `=` như `A b = a;`) luôn gọi **copy constructor**, còn **phép gán trên đối tượng đã tồn tại từ trước** (`c = a;`) mới gọi **toán tử gán `operator=`**.",
      steps: [
        "**Dòng 3–5:** Quy ước in: `A()` (default constructor) in `1`; `A(const A&)` (copy constructor) in `2`; `operator=` (copy assignment) in `3`.",
        "**Dòng 8 (`A a;`):** Tạo mới `a` không đối số → gọi `A()` → in **`1`** (tích lũy: `1`).",
        "**Dòng 9 (`A b = a;`):** Đang **khai báo và khởi tạo** biến mới `b` từ `a` → gọi **copy constructor** (KHÔNG phải `operator=`!) → in **`2`** (tích lũy: `12`).",
        "**Dòng 10 (`A c;`):** Tạo mới `c` không đối số → gọi `A()` → in **`1`** (tích lũy: `121`).",
        "**Dòng 11 (`c = a;`):** Biến `c` **đã tồn tại** từ dòng 10, đây là phép gán thuần túy → gọi **`operator=`** → in **`3`** (tích lũy: `1213`).",
        "**Dòng 12 (`A d(a);`):** Khởi tạo trực tiếp biến mới `d` từ `a` → gọi **copy constructor** → in **`2`** → tổng kết quả **`12132`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Phân biệt Default Ctor (`1`), Copy Ctor (`2`), và `operator=` (`3`)",
        headers: ["Dòng", "Câu lệnh", "Đối tượng đích mới hay cũ?", "Hàm được gọi", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["8", "`A a;`", "Mới (không đối số)", "`A()`", "`1`", "`1`"],
          ["9", "`A b = a;`", "**Mới** (khởi tạo từ `a`)", "`A(const A&)`", "`2`", "`12`"],
          ["10", "`A c;`", "Mới (không đối số)", "`A()`", "`1`", "`121`"],
          ["11", "`c = a;`", "**Đã tồn tại** (gán lại)", "`operator=`", "`3`", "`1213`"],
          ["12", "`A d(a);`", "**Mới** (khởi tạo từ `a`)", "`A(const A&)`", "`2`", "**`12132`**"]
        ]
      },
      distractors: {
        A: "Tưởng cả dòng 11 (`c = a`) cũng gọi copy constructor thay vì `operator=` (`12122`).",
        B: "Mắc đúng cái bẫy kinh điển: thấy dấu `=` ở dòng 9 (`A b = a;`) liền tưởng gọi `operator=` (`3`) thay vì copy constructor (`2`) → chọn `13132`.",
        D: "Tưởng `A b = a` gọi `A()` rồi mới gọi `operator=` (`113...`), sai hoàn toàn quy tắc copy-initialization của C++."
      },
      note: "Mẹo ghi nhớ cực dễ: nhìn xem trước tên biến bên trái dấu `=` **có tên kiểu (`A`) hay không**. Có tên kiểu (`A b = a;`) → **tạo biến mới → Copy Constructor**; không có tên kiểu (`c = a;`) → **gán biến cũ → `operator=`**.",
      trap: "Thấy dấu `=` trong `A b = a;` rồi nhầm là gọi toán tử gán `operator=` (chọn nhầm `13132`).",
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
      summary: "Hậu tố **`const`** là một phần bắt buộc của **chữ ký hàm (function signature)**. Vì `B::f()` (dòng 7) **thiếu `const`** so với `A::f() const` (dòng 3), nên `B::f()` **KHÔNG hề ghi đè `A::f()`**, mà tạo ra một hàm mới hoàn toàn che tên `A::f` trong lớp `B`.",
      steps: [
        "**Dòng 3 vs Dòng 7:** Chữ ký ở lớp cha là `void f() const` (nhận `const A *this`), còn chữ ký ở lớp con là `void f()` (nhận `B *this`). Hai chữ ký **khác nhau** nên bảng hàm ảo (`vtable`) của `B` vẫn giữ nguyên con trỏ tới `A::f() const`!",
        "**Dòng 10–11 (`A *p = new B; p->f();`):** Gọi qua giao diện `A*`: hàm duy nhất thấy trong `A` là hàm ảo `A::f() const`. Tra `vtable` của đối tượng `B`, vì mục `f() const` chưa từng bị ghi đè nên nó gọi **`A::f() const`** → in **`A`**.",
        "**Dòng 12–13 (`B b; b.f();`):** Gọi trực tiếp trên đối tượng không `const` kiểu `B`: tìm tên trong phạm vi `B` thấy `B::f()` (che mất `A::f() const`) → gọi **`B::f()`** → in **`B`**.",
        "**Kết luận:** Hai ký tự in ra liền nhau là **`AB`**, khớp đáp án **D**."
      ],
      trace: {
        title: "So sánh hai hàm khác chữ ký và kết quả gọi tại dòng 11 & 13",
        headers: ["Dòng", "Lời gọi", "Giao diện gọi", "Hàm trong `vtable` / phạm vi", "Hàm chạy", "In ra"],
        rows: [
          ["11", "`p->f()`", "`A*` (`A::f() const`)", "`B` không ghi đè `f() const`!", "`A::f() const`", "`A`"],
          ["13", "`b.f()`", "`B` (không `const`)", "`B::f()` (hàm riêng của `B`)", "`B::f()`", "`B`"]
        ]
      },
      distractors: {
        A: "Nghĩ thiếu `const` ở hàm con sẽ gây lỗi biên dịch; thực tế trình biên dịch **chỉ báo lỗi nếu bạn có viết từ khóa `override`** (`void f() override` mới lỗi!), còn không viết `override` thì nó âm thầm biên dịch thành một hàm mới!",
        B: "Quên rằng ở dòng 13 ta gọi trực tiếp `b.f()` trên đối tượng `B` (chắc chắn chạy `B::f()` in `B`), chọn nhầm `AA`.",
        C: "Mắc đúng cái bẫy kinh điển: đọc lướt bỏ qua chữ `const` ở dòng 3, tưởng `B::f()` đã ghi đè thành công `A::f()` nên `p->f()` in `B` (`BB`)."
      },
      note: "Nếu bạn thêm `override` ở dòng 7 (`void f() override`), trình biên dịch sẽ lập tức báo lỗi và cứu bạn khỏi lỗi ẩn cực kỳ khó tìm này. Còn nếu sửa dòng 7 thành `void f() const override`, lúc đó kết quả sẽ thành `BB`.",
      trap: "Bỏ qua từ khóa `const` ở dòng 3 và tưởng `B::f()` đã ghi đè hàm ảo `A::f()` (chọn nhầm `BB`).",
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
      summary: "Trên hệ thống **64-bit**: (1) mỗi lớp có ít nhất một hàm `virtual` được trình biên dịch tự động chèn thêm một con trỏ ẩn **`vptr` (8 byte)** và phải **căn chỉnh (alignment)** theo bội số của `8`; (2) một **lớp rỗng (`class C {}`)** luôn có kích thước tối thiểu **`1` byte** để hai đối tượng khác nhau có địa chỉ phân biệt.",
      steps: [
        "**Dòng 1 – `sizeof(A)`:** Lớp `A` không có hàm ảo, chỉ có duy nhất một thành viên `int x` (4 byte) → **`sizeof(A) = 4`**.",
        "**Dòng 2 – `sizeof(B)`:** Lớp `B` có hàm `virtual void f()`, nên mỗi đối tượng `B` chứa: con trỏ ẩn `vptr` (**8 byte**, căn chỉnh 8) + thành viên `int x` (**4 byte**, căn chỉnh 4) = 12 byte. Để tổng kích thước chia hết cho căn chỉnh lớn nhất của lớp (`alignof(B) = 8`), trình biên dịch chèn thêm **4 byte padding** ở cuối → `8 + 4 + 4 = 16` → **`sizeof(B) = 16`**.",
        "**Dòng 3 – `sizeof(C)`:** Lớp rỗng `C` không chứa thành viên nào, nhưng theo chuẩn C++ `sizeof` của mọi kiểu đối tượng phải **khác `0`** (để mảng `C arr[5]` có các phần tử nằm ở các địa chỉ khác nhau) → **`sizeof(C) = 1`**.",
        "**Dòng 4:** In ra **`4 16 1`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Bố trí bộ nhớ (Memory Layout) trên hệ 64-bit của `A`, `B`, `C`",
        headers: ["Lớp", "Thành phần trong đối tượng", "Tổng thô", "Alignment", "Padding", "`sizeof`"],
        rows: [
          ["`A`", "`int x` (4B)", "4B", "4B", "0B", "**`4`**"],
          ["`B`", "`vptr` (8B) + `int x` (4B)", "12B", "8B", "4B (làm tròn lên bội 8)", "**`16`**"],
          ["`C`", "(rỗng — tối thiểu 1B theo chuẩn C++)", "0B → 1B", "1B", "—", "**`1`**"]
        ]
      },
      distractors: {
        B: "Nhớ rằng có `vptr` (8 byte) và lớp rỗng `1` byte, nhưng tính `8 + 4 = 12` mà **quên cộng 4 byte padding** căn chỉnh theo bội số của `8` trên hệ 64-bit (`4 12 1`).",
        C: "Quên cả hai kiến thức: nghĩ hàm ảo không tốn bộ nhớ trong đối tượng (`sizeof(B) = 4`) và tưởng lớp rỗng có `sizeof(C) = 0`.",
        D: "Nhầm kích thước `vptr` của hệ 32-bit (4 byte → `4 + 4 = 8`) và tưởng lớp rỗng có `sizeof(C) = 0`."
      },
      note: "Chú ý: thêm nhiều hàm `virtual` nữa vào lớp `B` (ví dụ `virtual void g()`, `virtual void h()`) **không làm tăng `sizeof(B)`**, vì mỗi đối tượng vẫn chỉ cần **1 con trỏ `vptr` duy nhất** trỏ tới bảng `vtable` chứa địa chỉ tất cả hàm ảo của lớp.",
      trap: "Quên **4 byte padding** của `class B` trên hệ 64-bit (`8 + 4 = 12` thay vì làm tròn lên `16`), hoặc tưởng lớp rỗng có kích thước `0`.",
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
      summary: "Hàm `at(int i)` trả về **tham chiếu `int&`** nên cho phép **ghi sửa** trực tiếp phần tử mảng `d[i]`; còn `operator[](int i) const` trả về **giá trị `int`** nên dùng để **đọc** phần tử hoàn toàn hợp lệ.",
      steps: [
        "**Dòng 2 & 8:** Khởi tạo đối tượng `Arr a;` với mảng thành viên `d = {1, 2, 3}` (tức `d[0] = 1`, `d[1] = 2`, `d[2] = 3`).",
        "**Dòng 9 (`a.at(0) = 9;`):** `at(0)` trả về tham chiếu `int&` tới `a.d[0]` (là lvalue), nên phép gán hợp lệ và cập nhật `a.d[0] = 9`. Lúc này mảng `a.d = {9, 2, 3}`.",
        "**Dòng 10 (`cout << a[0] + a[2];`):** Biểu thức chỉ **đọc** qua `operator[]` (dòng 4): `a[0]` trả về `d[0] = 9`, `a[2]` trả về `d[2] = 3` → `9 + 3 = 12`.",
        "**Kết luận:** Chương trình biên dịch bình thường và in ra **`12`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Trạng thái mảng `a.d[0..2]` và từng thao tác",
        headers: ["Dòng", "Câu lệnh", "Hàm chạy", "Trạng thái `a.d`", "Kết quả"],
        rows: [
          ["8", "`Arr a;`", "Khởi tạo mặc định", "`{1, 2, 3}`", "—"],
          ["9", "`a.at(0) = 9;`", "`int &at(0)` (trả tham chiếu)", "`{9, 2, 3}`", "Sửa `d[0]` thành `9`"],
          ["10", "`a[0] + a[2]`", "`int operator[](int) const`", "`{9, 2, 3}`", "`9 + 3 = 12`"]
        ]
      },
      distractors: {
        A: "Tính nhầm chỉ số `a[2]` là phần tử thứ 2 (`d[1] = 2` → `9 + 2 = 11`) hoặc cộng nhầm `9 + 1 = 10` (quên chỉ số mảng C++ bắt đầu từ `0`).",
        B: "Thấy `a.at(0) = 9;` đứng vế trái dấu `=` hoặc thấy `operator[]` không trả về `int&` liền vội kết luận lỗi biên dịch — quên kiểm tra rằng `at()` **có** dấu `&` còn `a[0]` chỉ dùng để đọc!",
        C: "Tưởng `a.at(0) = 9` không thay đổi mảng gốc nên vẫn cộng `1 + 3 = 4`."
      },
      note: "Nếu dòng 9 viết là `a[0] = 9;` thì mới gây **lỗi biên dịch**, vì `operator[]` trả về `int` theo giá trị (rvalue, không gán được). Trong thực tế, các lớp container thường nạp chồng cả hai bản: `int &operator[](int i)` (để ghi) và `const int &operator[](int i) const` (để đọc trên đối tượng `const`).",
      trap: "Nhầm giữa `at()` (trả về `int&`, ghi được) và `operator[]` (trả về `int`, chỉ đọc được) rồi chọn nhầm \"Lỗi biên dịch\".",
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
      summary: "**Constructor ủy quyền (delegating constructor, từ C++11)** cho phép một constructor gọi một constructor khác cùng lớp trong danh sách khởi tạo; nguyên tắc thực thi là **constructor đích chạy xong hoàn toàn (kể cả thân hàm)** rồi mới quay lại chạy thân constructor gọi nó.",
      steps: [
        "**Dòng 9 (`P p;`):** Gọi constructor mặc định `P()` (dòng 4). Trước khi chạy thân `{ cout << \"A\"; }`, danh sách khởi tạo `: P(1)` ủy quyền sang `P(1)`.",
        "**Dòng 5 (`P(1)`):** Trước khi chạy thân `{ cout << \"B\"; }`, danh sách khởi tạo `: P(x, x * 2)` ủy quyền sang `P(1, 2)`.",
        "**Dòng 6 (`P(1, 2)`):** Khởi tạo `this->x = 1`, `this->y = 2`, sau đó chạy thân hàm → in **`C`**.",
        "**Quay ngược ngăn xếp gọi:** `P(1, 2)` xong → quay về chạy thân `P(1)` (dòng 5) → in **`B`**. `P(1)` xong → quay về chạy thân `P()` (dòng 4) → in **`A`**. Chuỗi in ra sau `P p;`: **`CBA`**.",
        "**Dòng 9 (`cout << p.sum();`):** Gọi `p.sum()` = `x + y = 1 + 2 = 3` → in **`3`**. Tổng kết quả: **`CBA3`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Ngăn xếp ủy quyền constructor và thứ tự chạy thân hàm",
        headers: ["Bước", "Constructor", "Hành động", "`x`, `y`", "In ra", "Chuỗi tích lũy"],
        rows: [
          ["1", "`P()` (dòng 4)", "Ủy quyền → gọi `P(1)` (chưa in `A`)", "chưa gán", "—", ""],
          ["2", "`P(1)` (dòng 5)", "Ủy quyền → gọi `P(1, 2)` (chưa in `B`)", "chưa gán", "—", ""],
          ["3", "`P(1, 2)` (dòng 6)", "Gán `x=1, y=2`, chạy thân", "`1, 2`", "`C`", "`C`"],
          ["4", "Trở về thân `P(1)`", "Chạy `cout << \"B\"`", "`1, 2`", "`B`", "`CB`"],
          ["5", "Trở về thân `P()`", "Chạy `cout << \"A\"`", "`1, 2`", "`A`", "`CBA`"],
          ["6", "`p.sum()` (dòng 9)", "Trả về `1 + 2 = 3`", "`1, 2`", "`3`", "**`CBA3`**"]
        ]
      },
      distractors: {
        A: "Đúng thứ tự `CBA`, nhưng nhầm rằng mỗi constructor tạo một đối tượng tạm khác nên `p.x, p.y` không được gán (tưởng `sum()` bằng `0` → `CBA0`). Thực tế delegating constructor khởi tạo **trên cùng một đối tượng `this`**!",
        B: "Nghĩ thân constructor gọi chạy trước rồi mới sang constructor được ủy quyền (`A → B → C` → `ABC3`), ngược hoàn toàn với cơ chế danh sách khởi tạo.",
        C: "Tưởng `P()` chỉ chạy mình nó và bỏ qua lệnh in trong `P(1)` và `P(1, 2)` (`A3`)."
      },
      note: "Chú ý sự khác biệt cực quan trọng: viết `P() : P(1) {}` (trong danh sách khởi tạo) là **delegating constructor** khởi tạo chính `*this`; còn nếu viết `P() { P(1); }` (bên trong thân hàm) thì đó chỉ là tạo một **đối tượng tạm vô danh** rồi hủy ngay, `this->x` và `this->y` vẫn chưa được khởi tạo!",
      trap: "Nhầm thứ tự thực thi thân hàm của delegating constructor thành `ABC` thay vì ngược lại `CBA`.",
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
      summary: "Thành viên **`static int c`** được dùng chung duy nhất một bản cho toàn bộ lớp `S`, trong khi `int id` là thành viên riêng của từng đối tượng. Cả `S::c` lẫn `a.c` đều truy cập **cùng một biến `S::c` duy nhất**.",
      steps: [
        "**Dòng 5 & 7:** Biến tĩnh `S::c` khởi tạo bằng `0`. Mỗi khi một đối tượng `S` được tạo, constructor thực hiện `id = ++c;` (tăng `c` lên 1 trước rồi gán giá trị mới cho `id` của đối tượng đó).",
        "**Dòng 9 (`S a, b;`):** Tạo `a` → `c` tăng lên `1`, `a.id = 1`. Tạo `b` → `c` tăng lên `2`, `b.id = 2`.",
        "**Dòng 10 (`S arr[3];`):** Tạo lần lượt 3 đối tượng trong mảng: `arr[0]` (`c = 3, arr[0].id = 3`), `arr[1]` (`c = 4, arr[1].id = 4`), `arr[2]` (`c = 5, arr[2].id = 5`).",
        "**Dòng 11 (`cout << a.id << b.id << arr[2].id << S::c << a.c;`):** Lần lượt lấy `a.id = 1`, `b.id = 2`, `arr[2].id = 5`, `S::c = 5`, và `a.c` (truy cập biến dùng chung `S::c` thông qua đối tượng `a`) cũng bằng `5`. In liền nhau → **`12555`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Quá trình cấp phát mã `id` và cập nhật bộ đếm dùng chung `S::c`",
        headers: ["Dòng", "Đối tượng tạo", "`++c` → `S::c` mới", "Giá trị `id` riêng", "Trạng thái truy cập ở dòng 11"],
        rows: [
          ["9", "`a`", "`1`", "`a.id = 1`", "`a.id` = `1`"],
          ["9", "`b`", "`2`", "`b.id = 2`", "`b.id` = `2`"],
          ["10", "`arr[0]`", "`3`", "`arr[0].id = 3`", "—"],
          ["10", "`arr[1]`", "`4`", "`arr[1].id = 4`", "—"],
          ["10", "`arr[2]`", "`5`", "`arr[2].id = 5`", "`arr[2].id` = `5`; `S::c` = `a.c` = `5`"]
        ]
      },
      distractors: {
        B: "Quên tính chất dùng chung của `static`, tưởng mỗi đối tượng có bản `c = 0` riêng nên mọi `id` và `c` đều là `1` (`11111`).",
        C: "Tưởng `S::c` chỉ đếm các đối tượng trong mảng `arr[3]` (`3`) thay vì tổng cả 5 đối tượng (`12533`).",
        D: "Đọc nhầm `arr[2].id` là `3` (tưởng `arr[0]` là phần tử thứ 1 ứng với `1`, hoặc quên cộng dồn `2` từ `a, b` nên nhầm `arr[2].id = 3` → `12355`)."
      },
      note: "Dù C++ cho phép viết `a.c` để truy cập biến tĩnh `c`, trong thực tế nên luôn viết rõ **`S::c`** để người đọc thấy ngay đây là biến tĩnh của lớp chứ không phải thuộc tính riêng của đối tượng `a`.",
      trap: "Nhầm rằng `a.c` lưu giá trị `c` tại thời điểm `a` được tạo (`1`), quên rằng `a.c` và `S::c` là **cùng một ô nhớ** đang có giá trị `5`.",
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
      summary: "Đây là bài **bẫy kép**: (1) trong thân constructor, tham số `value` **che khuất (shadowing)** thuộc tính `this->value` cùng tên nên `value = value;` chỉ tự gán tham số cho chính nó; (2) vì `g` là **biến toàn cục**, vùng nhớ tĩnh của `g` được hệ thống **khởi tạo bằng `0` (zero-initialization)** trước khi constructor chạy!",
      steps: [
        "**Dòng 4 (`N(int value) { value = value; }`):** Trong phạm vi thân hàm, tên `value` ưu tiên trỏ tới **tham số `int value`** (đang bằng `5`), che khuất hoàn toàn thành viên `this->value`. Do đó `value = value;` chỉ gán tham số `5` cho chính tham số đó — **thuộc tính `g.value` không hề bị đụng tới**!",
        "**Dòng 7 (`N g(5);` – Biến toàn cục):** Vì `g` khai báo ở phạm vi toàn cục (static storage duration), trước khi constructor `N(5)` chạy, toàn bộ bộ nhớ của `g` đã được **zero-initialize** → `g.value = 0`.",
        "**Dòng 8 (`cout << g.get();`):** `g.get()` đọc thành viên `g.value` vẫn giữ nguyên giá trị **`0`** → in ra **`0`**, khớp đáp án **D**."
      ],
      trace: {
        title: "So sánh `g.value` (thuộc tính) vs `value` (tham số) khi khởi tạo biến toàn cục `N g(5)`",
        headers: ["Giai đoạn", "Thuộc tính `g.value`", "Tham số `value`", "Giải thích"],
        rows: [
          ["Trước constructor (static init)", "**`0`**", "—", "Biến toàn cục luôn được zero-initialize trước"],
          ["Vào `N(int value)` (dòng 4)", "`0`", "`5`", "Tham số `value` che tên thuộc tính `g.value`"],
          ["Lệnh `value = value;` (dòng 4)", "**`0`** (không đổi!)", "`5` (tự gán)", "Không đụng tới `this->value`"],
          ["`g.get()` (dòng 8)", "**`0`**", "(đã hủy)", "Trả về **`0`**"]
        ]
      },
      distractors: {
        A: "Bỏ qua hiện tượng che tên (shadowing), tưởng `value = value;` sẽ gán tham số `5` vào thuộc tính `this->value` (chọn nhầm `5`).",
        B: "Tưởng đặt trùng tên tham số với thành viên dữ liệu là lỗi biên dịch; thực tế C++ hoàn toàn cho phép (chỉ gây cảnh báo với `-Wshadow`).",
        C: "Nhận ra được lỗi `value = value;` không gán cho `this->value`, nhưng lại **bỏ sót dòng 7: `N g(5);` là biến toàn cục**! Nếu `N g(5);` nằm trong `main()` (cục bộ trên stack) thì mới là giá trị rác, còn toàn cục luôn bằng `0`."
      },
      note: "Hai cách sửa chuẩn (giống Program 9.3 trong Slide C7): viết `this->value = value;` trong thân hàm, hoặc tốt nhất là dùng danh sách khởi tạo `N(int value) : value(value) {}` (trong danh sách khởi tạo, tên ngoài ngoặc luôn là thành viên còn tên trong ngoặc là tham số!).",
      trap: "Bẫy kép: (1) tưởng `value = value` gán cho thuộc tính (`5`); (2) nhận ra không gán được nhưng quên `g` là biến toàn cục nên bằng `0` chứ không phải giá trị rác.",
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
      summary: "Lời gọi `p->f()` thực hiện **liên kết động** nhảy thẳng vào `C::f()`; bên trong các hàm ghi đè, việc viết kèm **toán tử định phạm vi (`B::f()`, `A::f()`)** sẽ **tắt liên kết động** và gọi trực tiếp đúng phiên bản hàm của lớp được chỉ định.",
      steps: [
        "**Dòng 5–6 (`A *p = new C; cout << p->f();`):** Vì `f()` là hàm `virtual` và `*p` có kiểu động là `C`, lời gọi `p->f()` nhảy vào **`C::f()`** (dòng 3).",
        "**Dòng 3 (`C::f()`):** Tính `B::f() * 2`. Toán tử `B::` gọi trực tiếp (liên kết tĩnh) tới **`B::f()`** (dòng 2), tránh đệ quy vô hạn vào lại `C::f()`.",
        "**Dòng 2 (`B::f()`):** Tính `A::f() + 10`. Toán tử `A::` gọi trực tiếp **`A::f()`** (dòng 1).",
        "**Tính ngược kết quả trả về:** `A::f()` trả về `1` → `B::f()` trả về `1 + 10 = 11` → `C::f()` trả về `11 * 2 = 22` → dòng 6 in **`22`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Chuỗi lời gọi hàm đa tầng và giá trị trả về",
        headers: ["Bước", "Lời gọi", "Loại liên kết", "Hàm thực thi", "Biểu thức & Giá trị trả về"],
        rows: [
          ["1", "`p->f()` (dòng 6)", "Động (`virtual`)", "`C::f()`", "Cần tính `B::f() * 2`"],
          ["2", "`B::f()` (dòng 3)", "Tĩnh (có `B::`)", "`B::f()`", "Cần tính `A::f() + 10`"],
          ["3", "`A::f()` (dòng 2)", "Tĩnh (có `A::`)", "`A::f()`", "Trả về `1`"],
          ["4", "Quay về `B::f()`", "—", "`B::f()`", "`1 + 10 = 11`"],
          ["5", "Quay về `C::f()`", "—", "`C::f()`", "`11 * 2 = 22` → in **`22`**"]
        ]
      },
      distractors: {
        A: "Bỏ qua tính đa hình của `virtual`, tưởng `A *p` chỉ gọi `A::f()` trả về `1`.",
        C: "Tưởng trong `C::f()`, lời gọi `B::f()` nhảy nhầm sang `A::f()` (tính `1 * 2 = 2`) hoặc bỏ sót phép `+ 10`.",
        D: "Dừng ở kết quả của `B::f()` (`1 + 10 = 11`), quên nhân `* 2` của `C::f()`."
      },
      note: "Nếu ở dòng 3 bạn quên viết `B::` mà chỉ viết `return f() * 2;`, lời gọi `f()` sẽ gọi lại chính `C::f()` gây **đệ quy vô hạn (stack overflow)**! Toán tử phạm vi `Base::func()` là cách chuẩn để lớp con kế thừa và mở rộng logic của lớp cha.",
      trap: "Nhầm rằng `A *p` gọi `A::f()` (`1`) hoặc quên thứ tự tính `(1 + 10) * 2 = 22` (chứ không phải `1 * 2 + 10 = 12`).",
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
      summary: "Lớp `Box` không tự viết copy constructor nên trình biên dịch dùng **sao chép nông (shallow copy)**: `Box b = a;` chỉ sao chép địa chỉ con trỏ `b.p = a.p`, khiến cả `a.p` và `b.p` **trỏ tới cùng một ô nhớ trên heap**.",
      steps: [
        "**Dòng 7 (`Box a(1);`):** Cấp phát 1 ô `int` trên heap (giả sử tại địa chỉ `0x500`) chứa giá trị `1`, gán `a.p = 0x500`.",
        "**Dòng 8 (`Box b = a;`):** Copy constructor mặc định sao chép từng thành viên: `b.p = a.p = 0x500`. Không có vùng nhớ mới nào được cấp phát — cả `a.p` và `b.p` cùng trỏ tới `0x500`!",
        "**Dòng 9 (`*b.p = 5;`):** Ghi giá trị `5` vào ô nhớ tại địa chỉ `0x500` (ô nhớ dùng chung của cả `a` và `b`).",
        "**Dòng 10 (`cout << *a.p;`):** Đọc giá trị tại địa chỉ `0x500` → nhận được **`5`** (vì `Box` không viết destructor `delete p` nên không gặp lỗi double free, tuy nhiên chương trình có rò rỉ bộ nhớ). Đáp án đúng là **C**."
      ],
      trace: {
        title: "Trạng thái con trỏ `a.p`, `b.p` và ô nhớ Heap `0x500`",
        headers: ["Dòng", "Câu lệnh", "`a.p`", "`b.p`", "Giá trị tại `0x500`", "`*a.p`"],
        rows: [
          ["7", "`Box a(1);`", "`0x500`", "—", "`1`", "`1`"],
          ["8", "`Box b = a;` (shallow copy)", "`0x500`", "`0x500` (trùng!)", "`1`", "`1`"],
          ["9", "`*b.p = 5;`", "`0x500`", "`0x500`", "**`5`**", "`5`"],
          ["10", "`cout << *a.p;`", "`0x500`", "`0x500`", "`5`", "**`5`**"]
        ]
      },
      distractors: {
        A: "Tưởng `Box b = a;` tự động thực hiện sao chép sâu (deep copy) tạo vùng nhớ riêng cho `b.p`, nên sửa `*b.p = 5` không ảnh hưởng `*a.p` (`1`).",
        B: "Sai vì C++ luôn tự sinh copy constructor mặc định, và `p` nằm trong phần `public:` nên `b.p`, `a.p` truy cập hoàn toàn hợp lệ.",
        D: "Vùng nhớ `0x500` vẫn hợp lệ đến hết `main` (chưa hề bị `delete`), nên `*a.p` có giá trị hoàn toàn xác định là `5`, không phải giá trị rác."
      },
      note: "Nếu muốn `a` và `b` độc lập (để `*a.p` vẫn bằng `1`), phải tự viết **copy constructor sao chép sâu**: `Box(const Box &o) { p = new int(*o.p); }` (kèm `~Box()` và `operator=` theo Quy tắc 3).",
      trap: "Tưởng `Box b = a;` tạo bản sao độc lập cho vùng nhớ động mà `p` trỏ tới (chọn nhầm `1`).",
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
      summary: "Quan hệ bạn bè (**`friend`**) trong C++ có 3 tính chất bất biến: **không có tính kế thừa** (con của bạn không phải là bạn), **không đối xứng**, và **không có tính bắc cầu**.",
      steps: [
        "**Dòng 2–3:** Thành viên `s` là **`private`** của lớp `A`. Lớp `A` khai báo `friend class B;`, nên chỉ riêng lớp `B` được phép truy cập trực tiếp `a.s`.",
        "**Dòng 7 – (1) `B::get(A &a)`:** `B` là `friend` của `A` → truy cập trực tiếp `a.s` hoàn toàn **hợp lệ**.",
        "**Dòng 11 – (2) `C::get2(A &a)`:** Dù `C` kế thừa `public` từ `B`, nhưng quyền `friend` **KHÔNG được kế thừa** sang `C`! Do đó `C` không có quyền truy cập thành viên `private` `a.s` → **LỖI BIÊN DỊCH** (`'int A::s' is private within this context`).",
        "**Dòng 12 – (3) `C::get3(A &a)`:** `C` không truy cập trực tiếp `a.s`, mà chỉ gọi hàm `public` `get(a)` kế thừa từ lớp cha `B` (bản thân hàm `B::get` mới là nơi đọc `a.s`) → **hợp lệ**. Vậy dòng lỗi duy nhất là **(2)**, khớp đáp án **A**."
      ],
      trace: {
        title: "Kiểm tra quyền truy cập tại từng dòng (1), (2), (3)",
        headers: ["Dòng", "Hàm", "Thao tác", "Hợp lệ?", "Lý do"],
        rows: [
          ["7 – (1)", "`B::get(A&)`", "Đọc trực tiếp `a.s`", "Có", "`B` được `A` khai báo `friend class B`"],
          ["11 – (2)", "`C::get2(A&)`", "Đọc trực tiếp `a.s`", "**LỖI**", "Quyền `friend` không kế thừa từ `B` sang `C`"],
          ["12 – (3)", "`C::get3(A&)`", "Gọi `B::get(a)` (`public`)", "Có", "`C` chỉ gọi hàm `public` của cha, không đụng trực tiếp `a.s`"]
        ]
      },
      distractors: {
        B: "Nhầm rằng `C` cũng không được gọi hàm `public` `get(a)` của lớp cha `B`; thực tế `get(a)` là giao diện `public` bình thường mà mọi lớp con (và cả `main`) đều gọi được.",
        C: "Mắc bẫy tưởng `C` kế thừa `public B` nên tự động thừa hưởng luôn quyền `friend` với `A`.",
        D: "Quên dòng 3 (`friend class B;`), tưởng `B` không đọc được thành viên `private` `a.s`."
      },
      note: "Cũng nhớ thêm 2 tính chất còn lại của `friend`: (1) `A` coi `B` là bạn không có nghĩa `B` coi `A` là bạn (**không đối xứng**); (2) `B` là bạn `A`, `C` là bạn `B` không suy ra `C` là bạn `A` (**không bắc cầu**).",
      trap: "Nghĩ rằng kế thừa `class C : public B` sẽ kế thừa luôn quyền `friend class B` của lớp cha.",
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
      summary: "Khi khởi tạo một mảng đối tượng `T arr[4]` bằng danh sách ngắn hơn kích thước mảng (`{T(1), 2}`): các phần tử **có giá trị khởi tạo** gọi constructor tương ứng (`T(int)`), còn các phần tử **còn lại** tự động gọi **constructor mặc định `T()`**.",
      steps: [
        "**Dòng 4–5 & 7:** Ban đầu `T::c = 0`. Quy ước: constructor mặc định `T()` cộng `1`, constructor có tham số `T(int)` cộng `10`.",
        "**Dòng 9 – `arr[0]` (`T(1)`):** Khởi tạo trực tiếp bằng `T(1)` (từ C++17 đảm bảo copy elision, không gọi thêm copy constructor) → gọi `T(int)` → `c = 0 + 10 = 10`.",
        "**Dòng 9 – `arr[1]` (`2`):** Vì `T(int)` không có `explicit`, số `2` chuyển đổi ngầm gọi `T(int)` → `c = 10 + 10 = 20`.",
        "**Dòng 9 – `arr[2]` và `arr[3]`:** Không có giá trị trong danh sách `{T(1), 2}`, nên trình biên dịch tự động khởi tạo mặc định từng phần tử bằng `T()` → `arr[2]` cộng `1` (`c = 21`), `arr[3]` cộng `1` (`c = 22`).",
        "**Dòng 10 (`cout << T::c;`):** In ra **`22`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Constructor được gọi cho từng phần tử của mảng `T arr[4]`",
        headers: ["Phần tử", "Giá trị trong `{...}`", "Constructor chạy", "Thay đổi `T::c`", "`T::c` tích lũy"],
        rows: [
          ["`arr[0]`", "`T(1)`", "`T(int)`", "`+10`", "`10`"],
          ["`arr[1]`", "`2` (chuyển đổi ngầm)", "`T(int)`", "`+10`", "`20`"],
          ["`arr[2]`", "(trống → mặc định)", "`T()`", "`+1`", "`21`"],
          ["`arr[3]`", "(trống → mặc định)", "`T()`", "`+1`", "**`22`**"]
        ]
      },
      distractors: {
        A: "Nghĩ cả 4 phần tử đều gọi constructor mặc định `T()` (`1 + 1 + 1 + 1 = 4`), bỏ qua `{T(1), 2}`.",
        B: "Nghĩ cả 4 phần tử đều gọi `T(int)` (`10 * 4 = 40`), quên rằng `arr[2]` và `arr[3]` không có đối số nguyên nên gọi `T()`.",
        D: "Bỏ sót rằng số `2` ở `arr[1]` cũng chuyển đổi ngầm gọi `T(int)` (tưởng chỉ `T(1)` cộng `10`, còn 3 phần tử kia cộng `1` → `10 + 1 + 1 + 1 = 13`)."
      },
      note: "Nếu lớp `T` **không có constructor mặc định `T()`** (ví dụ bạn xóa dòng 4), thì dòng `T arr[4] = {T(1), 2};` sẽ bị **lỗi biên dịch** ngay lập tức vì không có cách nào khởi tạo `arr[2]` và `arr[3]`!",
      trap: "Không nhận ra phần tử thứ hai `2` tự động chuyển đổi ngầm sang `T(int)` (chọn nhầm `13`), hoặc quên rằng hai phần tử cuối gọi `T()`.",
      slideRef: "C7 – Constructor & static (tr. 22, 51)"
    }
  }
]);

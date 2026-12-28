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
      summary: "Khi gọi hàm mẫu (**function template**), trình biên dịch sinh ra (**instantiate**) đúng **1 phiên bản hàm máy** cho mỗi kiểu `T` khác nhau. Nếu các lời gọi sau dùng lại cùng một kiểu `T` đã sinh, trình biên dịch sẽ tái sử dụng phiên bản đó thay vì sinh thêm.",
      steps: [
        "**Dòng 1:** Khai báo hàm mẫu `template <class T> T calc(T a)` tính giá trị tuyệt đối của `a`. Bản thân khuôn mẫu chưa phải là hàm thật cho đến khi được gọi với kiểu `T` cụ thể.",
        "**Dòng 3 – Lời gọi 1 (`calc<char>(65)`):** Chỉ định tường minh `T = char` (số `65` ép sang `'A'`). Chưa có phiên bản `char` → trình biên dịch sinh **hàm #1: `calc<char>(char)`**.",
        "**Dòng 3 – Lời gọi 2 (`calc('A')`):** Đối số `'A'` có kiểu `char`, trình biên dịch tự suy diễn `T = char` → **dùng lại hàm #1**, không sinh mới.",
        "**Dòng 3 – Lời gọi 3 (`calc(4)`):** Hằng nguyên `4` có kiểu `int`, suy diễn `T = int` → sinh **hàm #2: `calc<int>(int)`**.",
        "**Dòng 3 – Lời gọi 4 (`calc(4u)`):** Hậu tố `u` biến hằng số thành kiểu `unsigned int` (khác hoàn toàn `int`!) → sinh **hàm #3: `calc<unsigned int>(unsigned int)`**.",
        "**Dòng 3 – Lời gọi 5 (`calc<int>('B')`):** Chỉ định tường minh `T = int` (`'B'` chuyển thành `66`) → **dùng lại hàm #2**.",
        "**Kết luận:** Tổng cộng có đúng **3** phiên bản hàm `calc` được sinh ra (`char`, `int`, `unsigned int`) → đáp án **A**."
      ],
      trace: {
        title: "Theo dõi quá trình sinh hàm (Template Instantiation) ở dòng 3",
        headers: ["STT lời gọi", "Lời gọi", "Kiểu T xác định được", "Cách xác định", "Hành động của trình biên dịch"],
        rows: [
          ["1", "calc<char>(65)", "char", "Chỉ định tường minh", "Sinh mới (#1): calc<char>"],
          ["2", "calc('A')", "char", "Tự suy diễn từ 'A'", "Tái sử dụng #1"],
          ["3", "calc(4)", "int", "Tự suy diễn từ 4", "Sinh mới (#2): calc<int>"],
          ["4", "calc(4u)", "unsigned int", "Tự suy diễn từ hậu tố u", "Sinh mới (#3): calc<unsigned int>"],
          ["5", "calc<int>('B')", "int", "Chỉ định tường minh", "Tái sử dụng #2"]
        ]
      },
      distractors: {
        B: "Sai vì đếm theo tổng số lời gọi hàm (`5` lần gọi), quên rằng hai lời gọi cùng kiểu `T` dùng chung một phiên bản hàm đã sinh.",
        C: "Sai vì nhầm `calc<char>(65)` khác `calc('A')` hoặc `calc<int>('B')` khác `calc(4)` do thấy đối số truyền vào có dạng khác nhau (số nguyên vs ký tự).",
        D: "Sai vì bỏ sót hậu tố `u` trong `4u` và gộp nhầm `unsigned int` vào chung với `int`, nên chỉ đếm được `char` và `int`."
      },
      note: "Nếu thêm `calc(4.0)` (`double`) thì sẽ sinh thêm phiên bản thứ 4; còn `calc(4L)` (`long`) cũng khác `int` nên sẽ sinh thêm một phiên bản riêng nữa.",
      trap: "Đếm theo số lời gọi (5) hoặc quên `4u` là `unsigned int` khác hoàn toàn với `int`.",
      term: { name: "Sinh thực thể mẫu (Template Instantiation)", desc: "Quá trình trình biên dịch thay tham số kiểu T bằng kiểu dữ liệu cụ thể để tạo ra mã hàm thực sự." },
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
      summary: "Mỗi lời gọi `Max<T>` trả về đúng kiểu `T` được suy diễn hoặc chỉ định tường minh. Chú ý quy tắc **nâng kiểu số nguyên (integer promotion)** khi cộng `int + char` và cách `cout` in kiểu `char` thành ký tự chứ không phải mã ASCII.",
      steps: [
        "**Dòng 1:** Khai báo hàm mẫu `Max(T a, T b)` trả về giá trị lớn hơn giữa `a` và `b` với kiểu trả về là `T`.",
        "**Dòng 3 – Biểu thức 1 (`sizeof(Max(2, 3) + Max('a', 'b'))`):** `Max(2, 3)` suy diễn `T = int` (trả về kiểu `int`), `Max('a', 'b')` suy diễn `T = char` (trả về kiểu `char`). Khi thực hiện phép `+` giữa `int` và `char`, `char` được nâng lên `int` nên cả biểu thức tổng có kiểu `int` → `sizeof(int)` = **`4`** (trên hệ 32/64-bit chuẩn).",
        "**Dòng 4 – Biểu thức 2 (`Max<double>(2, 3.5)`):** Chỉ định tường minh `T = double`, nên `2` tự ép thành `2.0`, so sánh `2.0 > 3.5` sai → trả về kiểu `double` là **`3.5`**.",
        "**Dòng 4 – Biểu thức 3 (`Max('a', 'B')`):** Cả hai đối số đều là `char` nên suy diễn `T = char`. So sánh theo mã ASCII: `'a'` (`97`) > `'B'` (`66`) → trả về kiểu `char` là `'a'`. Khi đưa vào `cout`, kiểu `char` được in ra dưới dạng ký tự **`a`**.",
        "**Kết quả in ra:** Ghép 3 phần cách nhau bởi dấu cách → **`4 3.5 a`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Kiểu trả về và giá trị của từng biểu thức trong cout",
        headers: ["Biểu thức", "Kiểu T", "Kiểu kết quả", "Giá trị / In ra"],
        rows: [
          ["Max(2, 3)", "int", "int", "3"],
          ["Max('a', 'b')", "char", "char", "'b' (98)"],
          ["sizeof(int + char)", "—", "size_t (từ kiểu int)", "4"],
          ["Max<double>(2, 3.5)", "double (tường minh)", "double", "3.5"],
          ["Max('a', 'B')", "char", "char ('a'=97 > 'B'=66)", "a"]
        ]
      },
      distractors: {
        A: "Sai vì nghĩ `Max<double>(2, 3.5)` cắt phần thập phân thành `3` (chỉ xảy ra nếu viết `Max<int>(2, 3.5)`).",
        B: "Sai vì nhầm `Max('a', 'B')` trả về mã ASCII dạng `int` (`97`) thay vì kiểu `char` (`'a'`).",
        C: "Sai vì nhầm `sizeof(int + char)` lấy theo kiểu nhỏ hơn là `char` (`1` byte) thay vì kiểu sau nâng kiểu là `int` (`4` byte)."
      },
      note: "Nếu sửa biểu thức cuối thành `Max<int>('a', 'B')` thì kiểu trả về mới là `int` và khi đó `cout` mới in ra số `97`.",
      trap: "Nhầm `cout << Max('a', 'B')` in ra mã ASCII `97`, hoặc quên quy tắc `int + char` cho ra kiểu `int` (4 byte).",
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
      summary: "Khi **tự suy diễn kiểu mẫu (template argument deduction)**, trình biên dịch **KHÔNG thực hiện ép kiểu ngầm** giữa các đối số để làm khớp `T`. Mọi đối số cùng dùng tham số `T` phải có kiểu hoàn toàn trùng khớp, trừ khi ta chỉ định tường minh `Max<Kiểu>(...)`.",
      steps: [
        "**Dòng 1:** Hàm mẫu `Max(T a, T b)` chỉ có **một** tham số kiểu `T` dùng chung cho cả `a` và `b`.",
        "**Dòng 2 – Lời gọi `(1)` `Max(2, 3)`:** `2` là `int`, `3` là `int` → suy ra nhất quán `T = int` → **hợp lệ**.",
        "**Dòng 3 – Lời gọi `(2)` `Max(2, 3.5)`:** Đối số 1 (`2`) yêu cầu `T = int`, đối số 2 (`3.5`) yêu cầu `T = double`. Hai suy diễn **mâu thuẫn nhau** và C++ không tự ép `2` sang `double` trong giai đoạn suy diễn template → **LỖI BIÊN DỊCH** (ambiguous / conflicting types for parameter `T`).",
        "**Dòng 4 – Lời gọi `(3)` `Max<double>(2, 3.5)`:** Đã chỉ định tường minh `T = double`, nên trình biên dịch không cần suy diễn nữa mà sinh ngay hàm `double Max(double, double)` rồi mới ép ngầm `2` → `2.0` như hàm thường → **hợp lệ**.",
        "**Dòng 5 – Lời gọi `(4)` `Max('x', 'y')`:** Cả hai đều là `char` → suy ra nhất quán `T = char` → **hợp lệ**.",
        "**Kết luận:** Chỉ lời gọi **`(2)`** gây lỗi biên dịch → đáp án **A**."
      ],
      trace: {
        title: "Kiểm tra suy diễn kiểu T cho từng lời gọi",
        headers: ["Lời gọi", "Kiểu đối số 1", "Kiểu đối số 2", "Suy diễn T", "Kết quả biên dịch"],
        rows: [
          ["(1) Max(2, 3)", "int", "int", "T = int", "Hợp lệ"],
          ["(2) Max(2, 3.5)", "int", "double", "Mâu thuẫn (int ≠ double)", "LỖI BIÊN DỊCH"],
          ["(3) Max<double>(2, 3.5)", "int → double", "double", "Chỉ định sẵn T = double", "Hợp lệ"],
          ["(4) Max('x', 'y')", "char", "char", "T = char", "Hợp lệ"]
        ]
      },
      distractors: {
        B: "Sai vì `'x'` và `'y'` cùng kiểu `char`, phép so sánh `'x' > 'y'` hoạt động bình thường theo mã ASCII.",
        C: "Sai vì `2` và `3` đều có kiểu `int`, suy diễn `T = int` hoàn toàn không có mâu thuẫn.",
        D: "Sai vì khi đã viết tường minh `<double>`, quá trình suy diễn kiểu được bỏ qua nên đối số `2` được chuyển ngầm sang `2.0` hợp lệ."
      },
      note: "Để gọi được `Max(2, 3.5)` mà không cần viết `<double>`, ta có thể dùng hai tham số kiểu khác nhau: `template <class T1, class T2> auto Max(T1 a, T2 b)`.",
      trap: "Nhầm lẫn quy tắc của hàm thường (tự nâng `int` lên `double`) với quy tắc suy diễn kiểu của template (phải khớp chính xác).",
      term: { name: "Suy diễn đối số mẫu (Template Argument Deduction)", desc: "Cơ chế trình biên dịch tự tìm kiểu T từ các đối số truyền vào; không cho phép chuyển kiểu ngầm để giải quyết xung đột." },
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
      summary: "Mỗi phiên bản sinh ra từ **class template** (`C<int>`, `C<double>`, `C<char>`) là một **lớp hoàn toàn độc lập**, do đó mỗi lớp sở hữu **một biến thành viên `static int n` riêng biệt** khởi tạo bằng `0`.",
      steps: [
        "**Dòng 1–5:** Khai báo cấu trúc mẫu `C<T>` có biến tĩnh `static int n` khởi tạo bằng `0`, và hàm tạo `C()` tự động tăng `n++` mỗi khi có một đối tượng kiểu `C<T>` được tạo.",
        "**Dòng 7 (`C<int> a, b;`):** Tạo 2 đối tượng `a`, `b` thuộc lớp `C<int>` → hàm tạo chạy 2 lần → `C<int>::n` tăng `0 → 1 → 2`.",
        "**Dòng 8 (`C<double> c;`):** Tạo 1 đối tượng `c` thuộc lớp độc lập `C<double>` → `C<double>::n` tăng `0 → 1` (không ảnh hưởng tới `C<int>::n`).",
        "**Dòng 9 (`C<int> d;`):** Tạo thêm 1 đối tượng `d` thuộc lớp `C<int>` → `C<int>::n` tăng `2 → 3`.",
        "**Dòng 10 (`cout`):** Truy cập `C<char>::n` lần đầu sẽ sinh lớp `C<char>` với `C<char>::n = 0` (chưa có đối tượng nào được tạo). In liền 3 giá trị: `3`, `1`, `0` → **`310`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Biến static n của 3 lớp độc lập sau từng dòng lệnh",
        headers: ["Dòng", "Câu lệnh", "C<int>::n", "C<double>::n", "C<char>::n"],
        rows: [
          ["Khởi tạo", "template <class T> int C<T>::n = 0;", "0", "0", "0"],
          ["Dòng 7", "C<int> a, b;", "2 (+2)", "0", "0"],
          ["Dòng 8", "C<double> c;", "2", "1 (+1)", "0"],
          ["Dòng 9", "C<int> d;", "3 (+1)", "1", "0"],
          ["Dòng 10", "In C<int>::n, C<double>::n, C<char>::n", "3", "1", "0"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `C<int>` và `C<double>` dùng chung một biến `static n` nên cả hai đều bằng tổng số đối tượng đã tạo (`4`).",
        B: "Sai vì gộp tổng 4 đối tượng vào `C<int>::n` nhưng lại cho `C<double>::n = 0`.",
        D: "Sai vì tưởng việc nhắc tới `C<char>::n` ở dòng 10 cũng gọi hàm tạo `C<char>()` làm tăng lên `1` (thực tế chỉ truy cập biến tĩnh, không tạo đối tượng)."
      },
      note: "Nếu thực sự muốn đếm TỔNG số đối tượng của mọi kiểu `C<T>`, ta phải cho `C<T>` kế thừa từ một lớp cơ sở không phải template (ví dụ `struct Base { static int total; };`).",
      trap: "Nghĩ biến `static n` dùng chung giữa mọi kiểu `T` của cùng một class template.",
      term: { name: "Biến tĩnh trong lớp mẫu (Static member in class template)", desc: "Mỗi chuyên biệt hóa C<T> có bản sao biến static riêng của lớp đó." },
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
      summary: "Quy tắc **phân giải nạp chồng (overload resolution)** với template: (1) **Khớp kiểu chính xác (exact match)** luôn thắng **chuyển đổi/nâng kiểu (promotion/conversion)**; (2) Chỉ khi hàm thường và template đều khớp chính xác ngang nhau thì mới ưu tiên chọn **hàm thường**.",
      steps: [
        "**Dòng 1–3:** Có 2 ứng viên nạp chồng chính: hàm mẫu `type(T)` (kèm bản chuyên biệt tường minh `type<int>(int)` ở dòng 2) và hàm thường `type(double)` ở dòng 3.",
        "**Dòng 5 – `type(1)`:** Đối số `1` là `int`. Template suy ra `T = int` (khớp chính xác), còn `type(double)` cần chuyển `int → double`. Chọn template, và vì có bản chuyên biệt `type<int>` ở dòng 2 nên trả về **`\"int\"`**.",
        "**Dòng 5 – `type(1.0)`:** Đối số `1.0` là `double`. Cả `type(double)` và `type<double>(double)` đều khớp chính xác → ưu tiên hàm thường → trả về **`\"dbl\"`**.",
        "**Dòng 5 – `type('c')`:** Đối số `'c'` là `char`. Template suy ra `T = char` (khớp chính xác), thắng `type(double)` (phải chuyển kiểu) → trả về **`\"T\"`**.",
        "**Dòng 5 – `type(1.0f)`:** Đối số `1.0f` có hậu tố `f` nên là kiểu **`float`** (KHÔNG phải `double`!). Template sinh `type<float>(float)` khớp **chính xác**, còn hàm thường `type(double)` cần nâng kiểu `float → double` → template thắng → trả về **`\"T\"`**.",
        "**Kết quả in ra:** Ghép liền 4 chuỗi: **`intdblTT`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "So sánh ứng viên nạp chồng cho từng lời gọi ở dòng 5",
        headers: ["Lời gọi", "Kiểu đối số", "Template type(T)", "Hàm thường type(double)", "Ứng viên thắng & Kết quả"],
        rows: [
          ["type(1)", "int", "Khớp chính xác (dùng chuyên biệt int)", "Chuyển kiểu int → double", "Chuyên biệt → \"int\""],
          ["type(1.0)", "double", "Khớp chính xác (T = double)", "Khớp chính xác", "Hàm thường thắng → \"dbl\""],
          ["type('c')", "char", "Khớp chính xác (T = char)", "Chuyển kiểu char → double", "Template → \"T\""],
          ["type(1.0f)", "float", "Khớp chính xác (T = float)", "Nâng kiểu float → double", "Template → \"T\""]
        ]
      },
      distractors: {
        B: "Sai vì tưởng `'c'` sẽ chuyển sang `int` (chọn `type<int>`) và `1.0f` chuyển sang `double` (chọn `type(double)`), quên rằng template khớp chính xác với mọi kiểu.",
        C: "Sai (bẫy phổ biến nhất!) vì tưởng `1.0f` (`float`) sẽ ưu tiên vào hàm thường `type(double)`. Hàm thường chỉ thắng template khi mức độ khớp ngang nhau!",
        D: "Sai vì bỏ qua bản chuyên biệt tường minh `template <> string type<int>(int)` ở dòng 2."
      },
      note: "Nếu muốn `1.0f` cũng in ra `\"dbl\"`, ta phải định nghĩa thêm hàm `string type(float)` hoặc gọi tường minh `type((double)1.0f)`.",
      trap: "Nghĩ `float` (`1.0f`) sẽ tự nâng kiểu để vào hàm thường `type(double)` thay vì khớp chính xác với template `T = float`.",
      term: { name: "Chuyên biệt hóa hoàn toàn (Explicit Specialization)", desc: "Cung cấp cài đặt riêng cho một kiểu cụ thể (template <> ...) của hàm mẫu hoặc lớp mẫu." },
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
      summary: "Template trong C++ không chỉ nhận tham số kiểu (`class T`) mà còn nhận được **tham số hằng số nguyên không phải kiểu (non-type template parameter)** như `int N`. Kết hợp chuyên biệt hóa `Fact<0>`, trình biên dịch tính đệ quy giá trị `5!` ngay tại **thời điểm biên dịch (template metaprogramming)**.",
      steps: [
        "**Dòng 1:** Hàm mẫu `twice<N>()` nhận hằng nguyên `N` trong ngoặc nhọn `< >` và trả về `N * 2`.",
        "**Dòng 2–3:** Cấu trúc mẫu `Fact<N>` định nghĩa hằng liệt kê `v = N * Fact<N - 1>::v`, với điều kiện dừng là bản chuyên biệt `Fact<0>` có `v = 1`.",
        "**Dòng 4 – Tính `Fact<5>::v`:** Trình biên dịch lần lượt khai triển `Fact<5>::v = 5 × Fact<4>::v = 5 × 4 × 3 × 2 × 1 × Fact<0>::v = 5! =` **`120`**.",
        "**Dòng 4 – Tính `twice<3>()`:** Thay `N = 3` vào `N * 2` → `3 × 2 =` **`6`**.",
        "**Kết quả in ra:** **`120 6`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Khai triển đệ quy biên dịch của Fact<5>::v",
        headers: ["Thể hiện lớp mẫu", "Biểu thức tính v", "Giá trị sau khi dừng tại Fact<0>"],
        rows: [
          ["Fact<5>", "5 * Fact<4>::v", "5 * 24 = 120"],
          ["Fact<4>", "4 * Fact<3>::v", "4 * 6 = 24"],
          ["Fact<3>", "3 * Fact<2>::v", "3 * 2 = 6"],
          ["Fact<2>", "2 * Fact<1>::v", "2 * 1 = 2"],
          ["Fact<1>", "1 * Fact<0>::v", "1 * 1 = 1"],
          ["Fact<0> (chuyên biệt)", "1 (điểm dừng)", "1"]
        ]
      },
      distractors: {
        B: "Sai vì quên nhân đôi `N * 2` trong `twice<3>()` nên tưởng trả về `3`.",
        C: "Sai vì không tính đệ quy `Fact<5>::v` mà chỉ lấy giá trị `N = 5`.",
        D: "Sai vì tưởng tham số template bắt buộc phải là kiểu dữ liệu (`class T` / `typename T`); thực tế hằng số nguyên (`int N`) hoàn toàn hợp lệ trong C++."
      },
      note: "Nếu gọi `Fact<-1>::v`, trình biên dịch sẽ không bao giờ chạm điều kiện dừng `Fact<0>` và báo lỗi vượt quá độ sâu đệ quy template.",
      trap: "Tưởng `template <int N>` là sai cú pháp vì quen chỉ thấy `template <class T>`.",
      term: { name: "Tham số mẫu phi kiểu (Non-type Template Parameter)", desc: "Tham số hằng biên dịch (như int N) truyền vào trong dấu < > của template." },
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
      summary: "Khi truyền mảng vào hàm thông thường (`T a[]`), mảng bị **suy biến thành con trỏ (array decay)** và mất thông tin kích thước. Ngược lại, tham số **tham chiếu tới mảng `T (&)[N]`** giữ nguyên kiểu mảng, giúp template tự suy diễn ra chính xác số phần tử `N` (bao gồm cả ký tự kết thúc `'\\0'` của xâu).",
      steps: [
        "**Dòng 1:** Khai báo hàm mẫu `len` nhận tham chiếu tới một mảng `N` phần tử kiểu `T` (`T (&)[N]`) và trả về `N`.",
        "**Dòng 3 (`int a[7];`):** Mảng `a` có kiểu `int[7]` gồm `7` phần tử.",
        "**Dòng 4 (`char s[] = \"hi\";`):** Hằng xâu `\"hi\"` chứa 3 ký tự: `'h'`, `'i'`, và ký tự null kết thúc xâu `'\\0'`, nên mảng `s` có kiểu `char[3]` (kích thước `3` phần tử).",
        "**Dòng 5 (`cout << len(a) << len(s);`):** `len(a)` suy diễn `T = int, N = 7` → trả về **`7`**; `len(s)` suy diễn `T = char, N = 3` → trả về **`3`**. In liền không có dấu cách → **`73`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Suy diễn kiểu T và kích thước N từ mảng truyền vào",
        headers: ["Lời gọi", "Kiểu thật của mảng", "Các phần tử", "T suy diễn", "N trả về"],
        rows: [
          ["len(a)", "int[7]", "7 phần tử int", "int", "7"],
          ["len(s)", "char[3]", "'h', 'i', '\\0'", "char", "3"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng cả hai đều trả về `2` (nhầm với kích thước con trỏ hoặc độ dài `\"hi\"`).",
        C: "Sai vì cộng thừa 1 phần tử `'\\0'` vào cả mảng `int a[7]` thành `8` (mảng `int` không có ký tự `'\\0'`).",
        D: "Sai (bẫy phổ biến nhất!) vì nhầm `len(s)` giống `strlen(s) = 2`, quên mất mảng ký tự khởi tạo từ chuỗi hằng luôn có thêm byte `'\\0'` ở cuối."
      },
      note: "Kỹ thuật `template <class T, int N> int len(T (&)[N])` là cách tính số phần tử mảng tĩnh an toàn hơn macro `sizeof(a)/sizeof(a[0])`, vì nếu truyền nhầm con trỏ `int *p` vào `len(p)`, trình biên dịch sẽ báo lỗi ngay lập tức.",
      trap: "Nghĩ `len(s)` bằng `strlen(s) = 2`, quên ký tự kết thúc chuỗi `'\\0'` nằm trong mảng `s`.",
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
      summary: "Biến `static int v = 0;` chỉ có **DUY NHẤT một ô nhớ dùng chung** cho mọi tầng gọi đệ quy (không tạo bản sao riêng trên từng khung ngăn xếp/stack frame). Do đó khi quay lui, mọi tầng đều đọc **giá trị cuối cùng của `v`** tại thời điểm đó.",
      steps: [
        "**Dòng 2:** Khởi tạo `static int v = 0` đúng 1 lần duy nhất ở lần gọi đầu tiên; các lần gọi đệ quy sau bỏ qua dòng khởi tạo và dùng chung biến `v` này.",
        "**Tầng 1 (`loop()` từ `main`):** Kiểm tra `v < 3` (`0 < 3` đúng) → dòng 4 tăng `++v` làm `v = 1` và in **`1`** → dòng 5 gọi đệ quy Tầng 2 (chờ dòng 6 chạy sau).",
        "**Tầng 2:** `v < 3` (`1 < 3` đúng) → `++v` làm `v = 2`, in **`2`** → gọi đệ quy Tầng 3.",
        "**Tầng 3:** `v < 3` (`2 < 3` đúng) → `++v` làm `v = 3`, in **`3`** → gọi đệ quy Tầng 4.",
        "**Tầng 4:** Kiểm tra `v < 3` (`3 < 3` **sai**) → không vào `if`, kết thúc và quay lui về Tầng 3.",
        "**Quay lui Tầng 3 → Tầng 2 → Tầng 1:** Cả 3 tầng lần lượt chạy dòng 6 (`cout << v;`). Vì `v` là biến `static` dùng chung và hiện đang mang giá trị `3`, cả 3 tầng đều in **`3`**, **`3`**, **`3`**.",
        "**Kết quả in ra:** **`123333`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Ngăn xếp gọi đệ quy (Đi xuống & Quay lui) với biến static v dùng chung",
        headers: ["Bước", "Tầng đệ quy", "Hành động", "Giá trị v (dùng chung)", "Ký tự in ra"],
        rows: [
          ["1 (Đi xuống)", "Tầng 1", "v=0<3 → ++v (v=1), in v, gọi Tầng 2", "1", "1"],
          ["2 (Đi xuống)", "Tầng 2", "v=1<3 → ++v (v=2), in v, gọi Tầng 3", "2", "2"],
          ["3 (Đi xuống)", "Tầng 3", "v=2<3 → ++v (v=3), in v, gọi Tầng 4", "3", "3"],
          ["4 (Điểm dừng)", "Tầng 4", "v=3<3 sai → thoát ngay", "3", "(không in)"],
          ["5 (Quay lui)", "Tầng 3", "Chạy dòng 6: cout << v", "3", "3"],
          ["6 (Quay lui)", "Tầng 2", "Chạy dòng 6: cout << v", "3", "3"],
          ["7 (Quay lui)", "Tầng 1", "Chạy dòng 6: cout << v", "3", "3"]
        ]
      },
      distractors: {
        B: "Sai (bẫy kinh điển!) vì tưởng mỗi tầng đệ quy lưu lại giá trị `v` riêng của nó (`1`, `2`, `3`) nên khi quay lui in ngược `321`. Điều đó chỉ xảy ra nếu lưu giá trị vào biến cục bộ thường (`int cur = ++v;`) rồi in `cur`.",
        C: "Sai vì quên mất câu lệnh `cout << v;` ở dòng 6 vẫn còn nằm sau lời gọi đệ quy `loop()` và sẽ chạy khi quay lui.",
        D: "Sai vì nhầm thứ tự đi xuống/quay lui hoặc nhầm toán tử hậu tố `v++`."
      },
      note: "Nếu sửa dòng 4–6 thành `int cur = ++v; cout << cur; loop(); cout << cur;` thì mỗi tầng có biến `cur` riêng trên stack và kết quả sẽ là `123321`.",
      trap: "Nghĩ mỗi tầng đệ quy nhớ giá trị `v` cũ (ra `123321`), quên mất `static` dùng chung duy nhất một vùng nhớ.",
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
      summary: "Biểu thức `v & 1` kiểm tra bit cuối cùng của `v`: bằng `1` nếu `v` **lẻ**, bằng `0` nếu `v` **chẵn**. Hàm `f(v)` đếm số bước để đưa `v` về `0` với quy tắc: **lẻ thì trừ `1`, chẵn thì chia `2`**.",
      steps: [
        "**Dòng 2:** Điều kiện dừng: khi `v == 0` trả về `0` (cần 0 bước nữa).",
        "**Dòng 3:** Mỗi lần gọi cộng thêm `1` bước vào kết quả gọi đệ quy: nếu `v` lẻ (`v & 1` khác 0) gọi `f(v - 1)`, nếu `v` chẵn (`v & 1 == 0`) gọi `f(v / 2)`.",
        "**Lần theo từ `f(13)` xuống `f(0)`:** `13` (lẻ) → `12` (chẵn) → `6` (chẵn) → `3` (lẻ) → `2` (chẵn) → `1` (lẻ) → `0` (dừng).",
        "**Quay lui tính tổng:** Có đúng `6` mũi tên (6 lần cộng `1`), nên `f(13) = 1 + 1 + 1 + 1 + 1 + 1 + 0 =` **`6`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Chuỗi gọi đệ quy đi xuống và giá trị trả về khi quay lui của f(13)",
        headers: ["Tầng", "Lời gọi", "v & 1 (Lẻ/Chẵn)", "Biểu thức trả về", "Giá trị khi quay lui"],
        rows: [
          ["1", "f(13)", "1 (lẻ)", "1 + f(12)", "1 + 5 = 6"],
          ["2", "f(12)", "0 (chẵn)", "1 + f(6)", "1 + 4 = 5"],
          ["3", "f(6)", "0 (chẵn)", "1 + f(3)", "1 + 3 = 4"],
          ["4", "f(3)", "1 (lẻ)", "1 + f(2)", "1 + 2 = 3"],
          ["5", "f(2)", "0 (chẵn)", "1 + f(1)", "1 + 1 = 2"],
          ["6", "f(1)", "1 (lẻ)", "1 + f(0)", "1 + 0 = 1"],
          ["7", "f(0)", "Điểm dừng", "0", "0"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng hàm luôn trừ `1` mỗi bước nên trả về chính `v = 13`.",
        B: "Sai vì đếm nhầm cả lời gọi dừng `f(0)` (có 7 lần gọi hàm, nhưng `f(0)` trả về `0` chứ không cộng `1`).",
        C: "Sai vì chỉ đếm số bit của `13 = (1101)₂` là 4 bit, quên rằng mỗi bit `1` tốn 2 bước (trừ 1 thành chẵn rồi chia 2), trừ bit `1` cao nhất chỉ tốn 1 bước."
      },
      note: "Công thức nhanh theo biểu diễn nhị phân: `13 = 1101₂` có 4 bit (3 lần chia đôi) và 3 bit `1` (3 lần trừ `1`), tổng cộng `3 + 3 = 6` bước!",
      trap: "Đếm nhầm tổng số lần gọi hàm (`7`) thay vì số bước cộng `1` (`6`), hoặc nhầm `v & 1` là kiểm tra số chẵn.",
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
      summary: "Mỗi tầng đệ quy giữ bản sao tham số `n` riêng trên ngăn xếp (**stack frame**). Lệnh `cout << n` đặt **trước** lời gọi đệ quy chạy theo thứ tự **đi xuống (`3 → 2 → 1`)**, còn lệnh đặt **sau** lời gọi đệ quy chạy theo thứ tự **quay lui ngược lại (`1 → 2 → 3`)**.",
      steps: [
        "**Dòng 2:** Điểm dừng: khi `n == 0` hàm `return` ngay lập tức (không in số `0`).",
        "**Pha đi xuống (dòng 3 → dòng 4):** `p(3)` in **`3`** rồi gọi `p(2)`; `p(2)` in **`2`** rồi gọi `p(1)`; `p(1)` in **`1`** rồi gọi `p(0)`; `p(0)` thoát ngay.",
        "**Pha quay lui (dòng 5):** Tầng sâu nhất thoát trước theo nguyên tắc **LIFO (Vào sau ra trước)**: `p(1)` chạy tiếp dòng 5 in **`1`** → `p(2)` chạy tiếp dòng 5 in **`2`** → `p(3)` chạy tiếp dòng 5 in **`3`**.",
        "**Kết quả in ra:** Ghép pha đi xuống (`321`) và pha quay lui (`123`) → **`321123`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Diễn biến ngăn xếp gọi hàm p(3)",
        headers: ["Bước", "Tầng đang chạy", "Dòng thực thi", "Ký tự in ra", "Chuỗi tích lũy"],
        rows: [
          ["1", "p(3)", "Dòng 3: cout << 3, gọi p(2)", "3", "3"],
          ["2", "p(2)", "Dòng 3: cout << 2, gọi p(1)", "2", "32"],
          ["3", "p(1)", "Dòng 3: cout << 1, gọi p(0)", "1", "321"],
          ["4", "p(0)", "Dòng 2: n == 0 → return", "(không in)", "321"],
          ["5", "p(1) (quay lui)", "Dòng 5: cout << 1", "1", "3211"],
          ["6", "p(2) (quay lui)", "Dòng 5: cout << 2", "2", "32112"],
          ["7", "p(3) (quay lui)", "Dòng 5: cout << 3", "3", "321123"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng nửa sau cũng in theo thứ tự từ ngoài vào trong (`321`) thay vì quay lui ngược từ trong ra ngoài (`123`).",
        B: "Sai vì tưởng `p(0)` cũng in ra số `0`; thực tế dòng 2 kiểm tra `if (n == 0) return;` nằm trước cả hai lệnh `cout`.",
        C: "Sai vì đảo ngược hoàn toàn thứ tự pha đi xuống và pha quay lui."
      },
      note: "Nếu bỏ dòng 3 thì chỉ in `123` (tăng dần); nếu bỏ dòng 5 thì chỉ in `321` (giảm dần). Vị trí lệnh so với lời gọi đệ quy quyết định hoàn toàn chiều in!",
      trap: "Nhầm thứ tự quay lui của ngăn xếp (tưởng ra `321321`) hoặc tưởng `n == 0` vẫn in ra `0`.",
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
      summary: "Hàm đệ quy nhị phân `fib(n)` tính số Fibonacci thứ `n` (với `fib(0)=0, fib(1)=1`) đồng thời tăng biến toàn cục `calls` ở **mỗi lần hàm được gọi** (kể cả các lần tính lặp lại). Tổng số lần gọi thỏa hệ thức `C(n) = 1 + C(n-1) + C(n-2)` với `C(0) = C(1) = 1`.",
      steps: [
        "**Dòng 1–5:** Mỗi khi bước vào `fib(n)`, `calls` tăng thêm `1`. Nếu `n < 2` (`0` hoặc `1`) thì dừng và trả về `n`; ngược lại gọi đệ quy cả `fib(n - 1)` và `fib(n - 2)`.",
        "**Tính giá trị `fib(n)`:** `fib(0) = 0`, `fib(1) = 1`, `fib(2) = 1 + 0 = 1`, `fib(3) = 1 + 1 = 2`, `fib(4) = 2 + 1 = 3`, `fib(5) = 3 + 2 =` **`5`**.",
        "**Tính số lần gọi `C(n)`:** `C(0) = 1` (chỉ gọi chính nó), `C(1) = 1`, `C(2) = 1 + C(1) + C(0) = 1 + 1 + 1 = 3`, `C(3) = 1 + C(2) + C(1) = 1 + 3 + 1 = 5`, `C(4) = 1 + C(3) + C(2) = 1 + 5 + 3 = 9`, `C(5) = 1 + C(4) + C(3) = 1 + 9 + 5 =` **`15`**.",
        "**Dòng 7–8:** `r = 5`, `calls = 15` → in ra **`5 15`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Bảng giá trị fib(n) và tổng số lời gọi C(n) từ n = 0 đến 5",
        headers: ["n", "fib(n)", "Công thức số lần gọi C(n)", "C(n)"],
        rows: [
          ["0", "0", "Điểm dừng", "1"],
          ["1", "1", "Điểm dừng", "1"],
          ["2", "1", "1 + C(1) + C(0) = 1 + 1 + 1", "3"],
          ["3", "2", "1 + C(2) + C(1) = 1 + 3 + 1", "5"],
          ["4", "3", "1 + C(3) + C(2) = 1 + 5 + 3", "9"],
          ["5", "5", "1 + C(4) + C(3) = 1 + 9 + 5", "15"]
        ]
      },
      distractors: {
        A: "Sai vì nhầm chỉ số dãy Fibonacci bắt đầu bằng `fib(0)=1, fib(1)=1` nên tính ra `fib(5) = 8` (ở đây `n < 2 ? n` cho `fib(0) = 0`).",
        B: "Sai vì nhầm `C(5)` với `C(4) = 9`, hoặc chỉ đếm các nút không phải lá/tính sót một nhánh.",
        D: "Sai vì tưởng `fib(5)` chỉ gọi đệ quy tuyến tính 5 lần (`5 → 4 → 3 → 2 → 1`), quên mất mỗi nút chia thành 2 nhánh con."
      },
      note: "Công thức đóng rất hay để kiểm tra nhanh: `C(n) = 2 * fib(n + 1) - 1`. Với `n = 5`, `fib(6) = 8` → `C(5) = 2 × 8 - 1 = 15`!",
      trap: "Quên cộng `1` (cho chính lời gọi hiện tại) trong công thức `C(n) = 1 + C(n-1) + C(n-2)`, hoặc nhầm `fib(5) = 8`.",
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
      summary: "Tham số `int s` được truyền theo **tham trị (pass by value)** nên mỗi tầng đệ quy giữ một bản sao `s` riêng. Vì lệnh `cout << s` đặt **sau** lời gọi `f(n - 1, s)`, tầng sâu nhất sẽ in ra trước khi quay lui.",
      steps: [
        "**Dòng 7:** Bắt đầu gọi `f(3, 0)`.",
        "**Tầng 1 (`n = 3, s = 0`):** Dòng 3 cập nhật `s = 0 + 3 = 3` (lưu riêng trong khung stack của Tầng 1) → dòng 4 gọi `f(2, 3)`.",
        "**Tầng 2 (`n = 2, s = 3`):** Dòng 3 cập nhật `s = 3 + 2 = 5` (lưu riêng ở Tầng 2) → dòng 4 gọi `f(1, 5)`.",
        "**Tầng 3 (`n = 1, s = 5`):** Dòng 3 cập nhật `s = 5 + 1 = 6` (lưu riêng ở Tầng 3) → dòng 4 gọi `f(0, 6)`.",
        "**Tầng 4 (`n = 0, s = 6`):** Dòng 2 gặp `n == 0` nên `return` ngay.",
        "**Quay lui (dòng 5):** Tầng 3 in **`6 `** → Tầng 2 in **`5 `** → Tầng 1 in **`3 `** → kết quả **`6 5 3 `**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Giá trị s riêng của từng tầng và thứ tự in khi quay lui",
        headers: ["Bước", "Tầng", "n", "s sau dòng 3 (s += n)", "Hành động / In ra"],
        rows: [
          ["1 (Xuống)", "f(3, 0)", "3", "0 + 3 = 3", "Gọi f(2, 3)"],
          ["2 (Xuống)", "f(2, 3)", "2", "3 + 2 = 5", "Gọi f(1, 5)"],
          ["3 (Xuống)", "f(1, 5)", "1", "5 + 1 = 6", "Gọi f(0, 6)"],
          ["4 (Dừng)", "f(0, 6)", "0", "—", "return ngay"],
          ["5 (Lên)", "Tầng n=1", "1", "6 (bản riêng)", "In \"6 \""],
          ["6 (Lên)", "Tầng n=2", "2", "5 (bản riêng)", "In \"5 \""],
          ["7 (Lên)", "Tầng n=3", "3", "3 (bản riêng)", "In \"3 \""]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `s` được truyền theo tham chiếu (`int &s`) dùng chung một biến nên mọi tầng đều in giá trị cuối `6 6 6 `.",
        B: "Sai vì in theo thứ tự đi xuống (`3 5 6 `) thay vì thứ tự quay lui (chỉ ra `3 5 6 ` nếu `cout` đặt trước `f(n - 1, s)`).",
        C: "Sai vì tưởng lời gọi đệ quy không thay đổi `s` giữa các tầng nên tầng nào cũng giữ `s = 3`."
      },
      note: "Chỉ cần thêm một dấu `&` ở tham số (`void f(int n, int &s)`), đáp án lập tức đổi từ `6 5 3 ` sang `6 6 6 `!",
      trap: "Nhầm tham trị với tham chiếu (ra `6 6 6 `) hoặc quên rằng lệnh in sau lời gọi đệ quy chạy ngược từ tầng sâu nhất lên.",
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
      summary: "Hàm `rev` dùng **đệ quy đuôi (tail recursion)** kèm **tham số mặc định `r = 0`** để tách từng chữ số cuối (`n % 10`) ghép dần vào số đảo `r`. Vì `r` là kiểu **`int`**, chữ số `0` đứng đầu khi đảo `1230` sẽ tự động biến mất (`0 * 10 + 0 = 0`).",
      steps: [
        "**Dòng 4:** Gọi `rev(1230)` thiếu đối số thứ 2 nên trình biên dịch tự điền tham số mặc định `r = 0` → `rev(1230, 0)`.",
        "**Bước 1 – `rev(1230, 0)`:** `n % 10 = 0`, `r` mới `= 0 * 10 + 0 = 0`, `n / 10 = 123` → gọi `rev(123, 0)`.",
        "**Bước 2 – `rev(123, 0)`:** `n % 10 = 3`, `r` mới `= 0 * 10 + 3 = 3`, `n / 10 = 12` → gọi `rev(12, 3)`.",
        "**Bước 3 – `rev(12, 3)`:** `n % 10 = 2`, `r` mới `= 3 * 10 + 2 = 32`, `n / 10 = 1` → gọi `rev(1, 32)`.",
        "**Bước 4 – `rev(1, 32)`:** `n % 10 = 1`, `r` mới `= 32 * 10 + 1 = 321`, `n / 10 = 0` → gọi `rev(0, 321)`.",
        "**Bước 5 – `rev(0, 321)`:** Gặp `n == 0` → trả về `r =` **`321`**, in ra **`321`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Quá trình tách chữ số và tích lũy vào r của rev(1230)",
        headers: ["Lời gọi", "n % 10 (chữ số cuối)", "r mới = r * 10 + n % 10", "n mới = n / 10"],
        rows: [
          ["rev(1230, 0)", "0", "0 * 10 + 0 = 0", "123"],
          ["rev(123, 0)", "3", "0 * 10 + 3 = 3", "12"],
          ["rev(12, 3)", "2", "3 * 10 + 2 = 32", "1"],
          ["rev(1, 32)", "1", "32 * 10 + 1 = 321", "0"],
          ["rev(0, 321)", "— (n == 0)", "Trả về 321", "Dừng"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng chữ số `0` được giữ lại ở cuối thành `3210` (thực ra `0` được tách đầu tiên nên trở thành số `0` vô nghĩa ở đầu).",
        C: "Sai vì nhầm hàm giữ nguyên thứ tự chữ số ban đầu `1230`.",
        D: "Sai vì đảo chuỗi ký tự `\"1230\"` thành `\"0321\"`, quên mất hàm trả về kiểu số nguyên `int` nên không bao giờ in số `0` ở đầu."
      },
      note: "Nếu cần giữ lại cả số `0` ở đầu (`0321`), ta phải in từng chữ số `n % 10` trực tiếp hoặc xử lý bằng `string` thay vì lưu kết quả trong biến `int`.",
      trap: "Đảo ngược bằng mắt theo kiểu xâu ký tự rồi chọn `0321`, quên rằng kiểu `int` không lưu số `0` vô nghĩa ở đầu.",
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
      summary: "Đây là kỹ thuật **đệ quy tương hỗ (mutual recursion)**: hai hàm `isOdd` và `isEven` gọi chéo lẫn nhau để giảm `n` về `0`. Dòng 1 phải có **nguyên mẫu hàm (prototype)** `int isEven(int n);` để dòng 2 (`isOdd`) biết sự tồn tại của `isEven`.",
      steps: [
        "**Dòng 1:** Khai báo prototype `int isEven(int n);` giúp trình biên dịch không báo lỗi khi `isOdd` ở dòng 2 gọi `isEven` trước khi `isEven` được định nghĩa ở dòng 3.",
        "**Dòng 2–3:** Số `0` là số chẵn nên `isEven(0)` trả về `1`, `isOdd(0)` trả về `0`. Với `n > 0`, `n` chẵn ⇔ `n - 1` lẻ, và `n` lẻ ⇔ `n - 1` chẵn.",
        "**Dòng 4 – `isEven(4)`:** `isEven(4) → isOdd(3) → isEven(2) → isOdd(1) → isEven(0) =` **`1`** (4 là số chẵn).",
        "**Dòng 4 – `isOdd(7)`:** `isOdd(7) → isEven(6) → ... → isOdd(1) → isEven(0) =` **`1`** (7 là số lẻ).",
        "**Dòng 4 – `isOdd(4)`:** `isOdd(4) → isEven(3) → isOdd(2) → isEven(1) → isOdd(0) =` **`0`** (4 không phải số lẻ).",
        "**Kết quả in ra:** Ghép liền 3 giá trị: **`110`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Chuỗi gọi tương hỗ của 3 biểu thức trong main()",
        headers: ["Lời gọi ban đầu", "Chuỗi gọi đệ quy chéo", "Hàm dừng tại n = 0", "Giá trị trả về"],
        rows: [
          ["isEven(4)", "isEven(4) → isOdd(3) → isEven(2) → isOdd(1) → isEven(0)", "isEven(0)", "1"],
          ["isOdd(7)", "isOdd(7) → isEven(6) → ... → isOdd(1) → isEven(0)", "isEven(0)", "1"],
          ["isOdd(4)", "isOdd(4) → isEven(3) → isOdd(2) → isEven(1) → isOdd(0)", "isOdd(0)", "0"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `isOdd(4)` trả về `1`, quên rằng `4` là số chẵn nên không lẻ.",
        B: "Sai vì đảo ngược giá trị dừng của `isEven(0)` và `isOdd(0)` (nhầm `0` là số lẻ).",
        D: "Sai vì nhầm kết quả của `isOdd(7)` (`1`) và `isOdd(4)` (`0`)."
      },
      note: "Nếu xóa dòng 1 (`int isEven(int n);`), chương trình sẽ LỖI BIÊN DỊCH tại dòng 2 vì trình biên dịch C++ đọc từ trên xuống và chưa biết `isEven` là gì.",
      trap: "Đọc lướt hai hàm gần giống nhau rồi nhầm giá trị trả về ở điểm dừng `n == 0` (`isOdd(0) = 0`, `isEven(0) = 1`).",
      term: { name: "Đệ quy tương hỗ (Mutual Recursion)", desc: "Hai hay nhiều hàm gọi đệ quy lẫn nhau theo vòng tròn; cần khai báo prototype trước để biên dịch được." },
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
      summary: "Một hàm đệ quy đúng bắt buộc mọi nhánh gọi đều phải **tiến tới và chạm đúng điều kiện dừng (base case)**. Ở đây `n` giảm `2` đơn vị mỗi bước, nên xuất phát từ số lẻ `n = 5` sẽ **nhảy vọt qua `0`** (`1 → -1`) và không bao giờ thỏa `n == 0`.",
      steps: [
        "**Dòng 2:** Điều kiện dừng duy nhất là `n == 0` (so sánh bằng chính xác `==`, không phải `<=`).",
        "**Dòng 3:** Mỗi lời gọi tạo ra lời gọi mới với tham số `n - 2`.",
        "**Theo dõi khi gọi `f(5)`:** `f(5) → f(3) → f(1) → f(-1) → f(-3) → f(-5) → ...` (vẫn luôn là số lẻ và giảm mãi về âm vô cực).",
        "**Hậu quả:** Mỗi lời gọi chiếm thêm một khung ngăn xếp (**stack frame**) mà không bao giờ trả về → bộ nhớ ngăn xếp nhanh chóng cạn kiệt gây **tràn stack (stack overflow)** → đáp án **D**."
      ],
      trace: {
        title: "Chuỗi lời gọi vô hạn khi gọi f(5)",
        headers: ["Tầng gọi", "Tham số n", "n == 0?", "Lời gọi kế tiếp"],
        rows: [
          ["1", "5", "Sai", "5 + f(3)"],
          ["2", "3", "Sai", "3 + f(1)"],
          ["3", "1", "Sai", "1 + f(-1) (nhảy qua 0!)"],
          ["4", "-1", "Sai", "-1 + f(-3)"],
          ["5...", "-3, -5, ...", "Luôn sai", "Gọi vô hạn → Tràn stack"]
        ]
      },
      distractors: {
        A: "Sai vì dừng tùy tiện ở `5 + 3 = 8` (bỏ quên bước `n = 1` và tưởng đệ quy tự dừng khi `n <= 1`).",
        B: "Sai vì tưởng khi `n` âm thì hàm tự thoát và trả về `0`.",
        C: "Sai (bẫy phổ biến nhất!) vì tính `5 + 3 + 1 = 9`, nhầm điều kiện dừng thành `if (n <= 0) return 0;`."
      },
      note: "Nếu gọi `f(6)` (số chẵn dương) thì hàm vẫn dừng bình thường (`6 → 4 → 2 → 0`, trả về `12`). Để hàm an toàn với cả số lẻ lẫn số âm, phải sửa dòng 2 thành `if (n <= 0) return 0;`.",
      trap: "Tính nhanh `5 + 3 + 1 = 9` theo trực giác mà không kiểm tra kỹ điều kiện `n == 0` có thực sự bị nhảy qua hay không!",
      term: { name: "Tràn ngăn xếp (Stack Overflow)", desc: "Lỗi thời điểm chạy khi độ sâu gọi hàm vượt quá dung lượng vùng nhớ stack được cấp phát, thường do đệ quy vô hạn." },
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
      summary: "Hàm `bin(n)` đổi số nguyên dương sang **hệ nhị phân** bằng phương pháp chia liên tiếp cho `2` lấy dư. Nhờ đặt lời gọi đệ quy `bin(n / 2)` **trước** `cout << n % 2`, các số dư được in ra theo chiều **ngược lại (từ bit cao nhất đến bit thấp nhất)**.",
      steps: [
        "**Dòng 2–3:** Nếu `n > 1` thì chia đôi và gọi đệ quy trước, sau khi tầng sâu hơn xong mới in số dư `n % 2`. Khi `n <= 1`, không gọi đệ quy nữa mà in ngay `n % 2`.",
        "**Dòng 5 – `bin(10)` đi xuống:** `bin(10)` gọi `bin(5)` → `bin(5)` gọi `bin(2)` → `bin(2)` gọi `bin(1)`.",
        "**Dòng 5 – `bin(10)` quay lui in bit:** `bin(1)` in `1 % 2 =` **`1`** → `bin(2)` in `2 % 2 =` **`0`** → `bin(5)` in `5 % 2 =` **`1`** → `bin(10)` in `10 % 2 =` **`0`** → in **`1010`**.",
        "**Dòng 5 – `cout << \" \"` và `bin(1)`:** In dấu cách, rồi `bin(1)` thấy `1 > 1` sai nên không đệ quy, in đúng 1 bit `1 % 2 =` **`1`**.",
        "**Kết quả in ra:** **`1010 1`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Diễn biến đi xuống và in số dư khi quay lui của bin(10)",
        headers: ["Bước", "Tầng gọi", "Điều kiện n > 1", "Hành động", "Bit in ra (n % 2)"],
        rows: [
          ["1 (Xuống)", "bin(10)", "Đúng", "Gọi bin(5), chờ in 10 % 2", "(chờ)"],
          ["2 (Xuống)", "bin(5)", "Đúng", "Gọi bin(2), chờ in 5 % 2", "(chờ)"],
          ["3 (Xuống)", "bin(2)", "Đúng", "Gọi bin(1), chờ in 2 % 2", "(chờ)"],
          ["4 (Đáy)", "bin(1)", "Sai", "In 1 % 2", "1"],
          ["5 (Lên)", "bin(2)", "—", "In 2 % 2", "0"],
          ["6 (Lên)", "bin(5)", "—", "In 5 % 2", "1"],
          ["7 (Lên)", "bin(10)", "—", "In 10 % 2", "0 → tổng \"1010\""]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `bin(1)` còn gọi thêm `bin(0)` nên in ra `01` (thực ra điều kiện là `n > 1`, nên `bin(1)` không gọi đệ quy nữa).",
        C: "Sai vì tính nhầm `10₁₀ = 101₂` (thực tế `101₂ = 5`, còn `10₁₀ = 8 + 2 = 1010₂`).",
        D: "Sai vì in số dư theo chiều xuôi từ bit thấp lên bit cao (`0101`), đó là kết quả nếu đổi chỗ dòng 2 và dòng 3."
      },
      note: "Nếu sửa điều kiện dòng 2 thành `if (n > 0) bin(n / 2);`, hàm sẽ gọi thêm một tầng `bin(0)` làm mọi số đều bị thừa một số `0` ở đầu (`01010 01`)!",
      trap: "Nhầm chiều in bit (ra `0101`) hoặc tưởng `bin(1)` gọi tiếp `bin(0)` (ra `01`).",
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
      summary: "Để chuyển `n` đĩa trong bài toán **Tháp Hà Nội**, ta chuyển `n - 1` đĩa trên sang cọc trung gian (`moves(n - 1)` bước), chuyển đĩa lớn nhất sang cọc đích (`1` bước), rồi chuyển `n - 1` đĩa kia lên trên nó (`moves(n - 1)` bước). Hệ thức truy hồi `M(n) = 2·M(n - 1) + 1` với `M(0) = 0` có nghiệm đóng `M(n) = 2ⁿ - 1`.",
      steps: [
        "**Dòng 1:** Điểm dừng `moves(0) = 0`; với `n > 0`, `moves(n) = 2 * moves(n - 1) + 1`.",
        "**Tính tuần tự từ nhỏ lên lớn:** `moves(1) = 2×0 + 1 = 1`; `moves(2) = 2×1 + 1 = 3`; `moves(3) = 2×3 + 1 = 7`; `moves(4) = 2×7 + 1 = 15`.",
        "**Tại `n = 5`:** `moves(5) = 2 × moves(4) + 1 = 2 × 15 + 1 =` **`31`** (khớp công thức `2⁵ - 1 = 32 - 1 = 31`).",
        "**Kết luận:** Số bước tối thiểu là **`31`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Bảng giá trị moves(n) từ n = 0 đến 5",
        headers: ["n (số đĩa)", "Công thức 2 * moves(n - 1) + 1", "Giá trị", "So với 2ⁿ - 1"],
        rows: [
          ["0", "0 (điểm dừng)", "0", "2⁰ - 1 = 0"],
          ["1", "2 * 0 + 1", "1", "2¹ - 1 = 1"],
          ["2", "2 * 1 + 1", "3", "2² - 1 = 3"],
          ["3", "2 * 3 + 1", "7", "2³ - 1 = 7"],
          ["4", "2 * 7 + 1", "15", "2⁴ - 1 = 15"],
          ["5", "2 * 15 + 1", "31", "2⁵ - 1 = 31"]
        ]
      },
      distractors: {
        A: "Sai vì nhầm công thức là `n² = 5² = 25` thay vì hàm mũ `2ⁿ - 1`.",
        C: "Sai vì nhớ nhầm công thức thành `2ⁿ = 2⁵ = 32`, quên trừ đi `1`.",
        D: "Sai vì tính nhầm theo tuyến tính `2 * n = 2 * 5 = 10`."
      },
      note: "Độ phức tạp thời gian của Tháp Hà Nội là `O(2ⁿ)`: chỉ với 64 đĩa đã cần tới `2⁶⁴ - 1 ≈ 1.84 × 10¹⁹` bước di chuyển!",
      trap: "Nhầm `2ⁿ - 1` với `2ⁿ` (`32`) hoặc `n²` (`25`).",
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
      summary: "Đoạn code minh họa hai kỹ thuật đệ quy kinh điển trên mảng: `sum` thu hẹp mảng từ **cuối** (giảm `n`), còn `mx` thu hẹp mảng từ **đầu** (dịch con trỏ `a + 1` và giảm `n`).",
      steps: [
        "**Dòng 8:** Mảng `a` gồm 4 phần tử `{3, 9, 2, 7}` (chỉ số `0..3`).",
        "**Dòng 1 & 9 – Tính `sum(a, 4)`:** Tách phần tử cuối `a[n - 1]` cộng với tổng `n - 1` phần tử đầu: `a[3] + a[2] + a[1] + a[0] + sum(a, 0) = 7 + 2 + 9 + 3 + 0 =` **`21`**.",
        "**Dòng 2–6 & 9 – Tính `mx(a, 4)`:** Dịch dần con trỏ đầu mảng tới phần tử cuối (`n == 1`): `mx({7}, 1)` trả về `7` → so với `2` được `7` → so với `9` được `9` → so với `3` được **`9`**.",
        "**Dòng 9 – In kết quả:** In **`21 9`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Diễn biến gọi đệ quy của sum(a, 4) và mx(a, 4)",
        headers: ["Tầng", "sum(a, n)", "mx(con trỏ mảng con, n)", "Kết quả quay lui của mx"],
        rows: [
          ["1", "7 + sum(a, 3) = 21", "mx({3, 9, 2, 7}, 4): so 3 với m=9", "9"],
          ["2", "2 + sum(a, 2) = 14", "mx({9, 2, 7}, 3): so 9 với m=7", "9"],
          ["3", "9 + sum(a, 1) = 12", "mx({2, 7}, 2): so 2 với m=7", "7"],
          ["4", "3 + sum(a, 0) = 3", "mx({7}, 1): điểm dừng n == 1", "7"],
          ["5", "sum(a, 0) = 0", "—", "—"]
        ]
      },
      distractors: {
        A: "Sai vì cộng sót hai phần tử cuối (`3 + 9 = 12`) khi tính `sum(a, 4)`.",
        C: "Sai vì nhầm điều kiện `a[0] > m` thành lấy phần tử đầu tiên `a[0] = 3`.",
        D: "Sai vì tưởng `mx` trả về giá trị ở điểm dừng `n == 1` (`a[3] = 7`) mà quên bước so sánh `a[0] > m` khi quay lui."
      },
      note: "Trong `mx`, biểu thức `a + 1` là số học con trỏ: dịch sang phần tử kế tiếp (`&a[1]`), nên bên trong lời gọi mới `a[0]` chính là phần tử thứ 2 của mảng cũ.",
      trap: "Chưa quen cách dịch con trỏ `a + 1` trong đệ quy trên mảng nên nhầm `a[0]` ở mọi tầng đều là `3`.",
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
      summary: "Chuỗi C-string kết thúc bằng ký tự null `'\\0'` (mã ASCII bằng `0` tương đương `false`). Hàm `r` dịch con trỏ `s + 1` đi tới tận `'\\0'` **trước**, rồi mới in `*s` khi **quay lui** → tạo hiệu ứng **in đảo ngược xâu**.",
      steps: [
        "**Dòng 4:** Gọi `r(\"abc\")`, con trỏ `s` ban đầu trỏ tới ký tự `'a'`.",
        "**Tầng 1 (`*s == 'a'`):** Khác `0` (đúng) → gọi `r(s + 1)` (trỏ tới `'b'`), hoãn lại lệnh `cout << 'a'`.",
        "**Tầng 2 (`*s == 'b'`):** Khác `0` (đúng) → gọi `r(s + 1)` (trỏ tới `'c'`), hoãn lại lệnh `cout << 'b'`.",
        "**Tầng 3 (`*s == 'c'`):** Khác `0` (đúng) → gọi `r(s + 1)` (trỏ tới `'\\0'`), hoãn lại lệnh `cout << 'c'`.",
        "**Tầng 4 (`*s == '\\0'`):** `if ('\\0')` là `false` → dừng đệ quy và bắt đầu quay lui.",
        "**Quay lui:** Tầng 3 in **`c`** → Tầng 2 in **`b`** → Tầng 1 in **`a`** → kết quả **`cba`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Ngăn xếp đệ quy khi gọi r(\"abc\")",
        headers: ["Bước", "Xâu con tại s", "*s", "Hành động", "Ký tự in ra"],
        rows: [
          ["1 (Xuống)", "\"abc\"", "'a' (97 ≠ 0)", "Gọi r(\"bc\"), chờ in 'a'", "(chờ)"],
          ["2 (Xuống)", "\"bc\"", "'b' (98 ≠ 0)", "Gọi r(\"c\"), chờ in 'b'", "(chờ)"],
          ["3 (Xuống)", "\"c\"", "'c' (99 ≠ 0)", "Gọi r(\"\"), chờ in 'c'", "(chờ)"],
          ["4 (Dừng)", "\"\"", "'\\0' (0 = false)", "Kết thúc if, quay lui", "(không in)"],
          ["5 (Lên)", "\"c\"", "'c'", "cout << *s", "c"],
          ["6 (Lên)", "\"bc\"", "'b'", "cout << *s", "b"],
          ["7 (Lên)", "\"abc\"", "'a'", "cout << *s", "a → \"cba\""]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `cout << *s` chỉ chạy 1 lần ở lời gọi đầu tiên.",
        B: "Sai vì đọc theo chiều đi xuống (`abc`); kết quả `abc` chỉ xảy ra nếu viết `cout << *s; r(s + 1);`.",
        D: "Sai vì tưởng in cả lúc đi xuống lẫn lúc quay lui (chỉ xảy ra nếu có 2 lệnh `cout << *s;` kẹp trước và sau `r(s + 1)`)."
      },
      note: "Chú ý `cout << *s` chỉ in **1 ký tự** (`char`), còn nếu viết nhầm `cout << s` (không có dấu `*`) thì sẽ in cả phần đuôi xâu (`c`, `bc`, `abc` → `cbcabc`)!",
      trap: "Nhầm thứ tự giữa `r(s + 1); cout << *s;` (in ngược `cba`) và `cout << *s; r(s + 1);` (in xuôi `abc`).",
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
      summary: "Hai quy tắc cốt lõi về **căn lề bộ nhớ (memory alignment)**: (1) `alignof(struct)` bằng **yêu cầu căn lề lớn nhất** trong các thành viên (hoặc giá trị `alignas(...)` nếu lớn hơn); (2) `sizeof(struct)` luôn phải là **bội số của `alignof(struct)`** để mọi phần tử trong mảng `struct` đều căn lề đúng.",
      steps: [
        "**Dòng 1 – Phân tích `struct S`:** Thành viên gồm `char c` (`1` byte, align `1`) và `double d` (`8` byte, align `8`). Do đó `alignof(S) = max(1, 8) =` **`8`**.",
        "**Tính `sizeof(S)`:** `c` đặt tại offset `0` (`1` byte); vì `d` phải bắt đầu ở địa chỉ chia hết cho `8`, trình biên dịch chèn `7` byte đệm (**padding**) ở offset `1..7`; `d` chiếm offset `8..15` → tổng `16` byte (đã là bội của `8`) → `sizeof(S) =` **`16`**.",
        "**Dòng 2 – Phân tích `struct alignas(32) A`:** `alignas(32)` ép `alignof(A) = 32`. `int x` chiếm offset `0..3` (`4` byte), nhưng để `sizeof(A)` là bội của `32`, trình biên dịch chèn thêm `28` byte đệm cuối (`4..31`) → `sizeof(A) =` **`32`**.",
        "**Dòng 3 – In kết quả:** **`8 16 32`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Bố trí bộ nhớ (Offset & Padding) của struct S và struct A",
        headers: ["Struct", "Thành viên / Đệm", "Kích thước", "Offset (byte)", "Tổng sizeof / alignof"],
        rows: [
          ["S", "char c", "1 byte", "0", "—"],
          ["S", "(padding căn cho double)", "7 byte", "1..7", "—"],
          ["S", "double d", "8 byte", "8..15", "sizeof=16, alignof=8"],
          ["A", "int x", "4 byte", "0..3", "—"],
          ["A", "(tail padding cho alignas 32)", "28 byte", "4..31", "sizeof=32, alignof=32"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `alignas(32)` chỉ thay đổi địa chỉ bắt đầu của `A` mà không làm tăng `sizeof(A)` (giữ nguyên `4` byte). Thực tế `sizeof(T)` bắt buộc chia hết cho `alignof(T)`!",
        B: "Sai vì không áp dụng căn lề/padding: cộng thô `1 + 8 = 9` và tưởng `alignof(S)` bằng căn lề của thành viên đầu tiên (`char` = 1).",
        D: "Sai vì tính đúng `alignof(S) = 8` và `sizeof(A) = 32` nhưng lại cộng thô `sizeof(S) = 1 + 8 = 9` (quên 7 byte đệm trước `double d`)."
      },
      note: "Chỉ thị `alignas(N)` chỉ có thể **tăng** yêu cầu căn lề (với `N` là lũy thừa của 2 lớn hơn hoặc bằng căn lề tự nhiên), không thể dùng để ép nhỏ hơn căn lề tự nhiên (ví dụ `alignas(1)` cho `int` sẽ báo lỗi biên dịch).",
      trap: "Nghĩ `alignas(32)` không làm tăng `sizeof(A)` từ `4` lên `32`, hoặc quên 7 byte padding trong `struct S`.",
      term: { name: "alignof / alignas (C++11)", desc: "alignof trả về yêu cầu căn lề (byte) của kiểu; alignas chỉ định ranh giới căn lề tối thiểu cho biến hoặc struct." },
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
      summary: "Yêu cầu căn lề của một **mảng** bằng yêu cầu căn lề của **kiểu phần tử** (nên `alignof(char[3]) = 1`, không phải `3`). Do đó căn lề của `struct T` là lớn nhất giữa `char` (`1`) và `short` (`2`), tức `alignof(T) = 2`, và `sizeof(T)` phải làm tròn lên bội của `2`.",
      steps: [
        "**Dòng 1 – Xác định `alignof(T)`:** Các thành viên có căn lề lần lượt: `char a[3]` (`1`), `short b` (`2`), `char c` (`1`) → `alignof(T) = max(1, 2, 1) =` **`2`**.",
        "**Bố trí từng thành viên:** `a[3]` đặt tại offset `0..2` (`3` byte). Tiếp theo là `short b` cần offset chia hết cho `2`, nhưng offset hiện tại là `3` (lẻ) → chèn **`1` byte padding** tại offset `3`, rồi đặt `b` tại offset `4..5` (`2` byte).",
        "**Thành viên cuối và đệm đuôi:** `char c` đặt ngay tại offset `6` (`1` byte) → tổng đang là `7` byte. Vì `sizeof(T)` bắt buộc là bội của `alignof(T) = 2`, trình biên dịch chèn thêm **`1` byte đệm đuôi (tail padding)** tại offset `7` → `sizeof(T) =` **`8`**.",
        "**Dòng 2 – In kết quả:** **`8 2`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Bố trí bộ nhớ từng byte của struct T",
        headers: ["Thành viên / Đệm", "Kiểu", "Kích thước", "Căn lề", "Offset (byte)"],
        rows: [
          ["a[3]", "char[3]", "3 byte", "1", "0, 1, 2"],
          ["(padding)", "đệm căn cho short", "1 byte", "—", "3"],
          ["b", "short", "2 byte", "2", "4, 5"],
          ["c", "char", "1 byte", "1", "6"],
          ["(tail padding)", "đệm cuối bội 2", "1 byte", "—", "7 → Tổng = 8 byte"]
        ]
      },
      distractors: {
        A: "Sai vì không tính padding (`3 + 2 + 1 = 6`) và nhầm `alignof(T) = 1` (chỉ lấy theo thành viên đầu `char`).",
        B: "Sai vì tính đúng 1 byte padding trước `short b` ra `7` byte nhưng lại **quên 1 byte đệm đuôi (tail padding)** để làm tròn `7` lên bội của `2` (`8`).",
        C: "Sai vì nhầm mọi struct mặc định đều căn lề theo `4` byte (`int`), quên rằng trong `T` không có thành viên nào `4` byte."
      },
      note: "Nếu đổi thứ tự khai báo thành `struct T { short b; char a[3]; char c; };` thì `b@0..1`, `a[3]@2..4`, `c@5` → vừa khít **`6` byte** (không tốn một byte padding nào)!",
      trap: "Quên byte đệm cuối (tail padding) làm tròn từ `7` lên `8`, hoặc tưởng `alignof(struct)` luôn là `4`.",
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
      summary: "Hai struct chứa **cùng tập thành viên** (`double` 8B, `int` 4B, hai `char` 1B; tổng dữ liệu thô chỉ `14` byte) nhưng **thứ tự khai báo** quyết định lượng byte đệm (**padding**). Sắp xếp thành viên từ kiểu **lớn đến nhỏ** giúp tiết kiệm bộ nhớ tối đa.",
      steps: [
        "**Dòng 1 – Tính `sizeof(X)` (`alignof(X) = 8`):** `a` (`char`) ở offset `0` → đệm `7` byte (`1..7`) để `b` (`double`) ở offset `8..15` → `c` (`char`) ở offset `16` → đệm `3` byte (`17..19`) để `d` (`int`) ở offset `20..23`. Tổng là `24` byte (chia hết cho `8`) → `sizeof(X) =` **`24`**.",
        "**Dòng 2 – Tính `sizeof(Y)` (`alignof(Y) = 8`):** `b` (`double`) ở offset `0..7` → `d` (`int`) ở offset `8..11` (chia hết cho 4, không cần đệm) → `a` (`char`) ở offset `12` → `c` (`char`) ở offset `13`. Tổng thô `14` byte → chèn `2` byte đệm đuôi (`14..15`) để chia hết cho `8` → `sizeof(Y) =` **`16`**.",
        "**Dòng 3 – In kết quả:** **`24 16`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "So sánh bố trí bộ nhớ của struct X và struct Y",
        headers: ["Struct", "Thứ tự bố trí (Offset)", "Tổng dữ liệu", "Tổng padding", "sizeof"],
        rows: [
          ["X", "a@0 | pad(7)@1..7 | b@8..15 | c@16 | pad(3)@17..19 | d@20..23", "14 byte", "10 byte", "24"],
          ["Y", "b@0..7 | d@8..11 | a@12 | c@13 | tail pad(2)@14..15", "14 byte", "2 byte", "16"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng trình biên dịch C++ tự động sắp xếp lại thành viên của `X` giống `Y` để tiết kiệm bộ nhớ (chuẩn C/C++ CẤM trình biên dịch đảo thứ tự thành viên trong struct).",
        C: "Sai vì tưởng chỉ cần cùng thành viên thì `sizeof` luôn bằng nhau (`24`).",
        D: "Sai vì cộng thô kích thước `1 + 8 + 1 + 4 = 14` mà bỏ qua hoàn toàn cơ chế căn lề bộ nhớ."
      },
      note: "Quy tắc vàng khi thiết kế `struct` trong thực tế (nhất là hệ thống nhúng/game có hàng triệu đối tượng): luôn đặt thành viên có **kích thước / căn lề lớn hơn lên trước** (`double` → `int` → `short` → `char`).",
      trap: "Cộng thô `14` byte không tính padding, hoặc quên `3` byte padding giữa `char c` và `int d` trong `struct X`.",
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
      summary: "Macro `#define` chỉ thực hiện **thay thế văn bản thuần túy (textual substitution)** ở bước tiền xử lý, KHÔNG tự tính trước biểu thức đối số và KHÔNG tự bọc dấu ngoặc. Do đó thiếu ngoặc quanh tham số `(x)` hay quanh toàn bộ macro sẽ gây bẫy **thứ tự ưu tiên toán tử**.",
      steps: [
        "**Dòng 1–2:** `SQ(x)` không có cặp ngoặc nào (`x * x`), còn `SQ2(x)` được bọc đủ cả ngoặc trong và ngoặc ngoài `((x) * (x))`.",
        "**Dòng 4 – Biểu thức 1 (`SQ(2 + 3)`):** Tiền xử lý thay nguyên văn `x` bằng `2 + 3` → `2 + 3 * 2 + 3`. Vì `*` ưu tiên hơn `+`: `2 + (3 * 2) + 3 = 2 + 6 + 3 =` **`11`** (không phải `25`!).",
        "**Dòng 4 – Biểu thức 2 (`100 / SQ2(5)`):** Khai triển thành `100 / ((5) * (5)) = 100 / 25 =` **`4`**.",
        "**Dòng 4 – Biểu thức 3 (`100 / SQ(5)`):** Khai triển thành `100 / 5 * 5`. Vì `/` và `*` cùng mức ưu tiên và kết hợp **trái → phải**: `(100 / 5) * 5 = 20 * 5 =` **`100`** (không phải `4`!).",
        "**Kết quả in ra:** **`11 4 100`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Khai triển tiền xử lý (trước khi biên dịch) của 3 biểu thức ở dòng 4",
        headers: ["Biểu thức nguồn", "Sau thay văn bản (#define)", "Nhóm theo độ ưu tiên", "Giá trị"],
        rows: [
          ["SQ(2 + 3)", "2 + 3 * 2 + 3", "2 + (3 * 2) + 3", "11"],
          ["100 / SQ2(5)", "100 / ((5) * (5))", "100 / 25", "4"],
          ["100 / SQ(5)", "100 / 5 * 5", "(100 / 5) * 5", "100"]
        ]
      },
      distractors: {
        A: "Sai vì tính trước `2 + 3 = 5` rồi mới bình phương ra `25` giống như lời gọi hàm thật.",
        C: "Sai vì coi cả `SQ` lẫn `SQ2` đều hoạt động như hàm bình phương thông thường (`25 4 4`).",
        D: "Sai vì phát hiện được bẫy ở `SQ(2 + 3) = 11`, nhưng lại bỏ sót bẫy thiếu ngoặc ngoài ở `100 / SQ(5)` (tưởng bằng `100 / 25 = 4`)."
      },
      note: "Nếu bắt buộc dùng macro hàm, luôn phải bọc ngoặc quanh **mỗi lần xuất hiện tham số** VÀ quanh **toàn bộ thân macro** như `SQ2`. Tốt hơn nữa trong C++ là dùng hàm `inline` hoặc `constexpr`.",
      trap: "Tính `2 + 3 = 5` trước khi thay vào `SQ`, hoặc quên rằng thiếu ngoặc ngoài biến `100 / SQ(5)` thành `(100 / 5) * 5 = 100`.",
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
      summary: "Dù macro `MAX` đã bọc ngoặc đầy đủ, nó vẫn mắc lỗi kinh điển **đánh giá tham số nhiều lần (multiple evaluation)**: khi truyền biểu thức có **tác dụng phụ (side effect)** như `x++`, `x++` xuất hiện hai lần trong mã sau khai triển và bị tăng tới **2 lần**!",
      steps: [
        "**Dòng 3:** Khởi tạo `x = 5`, `y = 3`.",
        "**Dòng 4 – Khai triển tiền xử lý:** `int z = MAX(x++, y);` được thay văn bản thành:\n`int z = ((x++) > (y) ? (x++) : (y));`",
        "**Đánh giá điều kiện `(x++) > (y)`:** Lấy giá trị cũ `x = 5` so với `y = 3` → `5 > 3` là **đúng**, sau đó tác dụng phụ tăng `x` từ `5` lên **`6`** (toán tử `? :` có điểm tuần tự sau điều kiện nên việc tăng `x` hoàn tất chắc chắn trước khi vào nhánh chọn).",
        "**Đánh giá nhánh đúng `(x++)`:** Lấy giá trị hiện tại `x = 6` làm kết quả gán cho **`z = 6`**, rồi lại tăng `x` lần thứ hai từ `6` lên **`7`**!",
        "**Dòng 5 (`cout << x << z;`):** In liền `x = 7` và `z = 6` → **`76`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Từng bước thực thi dòng 4 sau khi khai triển macro MAX(x++, y)",
        headers: ["Giai đoạn", "Biểu thức con được chạy", "Giá trị biểu thức", "x sau bước", "z"],
        rows: [
          ["Khởi tạo (dòng 3)", "int x = 5, y = 3;", "—", "5", "—"],
          ["1. Điều kiện ?", "(x++) > (y)", "5 > 3 → true", "6 (+1 lần 1)", "—"],
          ["2. Nhánh true", "(x++)", "6 (trả về cho z)", "7 (+1 lần 2)", "6"],
          ["3. In (dòng 5)", "cout << x << z;", "in \"76\"", "7", "6"]
        ]
      },
      distractors: {
        A: "Sai (bẫy lớn nhất!) vì tính như hàm chuẩn `std::max(x++, y)`: hàm chỉ đánh giá `x++` đúng 1 lần (truyền `5` vào hàm, tăng `x` lên `6` → `x = 6, z = 5`).",
        B: "Sai vì biết `x` tăng 2 lần thành `7` nhưng lại nhầm `z` nhận giá trị ban đầu `5` (quên rằng ở lần đánh giá thứ hai `x` đã là `6`).",
        C: "Sai vì tưởng `x` chỉ tăng 1 lần lên `6` rồi gán luôn giá trị sau tăng `6` cho `z`."
      },
      note: "Nếu truyền `MAX(x, y++)` thì vì nhánh `y++` không được chọn nên `y` chỉ tăng 1 lần (`y = 4, z = 5`). Chính sự bất nhất này là lý do C++ khuyến cáo dùng `inline` / `template` (`std::max`) thay cho macro hàm.",
      trap: "Đánh giá `MAX(x++, y)` giống như hàm thường (`x = 6, z = 5`), quên rằng macro dán `x++` tới 2 chỗ nên `x` bị tăng đúp!",
      term: { name: "Tác dụng phụ trong macro (Macro Side Effect)", desc: "Lỗi xảy ra khi đối số có ++/-- hoặc gọi hàm bị lặp lại nhiều lần sau khi macro khai triển văn bản." },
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
      summary: "Hai toán tử đặc biệt của bộ tiền xử lý: **`#` (stringizing)** biến nguyên văn mã đối số thành **chuỗi ký tự** mà không tính toán; **`##` (token pasting)** ghép liền hai token thành **một định danh/token mới** trước khi biên dịch.",
      steps: [
        "**Dòng 1:** `#define STR(x) #x` biến mọi văn bản truyền vào `x` thành hằng chuỗi `\"...\"`.",
        "**Dòng 2:** `#define CAT(a, b) a##b` nối trực tiếp token `a` và token `b` lại với nhau.",
        "**Dòng 4:** Khai báo biến nguyên `int xy = 7;`.",
        "**Dòng 5 – Khai triển tiền xử lý:** `STR(1 + 2)` trở thành hằng xâu **`\"1 + 2\"`** (giữ nguyên phép cộng dạng chữ, KHÔNG tính ra `3`); `CAT(x, y)` ghép thành tên biến **`xy`** (có giá trị `7`). Dòng 5 trở thành: `cout << \"1 + 2\" << xy;`.",
        "**Kết quả in ra:** Vì giữa hai toán tử `<<` không có dấu cách, chuỗi `\"1 + 2\"` in liền với số `7` tạo thành **`1 + 27`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Kết quả khai triển tiền xử lý của toán tử # và ##",
        headers: ["Lời gọi macro", "Toán tử", "Mã sau tiền xử lý", "Giá trị đưa ra cout"],
        rows: [
          ["STR(1 + 2)", "# (biến thành chuỗi)", "\"1 + 2\"", "1 + 2"],
          ["CAT(x, y)", "## (ghép token)", "xy (tên biến)", "7 (giá trị của xy)"],
          ["Ghép cả dòng 5", "cout << \"1 + 2\" << xy;", "In liền không dấu cách", "1 + 27"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `STR(1 + 2)` tính `1 + 2 = 3` trước rồi mới đổi số `3` thành chuỗi `\"3\"`.",
        B: "Sai vì vừa tưởng `STR(1 + 2)` tính thành `3`, vừa tưởng `CAT(x, y)` in ra chữ `\"xy\"` thay vì giá trị biến `xy`.",
        D: "Sai vì tưởng `CAT(x, y)` tạo ra chuỗi ký tự `\"xy\"` thay vì định danh biến `xy` (trỏ tới `int xy = 7`)."
      },
      note: "Cần chú ý khoảng trắng tinh tế: `cout << \"1 + 2\" << 7` in ra `1 + 27` (chữ số `2` và `7` dính liền thành `27`, dễ nhìn nhầm lúc đọc đáp án!).",
      trap: "Tưởng `STR(1 + 2)` tính thành `\"3\"`, hoặc tưởng `CAT(x, y)` in ra chữ `xy` thay vì giá trị của biến `xy`.",
      term: { name: "Toán tử # và ## trong Macro", desc: "# (stringize) chuyển đối số macro thành chuỗi nguyên văn; ## (token-paste) nối hai token thành một định danh duy nhất." },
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
      summary: "Vì macro `ABS(x)` **không bọc ngoặc quanh `x`** (lẽ ra phải là `((x) < 0 ? -(x) : (x))`), toán tử một ngôi `-` chỉ gắn vào **số hạng đầu tiên** sau khi thay văn bản, làm đổi hoàn toàn giá trị phép tính!",
      steps: [
        "**Dòng 1:** Định nghĩa `#define ABS(x) x < 0 ? -x : x` không có dấu ngoặc quanh `x`.",
        "**Dòng 3 – Khai triển tiền xử lý:** Thay nguyên văn `x` bằng `-3 + 1` →\n`int r = -3 + 1 < 0 ? - -3 + 1 : -3 + 1;`\n(Lưu ý: tiền xử lý giữ tách riêng hai token `-` và `-3`, tức là `-(-3)`, KHÔNG bị gộp thành toán tử giảm `--`.)",
        "**Đánh giá điều kiện:** `-3 + 1 < 0` ⇔ `-2 < 0` → **đúng**, nên chọn nhánh giữa `-(-3) + 1`.",
        "**Tính nhánh đúng:** Toán tử dấu trừ một ngôi có độ ưu tiên cao hơn `+`, nên `-(-3) + 1 = (+3) + 1 =` **`4`** (thay vì `-(-3 + 1) = 2`!).",
        "**Dòng 4:** In ra **`4`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "So sánh khai triển lỗi và khai triển có ngoặc của ABS(-3 + 1)",
        headers: ["Phiên bản", "Mã sau tiền xử lý", "Điều kiện", "Nhánh chọn & Kết quả"],
        rows: [
          ["Macro trong đề (thiếu ngoặc)", "-3 + 1 < 0 ? - -3 + 1 : -3 + 1", "-2 < 0 (Đúng)", "(-(-3)) + 1 = 3 + 1 = 4"],
          ["Nếu viết đúng ((x)<0 ? -(x):(x))", "((-3 + 1) < 0 ? -(-3 + 1) : (-3 + 1))", "-2 < 0 (Đúng)", "-(-2) = 2"]
        ]
      },
      distractors: {
        B: "Sai (bẫy lớn nhất!) vì tính giá trị tuyệt đối đúng về mặt toán học `|-3 + 1| = |-2| = 2`, quên mất macro chỉ thay văn bản mà không có ngoặc.",
        C: "Sai vì tưởng điều kiện sai nên rơi vào nhánh cuối `-3 + 1 = -2`.",
        D: "Sai vì đổi dấu nhầm cả kết quả thành `-4`."
      },
      note: "Cũng nhờ bẫy `-x` này, nếu truyền `ABS(3 - 10)` thì khai triển `-3 - 10 = -13` (trả về số âm dù tên hàm là `ABS`!). Luôn dùng `std::abs()` hoặc bọc đủ ngoặc `((x) < 0 ? -(x) : (x))`.",
      trap: "Tự động tính `-3 + 1 = -2` rồi lấy trị tuyệt đối ra `2`, quên bước khai triển văn bản `- -3 + 1 = 3 + 1 = 4`.",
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
      summary: "Phân biệt rõ ba chỉ thị **biên dịch có điều kiện (conditional compilation)**: `#if` kiểm tra **giá trị số học** của biểu thức (khác `0` là đúng, bằng `0` là sai), trong khi `#ifdef` / `#ifndef` chỉ kiểm tra tên macro **đã được `#define` hay chưa** (bất kể giá trị của nó là `0` hay rỗng!).",
      steps: [
        "**Dòng 1:** Định nghĩa macro `DEBUG` với giá trị là `0` (còn `RELEASE` không hề được định nghĩa).",
        "**Dòng 3–5 (`#if DEBUG`):** Thay `DEBUG` bằng `0` → `#if 0` là **SAI** → dòng `cout << \"D\";` bị loại bỏ hoàn toàn trước khi biên dịch.",
        "**Dòng 6–8 (`#ifdef DEBUG`):** Kiểm tra \"`DEBUG` đã từng xuất hiện trong `#define` chưa?\" → **ĐÚNG** (dù giá trị là `0`, nó vẫn đã được định nghĩa!) → giữ lại và chạy `cout << \"E\";`.",
        "**Dòng 9–11 (`#ifndef RELEASE`):** Kiểm tra \"`RELEASE` CHƯA được định nghĩa đúng không?\" → **ĐÚNG** → giữ lại và chạy `cout << \"R\";`.",
        "**Kết quả in ra:** Ghép liền **`ER`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Đánh giá từng khối chỉ thị tiền xử lý",
        headers: ["Khối chỉ thị", "Điều kiện kiểm tra", "Trạng thái", "Mã có được biên dịch?"],
        rows: [
          ["#if DEBUG (dòng 3–5)", "Giá trị DEBUG != 0 (0 != 0)", "SAI", "Không (bỏ \"D\")"],
          ["#ifdef DEBUG (dòng 6–8)", "Macro DEBUG đã được #define?", "ĐÚNG", "Có → in \"E\""],
          ["#ifndef RELEASE (dòng 9–11)", "Macro RELEASE chưa được #define?", "ĐÚNG", "Có → in \"R\""]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `#if DEBUG` chỉ cần `DEBUG` được định nghĩa là đúng (nhầm `#if` với `#ifdef`).",
        C: "Sai vì tưởng `#define DEBUG 0` làm `#ifdef DEBUG` trở thành sai (quên rằng `#ifdef` không quan tâm giá trị `0`).",
        D: "Sai vì đọc nhầm `#ifndef RELEASE` (if **not** defined) thành `#ifdef RELEASE`."
      },
      note: "Để tắt hoàn toàn một macro sao cho cả `#ifdef DEBUG` cũng sai, ta phải dùng `#undef DEBUG` hoặc xóa dòng `#define DEBUG 0`.",
      trap: "Nhầm `#define DEBUG 0` làm `#ifdef DEBUG` bị sai — thực tế `#ifdef` chỉ kiểm tra sự tồn tại của tên macro!",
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
      summary: "So sánh trực tiếp hằng macro `#define` và biến hằng `const`: `#define` dán nguyên chuỗi ký tự `2 + 3` vào biểu thức (dễ dính bẫy độ ưu tiên toán tử), còn `const int M` lưu sẵn **giá trị nguyên `5`** đã tính xong.",
      steps: [
        "**Dòng 1:** Macro `N` đại diện cho đoạn văn bản thô `2 + 3` (không có dấu ngoặc).",
        "**Dòng 2:** Biến hằng `const int M` được khởi tạo sẵn giá trị `2 + 3 = 5`.",
        "**Dòng 3 – Tính `N * 2`:** Tiền xử lý thay `N` thành `2 + 3` → biểu thức thành `2 + 3 * 2`. Theo thứ tự ưu tiên (`*` trước `+`): `2 + 6 =` **`8`**.",
        "**Dòng 3 – Tính `M * 2`:** Lấy giá trị `M = 5` nhân `2` → `5 * 2 =` **`10`**.",
        "**Kết quả in ra:** **`8 10`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "So sánh xử lý giữa #define N và const int M",
        headers: ["Biểu thức", "Giai đoạn xử lý", "Biểu thức thực tế được tính", "Kết quả"],
        rows: [
          ["N * 2", "Tiền xử lý thay văn bản", "2 + 3 * 2 = 2 + 6", "8"],
          ["M * 2", "Biến hằng kiểu int (M = 5)", "5 * 2", "10"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `const int M = 2 + 3;` cũng thay văn bản như `#define` nên tính nhầm `M * 2 = 8`.",
        B: "Sai vì tưởng `#define N 2 + 3` tự tính ra `5` trước khi thay vào `N * 2`.",
        D: "Sai vì nhớ ngược cơ chế giữa `#define` và `const`."
      },
      note: "Trong C++, luôn ưu tiên `const` hoặc `constexpr` thay vì `#define` cho hằng số: vừa tránh bẫy ngoặc, vừa có kiểu dữ liệu rõ ràng và hỗ trợ gỡ lỗi (debugger).",
      trap: "Coi `#define N 2 + 3` tương đương `const int N = 5`.",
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
      summary: "Đặt **dấu chấm phẩy `;` ở cuối định nghĩa macro** là một lỗi kinh điển: khi người dùng viết `PRINT(1);` trong lệnh `if ... else`, dấu `;` bị nhân đôi tạo thành một **câu lệnh rỗng** xen giữa `if` và `else`, cắt đứt liên kết khiến `else` trở nên mồ côi!",
      steps: [
        "**Dòng 1:** Macro `#define PRINT(x) cout << x;` đã kèm sẵn một dấu `;` ở cuối.",
        "**Dòng 3 – Khai triển tiền xử lý:** `if (1) PRINT(1); else PRINT(2);` biến thành:\n`if (1) cout << 1;; else cout << 2;;`",
        "**Phân tích cú pháp của trình biên dịch:** Câu lệnh `if (1)` chỉ quản lý duy nhất câu lệnh đơn `cout << 1;`. Dấu `;` thứ hai ngay sau đó là một **câu lệnh rỗng độc lập** nằm NGOÀI `if` (tức là kết thúc hoàn toàn lệnh `if`).",
        "**Lỗi phát sinh:** Ngay sau câu lệnh rỗng lại xuất hiện từ khóa `else` mà không có `if` nào đang chờ phía trước → trình biên dịch báo lỗi **`else` không khớp với `if` (expected expression / 'else' without a previous 'if')** → đáp án **B**."
      ],
      trace: {
        title: "Phân tích cú pháp dòng 3 sau khi bộ tiền xử lý thay thế PRINT",
        headers: ["Thành phần sau khai triển", "Ý nghĩa đối với trình biên dịch", "Hợp lệ?"],
        rows: [
          ["if (1) cout << 1;", "Lệnh if hoàn chỉnh (1 câu lệnh đơn)", "Hợp lệ"],
          [";", "Câu lệnh rỗng nằm NGOÀI if → chấm dứt nhánh if", "Hợp lệ nhưng cắt đứt if"],
          ["else cout << 2;;", "Từ khóa else đứng sau câu lệnh rỗng, không có if đi kèm", "LỖI BIÊN DỊCH"]
        ]
      },
      distractors: {
        A: "Sai vì bỏ qua dấu `;` thừa sinh ra từ macro nên tưởng lệnh `if (1) ... else ...` biên dịch bình thường và in `1`.",
        C: "Sai vì vừa bỏ qua lỗi cú pháp, vừa nhầm điều kiện `if (1)` là sai (`1` là `true`).",
        D: "Sai vì tưởng cả hai nhánh đều chạy; thực tế chương trình không thể biên dịch được."
      },
      note: "Cách viết macro an toàn: KHÔNG đặt `;` ở cuối `#define PRINT(x) cout << x` (hoặc với macro nhiều lệnh thì bọc trong `do { ... } while (0)` không có `;` cuối) để dấu `;` do người gọi tự viết.",
      trap: "Đọc bằng mắt thấy `if (1) PRINT(1); else PRINT(2);` trông rất tự nhiên nên không nhận ra dấu `;;` sinh ra sau tiền xử lý!",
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
      summary: "Trong **kiểu liệt kê (`enum`)**, phần tử không gán giá trị tường minh sẽ tự động nhận giá trị bằng **phần tử đứng ngay trước nó cộng thêm `1`**. Các phần tử phía sau cũng có thể dùng hằng phía trước để viết biểu thức khởi tạo (và các giá trị enum được phép trùng hoặc không tăng liên tục).",
      steps: [
        "**Dòng 1 – Xác định giá trị từng hằng liệt kê theo thứ tự trái → phải:**",
        "• `RED = 2` (gán tường minh).",
        "• `GREEN` đứng ngay sau `RED` và không gán giá trị → `GREEN = RED + 1 = 2 + 1 =` **`3`**.",
        "• `BLUE = 0` (gán tường minh lại về `0` — hoàn toàn hợp lệ trong C/C++!).",
        "• `WHITE` đứng ngay sau `BLUE` → `WHITE = BLUE + 1 = 0 + 1 =` **`1`**.",
        "• `BLACK = GREEN + WHITE = 3 + 1 =` **`4`**.",
        "**Dòng 2 (`cout << GREEN << WHITE << BLACK;`):** In liền 3 số nguyên `3`, `1`, `4` → **`314`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Bảng giá trị của các hằng trong enum Color",
        headers: ["Hằng liệt kê", "Quy tắc xác định", "Giá trị nguyên"],
        rows: [
          ["RED", "Gán tường minh = 2", "2"],
          ["GREEN", "RED + 1 = 2 + 1", "3"],
          ["BLUE", "Gán tường minh = 0", "0"],
          ["WHITE", "BLUE + 1 = 0 + 1", "1"],
          ["BLACK", "GREEN + WHITE = 3 + 1", "4"]
        ]
      },
      distractors: {
        A: "Sai vì tính nhầm `BLACK` thành `1` thay vì `3 + 1 = 4`.",
        B: "Sai vì quên `BLUE = 0` nên đếm nhầm `WHITE = 2` (hoặc đếm bắt đầu từ `1`).",
        D: "Sai vì nhầm `GREEN = 2` (tưởng giá trị `= 2` giữ nguyên cho `GREEN` thay vì cộng 1)."
      },
      note: "Nếu một `enum` hoàn toàn không gán giá trị cho phần tử đầu tiên (ví dụ `enum E { A, B, C };`), phần tử đầu tiên mặc định nhận giá trị `0` (`A=0, B=1, C=2`).",
      trap: "Quên quy tắc \"reset\" khi gặp `BLUE = 0`, dẫn đến đếm tiếp `WHITE` từ `GREEN` thay vì từ `BLUE`.",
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
      summary: "**`enum class` (scoped enum, C++11)** khắc phục nhược điểm của `enum` truyền thống bằng hai quy tắc chặt chẽ: (1) phải truy cập qua phạm vi `TênEnum::Hằng`; (2) **KHÔNG tự chuyển đổi ngầm sang `int`** — muốn đổi sang `int` bắt buộc phải **ép kiểu tường minh**.",
      steps: [
        "**Dòng 1–2:** `Old` là `enum` truyền thống (`A1 = 1, B1 = 2`); `New` là `enum class` (`New::A = 1, New::B = 2`).",
        "**Dòng 4 – `(1)` `int x = B1;`:** `enum` thường tự chuyển ngầm sang `int` và không cần viết `Old::B1` → `x = 2` → **hợp lệ**.",
        "**Dòng 5 – `(2)` `int y = (int)New::B;`:** Truy cập đúng phạm vi `New::B` và ép kiểu tường minh `(int)` → `y = 2` → **hợp lệ**.",
        "**Dòng 6 – `(3)` `New e = New::A;`:** Khởi tạo biến `e` kiểu `New` từ hằng `New::A` cùng kiểu → **hợp lệ**.",
        "**Dòng 7 – `(4)` `int z = e;`:** Cố gán biến `e` (kiểu `enum class New`) trực tiếp cho `int z` mà **không ép kiểu tường minh** → **LỖI BIÊN DỊCH** (`cannot convert 'New' to 'int'`) → đáp án **A**."
      ],
      trace: {
        title: "Kiểm tra tính hợp lệ của 4 dòng lệnh trong main()",
        headers: ["Dòng", "Câu lệnh", "Hợp lệ?", "Lý do"],
        rows: [
          ["(1)", "int x = B1;", "Hợp lệ", "enum thường tự chuyển ngầm sang int (x = 2)"],
          ["(2)", "int y = (int)New::B;", "Hợp lệ", "enum class đã được ép kiểu tường minh sang int"],
          ["(3)", "New e = New::A;", "Hợp lệ", "Cùng kiểu New, truy cập đúng phạm vi New::"],
          ["(4)", "int z = e;", "LỖI BIÊN DỊCH", "enum class cấm chuyển đổi ngầm sang int"]
        ]
      },
      distractors: {
        B: "Sai vì `Old` là `enum` thường (unscoped), hoàn toàn cho phép dùng trực tiếp `B1` và chuyển ngầm sang `int`.",
        C: "Sai vì dù `New` là `enum class`, dòng `(2)` đã dùng ép kiểu tường minh `(int)` (hoặc `static_cast<int>(New::B)`) nên hợp lệ.",
        D: "Sai vì `New e = New::A;` là cú pháp chuẩn để khai báo biến thuộc kiểu `enum class`."
      },
      note: "Để sửa dòng `(4)` cho biên dịch được, chỉ cần ép kiểu tường minh: `int z = static_cast<int>(e);` (hoặc `(int)e`).",
      trap: "Nhầm rằng `enum class` không thể ép sang `int` ở dòng `(2)` (thực ra ép tường minh vẫn được, chỉ cấm chuyển ngầm ở dòng `(4)`!).",
      term: { name: "Scoped Enum (enum class)", desc: "Kiểu liệt kê an toàn kiểu từ C++11: không rò rỉ tên hằng ra phạm vi ngoài và không tự chuyển ngầm sang số nguyên." },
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
      summary: "Biến `enum` lưu trữ bên dưới như một **số nguyên** (thường kích thước bằng `sizeof(int) = 4` byte). Phép cộng `d + 1` chỉ cộng số nguyên bình thường (KHÔNG tự quay vòng về phần tử đầu), và `cout << d` luôn in ra **giá trị số**, KHÔNG in tên định danh như `\"MON\"`.",
      steps: [
        "**Dòng 1:** Không gán giá trị đầu nên mặc định đánh số từ `0`: `MON = 0`, `TUE = 1`, `WED = 2`.",
        "**Dòng 3:** `d = WED` → giá trị số bên trong `d` là `2`.",
        "**Dòng 4:** `d + 1` chuyển ngầm `d` sang `int` cho ra `2 + 1 = 3`, rồi ép kiểu `(Day)3` gán lại cho `d`. Dù không có tên hằng nào ứng với `3`, phép ép sang `Day` vẫn giữ nguyên giá trị số **`3`** (không quay vòng về `0`).",
        "**Dòng 5 (`cout << d << \" \" << sizeof(d);`):** `cout << d` in giá trị số nguyên **`3`**; `sizeof(d)` là kích thước kiểu nền (`int`) = **`4`** → in ra **`3 4`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến giá trị và kích thước của biến Day d",
        headers: ["Dòng", "Biểu thức / Lệnh", "Giá trị số của d", "Ghi chú"],
        rows: [
          ["Dòng 1", "enum Day { MON, TUE, WED };", "—", "MON = 0, TUE = 1, WED = 2"],
          ["Dòng 3", "Day d = WED;", "2", "Gán bằng hằng WED"],
          ["Dòng 4", "d = (Day)(d + 1);", "3", "Cộng số nguyên bình thường, không quay vòng"],
          ["Dòng 5", "cout << d << \" \" << sizeof(d);", "In: 3 4", "sizeof(Day) = sizeof(int) = 4 byte"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `enum` có tính tuần hoàn (vượt quá phần tử cuối `WED` thì quay vòng về `MON = 0`).",
        B: "Sai vì tưởng chỉ có 3 giá trị nên trình biên dịch tự thu nhỏ `sizeof(d)` xuống `1` byte (trên C/C++ chuẩn, kiểu nền mặc định của `enum` là `int` = `4` byte trừ khi chỉ định `enum Day : char`).",
        D: "Sai vì tưởng C++ tự động in tên hằng `\"MON\"` (và tưởng nó quay vòng); C++ không có reflection tên `enum` ở runtime."
      },
      note: "Từ C++11, nếu thực sự muốn tiết kiệm bộ nhớ cho `enum` xuống còn `1` byte, ta có thể chỉ định kiểu nền tường minh: `enum Day : char { MON, TUE, WED };` → khi đó `sizeof(Day) = 1`.",
      trap: "Tưởng tăng quá phần tử cuối của `enum` sẽ quay vòng về `0` (`MON`), hoặc tưởng `sizeof(enum)` bằng `1` byte.",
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
      summary: "Cấu trúc `switch` hoạt động như lệnh nhảy theo nhãn: sau khi nhảy đúng vào `case` khớp giá trị, nếu **không có câu lệnh `break;`**, luồng thực thi sẽ **rơi xuyên xuống (fall-through)** và chạy tuần tự MỌI câu lệnh ở các `case` bên dưới (kể cả `default`) cho tới khi gặp `break` hoặc hết khối `switch`!",
      steps: [
        "**Dòng 1 & 3:** `IDLE = 0, RUN = 1, STOP = 2`; khởi tạo `s = RUN` (`1`).",
        "**Dòng 4–6 (`switch (s)`):** So khớp nhãn `case`: bỏ qua `case IDLE` (dòng 5), nhảy thẳng vào **`case RUN`** (dòng 6) → in **`\"R\"`**.",
        "**Dòng 7 (Fall-through vào `case STOP`):** Do dòng 6 không có `break;`, chương trình chạy tiếp xuống dòng 7 mà **không kiểm tra lại điều kiện `STOP`** → in **`\"S\"`**.",
        "**Dòng 8 (Fall-through vào `default`):** Dòng 7 tiếp tục không có `break;`, nên rơi thẳng vào `default` → in **`\"D\"`**.",
        "**Kết quả in ra:** **`RSD`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Luồng thực thi trong khối switch (s = RUN)",
        headers: ["Dòng", "Nhãn case", "Có thực thi?", "Lý do", "In ra"],
        rows: [
          ["5", "case IDLE:", "Không", "s = RUN ≠ IDLE, nhảy qua", "—"],
          ["6", "case RUN:", "Có", "Khớp giá trị s = RUN", "R"],
          ["7", "case STOP:", "Có", "Fall-through (dòng 6 thiếu break)", "S"],
          ["8", "default:", "Có", "Fall-through (dòng 7 thiếu break)", "D → \"RSD\""]
        ]
      },
      distractors: {
        B: "Sai vì chạy cả `case IDLE` ở phía trên; `switch` luôn nhảy thẳng tới `case` khớp (`RUN`) rồi mới rơi xuống các nhánh phía dưới.",
        C: "Sai vì tưởng `default` luôn chạy nhưng `case STOP` thì bị bỏ qua (không hiểu cơ chế fall-through tuần tự).",
        D: "Sai (bẫy phổ biến nhất!) vì quên rằng không có `break;` ở cuối `case RUN`, nên nghĩ chỉ chạy riêng nhánh khớp."
      },
      note: "Nếu muốn chỉ in mỗi `\"R\"`, cần thêm `break;` ở cuối mỗi nhánh `case`. Ngược lại, trong trường hợp cố tình dùng fall-through, từ C++17 có thể viết `[[fallthrough]];` để báo rõ cho trình biên dịch và người đọc.",
      trap: "Quên hiện tượng **fall-through** khi các nhánh `case` thiếu `break;`, đặc biệt quên rằng `default:` ở cuối cũng bị rơi vào chạy luôn!",
      term: { name: "Rơi xuyên nhánh (Switch Fall-through)", desc: "Cơ chế lệnh switch tiếp tục thực thi các case/default bên dưới nếu nhánh hiện tại không kết thúc bằng break/return." },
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
      summary: "Sự khác biệt kinh điển giữa **`typedef`** và **`#define`**: `typedef` tạo ra một **bí danh kiểu dữ liệu thực sự** áp dụng trọn vẹn lên mọi biến khai báo cùng dòng, còn `#define` chỉ **thay văn bản thô**, khiến dấu `*` chỉ gắn vào biến đầu tiên ngay sau nó!",
      steps: [
        "**Dòng 1–2:** `PCHAR` là bí danh kiểu `char*` (do trình biên dịch hiểu); `PCH` là macro văn bản `char *` (do bộ tiền xử lý thay thế).",
        "**Dòng 4 (`PCHAR a, b;`):** Cả `a` và `b` đều mang kiểu `PCHAR` tức là **`char*`** (con trỏ). Trên hệ 64-bit, mọi con trỏ đều có kích thước `8` byte → `sizeof(a) = 8`, `sizeof(b) = 8`.",
        "**Dòng 5 (`PCH c, d;`):** Bộ tiền xử lý thay `PCH` thành `char *`, tạo ra câu lệnh **`char * c, d;`**. Trong cú pháp khai báo C/C++, dấu `*` chỉ đi kèm biến `c`, nên **`c` là `char*`** (`8` byte) còn **`d` chỉ là `char` thường** (`1` byte)!",
        "**Dòng 6 (`cout`):** In liền 4 giá trị `8`, `8`, `8`, `1` → **`8881`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Kiểu thật và kích thước (hệ 64-bit) của 4 biến a, b, c, d",
        headers: ["Biến", "Khai báo sau tiền xử lý", "Kiểu dữ liệu thực sự", "sizeof (64-bit)"],
        rows: [
          ["a", "PCHAR a, b;", "char* (con trỏ)", "8"],
          ["b", "PCHAR a, b;", "char* (con trỏ)", "8"],
          ["c", "char * c, d;", "char* (con trỏ)", "8"],
          ["d", "char * c, d;", "char (ký tự thường!)", "1"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng cả `c` và `d` đều là `char` (`1` byte), quên rằng dấu `*` vẫn áp lên biến đầu tiên `c`.",
        B: "Sai vì nhầm kích thước của con trỏ `char*` bằng `sizeof(char) = 1` (trên hệ 64-bit mọi kiểu con trỏ `char*`, `int*`, `double*` đều là `8` byte!).",
        D: "Sai (bẫy lớn nhất!) vì coi `#define PCH char *` tương đương hoàn toàn với `typedef char *PCHAR;` nên tưởng `d` cũng là con trỏ `char*` (`8` byte)."
      },
      note: "Đây là lý do tuyệt đối KHÔNG bao giờ dùng `#define` để đặt tên cho kiểu con trỏ; hãy luôn dùng `typedef` hoặc `using PCHAR = char*;` (C++11).",
      trap: "Tưởng `PCH c, d;` tạo 2 con trỏ như `PCHAR a, b;` — thực tế sau thay văn bản `char * c, d;`, chỉ `c` là con trỏ còn `d` là `char`!",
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
      summary: "Bẫy kinh điển giữa `typedef` và `const`: **`const PCHAR` KHÔNG phải là `const char *`**! Vì `PCHAR` là một kiểu nguyên khối (kiểu con trỏ tới `char`), từ khóa `const` áp lên **chính bản thân con trỏ `p`**, tạo thành **`char * const p`** (**con trỏ hằng** — địa chỉ bất biến, dữ liệu tại đích vẫn sửa được).",
      steps: [
        "**Dòng 1–2:** `PCHAR` là bí danh kiểu `char*`; `buf` là mảng ký tự có thể thay đổi nội dung.",
        "**Dòng 4 (`const PCHAR p = buf;`):** Hiểu đúng `const T` nghĩa là \"đối tượng kiểu `T` là hằng\". Ở đây `T` là `char*`, nên `p` là một **con trỏ hằng (`char * const`)**: không thể đổi địa chỉ mà `p` đang giữ, nhưng **vẫn được phép thay đổi nội dung vùng nhớ `*p` / `p[i]`**.",
        "**Dòng 5 – `(1)` `p[0] = 'X';`:** Thay đổi ký tự đầu tiên trong `buf` từ `'a'` thành `'X'` (không thay đổi địa chỉ của `p`) → **hợp lệ**.",
        "**Dòng 6 – `(2)` `p++;`:** Cố gắng tăng địa chỉ lưu trong chính con trỏ hằng `p` → **LỖI BIÊN DỊCH** (`increment of read-only variable 'p'`) → đáp án **A**."
      ],
      trace: {
        title: "So sánh const PCHAR với const char * (bẫy thay văn bản)",
        headers: ["Cách hiểu", "Kiểu thật sự", "p[0] = 'X'; (1)", "p++; (2)"],
        rows: [
          ["ĐÚNG (typedef): const PCHAR p", "char * const p (con trỏ hằng)", "Hợp lệ (sửa đích)", "LỖI BIÊN DỊCH (sửa con trỏ)"],
          ["SAI (nếu thay như #define)", "const char * p (trỏ tới hằng)", "Lỗi", "Hợp lệ"]
        ]
      },
      distractors: {
        B: "Sai vì bỏ qua từ khóa `const` ở dòng 4, tưởng `p` là con trỏ `char*` bình thường nên cả hai dòng đều chạy được.",
        C: "Sai (bẫy phổ biến nhất!) vì thay văn bản `const PCHAR` thành `const char *` giống như macro `#define`, dẫn tới hiểu ngược thành con trỏ trỏ tới hằng (cấm sửa `p[0]`, cho `p++`).",
        D: "Sai vì tưởng `const PCHAR` khóa cả hai thứ giống `const char * const`."
      },
      note: "Để định nghĩa bí danh \"con trỏ trỏ tới hằng `char`\" (tức `const char *`), ta phải đặt `const` vào bên trong `typedef` ngay từ đầu: `typedef const char *PCCHAR;` (hay `using PCCHAR = const char*;`).",
      trap: "Tự động thay chữ `PCHAR` bằng `char *` rồi đọc `const PCHAR` thành `const char *` — hoàn toàn sai bản chất `typedef`!",
      term: { name: "Con trỏ hằng (char * const)", desc: "Con trỏ bị khóa cố định địa chỉ sau khi khởi tạo (không thể p++ hay gán lại p), nhưng vẫn sửa được giá trị *p." },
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
      summary: "`typedef int Row[3];` đặt tên `Row` cho **kiểu mảng 3 số `int`** (kích thước `3 × 4 = 12` byte). Khi khai báo `Row m[2]`, `m` trở thành mảng gồm `2` phần tử kiểu `Row`, hoàn toàn tương đương mảng 2 chiều **`int m[2][3]`**.",
      steps: [
        "**Dòng 1:** `Row` là bí danh của kiểu `int[3]` → `sizeof(Row) = 3 × sizeof(int) = 3 × 4 =` **`12`** byte.",
        "**Dòng 3:** `Row m[2]` tương đương `int m[2][3]` với hàng 0 là `{1, 2, 3}` và hàng 1 là `{4, 5, 6}`.",
        "**Dòng 4 – `m[1][2]`:** Truy cập hàng chỉ số `1` (`{4, 5, 6}`), cột chỉ số `2` (phần tử thứ 3) → **`6`**.",
        "**Dòng 4 – `sizeof(m)`:** Mảng `m` gồm `2` phần tử kiểu `Row` (tổng `2 × 3 = 6` số `int`) → `sizeof(m) = 2 × 12 =` **`24`** byte.",
        "**Kết quả in ra:** **`12 6 24`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Cấu trúc và kích thước của Row và mảng 2 chiều m",
        headers: ["Biểu thức", "Kiểu tương đương", "Tính toán", "Giá trị"],
        rows: [
          ["sizeof(Row)", "sizeof(int[3])", "3 × 4 byte", "12"],
          ["m[1][2]", "Phần tử hàng 1, cột 2", "m[1] = {4, 5, 6} → [2]", "6"],
          ["sizeof(m)", "sizeof(int[2][3])", "2 × sizeof(Row) = 2 × 12", "24"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `sizeof(m)` chỉ tính kích thước 1 hàng (`12`) thay vì toàn bộ 2 hàng (`24`).",
        C: "Sai vì nhầm `sizeof` trả về **số phần tử** (`3` và `6`) thay vì **số byte** (`12` và `24`).",
        D: "Sai vì tưởng `Row` là kiểu `int` (`4` byte) và `m[2]` là 2 số `int` (`8` byte)."
      },
      note: "Dùng `typedef` (hoặc `using Row = int[3];`) rất hữu ích khi viết hàm nhận mảng 2 chiều hoặc cấp phát động mảng 2 chiều bằng `Row *p = new Row[n];` vì cú pháp gọn hơn `int (*p)[3]` rất nhiều!",
      trap: "Nhầm `sizeof` trả về số lượng phần tử (`3`, `6`) thay vì tổng số byte (`12`, `24`).",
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
      summary: "Biến cục bộ **`static int c = 10;`** chỉ khởi tạo **đúng 1 lần** và **giữ nguyên giá trị giữa các lần gọi hàm**. Toán tử giảm **hậu tố `c--`** trả về **giá trị cũ** của `c` rồi mới giảm `c` đi `1`.",
      steps: [
        "**Dòng 3 – Lời gọi `f()` thứ 1 (trong `f() + f()`):** Khởi tạo `c = 10` (duy nhất lần này). `return c--;` trả về **`10`**, sau đó giảm `c` xuống `9`.",
        "**Dòng 3 – Lời gọi `f()` thứ 2 (trong `f() + f()`):** Bỏ qua khởi tạo, dùng `c = 9`. `return c--;` trả về **`9`**, sau đó giảm `c` xuống `8`. Do phép cộng có tính giao hoán, dù bên trái hay bên phải gọi trước thì `a = 10 + 9 =` **`19`**.",
        "**Dòng 4 – Lời gọi `f()` thứ 3 (trong `cout`):** Dùng `c = 8`. `return c--;` trả về **`8`**, sau đó giảm `c` xuống `7`.",
        "**Kết quả in ra:** **`19 8`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Giá trị biến static c qua 3 lần gọi hàm f()",
        headers: ["Lần gọi f()", "c trước khi chạy", "Giá trị trả về (c--)", "c sau khi chạy", "Ảnh hưởng trong main"],
        rows: [
          ["Lần 1 (dòng 3)", "10 (khởi tạo)", "10", "9", "Số hạng 1 của a"],
          ["Lần 2 (dòng 3)", "9", "9", "8", "a = 10 + 9 = 19"],
          ["Lần 3 (dòng 4)", "8", "8", "7", "In ra: 19 8"]
        ]
      },
      distractors: {
        A: "Sai vì tưởng lần gọi thứ 3 trả về `9` (quên rằng ở dòng 3 hàm `f()` đã được gọi tới **2 lần** nên `c` giảm 2 lần còn `8`).",
        B: "Sai vì nhầm `c--` thành `c++` khi tính `a` (`10 + 11 = 21`) nhưng lại giảm ở lần 3.",
        C: "Sai vì quên từ khóa `static`, tưởng mỗi lần gọi `f()` biến `c` lại được tạo mới bằng `10` nên `a = 10 + 10 = 20` và lần 3 vẫn là `10`."
      },
      note: "Nếu sửa `return c--;` thành tiền tố `return --c;`, 3 lần gọi sẽ trả về `9`, `8`, `7` và kết quả in ra sẽ là `17 7`.",
      trap: "Quên biến `static` giữ trạng thái qua các lần gọi, hoặc nhầm hậu tố `c--` với tiền tố `--c`.",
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
      summary: "Biến cục bộ `static` được khởi tạo **DUY NHẤT MỘT LẦN** khi luồng thực thi đi qua dòng khai báo lần đầu tiên (dù giá trị khởi tạo phụ thuộc vào tham số `x * 2`!). Ở tất cả các lần gọi hàm sau đó, dòng `static int s = x * 2;` bị **bỏ qua hoàn toàn**.",
      steps: [
        "**Dòng 6 – Lời gọi 1 `g(1)`:** Đây là lần đầu tiên chạy qua dòng 2 → khởi tạo `s = 1 * 2 = 2`. Sau đó dòng 3 chạy `s += 1` → `s = 2 + 1 =` **`3`** → trả về **`3`**.",
        "**Dòng 6 – Lời gọi 2 `g(5)`:** Biến `s` đã được khởi tạo trước đó nên **bỏ qua hoàn toàn dòng 2** (không gán `5 * 2 = 10`!). Dòng 3 cộng dồn vào giá trị cũ `s = 3`: `s += 5` → `s = 3 + 5 =` **`8`** → trả về **`8`**.",
        "**Dòng 6 – Lời gọi 3 `g(10)`:** Tiếp tục bỏ qua dòng 2. Dòng 3 chạy `s += 10` → `s = 8 + 10 =` **`18`** → trả về **`18`**.",
        "**Kết quả in ra:** **`3 8 18`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Diễn biến biến static s qua 3 lời gọi g(1), g(5), g(10)",
        headers: ["Lời gọi", "Dòng 2 (static int s = x * 2;)", "Dòng 3 (s += x;)", "Giá trị trả về"],
        rows: [
          ["g(1)", "Chạy lần đầu: s = 1 * 2 = 2", "s = 2 + 1 = 3", "3"],
          ["g(5)", "BỎ QUA (s đang là 3)", "s = 3 + 5 = 8", "8"],
          ["g(10)", "BỎ QUA (s đang là 8)", "s = 8 + 10 = 18", "18"]
        ]
      },
      distractors: {
        A: "Sai vì ở lần gọi đầu `g(1)` quên cộng thêm dòng 3 (`s += 1`) nên tưởng `g(1) = 2`, kéo theo `2 + 5 = 7` và `7 + 10 = 17`.",
        B: "Sai vì tưởng `g(5)` và `g(10)` khởi tạo lại `s` bằng `x` hoặc nhân đôi `x * 2` (`10`, `20`).",
        C: "Sai (bẫy phổ biến nhất!) vì tưởng dòng `static int s = x * 2;` chạy lại mỗi lần gọi với `x` mới, nên tính mỗi lần độc lập thành `3 * x` (`3`, `15`, `30`)."
      },
      note: "Chú ý sự khác biệt giữa **khởi tạo** (`static int s = x * 2;` — chỉ chạy 1 lần) và **gán** (`static int s; s = x * 2;` — phép gán chạy lại ở MỌI lần gọi, khi đó mới ra `3 15 30`!).",
      trap: "Tưởng dòng `static int s = x * 2;` chạy lại với mỗi `x` mới (ra `3 15 30`), quên rằng khởi tạo `static` chỉ thực thi đúng 1 lần duy nhất.",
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
      summary: "Quy tắc **che khuất biến (variable shadowing)** và **toán tử phân giải phạm vi `::` (scope resolution operator)**: biến khai báo ở khối `{ }` bên trong che khuất biến cùng tên bên ngoài cho đến khi kết thúc khối; `::x` luôn trỏ tới biến **toàn cục**; `N::x` trỏ tới biến trong `namespace N`.",
      steps: [
        "**Dòng 1–2:** Có biến toàn cục `::x = 1` và biến trong không gian tên `N::x = 2`.",
        "**Dòng 4:** Khai báo biến cục bộ `x = 3` trong hàm `main` (che khuất `::x = 1`).",
        "**Dòng 5–6:** Mở khối con `{ }` và khai báo biến cục bộ mới `x = 4` (che khuất cả `x = 3` của `main` lẫn `::x = 1`).",
        "**Dòng 7 (`cout << x << ::x << N::x;`):** Trong khối con, `x` là **`4`** (khối gần nhất), `::x` là **`1`** (biến toàn cục ở dòng 1), `N::x` là **`2`** (biến trong `namespace N` ở dòng 2) → in **`412`**.",
        "**Dòng 8–9:** Dấu `}` ở dòng 8 hủy biến `x = 4`. Ra dòng 9, `x` lại trỏ về biến cục bộ của `main` là **`3`** → in thêm **`3`**. Tổng kết quả: **`4123`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Tra cứu giá trị các biểu thức x tại dòng 7 và dòng 9",
        headers: ["Vị trí", "Biểu thức", "Phạm vi tìm thấy", "Giá trị in ra"],
        rows: [
          ["Dòng 7 (trong { })", "x", "Biến cục bộ khối con (dòng 6)", "4"],
          ["Dòng 7 (trong { })", "::x", "Biến toàn cục (dòng 1)", "1"],
          ["Dòng 7 (trong { })", "N::x", "Biến trong namespace N (dòng 2)", "2"],
          ["Dòng 9 (ngoài { })", "x", "Biến cục bộ của main (dòng 4)", "3 → \"4123\""]
        ]
      },
      distractors: {
        A: "Sai vì tưởng `int x = 4;` ở dòng 6 ghi đè biến `x` của `main` nên dòng 9 vẫn in `4` (thực ra dòng 6 khai báo một biến mới tách biệt hoàn toàn với `x` của `main`).",
        B: "Sai vì tưởng biến toàn cục `x = 1` có ưu tiên cao hơn biến cục bộ trong khối.",
        C: "Sai (bẫy hay gặp!) vì tưởng `::x` truy cập lên phạm vi cha gần nhất là `main` (`3`); thực tế toán tử `::` không có tên đứng trước LUÔN nhảy thẳng lên **phạm vi toàn cục** (`1`)."
      },
      note: "Nếu dòng 6 viết `x = 4;` (bỏ từ khóa `int`) thì mới là gán đè lên biến `x` của `main`, khi đó dòng 9 sẽ in `4` (tổng thành `4124`).",
      trap: "Nhầm `::x` lấy biến ở khối bao ngoài gần nhất (`3`) thay vì biến toàn cục (`1`), hoặc nhầm `int x = 4;` ghi đè biến `x` của `main`.",
      term: { name: "Toán tử phân giải phạm vi (::)", desc: "::x truy cập biến ở phạm vi toàn cục; N::x truy cập định danh x nằm trong namespace hoặc lớp N." },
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
      summary: "**Lớp mẫu (class template)** cho phép gán **giá trị mặc định (default template arguments)** cho cả tham số kiểu (`T = int`) lẫn tham số hằng số (`N = 3`). Khi khởi tạo mà bỏ trống đối số tương ứng, trình biên dịch tự điền giá trị mặc định (vẫn phải viết cặp ngoặc nhọn `<>` trong chuẩn C++98–14).",
      steps: [
        "**Dòng 1:** Khai báo `struct Arr` có mảng duy nhất `T d[N]` → `sizeof(Arr<T, N>) = N × sizeof(T)` (không có padding vì chỉ có 1 mảng đồng nhất).",
        "**Dòng 3 – `sizeof(Arr<>)`:** Bỏ trống cả hai đối số nên dùng mặc định `T = int` (`4` byte) và `N = 3` → `int d[3]` → `3 × 4 =` **`12`** byte.",
        "**Dòng 3 – `sizeof(Arr<char, 5>)`:** Truyền tường minh cả hai: `T = char` (`1` byte), `N = 5` → `char d[5]` → `5 × 1 =` **`5`** byte.",
        "**Dòng 3 – `sizeof(Arr<double>)`:** Truyền `T = double` (`8` byte) và bỏ trống tham số thứ 2 nên dùng mặc định `N = 3` → `double d[3]` → `3 × 8 =` **`24`** byte.",
        "**Kết quả in ra:** **`12 5 24`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Tham số template thực tế và kích thước của 3 thể hiện Arr",
        headers: ["Thể hiện lớp", "T thực tế", "N thực tế", "Mảng bên trong", "sizeof"],
        rows: [
          ["Arr<>", "int (mặc định)", "3 (mặc định)", "int d[3]", "3 × 4 = 12"],
          ["Arr<char, 5>", "char (tường minh)", "5 (tường minh)", "char d[5]", "5 × 1 = 5"],
          ["Arr<double>", "double (tường minh)", "3 (mặc định)", "double d[3]", "3 × 8 = 24"]
        ]
      },
      distractors: {
        B: "Sai vì nhớ nhầm `sizeof(double) = 4` (nhầm với `float`) nên tính `3 × 4 = 12` cho `Arr<double>`.",
        C: "Sai vì nhầm `sizeof(char) = 4` (tính `5 × 4 = 20`) thay vì `1` byte.",
        D: "Sai vì nhầm `sizeof` trả về số phần tử `N` (`3 5 3`) thay vì tổng kích thước tính bằng byte (`12 5 24`)."
      },
      note: "Tương tự tham số mặc định của hàm, trong template nếu một tham số có giá trị mặc định thì mọi tham số đứng **bên phải nó** cũng phải có giá trị mặc định (ví dụ `template <class T = int, int N>` là lỗi biên dịch).",
      trap: "Nhầm `sizeof(double)` thành `4` byte, hoặc nhầm `sizeof` trả về số phần tử `N` thay vì tổng số byte.",
      slideRef: "C5 – Template (tr. 21)"
    }
  }
]);

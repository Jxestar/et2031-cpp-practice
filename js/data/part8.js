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
      summary: "Trong `switch`, khi một nhánh `case` **không có lệnh `break`**, luồng thực thi sẽ **rơi xuyên qua (fall-through)** sang nhánh `case` ngay bên dưới cho tới khi gặp `break` hoặc hết khối `switch`.",
      steps: [
        "**Dòng 1:** Khởi tạo biến nguyên `m = 14`.",
        "**Dòng 2:** Tính biểu thức điều kiện `m * m % 10`. Vì `*` và `%` cùng độ ưu tiên và kết hợp từ trái sang phải: `14 * 14 = 196`, sau đó `196 % 10 = 6` → luồng điều khiển nhảy thẳng vào nhãn `case 6:`.",
        "**Dòng 3 (`case 6:`):** Thực hiện `m -= 4` → `m = 14 - 4 = 10`. Do **không có `break`**, chương trình không thoát `switch` mà rơi thẳng xuống dòng 4.",
        "**Dòng 4 (`case 4:`):** Thực hiện `m *= 2` → `m = 10 * 2 = 20`. Sau đó gặp `break;` nên thoát ngay khỏi khối `switch` (bỏ qua `case 9` và `default`).",
        "**Dòng 8 (In kết quả):** `cout << m;` in ra **`20`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Theo dõi luồng thực thi switch (fall-through)",
        headers: ["Bước / Dòng", "Nhánh / Biểu thức", "Giá trị `m`", "Ghi chú"],
        rows: [
          ["Dòng 1", "`int m = 14;`", "`14`", "Khởi tạo"],
          ["Dòng 2", "`14 * 14 % 10 = 6`", "`14`", "Nhảy tới `case 6:`"],
          ["Dòng 3", "`case 6: m -= 4;`", "`10`", "Thiếu `break` → rơi xuống `case 4`"],
          ["Dòng 4", "`case 4: m *= 2; break;`", "`20`", "Gặp `break` → thoát `switch`"],
          ["Dòng 8", "`cout << m;`", "`20`", "In **`20`**"]
        ]
      },
      distractors: {
        A: "Chọn `28` nếu bỏ qua phép trừ `m -= 4` ở `case 6` (hoặc tính nhầm `14 * 14 % 10` thành `4`) rồi chỉ nhân `14 * 2 = 28`.",
        C: "Chọn `21` nếu nghĩ nhãn `default: m++;` luôn được chạy thêm sau khi kết thúc `switch` (`20 + 1 = 21`) hoặc bỏ sót lệnh `break;` ở dòng 4.",
        D: "Chọn `10` nếu dừng ngay sau `case 6` (`14 - 4 = 10`), quên rằng thiếu `break` khiến chương trình chạy tiếp sang `case 4`."
      },
      note: "Nếu thêm `break;` vào cuối dòng 3 (`case 6: m -= 4; break;`), chương trình sẽ thoát ngay sau `case 6` và in `10`.",
      trap: "Dừng ngay ở `case 6` và chọn `10`, quên hiện tượng rơi nhánh (fall-through) khi thiếu `break`.",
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
      summary: "Nhãn `default:` có thể đặt ở **bất kỳ vị trí nào** trong `switch` (không bắt buộc ở cuối), và nếu thiếu `break`, nó cũng **rơi xuyên qua (fall-through)** xuống các `case` bên dưới hệt như một `case` bình thường.",
      steps: [
        "**Dòng 1:** Khởi tạo `T = 7`.",
        "**Dòng 2:** Tính biểu thức `T % 3 = 7 % 3 = 1`. Kiểm tra tất cả các nhãn `case` trong `switch` chỉ có `case 0` và `case 2`, không có `case 1` → chương trình nhảy vào nhãn `default:` ở dòng 3.",
        "**Dòng 3 (`default:`):** Thực hiện `T += 100` → `T = 7 + 100 = 107`. Vì không có `break;`, luồng điều khiển tiếp tục rơi xuống dòng 4.",
        "**Dòng 4 (`case 0:`):** Dù `T % 3` không bằng `0`, lệnh vẫn chạy do fall-through: `T *= 2` → `T = 107 * 2 = 214`. Sau đó gặp `break;` nên thoát ngay khỏi `switch` (không chạy `case 2`).",
        "**Dòng 7 (In kết quả):** `cout << T;` in ra **`214`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Luồng nhảy vào default đặt ở đầu switch",
        headers: ["Dòng", "Nhánh thực thi", "Giá trị `T`", "Hành động tiếp theo"],
        rows: [
          ["Dòng 1–2", "`T % 3 = 7 % 3 = 1`", "`7`", "Không khớp `case 0`/`case 2` → vào `default`"],
          ["Dòng 3", "`default: T += 100;`", "`107`", "Không có `break` → rơi xuống `case 0`"],
          ["Dòng 4", "`case 0: T *= 2; break;`", "`214`", "Gặp `break` → thoát `switch`"],
          ["Dòng 7", "`cout << T;`", "`214`", "In **`214`**"]
        ]
      },
      distractors: {
        A: "Chọn `14` nếu bỏ qua `default` (hoặc tính nhầm `7 % 3 = 0`) nên chỉ thực hiện `case 0: 7 * 2 = 14`.",
        C: "Chọn `-1` nếu quên lệnh `break;` ở cuối dòng 4 (tưởng rơi tiếp xuống `case 2: T = -1`) hoặc tính nhầm `7 % 3 = 2`.",
        D: "Chọn `107` nếu lầm tưởng `default` luôn tự thoát `switch` giống như khi nó nằm ở cuối cùng."
      },
      note: "Nếu đổi `T = 6` (`6 % 3 = 0`), chương trình nhảy thẳng vào `case 0` (bỏ qua `default` ở phía trên) và in `12`. Luôn đặt `break;` sau `default` nếu `default` không ở vị trí cuối cùng.",
      trap: "Nghĩ `default` luôn tự dừng hoặc chỉ được phép đặt ở cuối khối `switch`.",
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
      summary: "Vòng `while` kiểm tra điều kiện **trước** rồi mới chạy thân (ở đây trừ liên tiếp `b` khỏi `a` để tìm thương `c` và số dư `a`); còn vòng `do-while` luôn chạy thân **ít nhất 1 lần** rồi mới kiểm tra điều kiện.",
      steps: [
        "**Dòng 1:** Khởi tạo `a = 50`, `b = 7`, `c = 0`.",
        "**Dòng 2 (Vòng `while`):** Mỗi lần lặp giảm `a` đi `7` và tăng `c` thêm `1` chừng nào `a >= 7`. Vì `50 = 7 × 7 + 1`, sau đúng `7` lần lặp ta có `c = 7` và `a = 1`. Kiểm tra `1 >= 7` sai → thoát vòng `while`.",
        "**Dòng 3:** Khởi tạo `n = 0`.",
        "**Dòng 4 (Vòng `do-while`):** Chạy thân `n++;` trước → `n` tăng từ `0` lên `1`. Sau đó mới kiểm tra `while (n < 0)` tức `1 < 0` (sai) → dừng vòng lặp.",
        "**Dòng 5 (In kết quả):** In `c`, dấu cách, `a`, dấu cách, `n` → **`7 1 1`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Diễn biến vòng while và do-while",
        headers: ["Vòng lặp", "Lần lặp", "Kiểm tra điều kiện", "Giá trị sau bước"],
        rows: [
          ["`while`", "Lần 1..6", "`50, 43, 36, 29, 22, 15 >= 7` (đúng)", "`a = 8, c = 6`"],
          ["`while`", "Lần 7", "`8 >= 7` (đúng)", "`a = 1, c = 7`"],
          ["`while`", "Dừng", "`1 >= 7` (sai)", "Thoát với `c = 7, a = 1`"],
          ["`do-while`", "Lần 1", "Chạy thân trước → `n = 1`; kiểm tra `1 < 0` (sai)", "Thoát với `n = 1`"]
        ]
      },
      distractors: {
        A: "Chọn `7 1 0` nếu nhầm `do-while` giống `while`: tưởng kiểm tra `n < 0` (`0 < 0` sai) ngay từ đầu nên không chạy `n++`.",
        C: "Chọn `7 0 1` nếu tính nhầm phần dư của `50` chia `7` bằng `0` thay vì `1` (`50 - 49 = 1`).",
        D: "Chọn `8 -6 1` nếu chạy dư thêm 1 vòng `while` khi `a = 1` (nhầm điều kiện `a >= b` thành `a > 0`), dẫn đến `a = 1 - 7 = -6` và `c = 8`."
      },
      note: "Sự khác biệt cốt lõi: `while (n < 0) n++;` sẽ chạy `0` lần (`n = 0`), còn `do { n++; } while (n < 0);` luôn chạy ít nhất `1` lần (`n = 1`).",
      trap: "Quên đặc tính chạy tối thiểu 1 lần của vòng lặp `do-while` dù điều kiện sai ngay từ ban đầu.",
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
      summary: "Phần khởi tạo `int i = 0, a = 0` trong đầu vòng `for` khai báo **cả `i` lẫn `a` là biến cục bộ MỚI** thuộc phạm vi vòng `for`, gây ra hiện tượng **che khuất biến (variable shadowing)** đối với biến `a = 100` bên ngoài.",
      steps: [
        "**Dòng 1:** Khai báo biến `a` (tạm gọi là `a_ngoài`) với giá trị `100`.",
        "**Dòng 2:** Trong `for (int i = 0, a = 0; ...)`, từ khóa `int` áp dụng cho **cả hai biến** ngăn cách bằng dấu phẩy! Do đó, một biến `a_trong = 0` hoàn toàn mới được tạo ra và chỉ tồn tại bên trong vòng `for`.",
        "**Dòng 3:** Qua 5 lần lặp (`i = 0, 1, 2, 3, 4`), lệnh `a = a * 2 + 1;` chỉ cập nhật `a_trong`: `0 → 1 → 3 → 7 → 15 → 31`. Biến `a_ngoài` hoàn toàn không bị đụng tới.",
        "**Dòng 4 (In kết quả):** Khi thoát vòng `for`, biến `a_trong` bị hủy. `cout << a;` truy cập lại `a_ngoài` vẫn bằng **`100`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "So sánh hai biến a (cục bộ trong for vs ngoài for)",
        headers: ["Lần lặp (`i`)", "`a_trong` (trong `for`)", "`a_ngoài` (dòng 1)", "Trạng thái"],
        rows: [
          ["Khởi tạo", "`0`", "`100`", "`a_trong` che `a_ngoài`"],
          ["`i = 0`", "`0 * 2 + 1 = 1`", "`100`", "`a_ngoài` không đổi"],
          ["`i = 1`", "`1 * 2 + 1 = 3`", "`100`", "`a_ngoài` không đổi"],
          ["`i = 2, 3, 4`", "`7 → 15 → 31`", "`100`", "Kết thúc vòng `for`, hủy `a_trong`"],
          ["Dòng 4 (`cout`)", "(đã hủy)", "`100`", "In **`100`**"]
        ]
      },
      distractors: {
        A: "Chọn `31` là giá trị cuối cùng của `a_trong` — bẫy kinh điển khi tưởng `a = 0` trong `for` chỉ là phép gán lại biến `a` bên ngoài.",
        B: "Chọn `15` nếu vừa bị bẫy che khuất biến, vừa đếm thiếu 1 vòng lặp (chỉ tính 4 lần `i = 0..3` thay vì 5 lần `i = 0..4`).",
        C: "Chọn `63` nếu vừa bị bẫy che khuất biến, vừa chạy thừa 1 vòng lặp (nhầm `i < 5` thành `i <= 5`)."
      },
      note: "Nếu muốn sửa chính biến `a` bên ngoài, phải gán `a = 0;` trước vòng lặp (`a = 0; for (int i = 0; i < 5; i++) a = a * 2 + 1;`) thì kết quả mới là `31`.",
      trap: "Tưởng `a = 0` trong `for (int i = 0, a = 0; ...)` là phép gán lại biến `a` bên ngoài thay vì khai báo biến cục bộ mới.",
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
      summary: "Trong C/C++, một dấu `=` là **phép gán (assignment)** chứ không phải so sánh `==`; biểu thức gán trả về **chính giá trị vừa được gán**, sau đó `if` quy đổi `0` thành `false` và mọi số khác `0` thành `true`.",
      steps: [
        "**Dòng 1:** Khởi tạo `a = 2`, `b = 0`.",
        "**Dòng 2:** Trong `if (a = b)`, phép gán đặt `a = 0`. Giá trị của biểu thức `(a = b)` là `0` (tương đương `false`) → nhánh `if` không chạy (`\"X\"` không được in).",
        "**Dòng 3:** Nhảy vào nhánh `else`, chạy `cout << a;`. Lúc này `a` đã bị đổi thành `0` nên in ra **`0`**.",
        "**Dòng 4:** Trong `if (b = 3)`, phép gán đặt `b = 3`. Giá trị của biểu thức là `3` (khác `0`, tức `true`) → chạy `cout << b;`, in liền **`3`** (không có dấu cách).",
        "**Tổng hợp kết quả:** Màn hình hiển thị **`03`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Diễn biến giá trị a, b và điều kiện if",
        headers: ["Dòng", "Biểu thức / Lệnh", "`a`", "`b`", "In ra"],
        rows: [
          ["Dòng 1", "`int a = 2, b = 0;`", "`2`", "`0`", "(chưa in)"],
          ["Dòng 2", "`if (a = b)` → gán `a = 0`, trị là `0` (`false`)", "`0`", "`0`", "Bỏ qua `\"X\"`"],
          ["Dòng 3", "`else cout << a;`", "`0`", "`0`", "`0`"],
          ["Dòng 4", "`if (b = 3)` → gán `b = 3`, trị là `3` (`true`)", "`0`", "`3`", "`3` → tổng **`03`**"]
        ]
      },
      distractors: {
        B: "Chọn `0` nếu hiểu đúng dòng 2–3, nhưng đọc nhầm dòng 4 thành so sánh `if (b == 3)` (`0 == 3` sai) nên không in `3`.",
        C: "Chọn `X3` nếu tưởng biểu thức `a = b` thành công sẽ trả về `true` (hoặc lấy giá trị cũ `a = 2` khác `0`) nên vào nhánh in `\"X\"`.",
        D: "Chọn `23` nếu đọc nhầm dòng 2 thành so sánh `if (a == b)` (`2 == 0` sai → giữ nguyên `a = 2` và in `2`), nhưng dòng 4 lại đọc đúng là gán `b = 3`."
      },
      note: "Nếu đề thực sự viết toán tử so sánh `if (a == b)` và `if (b == 3)` thì dòng 3 in `2`, dòng 4 không in gì, kết quả chỉ là `2`.",
      trap: "Nhầm lẫn giữa phép gán `=` và phép so sánh bằng `==` bên trong điều kiện `if`.",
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
      summary: "Phân biệt rõ **tiền tố (prefix)** `--a` (giảm `a` trước rồi lấy giá trị mới để tính) và **hậu tố (postfix)** `a++` (lấy giá trị hiện tại của `a` để tính trước, sau đó mới tăng `a` lên `1`).",
      steps: [
        "**Dòng 1:** Khởi tạo `a = 6`.",
        "**Dòng 2:** Tính `b = --a * 2`. Vì `--a` là tiền tố, `a` giảm trước từ `6` xuống `5`, sau đó lấy `5 * 2 = 10` gán cho `b`. Kết thúc dòng 2: `a = 5, b = 10`.",
        "**Dòng 3:** Tính `c = a++ + 1`. Vì `a++` là hậu tố, biểu thức lấy giá trị cũ `a = 5` để tính `5 + 1 = 6` gán cho `c`, rồi mới tăng `a` từ `5` lên `6`. Kết thúc dòng 3: `a = 6, b = 10, c = 6`.",
        "**Dòng 4 (In kết quả):** `cout << a << b << c;` in liền ba số không có dấu cách: `6`, `10`, `6` → **`6106`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Giá trị từng biến sau mỗi dòng",
        headers: ["Dòng", "Câu lệnh", "`a`", "`b`", "`c`"],
        rows: [
          ["Dòng 1", "`int a = 6;`", "`6`", "-", "-"],
          ["Dòng 2", "`int b = --a * 2;` (giảm `a` trước: `5 * 2`)", "`5`", "`10`", "-"],
          ["Dòng 3", "`int c = a++ + 1;` (dùng `5 + 1`, rồi tăng `a`)", "`6`", "`10`", "`6`"],
          ["Dòng 4", "`cout << a << b << c;`", "`6`", "`10`", "`6` → **`6106`**"]
        ]
      },
      distractors: {
        A: "Chọn `61210` nếu tính sai `b = 6 * 2 = 12` (nhầm `--a` dùng giá trị cũ `6`) và nhầm luôn giá trị `c = 10`.",
        C: "Chọn `6127` nếu quên tác dụng giảm của `--a` (dùng `a = 6` tính `b = 6 * 2 = 12` và lại dùng `a = 6` tính `c = 6 + 1 = 7`).",
        D: "Chọn `5106` nếu tính đúng `b = 10` và `c = 6`, nhưng quên rằng hậu tố `a++` ở dòng 3 đã tăng `a` từ `5` lên lại `6` trước khi in."
      },
      note: "Mẹo nhớ nhanh: dấu `++`/`--` đứng **trước** biến (`--a`) → đổi trước, dùng sau; đứng **sau** biến (`a++`) → dùng trước, đổi sau.",
      trap: "Nhầm thời điểm cập nhật biến giữa tiền tố `--a` và hậu tố `a++`, hoặc quên `a` đã tăng trở lại `6` sau dòng 3.",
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
      summary: "Bài kiểm tra cả **3 cơ chế truyền tham số** trong C++: **tham chiếu** (`int &a` — sửa trực tiếp `x`), **tham trị** (`int b` — chỉ là bản sao của `y`, không sửa được `y`), và **con trỏ** (`int *c` — trỏ tới địa chỉ `&z`, giải tham chiếu `*c` sửa trực tiếp `z`).",
      steps: [
        "**Dòng 7–8:** Khởi tạo `x = 1, y = 2, z = 3`, rồi gọi `f(x, y, &z)`. Lúc vào hàm `f`: `a` là bí danh của `x` (`1`), `b` là biến cục bộ nhận bản sao `2` của `y`, còn `c` lưu địa chỉ của `z` (`*c` chính là `z`).",
        "**Dòng 2:** `a += b;` → `a = 1 + 2 = 3`. Vì `a` tham chiếu tới `x`, nên `x` trong `main` đổi thành `3`.",
        "**Dòng 3:** `b = 100;` chỉ sửa biến cục bộ `b` bên trong `f`; biến `y` trong `main` vẫn giữ nguyên là `2`.",
        "**Dòng 4:** `*c = a + b;` tính `3 + 100 = 103` và ghi vào vùng nhớ mà `c` trỏ tới → `z` trong `main` đổi thành `103`.",
        "**Dòng 9 (In kết quả):** `cout << x << y << z;` in liền `3`, `2`, `103` (không dấu cách) → **`32103`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Trạng thái biến trong f() và trong main()",
        headers: ["Dòng", "Lệnh thực thi", "`a` (`x`)", "`b` (cục bộ) / `y` (`main`)", "`*c` (`z`)"],
        rows: [
          ["Dòng 8", "Gọi `f(x, y, &z)`", "`1` (`x = 1`)", "`b = 2` / `y = 2`", "`3` (`z = 3`)"],
          ["Dòng 2", "`a += b;`", "`3` (`x = 3`)", "`b = 2` / `y = 2`", "`3` (`z = 3`)"],
          ["Dòng 3", "`b = 100;`", "`3` (`x = 3`)", "`b = 100` / `y = 2`", "`3` (`z = 3`)"],
          ["Dòng 4", "`*c = a + b;` (`3 + 100`)", "`3` (`x = 3`)", "`b = 100` / `y = 2`", "`103` (`z = 103`)"],
          ["Dòng 9", "`cout << x << y << z;`", "`3`", "`y = 2`", "`103` → **`32103`**"]
        ]
      },
      distractors: {
        B: "Chọn `31003` nếu tưởng `b` cũng sửa được `y` trong `main` (`y = 100`), đồng thời quên `*c` sửa được `z` nên giữ nguyên `z = 3`.",
        C: "Chọn `3105` nếu tính sai `z = 105` (hoặc quên `b = 100` và ghép nhầm chữ số `x, y, z` khi không có dấu cách).",
        D: "Chọn `12103` nếu quên dấu `&` ở `int &a` (tưởng `a` là tham trị nên `x` giữ nguyên `1`), trong khi vẫn tính đúng `z = 103`."
      },
      note: "Chú ý ở dòng 4: dù `b = 100` không thay đổi `y` ngoài `main`, nó **có** làm thay đổi chính biến cục bộ `b` bên trong `f`, nên `a + b` bằng `3 + 100 = 103` chứ không phải `3 + 2 = 5`.",
      trap: "Nhầm tác động của truyền tham trị `b` lên `y`, hoặc quên `b = 100` vẫn có hiệu lực khi tính `*c = a + b` ở dòng tiếp theo.",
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
      summary: "Một **tham chiếu (reference)** sau khi khởi tạo sẽ **gắn chết** với biến gốc suốt vòng đời; lệnh `r = y;` **không** chuyển `r` sang trỏ `y` mà chỉ **gán giá trị của `y` vào biến `x`** mà `r` đang gắn kết.",
      steps: [
        "**Dòng 1–2:** Khởi tạo `x = 5`, `y = 7`. Khai báo `int &r = x;` → `r` là bí danh (alias) gắn vĩnh viễn với `x` (cùng chung địa chỉ bộ nhớ với `x`).",
        "**Dòng 3:** Lệnh `r = y;` tương đương `x = y;` → sao chép giá trị `7` của `y` vào `x`. Lúc này `x = 7`, `y = 7`, và `r` vẫn gắn với `x`.",
        "**Dòng 4:** `r += 1;` tăng `x` thêm `1` → `x = 8` (`y` vẫn là `7`).",
        "**Dòng 5–6:** `int *p = &r;` lấy địa chỉ của `r` — mà `&r` chính là `&x`, nên `p` trỏ vào `x`. Do đó `*p *= 2;` nhân đôi `x`: `x = 8 * 2 = 16`.",
        "**Dòng 7 (In kết quả):** `cout << x << \" \" << y;` in ra **`16 7`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Liên kết bộ nhớ của r, p và giá trị x, y",
        headers: ["Dòng", "Câu lệnh", "`r` gắn với", "`p` trỏ tới", "`x`", "`y`"],
        rows: [
          ["Dòng 1–2", "`int x=5, y=7; int &r = x;`", "`x`", "-", "`5`", "`7`"],
          ["Dòng 3", "`r = y;` (gán trị, KHÔNG đổi liên kết)", "`x`", "-", "`7`", "`7`"],
          ["Dòng 4", "`r += 1;`", "`x`", "-", "`8`", "`7`"],
          ["Dòng 5–6", "`int *p = &r; *p *= 2;`", "`x`", "`&x`", "`16`", "`7`"],
          ["Dòng 7", "`cout << x << \" \" << y;`", "`x`", "`&x`", "**`16`**", "**`7`**"]
        ]
      },
      distractors: {
        A: "Chọn `5 16` nếu hiểu nhầm dòng 3 `r = y;` làm `r` chuyển sang tham chiếu tới `y` (tưởng tham chiếu đổi đối tượng được giống con trỏ).",
        B: "Chọn `8 14` nếu tưởng `r += 1` tăng `x` lên `8`, nhưng sau đó lại tưởng `p` trỏ sang `y` làm `y` nhân đôi thành `14`.",
        D: "Chọn `5 7` nếu nhầm `int &r = x;` thành tạo bản sao độc lập như biến thường `int r = x;`, nên tưởng `x` và `y` không đổi."
      },
      note: "Khác với con trỏ (`p = &y;` có thể đổi đích trỏ sang `y`), tham chiếu trong C++ không bao giờ đổi được biến mà nó gắn kết sau khi khởi tạo.",
      trap: "Tưởng `r = y;` chuyển tham chiếu `r` sang gắn với biến `y`.",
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
      summary: "Vì hàm `f(int &x)` nhận tham số bằng **tham chiếu**, mỗi lần gọi `f(x)` sẽ trực tiếp nhân đôi biến `x` ở `main` rồi trả về `x + 1` tại thời điểm đó; lời gọi sau sẽ thấy giá trị `x` đã thay đổi từ lời gọi trước.",
      steps: [
        "**Dòng 3:** Khởi tạo `x = 3` trong `main`.",
        "**Dòng 4 – Lời gọi `f(x)` thứ nhất:** Nhân đôi `x`: `x = 3 * 2 = 6`, rồi trả về `x + 1 = 6 + 1 = 7`.",
        "**Dòng 4 – Lời gọi `f(x)` thứ hai:** Nhận chính biến `x` đang mang giá trị `6`, nhân đôi tiếp: `x = 6 * 2 = 12`, rồi trả về `x + 1 = 12 + 1 = 13`.",
        "**Dòng 4 – Cộng kết quả:** `y = 7 + 13 = 20`. (Vì hai lời gọi giống hệt nhau nên dù vế nào chạy trước, hai giá trị trả về vẫn là `7` và `13`, tổng luôn là `20` và `x` luôn thành `12`.)",
        "**Dòng 5 (In kết quả):** `cout << x << \" \" << y;` in ra **`12 20`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Diễn biến hai lời gọi f(x) liên tiếp",
        headers: ["Bước", "Thao tác", "`x` trước gọi", "`x` sau gọi", "Giá trị trả về"],
        rows: [
          ["Khởi tạo", "`int x = 3;`", "-", "`3`", "-"],
          ["Gọi lần 1", "`f(x)` → `x *= 2; return x + 1;`", "`3`", "`6`", "`7`"],
          ["Gọi lần 2", "`f(x)` → `x *= 2; return x + 1;`", "`6`", "`12`", "`13`"],
          ["Tổng hợp", "`y = 7 + 13 = 20`", "`12`", "`12`", "In **`12 20`**"]
        ]
      },
      distractors: {
        A: "Chọn `3 8` nếu tưởng truyền tham trị (nên `x` vẫn là `3`) và quên phép `x *= 2` bên trong hàm (`(3+1) + (3+1) = 8`).",
        C: "Chọn `12 26` nếu tính đúng `x = 12`, nhưng sai lầm khi lấy giá trị cuối cùng `12 + 1 = 13` cho cả hai lời gọi (`13 + 13 = 26`), quên rằng lần gọi 1 trả về `7`.",
        D: "Chọn `6 14` nếu tưởng cả hai lần gọi đều dùng `x = 3` (trả `7 + 7 = 14`) và chỉ nhân đôi `x` một lần thành `6`."
      },
      note: "Nếu bỏ dấu `&` thành `int f(int x)` (truyền tham trị), mỗi lời gọi chỉ sửa bản sao riêng nên kết quả sẽ là `3 14` (`x` không đổi, `y = 7 + 7 = 14`).",
      trap: "Quên giá trị trả về của lần gọi đầu tiên (`7`) đã được chốt trước khi lần gọi thứ hai nâng `x` lên `12`.",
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
      summary: "Khi **phân giải nạp chồng hàm (overload resolution)**, C++ xét theo thứ tự ưu tiên chặt chẽ: **(1) Khớp chính xác (Exact match)** → **(2) Nâng kiểu chuẩn (Promotion: `char/short → int`, `float → double`)** → **(3) Chuyển kiểu thông thường (Standard conversion)**.",
      steps: [
        "**Dòng 4 – Lời gọi 1 `show(5)`:** Hằng `5` có kiểu `int` → khớp chính xác với `show(int)` (dòng 1) → in **`A`**.",
        "**Dòng 4 – Lời gọi 2 `show(5.0f)`:** Hằng `5.0f` có kiểu `float`. Không có `show(float)`, nhưng `float → double` là **nâng kiểu (floating-point promotion)** (ưu tiên hơn hẳn chuyển kiểu sang `int`/`long`) → gọi `show(double)` (dòng 2) → in **`B`**.",
        "**Dòng 4 – Lời gọi 3 `show('x')`:** Hằng `'x'` có kiểu `char`. Không có `show(char)`, nhưng `char → int` là **nâng kiểu nguyên (integral promotion)** (ưu tiên hơn `char → long` hay `char → double` vốn chỉ là conversion) → gọi `show(int)` (dòng 1) → in **`A`**.",
        "**Dòng 4 – Lời gọi 4 `show(5L)`:** Hậu tố `L` cho biết hằng `5L` có kiểu `long` → khớp chính xác với `show(long)` (dòng 3) → in **`C`**.",
        "**Tổng hợp kết quả:** Ghép 4 ký tự in liền → **`ABAC`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Bảng phân giải nạp chồng cho 4 lời gọi",
        headers: ["Lời gọi", "Kiểu đối số", "Mức khớp tốt nhất", "Hàm được chọn", "In ra"],
        rows: [
          ["`show(5)`", "`int`", "Khớp chính xác", "`show(int)`", "`A`"],
          ["`show(5.0f)`", "`float`", "Nâng kiểu (`float → double`)", "`show(double)`", "`B`"],
          ["`show('x')`", "`char`", "Nâng kiểu (`char → int`)", "`show(int)`", "`A`"],
          ["`show(5L)`", "`long`", "Khớp chính xác", "`show(long)`", "`C` → **`ABAC`**"]
        ]
      },
      distractors: {
        A: "Chọn `ABCC` nếu nhầm ở `show('x')`, tưởng `char` gọi `show(long)` (in `C`) thay vì nâng kiểu chuẩn `char → int` (in `A`).",
        C: "Chọn `ABAA` nếu bỏ qua hậu tố `L` của `5L` và tưởng `5L` cũng có kiểu `int` nên gọi `show(int)` (in `A`).",
        D: "Chọn `Lỗi biên dịch do mơ hồ` nếu nghĩ `float` hay `char` có thể chuyển sang bất kỳ kiểu số nào ngang nhau — thực tế **promotion** luôn thắng **conversion** nên không hề mơ hồ."
      },
      note: "Nếu bỏ `show(int)` đi và chỉ còn `show(double)` với `show(long)`, lúc này `show('x')` mới thực sự bị **lỗi mơ hồ (ambiguous)** vì cả `char → double` và `char → long` đều chỉ là standard conversion ngang cấp.",
      trap: "Không phân biệt được **nâng kiểu (promotion)** (`char → int`, `float → double`) với **chuyển kiểu thường (conversion)** nên tưởng bị lỗi mơ hồ.",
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
      summary: "Hai hàm **nạp chồng (overload)** vẫn biên dịch được lúc khai báo, nhưng khi kết hợp với **tham số mặc định (default argument)** thì lời gọi `myPrint(5)` khớp tốt ngang nhau với cả hai hàm → gây **lỗi biên dịch do lời gọi mơ hồ (ambiguous call)**.",
      steps: [
        "**Dòng 1:** Khai báo hàm `myPrint(int a)` — có thể gọi với **1 đối số** kiểu `int`.",
        "**Dòng 2:** Khai báo hàm `myPrint(int a, int b = 5)` — có thể gọi với **2 đối số** hoặc **1 đối số** kiểu `int` (khi đó `b` tự nhận giá trị mặc định `5`).",
        "**Dòng 3:** Tại lời gọi `myPrint(5);`, trình biên dịch tìm tất cả hàm ứng viên nhận 1 đối số `int`. Cả hàm ở dòng 1 lẫn hàm ở dòng 2 đều **khớp chính xác (Exact match)** cho tham số `a`.",
        "**Kết luận:** Trình biên dịch không có quy tắc nào để ưu tiên hàm 1 tham số hơn hàm có tham số mặc định → báo lỗi `call of overloaded 'myPrint(int)' is ambiguous`, khớp với đáp án **A**."
      ],
      trace: {
        title: "So sánh ứng viên nạp chồng cho lời gọi myPrint(5)",
        headers: ["Dòng", "Khai báo hàm", "Khớp `myPrint(5)`?", "Mức ưu tiên"],
        rows: [
          ["Dòng 1", "`myPrint(int a)`", "Có (`a = 5`)", "Khớp chính xác (`int`)"],
          ["Dòng 2", "`myPrint(int a, int b = 5)`", "Có (`a = 5, b = 5`)", "Khớp chính xác (`int`)"],
          ["Dòng 3", "`myPrint(5);`", "**Xung đột (2 ứng viên ngang cấp)**", "**Lỗi biên dịch (ambiguous)**"]
        ]
      },
      distractors: {
        B: "Chọn `5` nếu lầm tưởng trình biên dịch ưu tiên hàm có đúng 1 tham số khai báo (dòng 1) hơn hàm dùng tham số mặc định.",
        C: "Chọn `5 5 5` nếu tưởng C++ gọi lần lượt cả hai hàm nạp chồng (`\"5 \"` rồi `\"5 5\"`).",
        D: "Chọn `5 5` nếu lầm tưởng hàm khai báo sau (dòng 2) sẽ ghi đè hoặc che hàm khai báo trước."
      },
      note: "Nếu gọi `myPrint(5, 10);` (2 đối số) thì chương trình **biên dịch và chạy bình thường** (chỉ khớp hàm dòng 2). Để tránh bẫy, không nạp chồng hàm trùng chữ ký với phiên bản rút gọn của tham số mặc định.",
      trap: "Tưởng hàm `myPrint(int a)` ít tham số hơn sẽ được ưu tiên chọn hơn `myPrint(int a, int b = 5)`.",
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
      summary: "Trong C/C++, phép chia `/` giữa hai số nguyên luôn là **chia lấy phần nguyên** (không phụ thuộc vào kiểu của biến đích ở vế trái dấu `=`); các phép `*` và `/` cùng độ ưu tiên được tính **từ trái sang phải**.",
      steps: [
        "**Dòng 1:** Khởi tạo hai số nguyên `a = 7`, `b = 2`.",
        "**Dòng 2 – Tính `c`:** `a / b` là `7 / 2` (cả hai đều là `int`) → kết quả chia nguyên là `3`, sau đó mới chuyển sang `double` thành `3.0` (khi in bằng `cout` mặc định hiển thị `3`).",
        "**Dòng 2 – Tính `d`:** `(double)a / b` ép `a` thành `7.0` trước (ép kiểu có độ ưu tiên cao hơn `/`), nên `7.0 / 2` là phép chia thực → `d = 3.5`.",
        "**Dòng 2 – Tính `e`:** Trong `a / b * 2.0`, vì `/` và `*` cùng độ ưu tiên và kết hợp trái → phải, ta tính `(a / b)` trước = `3` (chia nguyên), rồi mới nhân `3 * 2.0 = 6.0` → `e = 6`.",
        "**Dòng 3 (In kết quả):** `cout` in `c`, `d`, `e` cách nhau bởi dấu cách → **`3 3.5 6`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Phân tích kiểu và giá trị của c, d, e",
        headers: ["Biến", "Biểu thức (có ngoặc ưu tiên)", "Phép tính trung gian", "Kết quả in"],
        rows: [
          ["`c`", "`(a / b)`", "`7 / 2` (nguyên) `= 3` → ép `double`", "`3`"],
          ["`d`", "`((double)a) / b`", "`7.0 / 2` (thực) `= 3.5`", "`3.5`"],
          ["`e`", "`(a / b) * 2.0`", "`3 * 2.0 = 6.0`", "`6` → **`3 3.5 6`**"]
        ]
      },
      distractors: {
        B: "Chọn `3 3.5 7` nếu tưởng `2.0` ở cuối `a / b * 2.0` sẽ biến phép chia `a / b` đứng trước thành chia số thực (`3.5 * 2.0 = 7`).",
        C: "Chọn `3.5 3.5 6` nếu tưởng khai báo `double c = ...` sẽ tự động biến `a / b` thành phép chia thực.",
        D: "Chọn `3.5 3.5 7` nếu mắc cả hai sai lầm: coi mọi phép chia `7 / 2` gán cho biến `double` đều ra `3.5`."
      },
      note: "Nếu đổi thứ tự trong `e` thành `2.0 * a / b`, phép `2.0 * 7 = 14.0` (kiểu `double`) chạy trước, rồi `14.0 / 2 = 7.0`, khi đó `e` mới bằng `7`!",
      trap: "Tưởng biến đích kiểu `double` hoặc số `2.0` ở cuối biểu thức có thể biến phép chia nguyên `a / b` đứng trước thành chia số thực.",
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
      summary: "Ép kiểu số thực sang số nguyên (`int`) luôn **cắt bỏ phần thập phân hướng về 0 (truncation toward zero)** chứ không làm tròn; còn hàm `round()` làm tròn tới số nguyên gần nhất và **đưa trường hợp `.5` ra xa 0**.",
      steps: [
        "**Dòng 1:** `int x = -7.9;` cắt bỏ phần `.9` hướng về `0` → `x = -7` (không phải `-8`).",
        "**Dòng 2:** `int y = 7.9;` cắt bỏ phần `.9` hướng về `0` → `y = 7`.",
        "**Dòng 3 – Biểu thức 3 `(int)(-7.5 + 0.5)`:** Tính trong ngoặc trước: `-7.5 + 0.5 = -7.0`, ép sang `int` được `-7`.",
        "**Dòng 3 – Biểu thức 4 `round(-7.5)`:** Với số nằm chính giữa hai số nguyên (`.5`), `round()` làm tròn **ra xa số `0`** → `round(-7.5) = -8` (tương tự `round(7.5) = 8`).",
        "**Dòng 3 (In kết quả):** In 4 giá trị cách nhau bởi dấu cách → **`-7 7 -7 -8`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "So sánh quy tắc cắt phần thập phân (int) và round()",
        headers: ["Biểu thức", "Giá trị số thực", "Quy tắc áp dụng", "Kết quả"],
        rows: [
          ["`int x = -7.9;`", "`-7.9`", "Cắt phần thập phân hướng về `0`", "`-7`"],
          ["`int y = 7.9;`", "`7.9`", "Cắt phần thập phân hướng về `0`", "`7`"],
          ["`(int)(-7.5 + 0.5)`", "`-7.0`", "Cộng ra `-7.0` rồi ép `int`", "`-7`"],
          ["`round(-7.5)`", "`-7.5`", "Trường hợp `.5` làm tròn **ra xa `0`**", "`-8` → **`-7 7 -7 -8`**"]
        ]
      },
      distractors: {
        A: "Chọn `-7 7 -8 -7` nếu tính ngược hai số cuối: tưởng `-7.5 + 0.5 = -8.0` và nghĩ `round(-7.5)` làm tròn lên phía dương thành `-7`.",
        B: "Chọn `-8 7 -7 -8` nếu nhầm ép kiểu `(int)` với hàm `floor()` (làm tròn xuống `-∞`), dẫn đến `-7.9` thành `-8`.",
        D: "Chọn `-8 8 -7 -7` nếu tưởng ép kiểu sang `int` tự động làm tròn gần nhất (`-7.9 → -8`, `7.9 → 8`) và hiểu sai `round(-7.5)` thành `-7`."
      },
      note: "Mẹo làm tròn bằng công thức cộng `0.5` rồi ép `(int)` chỉ đúng cho **số dương** (`(int)(7.5 + 0.5) = 8`); với **số âm** phải trừ `0.5`: `(int)(-7.5 - 0.5) = -8`!",
      trap: "Nhầm ép kiểu `(int)` với `floor()` trên số âm, hoặc áp dụng nhầm mẹo `+ 0.5` của số dương cho số âm.",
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
      summary: "**Toán tử phẩy (comma operator)** `(E1, E2, ..., En)` đánh giá lần lượt từng biểu thức **từ trái sang phải** (có điểm tuần tự hoàn chỉnh giữa các biểu thức, nên các tác dụng phụ đều đã hoàn tất trước khi sang biểu thức kế tiếp) và trả về **giá trị của biểu thức cuối cùng `En`**.",
      steps: [
        "**Dòng 1:** Khởi tạo `x = 0`.",
        "**Dòng 2 – Biểu thức 1 (`x++`):** Tăng `x` từ `0` lên `1` (giá trị trả về `0` bị bỏ qua).",
        "**Dòng 2 – Biểu thức 2 (`x++`):** Tiếp tục tăng `x` từ `1` lên `2` (giá trị trả về `1` bị bỏ qua).",
        "**Dòng 2 – Biểu thức 3 (`x * 10`):** Lúc này `x = 2`, nên `x * 10 = 20`. Đây là biểu thức cuối cùng nên giá trị `20` được trả về và gán cho `a`.",
        "**Dòng 3 (In kết quả):** `cout << a << x;` in liền `a = 20` và `x = 2` (không có dấu cách) → **`202`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Đánh giá tuần tự toán tử phẩy",
        headers: ["Bước", "Biểu thức con", "`x` sau bước", "Giá trị trả về của bước"],
        rows: [
          ["Dòng 1", "`int x = 0;`", "`0`", "-"],
          ["Phần 1", "`x++`", "`1`", "`0` (bỏ qua)"],
          ["Phần 2", "`x++`", "`2`", "`1` (bỏ qua)"],
          ["Phần 3", "`x * 10`", "`2`", "`20` (gán cho `a`)"],
          ["Dòng 3", "`cout << a << x;`", "`2`", "In liền **`202`**"]
        ]
      },
      distractors: {
        A: "Chọn `100` nếu tưởng chỉ tăng `x` một lần để tính `a = 10`, rồi quên `x` đã đổi nên ghép với `x = 0`.",
        B: "Chọn `303` nếu đếm thừa một lần tăng `x` (tưởng `x` thành `3`, kéo theo `a = 30` và in `303`).",
        C: "Chọn `22` nếu bỏ sót biểu thức cuối `x * 10` hoặc tưởng `a` nhận chính giá trị `2` của `x`."
      },
      note: "Dấu ngoặc tròn `(...)` ở dòng 2 rất quan trọng vì toán tử phẩy có **độ ưu tiên thấp nhất** trong C/C++ (thấp hơn cả `=`). Nếu viết `int a = x++, x++;` sẽ gây lỗi cú pháp vì dấu `,` lúc đó bị hiểu là ngăn cách khai báo biến!",
      trap: "Không nắm rõ quy tắc toán tử phẩy trả về biểu thức cuối cùng hoặc nghĩ `x++` không kịp cập nhật trước khi tính `x * 10`.",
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
      summary: "Toán tử logic `||` và `&&` sử dụng cơ chế **đánh giá ngắn mạch (short-circuit evaluation)**: `||` dừng ngay (không chạy vế phải) nếu vế trái đã `true`; còn `&&` dừng ngay (không chạy vế phải) nếu vế trái đã `false`.",
      steps: [
        "**Dòng 1:** Khởi tạo `i = 1`, `j = 0`.",
        "**Dòng 2 (`if (i++ || j++)`):** Đánh giá vế trái `i++` trước: hậu tố trả về giá trị cũ `1` (`true`), đồng thời tăng `i` lên `2`. Vì vế trái của `||` đã là `true`, vế phải `j++` bị **bỏ qua hoàn toàn** → `j` vẫn bằng `0`.",
        "**Dòng 3 (`if (j++ && i++)`):** Đánh giá vế trái `j++` trước: hậu tố trả về giá trị cũ `0` (`false`), đồng thời tăng `j` lên `1`. Vì vế trái của `&&` đã là `false`, vế phải `i++` bị **bỏ qua hoàn toàn** → `i` vẫn bằng `2`.",
        "**Dòng 4 (In kết quả):** `cout << i << j;` in liền `2` và `1` → **`21`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Theo dõi cơ chế ngắn mạch từng dòng",
        headers: ["Dòng", "Vế trái", "Vế phải có chạy?", "`i` sau lệnh", "`j` sau lệnh"],
        rows: [
          ["Dòng 1", "Khởi tạo", "-", "`1`", "`0`"],
          ["Dòng 2", "`i++` trả `1` (`true`), `i → 2`", "**Không** (`true || ...`)", "`2`", "`0`"],
          ["Dòng 3", "`j++` trả `0` (`false`), `j → 1`", "**Không** (`false && ...`)", "`2`", "`1`"],
          ["Dòng 4", "`cout << i << j;`", "-", "`2`", "`1` → **`21`**"]
        ]
      },
      distractors: {
        A: "Chọn `32` nếu quên hoàn toàn cơ chế ngắn mạch — tưởng cả 4 toán tử `++` đều chạy (`i` tăng 2 lần lên `3`, `j` tăng 2 lần lên `2`).",
        B: "Chọn `22` nếu chỉ nhớ ngắn mạch cho `&&` ở dòng 3 nhưng quên ngắn mạch cho `||` ở dòng 2 (tưởng `j++` ở dòng 2 vẫn chạy).",
        C: "Chọn `31` nếu nhớ ngắn mạch ở dòng 2, nhưng ở dòng 3 lại nhầm `j++` trả giá trị mới `1` (`true`) nên cho `i++` chạy tiếp."
      },
      note: "Nếu thay `j++` ở dòng 3 bằng tiền tố `++j`, thì `++j` trả về `1` (`true`), lúc đó vế phải `i++` sẽ được chạy và kết quả sẽ đổi thành `31`.",
      trap: "Quên cơ chế đánh giá ngắn mạch của `||` và `&&`, hoặc nhầm hậu tố `j++` trả về giá trị sau khi tăng.",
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
      summary: "Đánh giá **toán tử điều kiện ba ngôi `?:` lồng nhau** từ ngoài vào trong (`điều_kiện ? nhánh_đúng : nhánh_sai`), sau đó đối chiếu kết quả `a` với các nhánh `case` trong `switch`.",
      steps: [
        "**Dòng 1:** Khai báo `a` và khởi tạo `num = 40`.",
        "**Dòng 2 – Xét điều kiện ngoài:** `num > 10` tức `40 > 10` là **đúng (`true`)** → chọn nhánh `?` bên trong là `(num <= 39 ? 24 : 14)` (bỏ qua nhánh `: 5`).",
        "**Dòng 2 – Xét điều kiện trong:** `num <= 39` tức `40 <= 39` là **sai (`false`)** → chọn nhánh `:` là `14` → gán `a = 14`.",
        "**Dòng 3–4 (`switch (14)`):** Nhảy thẳng vào `case 14:`, thực hiện `printf(\"First\");` rồi gặp `break;` thoát ngay khỏi `switch`.",
        "**Kết quả:** Màn hình in **`First`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Đánh giá biểu thức ?: lồng nhau và rẽ nhánh switch",
        headers: ["Bước / Dòng", "Biểu thức kiểm tra", "Kết quả", "Hướng đi"],
        rows: [
          ["Dòng 1", "`num = 40`", "`40`", "Khởi tạo"],
          ["Dòng 2 (ngoài)", "`40 > 10`", "`true`", "Vào `(num <= 39 ? 24 : 14)`"],
          ["Dòng 2 (trong)", "`40 <= 39`", "`false`", "Chọn `14` → `a = 14`"],
          ["Dòng 3–4", "`switch (14)` → `case 14:`", "Khớp `14`", "In **`First`**, gặp `break` thoát"]
        ]
      },
      distractors: {
        A: "Chọn `Second` nếu đánh giá nhầm `num > 10` thành sai (hoặc ghép sai cặp `? :`) nên lấy `a = 5` → `case 5`.",
        B: "Chọn `Hello ` nếu tính nhầm `a` ra giá trị khác `14`, `5`, `24` nên rơi vào `default`.",
        C: "Chọn `Third` nếu đọc nhầm `40 <= 39` thành đúng (hoặc nhớ máy móc đáp án của câu gốc đề 2024.1 với `num = 20`) nên chọn `a = 24`."
      },
      note: "Khi gặp `?:` lồng nhau, luôn đọc theo cặp dấu ngoặc `(...)` từ ngoài vào trong để không nhầm nhánh `:` nào đi với `?` nào.",
      trap: "Đọc vội điều kiện biên `40 <= 39` hoặc nhớ máy móc đáp án đề cũ (`num = 20` → `Third`).",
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
      summary: "Biểu thức điều kiện `i++ < 5` lấy giá trị **cũ** của `i` để so sánh với `5`, nhưng toán tử `i++` **luôn luôn tăng `i` thêm `1`** sau mỗi lần kiểm tra — kể cả ở **lần kiểm tra cuối cùng khi điều kiện sai**!",
      steps: [
        "**Dòng 1:** Khởi tạo `i = 0`, `c = 0`.",
        "**Dòng 2 – 5 lần lặp đầu:** Khi giá trị cũ của `i` lần lượt là `0, 1, 2, 3, 4`, phép so sánh `< 5` đều **đúng**, sau mỗi lần `i` tăng lên `1, 2, 3, 4, 5` và thân vòng lặp chạy `c++` tổng cộng `5` lần → `i = 5, c = 5`.",
        "**Dòng 2 – Lần kiểm tra thứ 6 (quan trọng!):** Lấy giá trị cũ `i = 5` so sánh `5 < 5` → **sai (`false`)**, đồng thời tác dụng phụ `i++` **vẫn tăng `i` từ `5` lên `6`**. Vì điều kiện sai, thân `c++` không chạy nữa và vòng lặp kết thúc.",
        "**Dòng 3 (In kết quả):** Lúc này `i = 6`, `c = 5`. `cout << i << c;` in liền → **`65`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Từng lần kiểm tra điều kiện while (i++ < 5)",
        headers: ["Lần kiểm tra", "So sánh (giá trị cũ `i`)", "Kết quả so sánh", "`i` sau `i++`", "`c` sau bước"],
        rows: [
          ["Lần 1", "`0 < 5`", "`true`", "`1`", "`1`"],
          ["Lần 2", "`1 < 5`", "`true`", "`2`", "`2`"],
          ["Lần 3", "`2 < 5`", "`true`", "`3`", "`3`"],
          ["Lần 4", "`3 < 5`", "`true`", "`4`", "`4`"],
          ["Lần 5", "`4 < 5`", "`true`", "`5`", "`5`"],
          ["Lần 6", "`5 < 5`", "**`false` (dừng)**", "**`6`** (vẫn tăng!)", "`5` → in **`65`**"]
        ]
      },
      distractors: {
        A: "Chọn `55` vì quên rằng ở lần kiểm tra sai cuối cùng (`5 < 5`), toán tử `i++` vẫn thực hiện tăng `i` lên `6`.",
        B: "Chọn `56` nếu vừa nhầm `c` tăng `6` lần (tưởng `< 5` lặp khi `i = 5`), vừa quên `i` tăng lên `6`.",
        D: "Chọn `66` nếu đếm nhầm số lần thân vòng lặp chạy bằng giá trị cuối của `i` (`6` lần), quên rằng lần thứ 6 điều kiện sai nên `c++` không chạy."
      },
      note: "Nếu đổi thành tiền tố `while (++i < 5) c++;`, các giá trị so sánh là `1, 2, 3, 4` (đúng 4 lần → `c = 4`), lần thứ 5 tăng `i` lên `5` rồi `5 < 5` sai → kết quả là `54`.",
      trap: "Nghĩ vòng lặp dừng khi `i == 5` thì `i` sẽ giữ nguyên `5`, quên tác dụng phụ `i++` vẫn chạy ở lần kiểm tra sai.",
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
      summary: "Vòng lặp `for` cập nhật đồng thời hai biến bằng toán tử phẩy (`i += 3, j -= 2`): mỗi vòng lặp khoảng cách `j - i` giảm đi `3 + 2 = 5`, lặp chừng nào `i < j` (so sánh chặt).",
      steps: [
        "**Dòng 1:** Khởi tạo biến đếm `c = 0`.",
        "**Dòng 2 – Lần lặp 1:** `i = 0, j = 10`. Kiểm tra `0 < 10` (đúng) → chạy `c++` (`c = 1`). Cập nhật: `i = 0 + 3 = 3`, `j = 10 - 2 = 8`.",
        "**Dòng 2 – Lần lặp 2:** `i = 3, j = 8`. Kiểm tra `3 < 8` (đúng) → chạy `c++` (`c = 2`). Cập nhật: `i = 3 + 3 = 6`, `j = 8 - 2 = 6`.",
        "**Dòng 2 – Lần kiểm tra 3:** `i = 6, j = 6`. Kiểm tra `6 < 6` (**sai**) → dừng vòng lặp.",
        "**Dòng 3 (In kết quả):** `cout << c;` in ra **`2`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến từng cặp (i, j) trong vòng for",
        headers: ["Lần kiểm tra", "`i`", "`j`", "Điều kiện `i < j`", "`c` sau vòng"],
        rows: [
          ["Lần 1", "`0`", "`10`", "`0 < 10` (`true`)", "`1`"],
          ["Lần 2", "`3`", "`8`", "`3 < 8` (`true`)", "`2`"],
          ["Lần 3", "`6`", "`6`", "`6 < 6` (`false` → dừng)", "**`2`**"]
        ]
      },
      distractors: {
        A: "Chọn `4` nếu ước lượng nhầm chỉ có một biến dịch chuyển (ví dụ tưởng `i` tăng `3` tới `10` cần `4` bước mà quên `j` cũng đang giảm `2`).",
        B: "Chọn `1` nếu tính nhầm bước cập nhật hoặc dừng sớm ngay sau cặp `(0, 10)`.",
        D: "Chọn `3` nếu đọc nhầm điều kiện `i < j` thành `i <= j`, dẫn đến đếm thêm lần `(6, 6)`."
      },
      note: "Nếu đổi điều kiện thành `i <= j`, lần `(6, 6)` sẽ hợp lệ và vòng lặp chạy `3` lần (`c = 3`).",
      trap: "Nhầm điều kiện so sánh chặt `i < j` thành `i <= j` tại thời điểm `i == j == 6`.",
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
      summary: "Lệnh `continue` chỉ **bỏ qua phần còn lại của lần lặp hiện tại** rồi nhảy sang bước `i++` của vòng kế tiếp; còn lệnh `break` **thoát hẳn vòng lặp ngay lập tức**.",
      steps: [
        "**Dòng 1–2:** Khởi tạo `s = 0`, duyệt `i` từ `1` đến `10`.",
        "**Dòng 3 (`continue`):** Khi `i = 3` và `i = 6`, `i % 3 == 0` đúng → bỏ qua dòng 4–5 (không cộng `3` và `6` vào `s`), nhảy thẳng sang `i++`.",
        "**Dòng 4 (`break`):** Khi `i = 8`, `8 % 3 == 0` sai nên xuống dòng 4; `8 > 7` đúng → gặp `break;` thoát ngay vòng `for` (không cộng `8`, và không bao giờ chạy `i = 9, 10`).",
        "**Dòng 5 (Cộng dồn `s`):** Các giá trị `i` vượt qua cả hai lệnh `if` là `1, 2, 4, 5, 7`. Tổng `s = 1 + 2 + 4 + 5 + 7 = 19`.",
        "**Dòng 7 (In kết quả):** `cout << s;` in ra **`19`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Diễn biến vòng for với continue và break",
        headers: ["`i`", "`i % 3 == 0` (`continue`)", "`i > 7` (`break`)", "Hành động", "`s`"],
        rows: [
          ["`1`", "Sai", "Sai", "`s += 1`", "`1`"],
          ["`2`", "Sai", "Sai", "`s += 2`", "`3`"],
          ["`3`", "**Đúng**", "-", "Bỏ qua (`continue`)", "`3`"],
          ["`4`", "Sai", "Sai", "`s += 4`", "`7`"],
          ["`5`", "Sai", "Sai", "`s += 5`", "`12`"],
          ["`6`", "**Đúng**", "-", "Bỏ qua (`continue`)", "`12`"],
          ["`7`", "Sai", "Sai", "`s += 7`", "`19`"],
          ["`8`", "Sai", "**Đúng**", "Thoát hẳn (`break`)", "**`19`**"]
        ]
      },
      distractors: {
        A: "Chọn `22` nếu cộng sót `i = 3` vào tổng (`19 + 3 = 22`), quên rằng `3 % 3 == 0` bị bỏ qua bởi `continue`.",
        B: "Chọn `27` nếu nhầm `i > 7` thành `i > 8` (hoặc đặt `break` sau `s += i`) nên cộng thêm cả `i = 8` (`19 + 8 = 27`).",
        C: "Chọn `37` nếu quên lệnh `break` ở dòng 4, nên cộng tiếp cả `i = 8` và `i = 10` (`19 + 8 + 10 = 37`, chỉ bỏ bội của 3)."
      },
      note: "Chú ý thứ tự hai lệnh `if`: nếu điều kiện là `if (i > 5) break;` và đặt sau `if (i % 3 == 0) continue;`, thì tại `i = 6` lệnh `continue` chạy trước nên chưa `break` mà phải đợi đến `i = 7` mới `break`!",
      trap: "Nhầm `break` với `continue` hoặc cộng nhầm `i = 8` trước khi dừng.",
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
      summary: "Trong vòng lặp lồng nhau, lệnh `break` **chỉ thoát khỏi vòng lặp trong cùng** chứa nó (ở đây là vòng `j`), còn vòng lặp ngoài `i` vẫn tiếp tục chạy các giá trị kế tiếp bình thường.",
      steps: [
        "**Dòng 1:** Khởi tạo `c = 0`.",
        "**Dòng 2–6 khi `i = 0`:** `j` bắt đầu từ `0`. Với `j = 0` → `c = 1`; với `j = 1` → `c = 2`; với `j = 2` → gặp `break` thoát vòng `j` (bỏ qua `j = 3`).",
        "**Dòng 2–6 khi `i = 1`:** `j` bắt đầu từ `1`. Với `j = 1` → `c = 3`; với `j = 2` → gặp `break` thoát vòng `j`.",
        "**Dòng 2–6 khi `i = 2`:** `j` bắt đầu từ `2`. Ngay lần đầu `j == 2` đúng → gặp `break` ngay lập tức, không tăng `c` (`c` vẫn là `3`).",
        "**Dòng 2–6 khi `i = 3`:** `j` bắt đầu từ `3` (đã vượt qua `2`!). Kiểm tra `3 == 2` sai → chạy `c++` (`c = 4`), rồi `j` lên `4` kết thúc vòng `j`.",
        "**Dòng 7 (In kết quả):** `cout << c;` in ra **`4`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Theo dõi vòng lặp lồng nhau (i ngoài, j trong)",
        headers: ["`i`", "Các giá trị `j` xét", "Gặp `j == 2`?", "Số lần tăng `c`", "`c` tích lũy"],
        rows: [
          ["`0`", "`j = 0, 1`, đến `j = 2` dừng", "Có (`break` vòng `j`)", "`+2`", "`2`"],
          ["`1`", "`j = 1`, đến `j = 2` dừng", "Có (`break` vòng `j`)", "`+1`", "`3`"],
          ["`2`", "`j = 2` dừng ngay", "Có (`break` vòng `j`)", "`+0`", "`3`"],
          ["`3`", "`j = 3` (không chạm `2`)", "Không", "`+1`", "**`4`**"]
        ]
      },
      distractors: {
        A: "Chọn `10` nếu bỏ qua hoàn toàn lệnh `if (j == 2) break;` (tổng số cặp `0 <= i <= j < 4` là `4 + 3 + 2 + 1 = 10`).",
        C: "Chọn `3` nếu lầm tưởng `break` ở `i = 2, j = 2` thoát luôn vòng ngoài `i` (hoặc quên rằng khi `i = 3`, `j` bắt đầu từ `3` nên không gặp `j == 2`).",
        D: "Chọn `6` nếu quên dòng 3 khởi tạo `j = i` (nhầm thành `j = 0` nên tính sai số lần lặp của từng vòng `i`)."
      },
      note: "Điểm rất hay ở vòng `i = 3`: nhiều bạn thấy `i = 2` bị `break` nên bỏ qua luôn `i = 3`, quên rằng khi `i = 3` thì `j = 3` không hề thỏa `j == 2` nên vẫn cộng thêm `1` lần nữa!",
      trap: "Tưởng `break` thoát luôn cả vòng lặp ngoài `i`, hoặc quên vòng cuối `i = 3` có `j = 3 != 2` vẫn tăng `c`.",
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
      summary: "Vòng lặp `for` có **thân rỗng** (dấu `;` ngay cuối dòng 2) và toàn bộ công việc nằm ở phần cập nhật `i++, a /= 3`: mỗi bước tăng `i` thêm `1` và **chia lấy phần nguyên** `a` cho `3` cho tới khi điều kiện `a > 1` sai.",
      steps: [
        "**Dòng 1:** Khởi tạo `a = 100`, khai báo `i` (chưa gán).",
        "**Dòng 2 – Bắt đầu vòng `for`:** Đặt `i = 0`. Kiểm tra `100 > 1` (đúng) → thân rỗng → cập nhật `i = 1, a = 100 / 3 = 33`.",
        "**Dòng 2 – Các lần lặp tiếp theo:** `33 > 1` (đúng) → `i = 2, a = 33 / 3 = 11`; `11 > 1` (đúng) → `i = 3, a = 11 / 3 = 3`; `3 > 1` (đúng) → `i = 4, a = 3 / 3 = 1`.",
        "**Dòng 2 – Điều kiện dừng:** Kiểm tra `1 > 1` (**sai**) → thoát ngay vòng lặp với `i = 4, a = 1`.",
        "**Dòng 3 (In kết quả):** `cout << i << \" \" << a;` in ra **`4 1`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến giá trị i và a qua từng lần lặp",
        headers: ["Lần kiểm tra", "Giá trị `a`", "Điều kiện `a > 1`", "Cập nhật `i++, a /= 3`"],
        rows: [
          ["Lần 1", "`100`", "`100 > 1` (`true`)", "`i = 1, a = 33`"],
          ["Lần 2", "`33`", "`33 > 1` (`true`)", "`i = 2, a = 11`"],
          ["Lần 3", "`11`", "`11 > 1` (`true`)", "`i = 3, a = 3`"],
          ["Lần 4", "`3`", "`3 > 1` (`true`)", "`i = 4, a = 1`"],
          ["Lần 5", "`1`", "`1 > 1` (`false` → dừng)", "Giữ **`i = 4, a = 1`**"]
        ]
      },
      distractors: {
        A: "Chọn `5 0` nếu đọc nhầm điều kiện `a > 1` thành `a > 0` (hoặc `a >= 1`), dẫn đến chạy thừa 1 lần chia `1 / 3 = 0` và `i = 5`.",
        B: "Chọn `4 3` nếu đếm đúng `i = 4` nhưng quên rằng ở bước cuối cùng `a /= 3` cũng chạy đồng thời với `i++`, biến `3` thành `1`.",
        D: "Chọn `3 3` nếu dừng sớm khi `a = 3`, quên rằng `3 > 1` vẫn đúng nên vòng lặp chạy thêm lần thứ 4."
      },
      note: "Đây thực chất là cách đếm số lần chia nguyên liên tiếp (xấp xỉ `⌊log₃(100)⌋ = 4`, vì `3⁴ = 81 <= 100 < 243 = 3⁵`).",
      trap: "Nhầm điều kiện biên `a > 1` với `a > 0` hoặc lệch nhịp giữa biến đếm `i` và biến chia `a`.",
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
      summary: "Trong chuẩn số thực nhị phân **IEEE-754**, các số có mẫu số không phải lũy thừa của `2` (như `0.1 = 1/10`, `0.2 = 1/5`, `0.3 = 3/10`) đều là **số nhị phân vô hạn tuần hoàn** nên phải làm tròn và mang sai số nhỏ; ngược lại, các số là tổng hữu hạn lũy thừa của `2` (như `0.5 = 2⁻¹`, `0.25 = 2⁻²`, `0.75 = 2⁻¹ + 2⁻²`) được biểu diễn **chính xác tuyệt đối**.",
      steps: [
        "**Dòng 1–2:** `f = 0.1f` lưu `0.1` với độ chính xác `float` (`24` bit định trị ≈ `0.10000000149...`), còn `d = 0.1` lưu `0.1` với độ chính xác `double` (`53` bit định trị ≈ `0.1000000000000000055...`).",
        "**Dòng 3 – Phép so sánh 1 `(f == d)`:** `f` được nâng lên `double` rồi so sánh với `d`. Vì sai số làm tròn của `float` và `double` khác nhau → kết quả là `false` (in **`0`**).",
        "**Dòng 3 – Phép so sánh 2 `(0.1 + 0.2 == 0.3)`:** Cả ba đều là `double`, nhưng tổng các sai số làm tròn của `0.1` và `0.2` tạo ra `0.3000000000000000444...`, khác với biểu diễn của `0.3` (`0.2999999999999999888...`) → kết quả là `false` (in **`0`**).",
        "**Dòng 3 – Phép so sánh 3 `(0.5 + 0.25 == 0.75)`:** Trong hệ nhị phân, `0.5 = (0.1)₂`, `0.25 = (0.01)₂`, và `0.75 = (0.11)₂` đều hữu hạn, không có bất kỳ sai số làm tròn nào → kết quả là `true` (in **`1`**).",
        "**Tổng hợp kết quả:** `cout` in liền ba giá trị `bool` → **`001`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Phân tích biểu diễn nhị phân IEEE-754 của từng biểu thức",
        headers: ["Biểu thức", "Biểu diễn nhị phân", "Có sai số làm tròn?", "Giá trị in"],
        rows: [
          ["`f == d` (`0.1f == 0.1`)", "`0.1 = (0.0001100110011...)₂`", "Có — `float` (24 bit) ≠ `double` (53 bit)", "`0` (`false`)"],
          ["`0.1 + 0.2 == 0.3`", "Vô hạn tuần hoàn", "Có — tổng `≈ 0.30000000000000004 ≠ 0.3`", "`0` (`false`)"],
          ["`0.5 + 0.25 == 0.75`", "`(0.1)₂ + (0.01)₂ == (0.11)₂`", "**Không** (chính xác tuyệt đối)", "`1` → **`001`**"]
        ]
      },
      distractors: {
        B: "Chọn `000` nếu máy móc cho rằng mọi phép `==` với số thực đều sai, quên rằng `0.5`, `0.25`, `0.75` biểu diễn chính xác trong hệ nhị phân.",
        C: "Chọn `011` nếu nhận ra `float` khác `double`, nhưng lại tưởng `0.1 + 0.2 == 0.3` đúng vì cả ba cùng kiểu `double`.",
        D: "Chọn `111` nếu áp dụng toán học thập phân thông thường mà bỏ qua sai số biểu diễn IEEE-754."
      },
      note: "Trong thực tế lập trình C/C++, không bao giờ so sánh số thực trực tiếp bằng `a == b`; hãy kiểm tra khoảng sai số `fabs(a - b) < 1e-9`.",
      trap: "Áp dụng toán học thập phân thông thường cho phép so sánh `==` của số thực dấu phẩy động.",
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
      summary: "Mỗi kiểu nguyên có **vùng giá trị hữu hạn**: `unsigned char` (8-bit không dấu) nằm trong `[0, 255]` và quay vòng theo **modulo `256`**; `short` (16-bit có dấu bù 2) nằm trong `[-32768, 32767]`, khi vượt quá `32767` sẽ tràn sang `-32768`.",
      steps: [
        "**Dòng 1–2 (`unsigned char c`):** `c` có kích thước 8 bit (chứa tối đa `2⁸ - 1 = 255`). Khi tính `c += 10`: `250 + 10 = 260`, lấy modulo `256` → `260 % 256 = 4`. Vậy `c = 4`.",
        "**Dòng 3–4 (`short s`):** `s = 32767` là giá trị dương lớn nhất của `short` 16-bit (`2¹⁵ - 1`, biểu diễn nhị phân `0111 1111 1111 1111` = `0x7FFF`).",
        "**Dòng 4 (`s++`):** Phép cộng `s + 1` được nâng lên `int` thành `32768` (`0x8000`), rồi ép lại về `short` 16-bit bù 2 → bit dấu bật thành `1` (`1000 0000 0000 0000`), biểu diễn giá trị **`-32768`**.",
        "**Dòng 5 (In kết quả):** Ép `(int)c` để in số `4` (tránh in ký tự ASCII mã 4), tiếp theo là dấu cách và `s = -32768` → **`4 -32768`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Tràn số theo kích thước bit của unsigned char và short",
        headers: ["Biến", "Kiểu & miền giá trị", "Phép tính", "Giá trị toán học", "Giá trị lưu sau tràn"],
        rows: [
          ["`c`", "`unsigned char` (8 bit: `0..255`)", "`250 + 10`", "`260`", "`260 % 256 = 4`"],
          ["`s`", "`short` (16 bit: `-32768..32767`)", "`32767 + 1`", "`32768` (`0x8000`)", "**`-32768`** (bù 2)"]
        ]
      },
      distractors: {
        B: "Chọn `260 32768` nếu quên giới hạn 8-bit của `unsigned char` và 16-bit của `short`, tính như biến `int` thông thường.",
        C: "Chọn `260 -32768` nếu nhớ tràn số `short` 16-bit nhưng quên `unsigned char` chỉ chứa tối đa `255` (tưởng ép `(int)c` giữ được `260`).",
        D: "Chọn `4 32768` nếu nhớ quy tắc mod `256` của `unsigned char`, nhưng quên `short` có dấu không biểu diễn được `+32768`."
      },
      note: "Lưu ý nhỏ về chuẩn C++: tràn số `unsigned` được định nghĩa rõ (modulo `2ⁿ`), còn với `short s`, vì `s` nhỏ hơn `int` nên `s + 1` được nâng kiểu lên `int` (`32768`, không tràn `int`) trước khi chuyển về `short` (implementation-defined, và trên mọi máy bù 2 đều ra `-32768`).",
      trap: "Quên giá trị lớn nhất của `unsigned char` là `255` và của `short` 16-bit là `32767`.",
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
      summary: "Toán tử `sizeof` được đánh giá tại **thời điểm biên dịch (compile-time)** dựa trên **kiểu dữ liệu** của toán hạng, nên **biểu thức bên trong `sizeof(...)` hoàn toàn KHÔNG được thực thi**! Ngoài ra, trong **C++** hằng ký tự `'a'` có kiểu `char` (`1` byte), khác với ngôn ngữ C (`int`, `4` byte).",
      steps: [
        "**Dòng 1:** Khởi tạo `i = 5` (kiểu `int`, kích thước `4` byte).",
        "**Dòng 2 – `sizeof(i++)` và `i`:** Trình biên dịch chỉ xem kiểu của `i++` là `int` → `sizeof(i++) = 4`. Phép tăng `i++` **không bao giờ chạy**, nên `i` vẫn giữ nguyên là **`5`**!",
        "**Dòng 3 – `sizeof('a')`:** Trong **C++**, `'a'` có kiểu `char` → kích thước là **`1`** byte.",
        "**Dòng 3 – `sizeof(3.0f)` và `sizeof(3.0)`:** Hậu tố `f` xác định `3.0f` có kiểu `float` (**`4`** byte); còn hằng số thực mặc định không hậu tố `3.0` có kiểu `double` (**`8`** byte).",
        "**Tổng hợp kết quả:** Chú ý vị trí dấu cách: `4`, dấu cách, `5`, dấu cách, rồi in liền `1`, `4`, `8` → **`4 5 148`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Phân tích từng biểu thức sizeof trong dòng 2–3",
        headers: ["Biểu thức", "Kiểu dữ liệu (C++)", "Có thực thi runtime?", "Giá trị in ra"],
        rows: [
          ["`sizeof(i++)`", "`int`", "**Không** (`i` vẫn là `5`!)", "`4`"],
          ["`i`", "`int`", "Đọc giá trị `i`", "`5`"],
          ["`sizeof('a')`", "`char` (C++ ≠ C)", "Không", "`1`"],
          ["`sizeof(3.0f)`", "`float`", "Không", "`4`"],
          ["`sizeof(3.0)`", "`double`", "Không", "`8` → **`4 5 148`**"]
        ]
      },
      distractors: {
        A: "Chọn `4 6 148` nếu dính bẫy `sizeof(i++)`, tưởng phép `i++` vẫn thực thi và tăng `i` lên `6`.",
        B: "Chọn `4 6 444` nếu vừa tưởng `i++` chạy (`i = 6`), vừa nhớ nhầm `sizeof('a') = 4` (của C) và nhầm `3.0` có kích thước `4` byte như `float`.",
        D: "Chọn `4 5 448` nếu hiểu đúng `i++` không chạy, nhưng nhầm quy tắc của **ngôn ngữ C** (nơi `'a'` có kiểu `int` → `sizeof('a') = 4`) sang C++."
      },
      note: "Bảng so sánh cần thuộc lòng cho đề thi: `sizeof('a')` bằng **`1`** trong C++ nhưng bằng **`4`** trong C; `3.0f` là `float` (`4` byte) còn `3.0` là `double` (`8` byte).",
      trap: "Tưởng `i++` được thực thi bên trong `sizeof(...)` (ra `6`) hoặc nhớ nhầm `sizeof('a') = 4` của ngôn ngữ C.",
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
      summary: "Hàm trả về **tham chiếu (`int &`)** tới một **biến `static` cục bộ** (chỉ khởi tạo `1` lần duy nhất và tồn tại suốt chương trình) cho phép lời gọi hàm `counter()` đóng vai trò **lvalue** — có thể đứng bên trái các toán tử gán/tăng để sửa trực tiếp biến `c`.",
      steps: [
        "**Dòng 1:** Định nghĩa hàm `counter()` có biến `static int c = 0;` (chỉ gán `0` ở lần gọi đầu tiên) và trả về tham chiếu trực tiếp tới chính ô nhớ của `c`.",
        "**Dòng 3 (`counter() += 5;`):** Lần gọi đầu khởi tạo `c = 0`, trả về tham chiếu tới `c`. Phép `+= 5` cộng trực tiếp vào `c` → `c = 0 + 5 = 5`.",
        "**Dòng 4 (`counter()++;`):** Lần gọi hai không khởi tạo lại `c`, trả về tham chiếu tới `c` (đang là `5`). Toán tử `++` tăng trực tiếp `c` lên `6`.",
        "**Dòng 5 (`cout << counter();`):** Lần gọi ba trả về tham chiếu tới `c` (đang là `6`) → in ra **`6`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Diễn biến biến static c qua các lời gọi counter()",
        headers: ["Dòng", "Câu lệnh", "`static int c = 0;` chạy?", "`c` sau lệnh"],
        rows: [
          ["Dòng 3", "`counter() += 5;`", "Có (lần gọi đầu: `c = 0`)", "`5`"],
          ["Dòng 4", "`counter()++;`", "Không (giữ `c = 5`)", "`6`"],
          ["Dòng 5", "`cout << counter();`", "Không (đọc `c = 6`)", "In **`6`**"]
        ]
      },
      distractors: {
        A: "Chọn `1` nếu tưởng `c` bị reset về `0` ở dòng 4 rồi tăng `++` lên `1` (quên đặc tính giữ giá trị của biến `static`).",
        C: "Chọn `0` nếu tưởng `static int c = 0;` đặt lại `c = 0` ở mọi lần gọi hàm, nên dòng 5 luôn in `0`.",
        D: "Chọn `5` nếu tính đúng `counter() += 5` (`c = 5`), nhưng thấy hậu tố `counter()++` ở dòng 4 trả về giá trị cũ `5` mà quên `c` đã được tăng lên `6`."
      },
      note: "Tuyệt đối **không** được trả về tham chiếu tới biến cục bộ thường (không có `static`), vì biến đó bị hủy khi hàm kết thúc sẽ gây **tham chiếu treo (dangling reference)** và hành vi không xác định (UB).",
      trap: "Nhầm biến `static` bị khởi tạo lại về `0` mỗi lần gọi hàm, hoặc không biết lời gọi hàm trả về tham chiếu có thể đứng bên trái `+=` và `++`.",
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
      summary: "Trong **C++**, nếu cả hai nhánh của toán tử điều kiện `?:` đều là **lvalue** cùng kiểu (như hai biến `a` và `b`), thì kết quả của biểu thức `?:` cũng là một **lvalue** — tức tham chiếu trực tiếp tới biến được chọn nên có thể đứng ở vế trái phép gán `=`!",
      steps: [
        "**Dòng 1:** Khởi tạo `a = 1`, `b = 2`.",
        "**Dòng 2:** Kiểm tra điều kiện `a > b` tức `1 > 2` → **sai (`false`)**. Do đó biểu thức `(a > b ? a : b)` trả về chính biến `b` (lvalue).",
        "**Dòng 2 (Phép gán):** Thực hiện `b = 10;`. Lúc này `a` giữ nguyên là `1`, còn `b` đổi thành `10`.",
        "**Dòng 3 (In kết quả):** `cout << a << b;` in liền `1` và `10` (không dấu cách) → **`110`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Thực thi phép gán qua toán tử ?: trong C++",
        headers: ["Dòng", "Thao tác", "`a`", "`b`", "Ghi chú"],
        rows: [
          ["Dòng 1", "`int a = 1, b = 2;`", "`1`", "`2`", "Khởi tạo"],
          ["Dòng 2", "`1 > 2` (`false`) → chọn biến `b`", "`1`", "`2`", "Kết quả `?:` là lvalue `b`"],
          ["Dòng 2", "`b = 10;`", "`1`", "`10`", "Gán trực tiếp vào `b`"],
          ["Dòng 3", "`cout << a << b;`", "`1`", "`10`", "In liền **`110`**"]
        ]
      },
      distractors: {
        A: "Chọn `102` nếu kiểm tra nhầm `1 > 2` thành đúng (hoặc chọn nhầm nhánh đầu `a`) nên gán `a = 10` và giữ `b = 2`.",
        B: "Chọn `12` nếu tưởng `(a > b ? a : b)` chỉ trả về bản sao tạm thời nên phép `= 10` không ảnh hưởng tới `a` và `b`.",
        D: "Chọn `Lỗi biên dịch` nếu áp dụng nhầm quy tắc của **ngôn ngữ C thuần** — trong C, kết quả `?:` luôn là rvalue nên `(a > b ? a : b) = 10;` báo lỗi, nhưng đề ghi rõ là **(C++)**."
      },
      note: "Điểm khác biệt quan trọng giữa C và C++: trong C viết `*(a > b ? &a : &b) = 10;`, còn trong C++ được viết gọn `(a > b ? a : b) = 10;` (nếu một nhánh là hằng số như `(a > b ? a : 5) = 10;` thì cả C++ cũng báo lỗi biên dịch vì `5` là rvalue).",
      trap: "Nhầm quy tắc C thuần với C++ và vội chọn \"Lỗi biên dịch\".",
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
      summary: "Trong C++, biểu thức **tham số mặc định (default argument)** được **đánh giá lại tại mỗi lần gọi hàm mà thiếu đối số**, và hoàn toàn **không được chạy** khi người gọi đã truyền đối số tường minh.",
      steps: [
        "**Dòng 1–2:** Hàm `next()` dùng biến `static int n = 0;`, mỗi lần được gọi sẽ tăng `n` lên `1` rồi trả về (`1, 2, 3, ...`). Hàm `f(int a = next())` sẽ gọi `next()` chỉ khi bị gọi dạng `f()`.",
        "**Dòng 3 – Lời gọi 1 `f()`:** Thiếu đối số → gọi `next()` (`n` tăng `0 → 1`, trả `1`) → `f(1)` in **`1`**.",
        "**Dòng 3 – Lời gọi 2 `f()`:** Thiếu đối số → gọi lại `next()` (`n` tăng `1 → 2`, trả `2`) → `f(2)` in **`2`**.",
        "**Dòng 3 – Lời gọi 3 `f(10)`:** Đã truyền đối số `10` → **KHÔNG gọi `next()`** (`n` giữ nguyên `2`) → in **`10`**.",
        "**Dòng 3 – Lời gọi 4 `f()`:** Thiếu đối số → gọi `next()` (`n` tăng `2 → 3`, trả `3`) → `f(3)` in **`3`**.",
        "**Tổng hợp kết quả:** In liền các số không có dấu cách → **`12103`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Theo dõi lời gọi next() và giá trị static n",
        headers: ["Lời gọi", "Có gọi `next()`?", "`n` sau lệnh", "Giá trị `a` in ra", "Chuỗi tích lũy"],
        rows: [
          ["`f()` (lần 1)", "**Có** (`++n`)", "`1`", "`1`", "`1`"],
          ["`f()` (lần 2)", "**Có** (`++n`)", "`2`", "`2`", "`12`"],
          ["`f(10)` (lần 3)", "**Không** (đã có đối số)", "`2` (không đổi)", "`10`", "`1210`"],
          ["`f()` (lần 4)", "**Có** (`++n`)", "`3`", "`3`", "**`12103`**"]
        ]
      },
      distractors: {
        B: "Chọn `12104` nếu tưởng ở lời gọi `f(10)`, hàm `next()` vẫn bị gọi ngầm rồi bỏ giá trị trả về (khiến `n` tăng lên `3` ở lần 3 và thành `4` ở lần 4).",
        C: "Chọn `11101` nếu nhầm sang cơ chế như Python (đánh giá tham số mặc định đúng 1 lần lúc định nghĩa hàm), nên tưởng mọi lần `f()` đều nhận `1`.",
        D: "Chọn `11111` nếu vừa nghĩ `next()` không tăng `n`, vừa đọc nhầm lời gọi `f(10)`."
      },
      note: "Chú ý sự khác biệt giữa C++ và Python: trong Python giá trị mặc định tính 1 lần lúc định nghĩa hàm, còn trong C++ trình biên dịch chèn thẳng lời gọi `next()` vào từng điểm gọi `f()` nên mỗi lần gọi `f()` là một lần chạy `next()` mới.",
      trap: "Nghĩ `next()` chỉ chạy 1 lần (ra `11101`) hoặc vẫn chạy ngay cả khi đã truyền đối số `f(10)` (ra `12104`).",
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
      summary: "Hàm `sw(int &a, int &b)` hoán đổi trực tiếp hai phần tử trong mảng nhờ **truyền tham chiếu**; vòng `for` hoán đổi lần lượt các cặp kề nhau `(0,1)`, `(1,2)`, `(2,3)` sẽ đẩy phần tử đầu tiên (`1`) trôi dần về cuối mảng — tức **xoay trái mảng đi 1 vị trí**.",
      steps: [
        "**Dòng 3:** Khởi tạo mảng `a = {1, 2, 3, 4}` (chỉ số `0, 1, 2, 3`).",
        "**Dòng 4 (`i = 0`):** Gọi `sw(a[0], a[1])` — hoán đổi `1` và `2` → mảng thành `{2, 1, 3, 4}`.",
        "**Dòng 4 (`i = 1`):** Gọi `sw(a[1], a[2])` — hoán đổi `1` (đang ở `a[1]`) và `3` → mảng thành `{2, 3, 1, 4}`.",
        "**Dòng 4 (`i = 2`):** Gọi `sw(a[2], a[3])` — hoán đổi `1` (đang ở `a[2]`) và `4` → mảng thành `{2, 3, 4, 1}`.",
        "**Dòng 5 (In kết quả):** Vòng `for (int x : a)` duyệt từng phần tử in liền → **`2341`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Trạng thái mảng a sau mỗi bước hoán đổi",
        headers: ["Bước", "Lệnh gọi", "Hai phần tử đổi chỗ", "Mảng `a` sau bước"],
        rows: [
          ["Ban đầu", "`int a[] = {1, 2, 3, 4};`", "-", "`{1, 2, 3, 4}`"],
          ["`i = 0`", "`sw(a[0], a[1])`", "`1 ↔ 2`", "`{2, 1, 3, 4}`"],
          ["`i = 1`", "`sw(a[1], a[2])`", "`1 ↔ 3`", "`{2, 3, 1, 4}`"],
          ["`i = 2`", "`sw(a[2], a[3])`", "`1 ↔ 4`", "`{2, 3, 4, 1}` → **`2341`**"]
        ]
      },
      distractors: {
        B: "Chọn `2143` nếu nhầm bước nhảy `i++` thành `i += 2`, tưởng chỉ đổi hai cặp rời `(a[0], a[1])` và `(a[2], a[3])`.",
        C: "Chọn `4321` nếu nhầm vòng lặp này với thuật toán đảo ngược mảng (`sw(a[i], a[n - 1 - i])`).",
        D: "Chọn `4123` nếu nhầm hướng dịch chuyển thành xoay **phải** 1 vị trí (chỉ xảy ra nếu duyệt ngược từ cuối `i = 3` về `1`)."
      },
      note: "Nếu bỏ dấu `&` thành `void sw(int a, int b)`, hai tham số được truyền tham trị nên mảng `a` không đổi chút nào và kết quả sẽ là `1234`.",
      trap: "Tưởng vòng lặp đổi từng cặp kề nhau rời rạc (`2143`) hoặc đảo ngược cả mảng (`4321`).",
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
      summary: "Trong C/C++, **thụt lề (indentation) không có ý nghĩa cú pháp**! Theo quy tắc **else treo (dangling else)**, mỗi từ khóa `else` luôn gắn với lệnh `if` **gần nhất** ở phía trên chưa có `else`.",
      steps: [
        "**Dòng 1:** Khởi tạo `a = 2`, `b = 0`.",
        "**Dòng 2–5 (Phân tích cấu trúc thật):** Dù `else` ở dòng 4 được viết thụt thẳng hàng với `if (a > 3)`, trình biên dịch vẫn ghép `else` đó với `if (b > 0)` ở dòng 3! Cấu trúc thật sự của đoạn mã là:\n`if (a > 3) { if (b > 0) cout << \"X\"; else cout << \"Y\"; }`",
        "**Dòng 2 (Đánh giá `a > 3`):** `2 > 3` là **sai (`false`)** → toàn bộ thân của `if (a > 3)` (bao gồm cả `if (b > 0)` lẫn nhánh `else cout << \"Y\";`) đều bị **bỏ qua hoàn toàn**.",
        "**Dòng 6 (In kết quả):** Chạy lệnh duy nhất ngoài khối `if`: `cout << \"!\";` → màn hình chỉ in **`!`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "So sánh cấu trúc tưởng nhầm vs cấu trúc trình biên dịch hiểu",
        headers: ["Dòng", "Câu lệnh", "Thuộc về nhánh nào?", "Có chạy với `a=2, b=0`?"],
        rows: [
          ["Dòng 2", "`if (a > 3)`", "`if` ngoài (`2 > 3` là `false`)", "Kiểm tra → `false`"],
          ["Dòng 3", "`if (b > 0) cout << \"X\";`", "Nằm TRONG `if (a > 3)`", "**Không chạy**"],
          ["Dòng 4–5", "`else cout << \"Y\";`", "Gắn với `if (b > 0)` (cũng trong `if` ngoài)", "**Không chạy**"],
          ["Dòng 6", "`cout << \"!\";`", "Ngoài mọi `if`", "**Có** → in **`!`**"]
        ]
      },
      distractors: {
        A: "Chọn `Y!` nếu bị đánh lừa bởi cách thụt lề, tưởng `else` ở dòng 4 ghép với `if (a > 3)` ở dòng 2.",
        B: "Chọn `XY!` nếu hiểu sai cấu trúc `if-else`, tưởng cả nhánh `if` lẫn `else` đều chạy.",
        D: "Chọn `X!` nếu đánh giá sai điều kiện `2 > 3` và `0 > 0` thành đúng."
      },
      note: "Nếu thực sự muốn `else` đi với `if (a > 3)`, bắt buộc phải bọc cặp ngoặc nhọn: `if (a > 3) { if (b > 0) cout << \"X\"; } else cout << \"Y\";` — khi đó kết quả mới là `Y!`.",
      trap: "Tin vào thụt lề (indentation) và tưởng `else` đi với `if (a > 3)` thay vì `if (b > 0)` gần nhất.",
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
      summary: "Biểu thức toán tử điều kiện `?:` chỉ có **một kiểu dữ liệu kết quả duy nhất** được xác định lúc biên dịch — chính là **kiểu chung lớn hơn** giữa hai nhánh (dù chỉ một nhánh chạy lúc thực thi).",
      steps: [
        "**Biểu thức 1 `(true ? 1 : 2.5)`:** Nhánh 1 có kiểu `int` (`1`), nhánh 2 có kiểu `double` (`2.5`) → kiểu chung là **`double`**. Vì điều kiện là `true`, kết quả là `1` được chuyển sang `double` thành `1.0`. Khi in bằng `cout` ở định dạng mặc định (không dùng `fixed`/`showpoint`), số `1.0` được in gọn là **`1`**.",
        "**Biểu thức 2 `(false ? 'A' : 66)`:** Nhánh 1 có kiểu `char` (`'A'`), nhánh 2 có kiểu `int` (`66`) → theo quy tắc chuyển kiểu số học thông thường, kiểu chung là **`int`** (không phải `char`!).",
        "**Đánh giá nhánh chọn của biểu thức 2:** Vì điều kiện là `false`, giá trị lấy ra là `66` mang kiểu **`int`** → `cout` in ra con số **`66`** (chứ không phải ký tự `'B'`).",
        "**Tổng hợp kết quả:** Ghép với dấu cách ở giữa → **`1 66`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Xác định kiểu chung của hai biểu thức ?:",
        headers: ["Biểu thức", "Kiểu nhánh 1 / nhánh 2", "Kiểu chung của `?:`", "Giá trị chọn", "`cout` in ra"],
        rows: [
          ["`(true ? 1 : 2.5)`", "`int` / `double`", "`double`", "`1.0`", "`1` (bỏ `.0` mặc định)"],
          ["`(false ? 'A' : 66)`", "`char` / `int`", "`int`", "`66` (kiểu `int`)", "`66` → **`1 66`**"]
        ]
      },
      distractors: {
        A: "Chọn `1.0 B` nếu mắc hai lỗi: tưởng `cout` mặc định in `double 1.0` có `.0`, và tưởng biểu thức thứ hai có kiểu `char` nên in mã ASCII `66` thành `'B'`.",
        B: "Chọn `1 B` nếu dính bẫy kiểu của `?:` — thấy `'A'` đứng trước nên tưởng kết quả có kiểu `char` và in `66` thành ký tự `'B'`.",
        D: "Chọn `1 A` nếu chọn ngược nhánh của điều kiện `false` (lấy nhánh `'A'` thay vì nhánh `66`)."
      },
      note: "Thú vị hơn nữa: ngay cả `(true ? 'A' : 66)` cũng sẽ in ra **`65`** (không phải `'A'`!), vì kiểu chung của cả biểu thức `?:` đã bị nâng lên `int` ngay lúc biên dịch!",
      trap: "Nghĩ nhánh `'A'` làm kết quả của `(false ? 'A' : 66)` có kiểu `char` nên in ký tự `'B'`.",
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
      summary: "Các toán tử `%`, `*`, `/` có **cùng độ ưu tiên** và kết hợp **từ trái sang phải** (cao hơn `+`, `-`); dấu trừ một ngôi `-b` có độ ưu tiên rất cao nên `- -b` nghĩa là `- (-b) = +b`; còn phép chia lấy dư `%` trong C/C++ luôn **giữ dấu của số bị chia (toán hạng trái)**.",
      steps: [
        "**Dòng 1:** Khởi tạo `a = 10`, `b = 3`.",
        "**Dòng 2 – Biểu thức 1 (`a % b * 2 + a / b - -b`):** Tách theo độ ưu tiên thành `(a % b) * 2 + (a / b) - (-b)`:",
        "**Tính từng số hạng của biểu thức 1:** `(10 % 3) * 2 = 1 * 2 = 2`; `10 / 3 = 3` (chia nguyên); `- (-b) = - (-3) = +3`. Cộng lại: `2 + 3 + 3 = 8`.",
        "**Dòng 2 – Biểu thức 2 (`-a % b`):** Phép toán `-10 % 3`. Trong C/C++ (từ C++11 trở đi), thương cắt phần thập phân hướng về `0`: `-10 / 3 = -3`, nên số dư là `-10 - (-3) * 3 = -1` (cùng dấu với số bị chia `-10`).",
        "**Tổng hợp kết quả:** In hai giá trị cách nhau dấu cách → **`8 -1`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Phân rã từng phép toán theo thứ tự ưu tiên",
        headers: ["Thành phần", "Thay số (`a=10, b=3`)", "Kết quả trung gian", "Ghi chú"],
        rows: [
          ["`a % b * 2`", "`(10 % 3) * 2 = 1 * 2`", "`2`", "`%` và `*` tính trái → phải"],
          ["`a / b`", "`10 / 3`", "`3`", "Chia nguyên"],
          ["`- -b`", "`- (-3)`", "`+3`", "Phép trừ với số đối `-b`"],
          ["Biểu thức 1", "`2 + 3 + 3`", "**`8`**", "Tổng biểu thức trái"],
          ["`-a % b`", "`-10 % 3`", "**`-1`**", "Dư cùng dấu số bị chia → **`8 -1`**"]
        ]
      },
      distractors: {
        B: "Chọn `8 1` nếu quên dấu của phép `%` với số âm, tưởng số dư luôn lấy trị tuyệt đối `1`.",
        C: "Chọn `-2 -1` nếu tính sai dấu trừ `- -b` hoặc nhóm sai thứ tự ưu tiên các phép `+`, `-`, `*`, `%` ở biểu thức đầu tiên.",
        D: "Chọn `8 2` nếu áp dụng quy tắc chia dư toán học / Python (`-10 = (-4) * 3 + 2`), khác với quy tắc cắt về `0` của C/C++."
      },
      note: "Công thức bất biến trong C/C++ (chuẩn C99/C++11): `(a / b) * b + (a % b) == a`, với `a / b` cắt về `0` → vì `-10 / 3 == -3` nên bắt buộc `-10 % 3 == -1`.",
      trap: "Nhầm `-10 % 3` thành `2` (theo Python/toán học) hoặc `1`, và nhầm `- -b` là phép `--b` (chú ý có dấu cách giữa hai dấu trừ!).",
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
      summary: "Biến `unsigned char c` (8 bit) chỉ có thể chứa các giá trị từ **`0` đến `255`**. Khi `c` đạt `255` rồi thực hiện `c++`, giá trị bị **tràn quay vòng về `0`** (không bao giờ đạt `256`), khiến điều kiện `c < 256` **luôn luôn đúng** → **lặp vô hạn**.",
      steps: [
        "**Dòng 1 – Khởi tạo:** `unsigned char c = 250;` hợp lệ (nằm trong `[0, 255]`).",
        "**Dòng 1–2 – Các lần lặp `250..255`:** Chương trình in lần lượt `250 251 252 253 254 255 `. Khi so sánh `c < 256`, `c` được nâng tạm lên `int`, luôn `<= 255 < 256`.",
        "**Dòng 1 – Tại thời điểm `c = 255`:** Sau khi in `255`, lệnh `c++` tăng `255` thêm `1` → tràn kiểu 8-bit không dấu quay vòng về `(255 + 1) % 256 = 0`!",
        "**Dòng 1 – Vòng lặp kế tiếp:** Kiểm tra `0 < 256` vẫn **đúng (`true`)** → chương trình in tiếp `0 1 2 ... 255`, rồi lại quay về `0` mãi mãi không bao giờ dừng → khớp với đáp án **D**."
      ],
      trace: {
        title: "Hiện tượng tràn quay vòng (wrap-around) của unsigned char",
        headers: ["Bước", "Giá trị `c`", "Kiểm tra `c < 256`", "In ra", "`c` sau `c++`"],
        rows: [
          ["Bước 1..5", "`250 .. 254`", "`true`", "`250 .. 254`", "`251 .. 255`"],
          ["Bước 6", "`255`", "`255 < 256` (`true`)", "`255`", "**`0`** (tràn mod 256!)"],
          ["Bước 7", "`0`", "`0 < 256` (`true`)", "`0`", "`1`"],
          ["Tiếp diễn", "`0 .. 255` lặp lại", "**Luôn `true`**", "In mãi không dừng", "**Lặp vô hạn**"]
        ]
      },
      distractors: {
        A: "Chọn `Lỗi biên dịch` nếu tưởng so sánh `unsigned char` với `256` là sai cú pháp — thực tế C++ tự nâng kiểu `c` lên `int` để so sánh nên biên dịch hoàn toàn bình thường (chỉ có thể có warning).",
        B: "Chọn `Không in gì` nếu nhầm `unsigned char` với `signed char` (tối đa `127`) hoặc tưởng `250 < 256` sai ngay từ đầu.",
        C: "Chọn `In 250 ... 255 rồi dừng` nếu quên rằng `unsigned char` không bao giờ lưu được giá trị `256` để làm điều kiện `c < 256` trở thành `false`."
      },
      note: "Để vòng lặp dừng đúng sau khi in `255`, chỉ cần đổi kiểu biến đếm thành `int c = 250;` (hoặc kiểu đủ rộng chứa được giá trị biên `256`).",
      trap: "Đọc điều kiện `c < 256` theo trực giác số nguyên thông thường mà quên miền giá trị tối đa `255` của `unsigned char`.",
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
      summary: "Khi biến cục bộ trùng tên với biến toàn cục, biến cục bộ sẽ **che khuất (shadow)** biến toàn cục trong phạm vi hàm; **toán tử phân giải phạm vi toàn cục `::g`** (scope resolution operator) cho phép truy cập trực tiếp biến toàn cục `g` bị che đó.",
      steps: [
        "**Dòng 1:** Khai báo biến toàn cục `g = 1`.",
        "**Dòng 6 – Gọi `f(5)`:** Truyền `x = 5` vào hàm `f`.",
        "**Dòng 3:** Khai báo biến **cục bộ** `int g = x * 2;` → tạo biến `g` cục bộ riêng với giá trị `5 * 2 = 10` (biến toàn cục `::g` vẫn giữ nguyên `1`).",
        "**Dòng 4:** Tính `g + ::g`, trong đó `g` là biến cục bộ (`10`) còn `::g` là biến toàn cục (`1`) → trả về `10 + 1 = 11`.",
        "**Dòng 6 (In kết quả):** `cout << f(5) << g;` in liền giá trị trả về `11` và biến toàn cục `g` ở `main` (`1`) → **`111`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Phân biệt g cục bộ và ::g toàn cục",
        headers: ["Vị trí / Dòng", "Biểu thức", "`g` cục bộ (trong `f`)", "`::g` toàn cục", "Giá trị"],
        rows: [
          ["Dòng 1", "`int g = 1;`", "(chưa có)", "`1`", "-"],
          ["Dòng 3", "`int g = 5 * 2;`", "`10`", "`1` (không đổi)", "-"],
          ["Dòng 4", "`return g + ::g;`", "`10`", "`1`", "Trả về `11`"],
          ["Dòng 6", "`cout << f(5) << g;`", "(đã hủy)", "`1`", "In liền **`111`**"]
        ]
      },
      distractors: {
        A: "Chọn `112` nếu tính đúng `f(5) = 11` nhưng nhầm biến toàn cục `g` bị tăng lên `2`.",
        B: "Chọn `1010` nếu vừa bỏ sót phép cộng `+ ::g` trong `f(5)`, vừa tưởng lệnh `int g = x * 2;` đã gán đè `10` vào biến toàn cục `g`.",
        C: "Chọn `61` nếu tính nhầm `g = x * 2` thành `5` (cộng `1` ra `6`) thay vì `5 * 2 = 10`."
      },
      note: "Nếu dòng 3 viết `g = x * 2;` (bỏ từ khóa `int`) thì lúc đó không có biến cục bộ nào cả: chính biến toàn cục `g` sẽ bị sửa thành `10`, khi đó `g + ::g = 20` và `cout` sẽ in `2010` (với thứ tự đánh giá từ trái sang phải).",
      trap: "Không nhận ra vai trò của toán tử `::g` hoặc nhầm `int g = x * 2;` làm thay đổi biến toàn cục `g`.",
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
      summary: "Hàm `constexpr` có thể tính ngay tại **thời điểm biên dịch** để làm kích thước mảng tĩnh; mọi số khác `0` khi gán cho `bool` đều chuyển thành `true` (giá trị số học là **`1`**), còn `false` có giá trị **`0`**.",
      steps: [
        "**Dòng 1 & 3:** `sq(3)` tính `3 * 3 = 9` lúc biên dịch, nên `int arr[9];` là mảng gồm `9` phần tử `int` hợp lệ. Do đó `sizeof(arr) / sizeof(int) = (9 * 4) / 4 = 9`.",
        "**Dòng 4:** `bool b = 5;` — vì `5 != 0`, biến `b` nhận giá trị `true` (khi in bằng `cout` mặc định hiển thị **`1`**, không phải `5`).",
        "**Dòng 5:** Tính `c = b + true + (3 > 2) + (2 > 3)`. Trong phép cộng số học, các giá trị `bool` được nâng lên `int` (`true → 1`, `false → 0`): `b` (`1`) `+ true` (`1`) `+ (3 > 2)` (`1`) `+ (2 > 3)` (`0`) `= 3`.",
        "**Dòng 6 (In kết quả):** `cout` in liền `9`, `1`, `3` (không có dấu cách) → **`913`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Tính giá trị từng thành phần được in ra",
        headers: ["Dòng", "Biểu thức", "Phép tính / Quy đổi", "Giá trị in"],
        rows: [
          ["Dòng 3", "`sizeof(arr) / sizeof(int)`", "`sq(3) = 3 * 3 = 9` phần tử", "`9`"],
          ["Dòng 4", "`bool b = 5;`", "`5 != 0` → `true` (`1`)", "`1`"],
          ["Dòng 5", "`b + true + (3 > 2) + (2 > 3)`", "`1 + 1 + 1 + 0 = 3`", "`3` → **`913`**"]
        ]
      },
      distractors: {
        A: "Chọn `914` nếu tính nhầm `c = 4` (đếm cả `(2 > 3)` là `1` thay vì `0`).",
        C: "Chọn `953` nếu tưởng biến `bool b = 5;` vẫn giữ giá trị `5` khi in ra, quên rằng `bool` chỉ lưu `0` (`false`) hoặc `1` (`true`).",
        D: "Chọn `313` nếu quên `sq(3)` bình phương thành `9` mà lấy nhầm kích thước mảng bằng `3`."
      },
      note: "Nếu khai báo `int sq(int x)` không có `constexpr`, lệnh `int arr[sq(3)];` sẽ không chuẩn trong C++ tiêu chuẩn (vì kích thước mảng tĩnh đòi hỏi hằng số biên dịch).",
      trap: "Tưởng `bool b = 5;` lưu và in ra số `5` thay vì quy đổi về `1` (`true`).",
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
      summary: "Từ khóa `auto` tự suy diễn **đúng kiểu dữ liệu** của biểu thức khởi tạo; đặc biệt, phép cộng `'a' + 1` thực hiện **nâng kiểu nguyên (integral promotion)** biến `'a'` (`char`) thành `int` (`97`), nên kết quả có kiểu **`int`** (`98`, `4` byte) chứ không phải `char`!",
      steps: [
        "**Dòng 1 (`auto a = 5 / 2;`):** Cả `5` và `2` đều là `int` → chia nguyên được `2`, suy diễn `a` có kiểu **`int`** (`a = 2`).",
        "**Dòng 2 (`auto b = 5 / 2.0;`):** `2.0` là `double` → `5` được chuyển thành `5.0`, chia thực được `2.5`, suy diễn `b` có kiểu **`double`** (`b = 2.5`).",
        "**Dòng 3 (`auto c = 'a' + 1;`):** `'a'` có mã ASCII `97` (kiểu `char`), cộng với `1` (kiểu `int`) → kết quả là `98` mang kiểu **`int`**! Vì thế `auto` suy diễn `c` có kiểu **`int`** (không phải `char`).",
        "**Dòng 4 (In kết quả):** Vì `c` là `int`, `cout << c` in số **`98`** (không in ký tự `'b'`), và `sizeof(c) = sizeof(int) = 4`. Ghép lại với dấu cách → **`2 2.5 98 4`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Kiểu suy diễn bởi auto và kết quả in ra",
        headers: ["Biến", "Biểu thức khởi tạo", "Kiểu `auto` suy diễn", "Giá trị `cout` in", "`sizeof`"],
        rows: [
          ["`a`", "`5 / 2`", "`int`", "`2`", "`4`"],
          ["`b`", "`5 / 2.0`", "`double`", "`2.5`", "`8`"],
          ["`c`", "`'a' + 1` (`97 + 1`)", "**`int`** (nhờ nâng kiểu!)", "**`98`**", "**`4`** → **`2 2.5 98 4`**"]
        ]
      },
      distractors: {
        A: "Chọn `2 2.5 b 1` nếu tưởng `'a' + 1` vẫn có kiểu `char` là ký tự `'b'` (`sizeof = 1`).",
        B: "Chọn `2.5 2.5 b 1` nếu vừa quên `5 / 2` là chia nguyên, vừa nhầm `'a' + 1` có kiểu `char`.",
        C: "Chọn `2 2.5 98 1` nếu biết mã ASCII là `98` nhưng vẫn tưởng `c` có kiểu `char` (`sizeof = 1`) — mâu thuẫn vì nếu `c` là `char` thì `cout` đã in `'b'` chứ không in `98`."
      },
      note: "Muốn `c` thực sự có kiểu `char` (in `'b'` và `sizeof(c) == 1`), phải khai báo tường minh `char c = 'a' + 1;` hoặc ép kiểu `auto c = char('a' + 1);`.",
      trap: "Nghĩ `'a' + 1` vẫn giữ kiểu `char` (`'b'`, kích thước `1` byte) thay vì bị nâng lên `int` (`98`, kích thước `4` byte).",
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
      summary: "Đoạn code cố tình gài **lỗi logic** rất tinh vi ở dòng 4: công thức hoán đổi không dùng biến tạm chuẩn phải là `a = a - b;`, nhưng đề đã đảo ngược phép trừ thành **`a = b - a;`** nên tạo ra kết quả mang dấu âm!",
      steps: [
        "**Dòng 1:** Khởi tạo `a = 5`, `b = 10`.",
        "**Dòng 2 (`a = a + b;`):** Tính `5 + 10 = 15` → cập nhật `a = 15` (`b` vẫn là `10`).",
        "**Dòng 3 (`b = a - b;`):** Tính `15 - 10 = 5` → cập nhật `b = 5` (`a` vẫn là `15`).",
        "**Dòng 4 (`a = b - a;` — chú ý kỹ!):** Lấy `b` trừ `a`: `5 - 15 = -10` → cập nhật `a = -10` (`b` vẫn là `5`).",
        "**Dòng 5 (In kết quả):** `cout << a << \" \" << b;` in ra **`-10 5`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Theo dõi giá trị a và b sau từng dòng",
        headers: ["Dòng", "Câu lệnh", "Phép tính", "`a`", "`b`"],
        rows: [
          ["Dòng 1", "`int a = 5, b = 10;`", "Khởi tạo", "`5`", "`10`"],
          ["Dòng 2", "`a = a + b;`", "`5 + 10`", "`15`", "`10`"],
          ["Dòng 3", "`b = a - b;`", "`15 - 10`", "`15`", "`5`"],
          ["Dòng 4", "`a = b - a;` (đảo thứ tự!)", "`5 - 15`", "**`-10`**", "`5`"],
          ["Dòng 5", "`cout << a << \" \" << b;`", "-", "**`-10`**", "**`5`**"]
        ]
      },
      distractors: {
        A: "Chọn `5 10` nếu tưởng ba câu lệnh tự triệt tiêu về lại giá trị ban đầu.",
        B: "Chọn `-5 5` nếu tính nhầm dòng 4 thành `5 - 10 = -5` (lấy nhầm giá trị cũ thay vì `a = 15`).",
        C: "Chọn `10 5` nếu đọc lướt qua và tưởng đây là thuật toán hoán đổi hai biến chuẩn (`a = a - b;`), không nhận ra dòng 4 viết `a = b - a;`."
      },
      note: "Mẹo đi thi: với những đoạn code trông \"rất quen thuộc\" (như hoán đổi 2 số, tìm max, tính giai thừa), luôn chạy tay từng dòng vì đề thi rất hay cố tình sửa một dấu hoặc đảo thứ tự toán hạng!",
      trap: "Nhìn thoáng qua tưởng thuật toán hoán đổi không dùng biến tạm chuẩn và vội chọn `10 5`.",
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
      summary: "Vòng lặp `do-while` thực hiện nhân `a` với `3` và tăng `cnt` trước rồi mới kiểm tra `a < 100`; vòng lặp chỉ dừng ngay sau lần đầu tiên `a` **đạt hoặc vượt `100`** (`3⁵ = 243`).",
      steps: [
        "**Dòng 1:** Khởi tạo `a = 1`, `cnt = 0`.",
        "**Lần lặp 1–3:** `a` tăng lần lượt thành `3` (`cnt = 1`), `9` (`cnt = 2`), `27` (`cnt = 3`); cả ba lần đều `< 100` nên tiếp tục lặp.",
        "**Lần lặp 4:** `a = 27 * 3 = 81`, `cnt = 4`. Kiểm tra `while (81 < 100)` → vẫn **đúng (`true`)** nên phải chạy tiếp lần thứ 5!",
        "**Lần lặp 5:** `a = 81 * 3 = 243`, `cnt = 5`. Kiểm tra `while (243 < 100)` → **sai (`false`)** → thoát vòng lặp.",
        "**Dòng 6 (In kết quả):** `cout << cnt << \" \" << a;` in ra **`5 243`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Diễn biến vòng lặp do-while nhân 3 liên tiếp",
        headers: ["Lần lặp", "`a *= 3`", "`cnt++`", "Kiểm tra `a < 100`", "Tiếp tục?"],
        rows: [
          ["Lần 1", "`1 * 3 = 3`", "`1`", "`3 < 100` (`true`)", "Có"],
          ["Lần 2", "`3 * 3 = 9`", "`2`", "`9 < 100` (`true`)", "Có"],
          ["Lần 3", "`9 * 3 = 27`", "`3`", "`27 < 100` (`true`)", "Có"],
          ["Lần 4", "`27 * 3 = 81`", "`4`", "`81 < 100` (`true`)", "**Vẫn chạy tiếp!**"],
          ["Lần 5", "`81 * 3 = 243`", "`5`", "`243 < 100` (`false`)", "**Dừng** → **`5 243`**"]
        ]
      },
      distractors: {
        A: "Chọn `4 81` nếu dừng sớm tại lũy thừa lớn nhất còn `< 100` (`81`), quên rằng chính điều kiện `81 < 100` đúng sẽ kích hoạt thêm lần lặp thứ 5.",
        C: "Chọn `4 243` nếu tính đúng `a = 243` nhưng đếm thiếu 1 bước cho `cnt` (nhầm số mũ `3⁴` thay vì `3⁵`).",
        D: "Chọn `5 81` nếu đếm đúng `cnt = 5` nhưng lấy nhầm giá trị `a` của lần lặp trước (`81`) thay vì `243`."
      },
      note: "Chú ý với bài này: đổi `do-while` sang `while (a < 100)` cũng cho cùng kết quả `5 243` vì giá trị khởi tạo `a = 1 < 100` đã đúng ngay từ đầu.",
      trap: "Dừng vòng lặp ngay khi thấy `a = 81` vì nghĩ không được vượt quá `100`.",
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
      summary: "Tổng các số nguyên dương **lẻ nhỏ hơn 100** là `S = 1 + 3 + 5 + ... + 99` (gồm `50` số hạng, giá trị đúng bằng `50² = 2500`). Ta kiểm tra lần lượt tập các số hạng được cộng ở từng đoạn mã.",
      steps: [
        "**Dòng 1 `(A)`:** `i` bắt đầu từ `1`, bước nhảy `i += 2`, dừng khi `i >= 100` → `i` duyệt đúng các giá trị `1, 3, 5, ..., 99` và cộng `S += i` → `S = 2500` (**ĐÚNG**).",
        "**Dòng 2 `(B)`:** `i` chạy `1, 3, ..., 99`, nhưng lệnh thân lại là `S += i + 1;` → các số hạng thực sự được cộng là `2, 4, 6, ..., 100` (tổng số chẵn = `2550`, **SAI**).",
        "**Dòng 3 `(C)`:** Điều kiện `if (i % 2 == 0)` chọn các số chia hết cho `2` (số chẵn `0, 2, 4, ..., 98`, tổng = `2450`, **SAI**).",
        "**Dòng 4 `(D)`:** Phần cập nhật `i++, i++` tăng `i` thêm `2` mỗi bước nên vòng `for` cộng đúng `1 + 3 + ... + 99 = 2500`; tuy nhiên lệnh `S -= 1;` đứng ngay sau vòng `for` đã trừ bớt `1` làm kết quả sai thành `2499` (**SAI**).",
        "**Kết luận:** Chỉ đoạn mã **(A)** tính đúng, khớp với đáp án **A**."
      ],
      trace: {
        title: "So sánh tập số hạng và tổng S của 4 đoạn mã",
        headers: ["Đoạn mã", "Các số hạng được cộng", "Tổng `S` thu được", "Đúng yêu cầu?"],
        rows: [
          ["`(A)`", "`1, 3, 5, ..., 99` (lẻ `< 100`)", "`2500`", "**ĐÚNG**"],
          ["`(B)`", "`2, 4, 6, ..., 100` (do `i + 1`)", "`2550`", "Sai (tổng số chẵn)"],
          ["`(C)`", "`0, 2, 4, ..., 98` (do `i % 2 == 0`)", "`2450`", "Sai (tổng số chẵn)"],
          ["`(D)`", "`1, 3, ..., 99` rồi trừ `1`", "`2499`", "Sai (dư lệnh `S -= 1;`)"]
        ]
      },
      distractors: {
        B: "Sai vì dù `i` duyệt qua số lẻ `1, 3, ..., 99`, thân vòng lặp lại cộng `i + 1` nên thực tế tính tổng các số chẵn từ `2` đến `100` (`2550`).",
        C: "Sai vì điều kiện `i % 2 == 0` lọc ra các số chẵn (`0..98`), muốn lọc số lẻ phải viết `i % 2 != 0` hoặc `i % 2 == 1`.",
        D: "Sai vì có thêm lệnh phá hoại `S -= 1;` phía sau vòng `for`, làm tổng hụt `1` còn `2499` (rất dễ bỏ sót khi đọc vội)."
      },
      note: "Với đoạn `(D)`, biểu thức `i++, i++` là hợp lệ nhờ toán tử phẩy và tương đương `i += 2` — nếu bỏ `S -= 1;` ở cuối thì `(D)` cũng đúng!",
      trap: "Bỏ sót chi tiết nhỏ ở cuối mỗi câu như `+ 1` trong `(B)` hoặc `; S -= 1;` ở cuối dòng `(D)`.",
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
      summary: "Trong C++, hai hàm `f(int &x)` và `f(const int &x)` **nạp chồng hợp lệ** theo tính chất `const`: tham chiếu thường `int&` chỉ gắn được với **lvalue không-`const`**, còn `const int&` gắn được với **cả biến `const` lẫn giá trị tạm (rvalue)**.",
      steps: [
        "**Dòng 4–5:** `a` là biến `int` bình thường (**lvalue không-`const`**); `b` là hằng **`const int` (lvalue `const`)**.",
        "**Dòng 6 – Lời gọi 1 `f(a)`:** Cả `int&` và `const int&` đều nhận được `a`, nhưng C++ ưu tiên khớp sát nhất không thêm `const` → gọi `f(int &x)` (dòng 1) → in **`L`**.",
        "**Dòng 6 – Lời gọi 2 `f(b)`:** `b` là `const int` nên không thể truyền vào `int&` (tránh làm thay đổi hằng `b`) → bắt buộc gọi `f(const int &x)` (dòng 2) → in **`C`**.",
        "**Dòng 6 – Lời gọi 3 `f(3)` và 4 `f(a + 1)`:** Cả hằng số `3` lẫn biểu thức `a + 1` đều là **giá trị tạm (rvalue)** không thể sửa trực tiếp qua `int&` → chỉ có `f(const int &x)` nhận được → in **`C`** và **`C`**.",
        "**Tổng hợp kết quả:** Ghép 4 ký tự in liền → **`LCCC`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Phân giải nạp chồng giữa int& và const int&",
        headers: ["Lời gọi", "Phân loại đối số", "Khớp `int&`?", "Khớp `const int&`?", "Hàm được chọn & in"],
        rows: [
          ["`f(a)`", "lvalue không-`const`", "Có (**ưu tiên hơn**)", "Có", "`f(int&)` → `L`"],
          ["`f(b)`", "lvalue `const`", "Không", "Có", "`f(const int&)` → `C`"],
          ["`f(3)`", "rvalue (hằng số tạm)", "Không", "Có", "`f(const int&)` → `C`"],
          ["`f(a + 1)`", "rvalue (kết quả tạm)", "Không", "Có", "`f(const int&)` → `C` → **`LCCC`**"]
        ]
      },
      distractors: {
        A: "Chọn `LLCC` nếu tưởng `f(b)` vẫn gọi được `f(int &x)` — sai vì không được bỏ `const` của `b` khi truyền vào tham chiếu thường.",
        B: "Chọn `LCLL` nếu tưởng `3` và `a + 1` không có từ khóa `const` nên khớp `f(int &x)` — sai vì tham chiếu thường `int&` không thể trói buộc với rvalue.",
        C: "Chọn `Lỗi biên dịch` nếu nhầm quy tắc nạp chồng theo giá trị (`void f(int)` và `void f(const int)` mới trùng chữ ký và lỗi) với nạp chồng theo **tham chiếu/con trỏ** (`int&` và `const int&` hoàn toàn khác nhau)."
      },
      note: "Đó là lý do tham số truyền vào hàm chỉ đọc (như `void print(const string &s)`) luôn dùng `const T&`: vừa tránh sao chép tốn bộ nhớ, vừa nhận được cả biến thường, biến `const` lẫn giá trị tạm!",
      trap: "Nhầm `3` hay `a + 1` có thể truyền vào `int&`, hoặc nghĩ nạp chồng `int&` với `const int&` gây lỗi biên dịch.",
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
      summary: "Mỗi câu lệnh chỉ thay đổi mỗi biến tối đa một lần nên hoàn toàn xác định; chìa khóa là phân biệt chính xác thời điểm dùng giá trị của **tiền tố (`++x`, `--z`: đổi trước, dùng giá trị mới)** và **hậu tố (`x++`, `y--`: dùng giá trị cũ, đổi sau)**, cùng với phép gán trừ `x -= expr` nghĩa là `x = x - (expr)`.",
      steps: [
        "**Dòng 1:** Khởi tạo `x = 10`.",
        "**Dòng 2 (`int y = x++ + 5;`):** `x++` là hậu tố → lấy giá trị cũ `x = 10` để tính `y = 10 + 5 = 15`, rồi tăng `x` lên `11`. Sau dòng 2: `x = 11, y = 15`.",
        "**Dòng 3 (`int z = ++x * 2;`):** `++x` là tiền tố → tăng `x` trước từ `11` lên `12`, rồi tính `z = 12 * 2 = 24`. Sau dòng 3: `x = 12, y = 15, z = 24`.",
        "**Dòng 4 – Tính vế phải `y-- - --z`:** `y--` (hậu tố) dùng giá trị cũ **`15`** (sau đó giảm `y` xuống `14`); `--z` (tiền tố) giảm `z` trước từ `24` xuống **`23`** rồi dùng `23`. Do đó hiệu vế phải là `15 - 23 = -8`.",
        "**Dòng 4 – Tính `x -= (-8)`:** Tương đương `x = x - (-8) = 12 - (-8) = 12 + 8 = 20`. Sau dòng 4: `x = 20, y = 14, z = 23`.",
        "**Dòng 5 (In kết quả):** `cout << x << \" \" << y << \" \" << z;` in ra **`20 14 23`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến giá trị x, y, z sau từng dòng",
        headers: ["Dòng", "Câu lệnh", "Biểu thức thay số", "`x`", "`y`", "`z`"],
        rows: [
          ["Dòng 1", "`int x = 10;`", "-", "`10`", "-", "-"],
          ["Dòng 2", "`int y = x++ + 5;`", "`10 + 5 = 15`, rồi `x → 11`", "`11`", "`15`", "-"],
          ["Dòng 3", "`int z = ++x * 2;`", "`x → 12`, rồi `12 * 2 = 24`", "`12`", "`15`", "`24`"],
          ["Dòng 4", "`x -= y-- - --z;`", "`12 - (15 - 23) = 12 - (-8) = 20`", "**`20`**", "**`14`**", "**`23`**"],
          ["Dòng 5", "`cout << x << \" \" << y << \" \" << z;`", "-", "**`20`**", "**`14`**", "**`23`**"]
        ]
      },
      distractors: {
        A: "Chọn `20 15 24` nếu tính đúng `x = 20` nhưng quên cập nhật giá trị đã giảm của `y` (`14`) và `z` (`23`) ở dòng 4.",
        B: "Chọn `4 14 23` nếu nhầm dấu trừ kép `12 - (-8)` thành `12 - 8 = 4` (hoặc tính nhầm `x += -8`).",
        D: "Chọn `-8 14 23` nếu đọc nhầm `x -= ...` thành gán thường `x = y-- - --z` nên gán thẳng `-8` cho `x`."
      },
      note: "Chú ý độ ưu tiên của phép gán phức hợp `x -= a - b`: toàn bộ vế phải `(a - b)` luôn được gom trong ngoặc trước rồi mới trừ khỏi `x`, tức `x = x - (a - b)` chứ không phải `x = x - a - b`!",
      trap: "Dùng sai giá trị của `y--` (lấy `14` thay vì `15`) hoặc `--z` (lấy `24` thay vì `23`), hoặc nhầm dấu `12 - (-8)` thành `4`.",
      slideRef: "C2 – Phép toán tăng/giảm (tr. 16)"
    }
  }
]);

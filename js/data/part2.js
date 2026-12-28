// PHẦN II. MẢNG (40 câu)
window.ET2031_QUESTIONS = (window.ET2031_QUESTIONS || []).concat([
  {
    id: "P2-Q1", part: 2, num: 1, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int A[] = {3, 0, 4, 1, 2};
cout << A[A[A[0]]] << " " << A[A[4] + A[3]];`,
    options: { A: "0 4", B: "0 1", C: "3 1", D: "1 1" },
    answer: "B",
    explanation: {
      summary: "Với biểu thức **chỉ số mảng lồng nhau (nested array indexing)** như `A[A[A[0]]]`, ta luôn đánh giá từ cặp ngoặc vuông **trong cùng ra ngoài cùng**, đồng thời nhớ chỉ số mảng C/C++ bắt đầu từ `0`.",
      steps: [
        "**Dòng 1:** Khởi tạo mảng 5 phần tử `A` với các giá trị tương ứng theo chỉ số: `A[0] = 3`, `A[1] = 0`, `A[2] = 4`, `A[3] = 1`, `A[4] = 2`.",
        "**Dòng 2 – Biểu thức thứ nhất `A[A[A[0]]]`:** Tính từ trong ra ngoài: `A[0] = 3` → thay vào được `A[A[3]]`; tiếp theo `A[3] = 1` → thay vào được `A[1]`; cuối cùng `A[1] = 0`.",
        "**Dòng 2 – Biểu thức thứ hai `A[A[4] + A[3]]`:** Tính biểu thức bên trong ngoặc vuông trước: `A[4] = 2`, `A[3] = 1` → `A[4] + A[3] = 2 + 1 = 3` → tra `A[3] = 1`.",
        "**Dòng 2 (In kết quả):** `cout` in hai số cách nhau bởi 1 dấu cách → kết quả **`0 1`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Lần vết từng bước tính chỉ số lồng nhau",
        headers: ["Biểu thức", "Bước 1 (trong cùng)", "Bước 2", "Bước 3 (kết quả)"],
        rows: [
          ["A[A[A[0]]]", "A[0] = 3", "A[3] = 1", "A[1] = 0"],
          ["A[A[4] + A[3]]", "A[4] = 2, A[3] = 1", "2 + 1 = 3", "A[3] = 1"]
        ]
      },
      distractors: {
        A: "Sai số thứ hai: người học bỏ quên `+ A[3]` và tính thành `A[A[4]] = A[2] = 4`, hoặc cộng nhầm `A[4] + A[3] = 2` dẫn đến `A[2] = 4`.",
        C: "Sai số thứ nhất: chỉ dừng ở lớp trong cùng `A[0] = 3` mà quên tra tiếp hai lớp `A[...]` bên ngoài.",
        D: "Sai số thứ nhất: chỉ đánh giá 2 lớp `A[A[0]] = A[3] = 1` mà bỏ sót lớp `A[...]` thứ ba ngoài cùng (`A[1] = 0`)."
      },
      note: "Nếu đặt ngoặc khác thành `A[A[4]] + A[3]`, kết quả số thứ hai sẽ là `A[2] + 1 = 4 + 1 = 5` chứ không phải `1`.",
      trap: "Tính nhầm `A[A[4] + A[3]]` thành `A[A[4]] + A[3]` (đặt sai ngoặc) hoặc bỏ sót 1 lớp `A[...]` khi lồng 3 tầng.",
      source: "Biến thể câu 2 đề 2024.1 (A[A[1] + A[5]])",
      slideRef: "C4 – Truy xuất mảng (tr. 4, 10)"
    }
  },
  {
    id: "P2-Q2", part: 2, num: 2, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[3][3] = {1, 2, 3, 4, 5};
int b[3][3] = {{1, 2}, {3, 4}, {5}};
cout << a[1][1] << " " << b[1][1] << " " << a[2][0] + b[2][0];`,
    options: { A: "5 4 10", B: "4 4 5", C: "5 2 5", D: "5 4 5" },
    answer: "D",
    explanation: {
      summary: "Hai cách **khởi tạo mảng 2 chiều (2D array initialization)** khác nhau hoàn toàn: danh sách phẳng `{...}` điền liên tiếp từ trái sang phải theo hàng (**row-major**), còn danh sách có ngoặc con `{{...}, {...}}` gán riêng từng hàng, phần thiếu trong mỗi hàng tự động bằng `0`.",
      steps: [
        "**Dòng 1:** Mảng `a[3][3]` khởi tạo phẳng `{1, 2, 3, 4, 5}` nên điền hết hàng 0 rồi mới sang hàng 1: hàng 0 là `{1, 2, 3}`, hàng 1 là `{4, 5, 0}`, hàng 2 là `{0, 0, 0}`. Do đó `a[1][1] = 5` và `a[2][0] = 0`.",
        "**Dòng 2:** Mảng `b[3][3]` có 3 cặp ngoặc con tương ứng 3 hàng: hàng 0 = `{1, 2, 0}`, hàng 1 = `{3, 4, 0}`, hàng 2 = `{5, 0, 0}` (các cột còn thiếu của mỗi hàng điền `0`). Do đó `b[1][1] = 4` và `b[2][0] = 5`.",
        "**Dòng 3 (In kết quả):** Tính `a[2][0] + b[2][0] = 0 + 5 = 5`. Lệnh `cout` in `a[1][1]`, `b[1][1]`, và tổng trên cách nhau bởi dấu cách → kết quả **`5 4 5`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "So sánh bố trí các hàng của mảng a và mảng b",
        headers: ["Hàng", "Mảng a (khởi tạo phẳng)", "Mảng b (khởi tạo theo ngoặc con)"],
        rows: [
          ["Hàng 0 (i = 0)", "{1, 2, 3}", "{1, 2, 0}"],
          ["Hàng 1 (i = 1)", "{4, 5, 0}  → a[1][1] = 5", "{3, 4, 0}  → b[1][1] = 4"],
          ["Hàng 2 (i = 2)", "{0, 0, 0}  → a[2][0] = 0", "{5, 0, 0}  → b[2][0] = 5"]
        ]
      },
      distractors: {
        A: "Sai số thứ ba: nhầm rằng `a[2][0] = 5` (áp cách điền theo ngoặc con của `b` cho `a`) nên cộng thành `5 + 5 = 10`.",
        B: "Sai số thứ nhất: nhầm `a[1][1] = 4` vì đếm nhầm sang `a[1][0]` (phần tử đầu hàng 1) hoặc lẫn lộn chỉ số bắt đầu từ `1`.",
        C: "Sai số thứ hai: nhầm `b[1][1] = 2` vì tưởng cặp `{1, 2}` điền theo cột (column-major) hoặc tra nhầm `b[0][1]`."
      },
      note: "Trong thực tế, nên luôn dùng ngoặc lồng `{{...}, {...}}` khi khởi tạo mảng 2 chiều để nhìn rõ cấu trúc từng hàng và tránh nhầm lẫn.",
      trap: "Áp cách điền có ngoặc con của `b` cho `a` (hoặc ngược lại), dẫn đến đọc sai giá trị `a[2][0]` và `b[1][1]`.",
      source: "Nâng cấp câu 9 đề 2024.1 (table[5][5] = {{1,8},{2,4,6},{5}})",
      slideRef: "C4 – Mảng 2 chiều (tr. 15–16)"
    }
  },
  {
    id: "P2-Q3", part: 2, num: 3, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[10] = {1, 2};
cout << sizeof(a) / sizeof(a[0]) << " " << a[5];`,
    options: { A: "10 0", B: "2 0", C: "10 giá trị rác", D: "2 giá trị rác" },
    answer: "A",
    explanation: {
      summary: "Kích thước mảng cố định do số phần tử khai báo trong `[10]` quyết định, không phụ thuộc vào số phần tử ghi trong `{...}`. Khi đã cung cấp **danh sách khởi tạo một phần (partial initialization)**, mọi phần tử còn thiếu được C/C++ tự động khởi tạo bằng `0`.",
      steps: [
        "**Dòng 1:** Khai báo mảng `a` gồm `10` phần tử kiểu `int`. Hai phần tử đầu là `a[0] = 1`, `a[1] = 2`; tám phần tử còn lại từ `a[2]` đến `a[9]` tự động nhận giá trị `0`.",
        "**Dòng 2 – Biểu thức thứ nhất:** `sizeof(a)` là tổng số byte của cả mảng (`10 × 4 = 40` byte nếu `sizeof(int) = 4`), `sizeof(a[0])` là kích thước 1 phần tử (`4` byte) → `sizeof(a) / sizeof(a[0]) = 40 / 4 = 10` (luôn đúng bằng `10` bất kể `sizeof(int)` là 2 hay 4).",
        "**Dòng 2 – Biểu thức thứ hai & In kết quả:** `a[5]` nằm trong phần tự điền `0` nên `a[5] = 0`. Lệnh `cout` in **`10 0`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Trạng thái 10 phần tử của mảng a sau dòng 1",
        headers: ["Chỉ số", "a[0]", "a[1]", "a[2] .. a[4]", "a[5]", "a[6] .. a[9]"],
        rows: [
          ["Giá trị", "1", "2", "0, 0, 0", "0", "0, 0, 0, 0"],
          ["Nguồn gốc", "Khởi tạo rõ", "Khởi tạo rõ", "Tự điền 0", "Tự điền 0", "Tự điền 0"]
        ]
      },
      distractors: {
        B: "Nhầm `sizeof(a) / sizeof(a[0])` đếm số phần tử đã ghi trong `{1, 2}` (ra `2`), trong khi mảng vẫn có đúng `10` phần tử.",
        C: "Nhầm `a[5]` chứa giá trị rác; thực tế chỉ mảng cục bộ **không có `= {...}`** (ví dụ `int a[10];`) mới chứa rác.",
        D: "Mắc đồng thời cả hai lỗi trên: tưởng mảng chỉ có `2` phần tử và tưởng `a[5]` chứa giá trị rác."
      },
      note: "Cú pháp `int a[10] = {0};` hoặc `int a[10] = {};` (C++) là cách ngắn gọn nhất để khởi tạo toàn bộ mảng về `0`.",
      trap: "Nhầm phần tử không liệt kê trong `int a[10] = {1, 2};` là giá trị rác. Chỉ khi bỏ hẳn phần `= {...}` trên mảng cục bộ mới có rác.",
      slideRef: "C4 – Khai báo mảng (tr. 5–7)"
    }
  },
  {
    id: "P2-Q4", part: 2, num: 4, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int A[] = {21, 44, 56, 33, 66, 12};
int n = sizeof(A) / sizeof(A[0]) - 2;
for (int i = 0; i < n; i++)
  if (A[i] % 2 == 0 && A[i + 1] % 2 == 0) cout << i;`,
    options: { A: "1", B: "12", C: "14", D: "124" },
    answer: "A",
    explanation: {
      summary: "Khi duyệt mảng theo cặp kề nhau `(A[i], A[i + 1])`, phải tính chính xác cận trên `n` của vòng lặp: ở đây `n = 6 - 2 = 4`, nên `i` chỉ chạy qua `0, 1, 2, 3` và **không** xét tới cặp cuối `i = 4`.",
      steps: [
        "**Dòng 1:** Mảng `A` có `6` phần tử: `A[0]=21, A[1]=44, A[2]=56, A[3]=33, A[4]=66, A[5]=12`.",
        "**Dòng 2:** `sizeof(A) / sizeof(A[0]) = 6`, trừ đi `2` nên `n = 4`.",
        "**Dòng 3–4:** Vòng `for` chạy với `i = 0, 1, 2, 3` (dừng khi `i == 4`). Kiểm tra điều kiện cả `A[i]` và `A[i + 1]` đều chẵn: chỉ duy nhất `i = 1` thỏa mãn (`44` chẵn và `56` chẵn) nên chỉ in `1`.",
        "**Kết quả:** Cặp `(A[4], A[5]) = (66, 12)` không bao giờ được kiểm tra vì `i < 4`. Chương trình in **`1`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Diễn biến vòng lặp for (i = 0 .. 3, n = 4)",
        headers: ["i", "A[i]", "A[i + 1]", "Cả hai đều chẵn?", "In ra"],
        rows: [
          ["0", "21 (lẻ)", "44 (chẵn)", "Sai", "—"],
          ["1", "44 (chẵn)", "56 (chẵn)", "Đúng", "1"],
          ["2", "56 (chẵn)", "33 (lẻ)", "Sai", "—"],
          ["3", "33 (lẻ)", "66 (chẵn)", "Sai", "—"],
          ["4", "Dừng vòng lặp", "—", "i < 4 sai (bỏ qua cặp 66, 12)", "—"]
        ]
      },
      distractors: {
        B: "Nhầm khi `A[1]` và `A[2]` cùng chẵn thì in ra cả hai chỉ số `1` và `2` thành `12`, nhưng lệnh chỉ là `cout << i;`.",
        C: "Quên trừ `2` khi tính `n` (hoặc trừ nhầm `1` ra `n = 5`) nên xét thêm `i = 4` với cặp `(66, 12)` và in thêm `4` thành `14`.",
        D: "Mắc cả hai lỗi: in cả hai chỉ số của cặp đầu (`12`) và xét thêm `i = 4` (`124`)."
      },
      note: "Để duyệt đủ tất cả các cặp phần tử kề nhau `(A[i], A[i+1])` mà không vượt biên mảng, cận đúng là `n = sizeof(A) / sizeof(A[0]) - 1` (khi đó kết quả sẽ là `14`).",
      trap: "Đọc lướt dòng `int n = sizeof(A) / sizeof(A[0]) - 2;` và tự suy diễn thành `- 1`, khiến chọn nhầm `14`.",
      source: "Biến thể câu 27 đề 2024.1",
      slideRef: "C4 – Duyệt mảng (tr. 8)"
    }
  },
  {
    id: "P2-Q5", part: 2, num: 5, hard: false,
    prompt: "Cho biết mảng a sau đoạn code:",
    code: `int a[] = {5, 1, 4, 2, 8};
for (int i = 0; i < 4; i++)
  if (a[i] > a[i + 1]) swap(a[i], a[i + 1]);
for (int x : a) cout << x << " ";`,
    options: { A: "1 4 2 5 8", B: "5 1 4 2 8", C: "1 2 4 5 8", D: "1 4 5 2 8" },
    answer: "A",
    explanation: {
      summary: "Đoạn code chỉ có **một vòng lặp đơn**, tương ứng với đúng **1 lượt (1 pass)** của thuật toán **sắp xếp nổi bọt (Bubble Sort)** — không đủ để sắp xếp hoàn toàn cả mảng mà chỉ đẩy phần tử lớn hơn trôi dần về cuối.",
      steps: [
        "**Dòng 1:** Khởi tạo mảng `a = {5, 1, 4, 2, 8}` (5 phần tử, chỉ số `0..4`).",
        "**Dòng 2–3 (Lượt `i = 0`):** So sánh `a[0] = 5 > a[1] = 1` (đúng) → hoán đổi → `a = {1, 5, 4, 2, 8}`.",
        "**Dòng 2–3 (Lượt `i = 1, 2, 3`):** Với `i = 1`, `5 > 4` → đổi thành `{1, 4, 5, 2, 8}`; với `i = 2`, `5 > 2` → đổi thành `{1, 4, 2, 5, 8}`; với `i = 3`, `5 > 8` (sai) → giữ nguyên `{1, 4, 2, 5, 8}`.",
        "**Dòng 4 (In kết quả):** Vòng range-for in lần lượt từng phần tử cách nhau bởi dấu cách → kết quả **`1 4 2 5 8`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Biến đổi của mảng a qua từng bước i (0 .. 3)",
        headers: ["i", "Cặp so sánh (a[i], a[i+1])", "a[i] > a[i+1]?", "Mảng a sau bước"],
        rows: [
          ["Ban đầu", "—", "—", "{5, 1, 4, 2, 8}"],
          ["0", "(5, 1)", "Đúng → swap", "{1, 5, 4, 2, 8}"],
          ["1", "(5, 4)", "Đúng → swap", "{1, 4, 5, 2, 8}"],
          ["2", "(5, 2)", "Đúng → swap", "{1, 4, 2, 5, 8}"],
          ["3", "(5, 8)", "Sai → giữ nguyên", "{1, 4, 2, 5, 8}"]
        ]
      },
      distractors: {
        B: "Nghĩ mảng không đổi (giữ nguyên `{5, 1, 4, 2, 8}`), có thể do nhầm rằng `swap` truyền tham trị hoặc bỏ qua câu lệnh `if`.",
        C: "Bẫy kinh điển: nhận ra dáng dấp Bubble Sort rồi chọn ngay mảng đã sắp xếp hoàn chỉnh `1 2 4 5 8`, quên rằng đây chỉ có 1 vòng lặp (thiếu vòng lặp ngoài).",
        D: "Dừng sớm sau `i = 1` (bỏ sót phép so sánh và hoán đổi `5` với `2` tại `i = 2`)."
      },
      note: "Để sắp xếp tăng dần hoàn chỉnh bằng Bubble Sort, cần bọc vòng lặp trên trong một vòng lặp ngoài chạy `n - 1` lượt (tổng 2 vòng `for` lồng nhau).",
      trap: "Nhìn thấy `if (a[i] > a[i + 1]) swap(...)` rồi vội chọn mảng đã sắp xếp hoàn toàn `1 2 4 5 8` mà không để ý chỉ có 1 vòng lặp.",
      slideRef: "C4 – Sắp xếp mảng (tr. 8, 11)"
    }
  },
  {
    id: "P2-Q6", part: 2, num: 6, hard: true,
    prompt: "Lập trình viên muốn dịch mảng sang phải 1 vị trí. Cho biết kết quả thực tế:",
    code: `int a[] = {1, 2, 3, 4, 5};
for (int i = 1; i < 5; i++) a[i] = a[i - 1];
for (int x : a) cout << x << " ";`,
    options: { A: "5 1 2 3 4", B: "1 1 2 3 4", C: "2 3 4 5 5", D: "1 1 1 1 1" },
    answer: "D",
    explanation: {
      summary: "Khi **dịch mảng sang phải (right shift)** mà lại duyệt từ **trái sang phải** (`i` tăng dần), giá trị mới gán ở `a[i]` sẽ **ghi đè (overwrite)** giá trị cũ trước khi `a[i]` kịp được sao chép sang `a[i + 1]`, khiến giá trị `a[0]` lan truyền sang toàn bộ mảng.",
      steps: [
        "**Dòng 1:** Khởi tạo `a = {1, 2, 3, 4, 5}`.",
        "**Dòng 2 (Lượt `i = 1`):** `a[1] = a[0] = 1` → mảng thành `{1, 1, 3, 4, 5}` (giá trị cũ `2` đã mất!).",
        "**Dòng 2 (Lượt `i = 2, 3, 4`):** `a[2] = a[1] = 1` → `a[3] = a[2] = 1` → `a[4] = a[3] = 1`. Mỗi bước đều chép lại đúng số `1` vừa bị ghi đè ở bước trước.",
        "**Dòng 3 (In kết quả):** Toàn bộ mảng đã biến thành `{1, 1, 1, 1, 1}` → in ra **`1 1 1 1 1`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Hiệu ứng lan truyền ghi đè khi duyệt sai chiều",
        headers: ["i", "Câu lệnh thực thi", "Giá trị đọc từ a[i-1]", "Mảng a sau bước"],
        rows: [
          ["Ban đầu", "—", "—", "{1, 2, 3, 4, 5}"],
          ["1", "a[1] = a[0]", "1", "{1, 1, 3, 4, 5}"],
          ["2", "a[2] = a[1]", "1 (đã bị ghi đè!)", "{1, 1, 1, 4, 5}"],
          ["3", "a[3] = a[2]", "1 (đã bị ghi đè!)", "{1, 1, 1, 1, 5}"],
          ["4", "a[4] = a[3]", "1 (đã bị ghi đè!)", "{1, 1, 1, 1, 1}"]
        ]
      },
      distractors: {
        A: "Là kết quả của thao tác **xoay vòng phải** đúng (lưu `a[4] = 5`, dịch phải từ cuối về đầu rồi gán `a[0] = 5`), không phải kết quả của code đề bài.",
        B: "Là kết quả nếu lập trình viên duyệt đúng chiều từ cuối về đầu (`for (int i = 4; i > 0; i--) a[i] = a[i - 1];`).",
        C: "Là kết quả của thao tác dịch sang **trái** (`for (int i = 0; i < 4; i++) a[i] = a[i + 1];`), hoàn toàn ngược chiều gán với đề bài."
      },
      note: "Quy tắc vàng khi dịch mảng tại chỗ: **dịch phải thì duyệt ngược từ cuối về đầu** (`i = n - 1` về `1`), **dịch trái thì duyệt xuôi từ đầu về cuối** (`i = 0` đến `n - 2`).",
      trap: "Chỉ đọc lời mô tả ý định của lập trình viên rồi chọn `1 1 2 3 4` hoặc `5 1 2 3 4` mà không chạy tay vòng lặp.",
      slideRef: "C4 – Thao tác dịch/chèn mảng (tr. 9)"
    }
  },
  {
    id: "P2-Q7", part: 2, num: 7, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void inc(int a[], int n) {
  for (int i = 0; i < n; i++) a[i]++;
  n = 0;
}
int main() {
  int a[] = {1, 2, 3}, n = 3;
  inc(a, n);
  cout << a[0] + a[2] << " " << n;
}`,
    options: { A: "6 0", B: "6 3", C: "4 3", D: "4 0" },
    answer: "B",
    explanation: {
      summary: "Khi truyền mảng vào hàm, tham số `int a[]` thực chất **suy biến thành con trỏ (array-to-pointer decay)** `int *a` nên mọi thay đổi trên `a[i]` tác động trực tiếp lên mảng gốc ở `main`; ngược lại, biến `int n` truyền theo **tham trị (pass-by-value)** nên gán `n = 0` trong hàm không ảnh hưởng đến `n` ở `main`.",
      steps: [
        "**Dòng 6:** Trong `main`, khởi tạo mảng `a = {1, 2, 3}` và biến nguyên `n = 3`.",
        "**Dòng 7 → Dòng 1–2:** Gọi `inc(a, n)`. Tham số `a` nhận địa chỉ `&main::a[0]`, còn tham số `n` nhận một bản sao có giá trị `3`. Vòng lặp tăng từng phần tử lên `1`, biến mảng gốc `a` trong `main` thành `{2, 3, 4}`.",
        "**Dòng 3:** Lệnh `n = 0;` chỉ thay đổi biến tham số cục bộ `n` của hàm `inc`, không chạm tới biến `n` của `main`.",
        "**Dòng 8 (In kết quả):** Quay lại `main`, ta có `a[0] + a[2] = 2 + 4 = 6` và `n = 3` → in ra **`6 3`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "So sánh trạng thái biến ở main() và inc()",
        headers: ["Thời điểm", "Mảng a (cùng vùng nhớ)", "inc::n (bản sao)", "main::n (biến gốc)"],
        rows: [
          ["Trước inc(a, n)", "{1, 2, 3}", "—", "3"],
          ["Sau vòng for trong inc", "{2, 3, 4}", "3", "3"],
          ["Sau lệnh n = 0 trong inc", "{2, 3, 4}", "0", "3"],
          ["Sau khi thoát inc về main", "{2, 3, 4}", "(đã hủy)", "3"]
        ]
      },
      distractors: {
        A: "Nhầm rằng `n` cũng truyền tham chiếu nên bị đổi thành `0` giống như mảng `a` bị đổi.",
        C: "Nghĩ mảng `a` cũng truyền theo giá trị (bản sao) nên ở `main` mảng vẫn là `{1, 2, 3}` → `1 + 3 = 4`.",
        D: "Mắc ngược hoàn toàn quy tắc C/C++: tưởng mảng không đổi (`4`) còn biến nguyên `n` lại bị đổi (`0`)."
      },
      note: "Muốn hàm `inc` sửa được cả biến `n` ở `main`, phải khai báo tham chiếu `int &n` (C++) hoặc con trỏ `int *n` (C/C++).",
      trap: "Nhầm lẫn cơ chế truyền tham số giữa mảng (luôn truyền địa chỉ phần tử đầu) và biến đơn kiểu `int` (mặc định truyền bản sao).",
      slideRef: "C5 – Truyền mảng và tham trị (tr. 10–11)"
    }
  },
  {
    id: "P2-Q8", part: 2, num: 8, hard: true,
    prompt: "Lập trình viên muốn đảo ngược mảng. Cho biết kết quả thực tế:",
    code: `int a[] = {1, 2, 3, 4, 5}, n = 5;
for (int i = 0; i < n; i++) swap(a[i], a[n - 1 - i]);
for (int x : a) cout << x << " ";`,
    options: { A: "5 4 3 4 5", B: "1 2 3 2 1", C: "5 4 3 2 1", D: "1 2 3 4 5" },
    answer: "D",
    explanation: {
      summary: "Khi đảo ngược mảng bằng cách đổi cặp đối xứng `(a[i], a[n - 1 - i])`, chỉ được lặp tới **nửa mảng** (`i < n / 2`). Nếu lặp đủ `i < n`, mỗi cặp bị hoán đổi **hai lần** nên mảng quay trở về y nguyên trạng thái ban đầu!",
      steps: [
        "**Dòng 1:** Khởi tạo `a = {1, 2, 3, 4, 5}`, `n = 5`.",
        "**Dòng 2 (Nửa đầu `i = 0, 1, 2`):** `i = 0` đổi `(a[0], a[4])` → `{5, 2, 3, 4, 1}`; `i = 1` đổi `(a[1], a[3])` → `{5, 4, 3, 2, 1}`; `i = 2` đổi `a[2]` với chính nó → vẫn `{5, 4, 3, 2, 1}`.",
        "**Dòng 2 (Nửa sau `i = 3, 4`):** Vòng lặp KHÔNG dừng mà chạy tiếp: `i = 3` đổi lại `(a[3], a[1])` → `{5, 2, 3, 4, 1}`; `i = 4` đổi lại `(a[4], a[0])` → `{1, 2, 3, 4, 5}`.",
        "**Dòng 3 (In kết quả):** Mảng quay về nguyên trạng `{1, 2, 3, 4, 5}` → in ra **`1 2 3 4 5`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Diễn biến mảng a qua cả 5 lần lặp (đảo đi rồi đảo lại)",
        headers: ["i", "Cặp hoán đổi (a[i], a[4-i])", "Mảng a sau swap"],
        rows: [
          ["0", "swap(a[0], a[4])", "{5, 2, 3, 4, 1}"],
          ["1", "swap(a[1], a[3])", "{5, 4, 3, 2, 1}  ← đã đảo ngược xong!"],
          ["2", "swap(a[2], a[2])", "{5, 4, 3, 2, 1}"],
          ["3", "swap(a[3], a[1])", "{5, 2, 3, 4, 1}  ← bắt đầu đảo ngược lại"],
          ["4", "swap(a[4], a[0])", "{1, 2, 3, 4, 5}  ← về y như ban đầu"]
        ]
      },
      distractors: {
        A: "Nhầm lệnh `swap` thành lệnh gán một chiều `a[i] = a[n - 1 - i]` (sẽ ghi đè nửa đầu bằng nửa cuối thành `5 4 3 4 5`).",
        B: "Nhầm thành lệnh gán một chiều ngược lại `a[n - 1 - i] = a[i]` (ghi đè nửa cuối bằng nửa đầu thành `1 2 3 2 1`).",
        C: "Bẫy lớn nhất: thấy công thức `swap(a[i], a[n - 1 - i])` quen thuộc nên chọn ngay mảng đảo ngược `5 4 3 2 1` mà bỏ sót điều kiện `i < n` thay vì `i < n / 2`."
      },
      note: "Cách viết đúng là `for (int i = 0; i < n / 2; i++) swap(a[i], a[n - 1 - i]);`, hoặc dùng sẵn hàm thư viện `std::reverse(a, a + n);`.",
      trap: "Nhìn lướt thấy `swap(a[i], a[n - 1 - i])` là chọn ngay `5 4 3 2 1` mà không kiểm tra cận trên `i < n`.",
      slideRef: "C4 – Duyệt mảng (tr. 8)"
    }
  },
  {
    id: "P2-Q9", part: 2, num: 9, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {1, 2, 3, 4};
for (int i = 1; i < 4; i++) a[i] += a[i - 1];
cout << a[3] << " " << a[2];`,
    options: { A: "10 3", B: "10 6", C: "7 6", D: "7 5" },
    answer: "B",
    explanation: {
      summary: "Vòng lặp cập nhật tại chỗ từ trái sang phải tạo thành **mảng tổng tiền tố (prefix sum array)**: mỗi `a[i]` được cộng với `a[i - 1]` **đã cập nhật** ở bước ngay trước đó, nên `a[i]` bằng tổng từ `a[0]` đến `a[i]` ban đầu.",
      steps: [
        "**Dòng 1:** Khởi tạo `a = {1, 2, 3, 4}`.",
        "**Dòng 2 (`i = 1`):** `a[1] += a[0]` → `a[1] = 2 + 1 = 3`. Mảng thành `{1, 3, 3, 4}`.",
        "**Dòng 2 (`i = 2, 3`):** `i = 2`: `a[2] += a[1]` → `a[2] = 3 + 3 = 6`. `i = 3`: `a[3] += a[2]` → `a[3] = 4 + 6 = 10`. Mảng cuối là `{1, 3, 6, 10}`.",
        "**Dòng 3 (In kết quả):** Chú ý thứ tự in là `a[3]` trước rồi mới tới `a[2]` → in ra **`10 6`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Cập nhật mảng tổng tiền tố (prefix sum)",
        headers: ["i", "Phép tính a[i] += a[i - 1]", "Giá trị mới của a[i]", "Mảng a sau bước"],
        rows: [
          ["Ban đầu", "—", "—", "{1, 2, 3, 4}"],
          ["1", "2 + 1", "a[1] = 3", "{1, 3, 3, 4}"],
          ["2", "3 + 3", "a[2] = 6", "{1, 3, 6, 4}"],
          ["3", "4 + 6", "a[3] = 10", "{1, 3, 6, 10}"]
        ]
      },
      distractors: {
        A: "Tính đúng `a[3] = 10` nhưng nhầm `a[2]` là giá trị cũ `3` (hoặc lấy nhầm `a[1] = 3`).",
        C: "Tính đúng `a[2] = 6` nhưng khi tính `a[3]` lại cộng với giá trị cũ của `a[2]` (`4 + 3 = 7`).",
        D: "Cộng mọi phần tử với giá trị ban đầu trước vòng lặp (giống duyệt ngược từ cuối về đầu): `a[3] = 4 + 3 = 7`, `a[2] = 3 + 2 = 5`."
      },
      note: "Nếu muốn mỗi phần tử chỉ cộng với giá trị **ban đầu** của phần tử đứng trước (ra `{1, 3, 5, 7}`), ta phải duyệt ngược `for (int i = 3; i >= 1; i--) a[i] += a[i - 1];`.",
      trap: "Cộng `a[i]` với giá trị gốc ban đầu của `a[i - 1]` thay vì giá trị mới vừa cập nhật (dẫn đến chọn `7 5`).",
      slideRef: "C4 – Duyệt mảng (tr. 8)"
    }
  },
  {
    id: "P2-Q10", part: 2, num: 10, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {2, 3, 2, 5, 3, 2};
int cnt[6] = {0};
for (int x : a) cnt[x]++;
int best = 0;
for (int i = 1; i < 6; i++)
  if (cnt[i] >= cnt[best]) best = i;
cout << best << cnt[best];`,
    options: { A: "52", B: "33", C: "32", D: "23" },
    answer: "D",
    explanation: {
      summary: "Đoạn code dùng kỹ thuật **mảng đếm tần suất (counting array / frequency array)** để đếm số lần xuất hiện của từng giá trị trong `a`, sau đó tìm giá trị `best` có tần suất lớn nhất (`cnt[best]`) và in **liền nhau không có dấu cách**.",
      steps: [
        "**Dòng 1–2:** Mảng `a = {2, 3, 2, 5, 3, 2}` chứa các giá trị trong đoạn `0..5`. Mảng `cnt[6]` khởi tạo toàn `0`.",
        "**Dòng 3:** Duyệt từng `x` trong `a` và tăng `cnt[x]` lên `1`. Kết quả: `cnt[2] = 3` (số `2` xuất hiện 3 lần), `cnt[3] = 2`, `cnt[5] = 1`, còn `cnt[0] = cnt[1] = cnt[4] = 0`.",
        "**Dòng 4–6:** Ban đầu `best = 0` (`cnt[0] = 0`). Duyệt `i` từ `1` đến `5`: tại `i = 1`, `cnt[1] = 0 >= 0` → `best = 1`; tại `i = 2`, `cnt[2] = 3 >= 0` → `best = 2`; các giá trị `i = 3, 4, 5` đều có `cnt[i] < 3` nên `best` giữ nguyên bằng `2`.",
        "**Dòng 7 (In kết quả):** `cout << best << cnt[best];` in liền `2` và `3` không có dấu cách → kết quả **`23`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Bảng tần suất cnt[i] và diễn biến cập nhật best",
        headers: ["i", "cnt[i]", "So sánh cnt[i] >= cnt[best]", "best sau bước"],
        rows: [
          ["Ban đầu", "cnt[0] = 0", "—", "0"],
          ["1", "0", "0 >= 0 (Đúng)", "1"],
          ["2", "3", "3 >= 0 (Đúng)", "2"],
          ["3", "2", "2 >= 3 (Sai)", "2"],
          ["4", "0", "0 >= 3 (Sai)", "2"],
          ["5", "1", "1 >= 3 (Sai)", "2"]
        ]
      },
      distractors: {
        A: "Nhầm `best` là giá trị lớn nhất trong mảng `a` (số `5`) và gán tần suất nhầm là `2`.",
        B: "Nhầm do thấy toán tử `>=` nên tưởng `best` cập nhật lên `3`, hoặc đếm nhầm số `3` xuất hiện 3 lần.",
        C: "In ngược thứ tự (`cnt[best]` trước rồi `best` sau thành `32`), hoặc nhầm số `3` (xuất hiện 2 lần) là giá trị lớn nhất hợp lệ."
      },
      note: "Do điều kiện dùng `>=`, nếu có hai số cùng xuất hiện nhiều lần nhất (ví dụ thêm một số `3` nữa để `cnt[2] = cnt[3] = 3`), biến `best` sẽ chọn số **lớn hơn** (`3`).",
      trap: "In ngược thứ tự `cnt[best]` và `best` (ra `32`), hoặc quên kiểm tra `cout` không hề in dấu cách giữa hai số.",
      slideRef: "C4 – Mảng đếm (tr. 8)"
    }
  },
  {
    id: "P2-Q11", part: 2, num: 11, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int m[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
int s = 0;
for (int i = 0; i < 3; i++) s += m[i][i] + m[i][2 - i];
cout << s;`,
    options: { A: "15", B: "45", C: "30", D: "25" },
    answer: "C",
    explanation: {
      summary: "Vòng lặp cộng đồng thời phần tử trên **đường chéo chính** `m[i][i]` và **đường chéo phụ** `m[i][2 - i]`. Vì ma trận cỡ lẻ `3×3` và code **không** có câu lệnh loại trừ phần tử giao nhau, tâm `m[1][1] = 5` được cộng **hai lần**.",
      steps: [
        "**Dòng 1–2:** Khởi tạo ma trận `3×3` chứa các số `1..9` và biến tổng `s = 0`.",
        "**Dòng 3 (`i = 0`):** `s += m[0][0] + m[0][2]` = `0 + 1 + 3 = 4`.",
        "**Dòng 3 (`i = 1`):** `s += m[1][1] + m[1][1]` = `4 + 5 + 5 = 14` (phần tử tâm `5` nằm trên cả hai đường chéo nên bị cộng 2 lần!).",
        "**Dòng 3 (`i = 2`) & Dòng 4:** `s += m[2][2] + m[2][0]` = `14 + 9 + 7 = 30`. Lệnh `cout << s;` in **`30`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Cộng dồn hai đường chéo qua từng hàng i",
        headers: ["i", "m[i][i] (chéo chính)", "m[i][2 - i] (chéo phụ)", "Cộng thêm", "Tổng s"],
        rows: [
          ["0", "m[0][0] = 1", "m[0][2] = 3", "1 + 3 = 4", "4"],
          ["1", "m[1][1] = 5", "m[1][1] = 5", "5 + 5 = 10", "14"],
          ["2", "m[2][2] = 9", "m[2][0] = 7", "9 + 7 = 16", "30"]
        ]
      },
      distractors: {
        A: "Chỉ tính tổng đúng một đường chéo (`1 + 5 + 9 = 15`), quên mất số hạng `+ m[i][2 - i]`.",
        B: "Tính nhầm thành tổng tất cả 9 phần tử của ma trận (`1 + 2 + ... + 9 = 45`).",
        D: "Bẫy phổ biến: tự ý trừ đi phần tử tâm `5` (`30 - 5 = 25`) theo thói quen toán học dù đoạn code không hề trừ!"
      },
      note: "Nếu đề bài thực sự yêu cầu tổng các phần tử thuộc hai đường chéo (mỗi phần tử chỉ tính 1 lần) trên ma trận vuông `n×n`, cần kiểm tra `if (n % 2 == 1) s -= m[n/2][n/2];`.",
      trap: "Chọn `25` vì theo thói quen tự trừ tâm `m[1][1] = 5` dù code không có lệnh trừ.",
      slideRef: "C4 – Mảng 2 chiều (tr. 15–17)"
    }
  },
  {
    id: "P2-Q12", part: 2, num: 12, hard: false,
    prompt: "Cho biết kết quả in ra (sizeof(int) = 4):",
    code: `int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
int *p = &m[0][0];
cout << p[4] << " " << *(*(m + 1) + 1) << " " << sizeof(m[0]);`,
    options: { A: "2 5 12", B: "5 4 8", C: "5 5 4", D: "5 5 12" },
    answer: "D",
    explanation: {
      summary: "Mảng 2 chiều trong C/C++ được cấp phát **liên tiếp trong bộ nhớ theo từng hàng (row-major order)**, biểu thức `*(*(m + i) + j)` hoàn toàn tương đương `m[i][j]`, còn `m[0]` là cả một mảng con kiểu `int[3]` nên `sizeof(m[0])` tính toàn bộ 1 hàng.",
      steps: [
        "**Dòng 1–2:** 6 phần tử của `m[2][3]` xếp phẳng liên tiếp trong RAM là: `1, 2, 3, 4, 5, 6`. Con trỏ `p` trỏ tới đầu dãy (`&m[0][0]`, giá trị `1`).",
        "**Dòng 3 – Biểu thức 1 (`p[4]`):** Đếm từ `p[0] = 1` → `p[0]=1, p[1]=2, p[2]=3, p[3]=4, p[4]=5` (tức `m[1][1] = 5`).",
        "**Dòng 3 – Biểu thức 2 (`*(*(m + 1) + 1)`):** `m + 1` nhảy qua cả hàng 0 để trỏ tới hàng 1 (`&m[1]`); `*(m + 1)` là mảng hàng 1 (suy biến thành `&m[1][0]`); cộng thêm `1` được `&m[1][1]`; giải tham chiếu `*` thu được `m[1][1] = 5`.",
        "**Dòng 3 – Biểu thức 3 (`sizeof(m[0])`) & In kết quả:** `m[0]` có kiểu `int[3]` (không decay khi là toán hạng của `sizeof`) → `sizeof(m[0]) = 3 × 4 = 12`. Lệnh `cout` in **`5 5 12`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Bố trí tuyến tính của m[2][3] trong bộ nhớ",
        headers: ["Chỉ số phẳng p[k]", "p[0]", "p[1]", "p[2]", "p[3]", "p[4]", "p[5]"],
        rows: [
          ["Tọa độ m[i][j]", "m[0][0]", "m[0][1]", "m[0][2]", "m[1][0]", "m[1][1]", "m[1][2]"],
          ["Giá trị", "1", "2", "3", "4", "5", "6"],
          ["Thuộc hàng", "m[0] (12 byte)", "m[0]", "m[0]", "m[1] (12 byte)", "m[1]", "m[1]"]
        ]
      },
      distractors: {
        A: "Tính sai `p[4] = 2` (có thể nhầm chỉ số hoặc tưởng `p` trượt theo cột).",
        B: "Hiểu sai `*(*(m + 1) + 1)` thành `m[1][0] = 4` và tưởng `m[0]` decay thành con trỏ 64-bit (`sizeof = 8`).",
        C: "Nhầm `m[0]` là một phần tử đơn kiểu `int` (như mảng 1 chiều) nên tính `sizeof(m[0]) = 4` thay vì `12`."
      },
      note: "Với `int m[2][3]`: `sizeof(m) = 24` (cả mảng), `sizeof(m[0]) = 12` (1 hàng 3 phần tử), và `sizeof(m[0][0]) = 4` (1 phần tử `int`).",
      trap: "Nhầm `sizeof(m[0])` là `4` (1 `int`) hoặc `8` (kích thước con trỏ); nhớ rằng `m[0]` không bị decay bên trong toán tử `sizeof`.",
      slideRef: "C4 – Mảng 2 chiều (tr. 15, 26)"
    }
  },
  {
    id: "P2-Q13", part: 2, num: 13, hard: true,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `void f(int a[][3], int r) {
  cout << sizeof(a) << " " << sizeof(a[0]) << " " << a[1][0];
}
int main() {
  int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
  f(m, 2);
}`,
    options: { A: "8 12 4", B: "24 12 2", C: "8 8 4", D: "24 12 4" },
    answer: "A",
    explanation: {
      summary: "Trong danh sách tham số hàm, `int a[][3]` được trình biên dịch tự động chuyển thành **con trỏ tới mảng 3 phần tử** `int (*a)[3]`. Do đó `sizeof(a)` cho kích thước của **con trỏ** (`8` byte trên hệ 64-bit), còn `a[0]` vẫn là một hàng thật kiểu `int[3]` (`12` byte).",
      steps: [
        "**Dòng 5–6:** Trong `main`, khai báo `m[2][3]` (kích thước thật `2 × 3 × 4 = 24` byte) rồi truyền `m` vào hàm `f`. Khi truyền, `m` decay thành con trỏ tới hàng đầu tiên `&m[0]` có kiểu `int (*)[3]`.",
        "**Dòng 1–2 – `sizeof(a)`:** Vì `a` là tham số hàm kiểu `int (*a)[3]` (một con trỏ), trên hệ 64-bit `sizeof(a) = 8`.",
        "**Dòng 2 – `sizeof(a[0])`:** `a[0]` tương đương `*a`, là hàng đầu tiên có kiểu thật `int[3]` (mảng 3 `int`) → `sizeof(a[0]) = 3 × 4 = 12`.",
        "**Dòng 2 – `a[1][0]` & In kết quả:** `a[1][0]` truy cập phần tử đầu của hàng 1 là `m[1][0] = 4`. Lệnh `cout` in **`8 12 4`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "So sánh kiểu và sizeof trong main() so với trong hàm f()",
        headers: ["Biểu thức", "Kiểu dữ liệu thực tế", "Giá trị (64-bit, int=4B)"],
        rows: [
          ["m (trong main)", "int[2][3] (mảng thật)", "sizeof(m) = 24"],
          ["a (tham số trong f)", "int (*)[3] (con trỏ tới hàng 3 int)", "sizeof(a) = 8"],
          ["a[0] (trong f)", "int[3] (1 hàng 3 phần tử int)", "sizeof(a[0]) = 12"],
          ["a[1][0] (trong f)", "int (tham chiếu tới m[1][0])", "4"]
        ]
      },
      distractors: {
        B: "Vừa nhầm `sizeof(a) = 24` (tưởng vẫn còn đủ mảng 2×3) vừa đọc nhầm `a[1][0]` theo cột thành `2` (`m[0][1]`).",
        C: "Suy luận quá đà: tưởng `a[0]` cũng bị decay thành con trỏ `int*` nên cho `sizeof(a[0]) = 8`, quên rằng `a` có kiểu `int (*)[3]` nên `*a` (`a[0]`) có kiểu `int[3]`.",
        D: "Bẫy phổ biến nhất: quên quy tắc array-to-pointer decay ở tham số hàm nên tính `sizeof(a) = 2 × 3 × 4 = 24` giống như trong `main`."
      },
      note: "Chính vì `a` là `int (*a)[3]` nên khi viết tham số mảng 2 chiều cho hàm, ta **bắt buộc** phải ghi rõ số cột (`3`) để trình biên dịch biết bước nhảy của `a + 1` là `3 × 4 = 12` byte.",
      trap: "Tưởng `sizeof(a)` trong hàm bằng `24` (kích thước cả mảng `m`), hoặc tưởng `sizeof(a[0])` bằng `8` (kích thước con trỏ).",
      slideRef: "C4 (tr. 15, 26) & C5 (tr. 5)"
    }
  },
  {
    id: "P2-Q14", part: 2, num: 14, hard: false,
    prompt: "Khai báo nào gây LỖI BIÊN DỊCH?",
    code: `int a[3] = {1, 2, 3, 4}; // (1)
int b[] = {1, 2};        // (2)
int c[5] = {};           // (3)
int d[2][2] = {1, 2, 3}; // (4)`,
    options: { A: "(2)", B: "(4)", C: "(3)", D: "(1)" },
    answer: "D",
    explanation: {
      summary: "Trong C/C++, danh sách khởi tạo mảng được phép có **ít hơn** số phần tử khai báo (phần còn thiếu tự động điền `0`), hoặc để trống kích thước để trình biên dịch tự đếm; nhưng cung cấp **nhiều giá trị hơn** kích thước khai báo sẽ gây **lỗi biên dịch (compile error)**.",
      steps: [
        "**Dòng 1 – `(1)`:** Khai báo `int a[3]` chỉ chứa tối đa `3` phần tử nhưng lại cung cấp `4` giá trị `{1, 2, 3, 4}` → lỗi biên dịch `too many initializers for 'int [3]'`.",
        "**Dòng 2 – `(2)`:** Bỏ trống kích thước trong `[]` khi có danh sách khởi tạo là hợp lệ; trình biên dịch tự suy ra `b` có `2` phần tử (`int b[2]`).",
        "**Dòng 3 – `(3)`:** `int c[5] = {};` hoàn toàn hợp lệ trong C++ (và C23), khởi tạo tất cả 5 phần tử của `c` bằng `0`.",
        "**Dòng 4 – `(4)`:** Khởi tạo phẳng `int d[2][2] = {1, 2, 3};` hợp lệ, điền lần lượt `{{1, 2}, {3, 0}}`. Vậy chỉ duy nhất **(1)** gây lỗi biên dịch, khớp với đáp án **D**."
      ],
      trace: {
        title: "Kiểm tra tính hợp lệ của từng khai báo mảng",
        headers: ["Dòng", "Khai báo", "Hợp lệ?", "Kết quả / Lý do"],
        rows: [
          ["1", "int a[3] = {1, 2, 3, 4};", "LỖI", "Thừa phần tử (4 > 3) → too many initializers"],
          ["2", "int b[] = {1, 2};", "Hợp lệ", "Tự suy ra kích thước = 2"],
          ["3", "int c[5] = {};", "Hợp lệ", "Khởi tạo toàn bộ 5 phần tử bằng 0"],
          ["4", "int d[2][2] = {1, 2, 3};", "Hợp lệ", "Điền liên tiếp {{1, 2}, {3, 0}}"]
        ]
      },
      distractors: {
        A: "`int b[] = {1, 2};` hoàn toàn hợp lệ; chỉ bị lỗi nếu viết `int b[];` mà KHÔNG có danh sách khởi tạo đi kèm.",
        B: "Mảng 2 chiều hoàn toàn được phép khởi tạo bằng danh sách phẳng ít phần tử hơn tổng số ô (`3 <= 4`); phần tử thiếu `d[1][1]` tự động là `0`.",
        C: "Nhiều bạn học C chuẩn cũ (C99/C11) nhầm rằng `{}` rỗng là lỗi; trong C++ (ngôn ngữ của môn ET2031), `{}` là cú pháp chuẩn để zero-initialize toàn bộ mảng."
      },
      note: "Cũng lưu ý: `int b[];` (vừa không ghi kích thước, vừa không khởi tạo) hoặc `int m[][] = {{1, 2}};` (bỏ trống số cột) mới là các trường hợp gây lỗi biên dịch.",
      trap: "Nhầm `int c[5] = {};` hoặc khởi tạo phẳng `int d[2][2] = {1, 2, 3};` là sai cú pháp, trong khi lỗi rõ ràng nằm ngay ở dòng `(1)` do thừa phần tử.",
      slideRef: "C4 – Khai báo mảng (tr. 5)"
    }
  },
  {
    id: "P2-Q15", part: 2, num: 15, hard: true,
    prompt: "Trên máy little-endian, cho biết kết quả in ra:",
    code: `int a[3] = {1, 258, 3}, b[3] = {0};
memcpy(b, a, 5);
cout << b[0] << " " << b[1] << " " << b[2];`,
    options: { A: "1 258 3", B: "1 0 0", C: "1 2 0", D: "1 258 0" },
    answer: "C",
    explanation: {
      summary: "Tham số thứ 3 của hàm `memcpy(dst, src, num)` là **số BYTE** cần sao chép, KHÔNG phải số phần tử! Trên kiến trúc **little-endian** (như x86/x64), byte có trọng số thấp nhất (LSB) của một số nguyên được lưu ở địa chỉ thấp nhất (đầu tiên).",
      steps: [
        "**Dòng 1:** Mảng `a` gồm 3 số `int` (mỗi số 4 byte, tổng 12 byte): `a[0] = 1 = 0x00000001`, `a[1] = 258 = 256 + 2 = 0x00000102`, `a[2] = 3 = 0x00000003`. Mảng `b` khởi tạo toàn byte `0x00`.",
        "**Dòng 1 (Biểu diễn little-endian của `a`):** 4 byte của `a[0]` là `01 00 00 00`; 4 byte của `a[1]` là `02 01 00 00` (byte thấp nhất `0x02` nằm ở vị trí đầu tiên — byte thứ 5 của mảng `a`).",
        "**Dòng 2:** `memcpy(b, a, 5);` chép đúng **5 byte** đầu tiên từ `a` sang `b`: 4 byte đầu chép trọn `a[0]` (`01 00 00 00` → `b[0] = 1`), và byte thứ 5 chép đúng `0x02` vào byte đầu tiên của `b[1]`.",
        "**Dòng 3 (In kết quả):** 4 byte của `b[1]` trở thành `02 00 00 00` → `b[1] = 2`; `b[2]` chưa bị động tới nên vẫn là `0`. Lệnh `cout` in **`1 2 0`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "So sánh từng byte (little-endian) của a và b sau memcpy(b, a, 5)",
        headers: ["Phần tử", "Byte (địa chỉ thấp → cao) của a", "Số byte được chép", "Byte của b sau memcpy", "Giá trị của b"],
        rows: [
          ["[0]", "01  00  00  00", "4 byte (byte 0..3)", "01  00  00  00", "b[0] = 1"],
          ["[1]", "02  01  00  00  (258)", "1 byte (chỉ byte 4: 02)", "02  00  00  00", "b[1] = 2"],
          ["[2]", "03  00  00  00", "0 byte", "00  00  00  00", "b[2] = 0"]
        ]
      },
      distractors: {
        A: "Nhầm tham số `5` là số phần tử cần chép (tưởng chép hết cả 3 phần tử của `a` sang `b`).",
        B: "Nghĩ chép thiếu 4 byte cho `a[1]` thì `b[1]` vẫn bằng `0` (hoặc tưởng hệ big-endian nên byte đầu tiên của `0x00000102` là `0x00`).",
        D: "Nhầm `5` byte đủ để chép trọn cả `a[0]` lẫn `a[1]` (`258`), trong khi 2 số `int` cần tới `8` byte."
      },
      note: "Cách viết đúng để sao chép `n` phần tử mảng `int` là `memcpy(b, a, n * sizeof(int));` (hoặc `memcpy(b, a, sizeof(a));` khi chép toàn bộ mảng cùng kích thước).",
      trap: "Nhầm đơn vị tham số thứ 3 của `memcpy` là số phần tử thay vì số byte, hoặc quên quy tắc little-endian đặt byte thấp `0x02` lên đầu.",
      slideRef: "C4 – Biểu diễn byte mảng (tr. 6)"
    }
  },
  {
    id: "P2-Q16", part: 2, num: 16, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {3, 7, 9, 7, 2};
int i;
for (i = 0; i < 5; i++)
  if (a[i] == 7) break;
cout << i << " ";
for (i = 4; i >= 0 && a[i] != 7; i--);
cout << i;`,
    options: { A: "1 3", B: "3 3", C: "5 3", D: "1 1" },
    answer: "A",
    explanation: {
      summary: "Hai vòng lặp thực hiện **tìm kiếm tuyến tính (linear search)** theo hai chiều ngược nhau: vòng 1 tìm vị trí xuất hiện **đầu tiên** của `7` từ trái sang phải, vòng 2 dùng thân rỗng (`;`) để lùi từ cuối về đầu tìm vị trí xuất hiện **cuối cùng** của `7`.",
      steps: [
        "**Dòng 1–2:** Mảng `a = {3, 7, 9, 7, 2}` có hai phần tử bằng `7` tại chỉ số `1` và `3`. Biến `i` khai báo ngoài vòng `for` nên vẫn dùng được sau khi thoát vòng lặp.",
        "**Dòng 3–5 (Vòng lặp 1):** `i = 0`: `a[0] = 3 != 7`; `i = 1`: `a[1] = 7 == 7` → gặp `break;` thoát ngay vòng lặp mà không tăng `i`. Lệnh `cout` in `1 `.",
        "**Dòng 6 (Vòng lặp 2):** Chú ý dấu `;` ở cuối dòng là thân rỗng có chủ đích — vòng lặp chỉ lặp giảm `i` chừng nào `i >= 0 && a[i] != 7`. Tại `i = 4`: `a[4] = 2 != 7` → giảm `i` xuống `3`. Tại `i = 3`: `a[3] = 7`, điều kiện `a[3] != 7` sai → dừng ngay với `i = 3`.",
        "**Dòng 7 (In kết quả):** In tiếp `3` → kết quả toàn bài là **`1 3`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Lần vết biến i qua hai vòng lặp tìm kiếm",
        headers: ["Vòng lặp", "i", "a[i]", "Điều kiện / Hành động", "i khi dừng"],
        rows: [
          ["Vòng 1 (từ trái)", "0", "3", "a[0] == 7 sai → i++", "—"],
          ["Vòng 1 (từ trái)", "1", "7", "a[1] == 7 đúng → break", "i = 1 (in 1)"],
          ["Vòng 2 (từ phải)", "4", "2", "a[4] != 7 đúng → i--", "—"],
          ["Vòng 2 (từ phải)", "3", "7", "a[3] != 7 sai → thoát for", "i = 3 (in 3)"]
        ]
      },
      distractors: {
        B: "Quên tác dụng của `break;` ở vòng 1 (tưởng tìm vị trí cuối cùng giống vòng 2 nên in `3 3`).",
        C: "Tưởng vòng 1 chạy hết đến `i = 5` mới dừng (bỏ qua lệnh `break;`).",
        D: "Tưởng vòng 2 lùi tiếp qua `a[3]` tới tận `a[1]` (bỏ qua việc điều kiện `a[i] != 7` đã sai ngay tại `i = 3`)."
      },
      note: "Nếu giá trị cần tìm (ví dụ `7`) không có trong mảng, vòng 1 sẽ dừng với `i = 5` (bằng `n`), còn vòng 2 sẽ dừng với `i = -1`.",
      trap: "Bỏ sót dấu `;` ở cuối dòng 6 hoặc nhầm thứ tự kiểm tra điều kiện của vòng lặp `for` (kiểm tra điều kiện trước khi thực hiện `i--`).",
      slideRef: "C4 – Bài tập tìm kiếm (tr. 11)"
    }
  },
  {
    id: "P2-Q17", part: 2, num: 17, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {1, 2, 3, 4};
int s = 0, i;
for (i = 0; i < 4; i++);
  s += a[i - 1];
cout << s;`,
    options: { A: "10", B: "Lỗi biên dịch", C: "0", D: "4" },
    answer: "D",
    explanation: {
      summary: "Dấu chấm phẩy `;` đặt ngay sau `for (i = 0; i < 4; i++);` tạo thành một **câu lệnh rỗng (empty statement)** đóng vai trò là toàn bộ thân vòng lặp! Trong C/C++, **thụt lề (indentation)** không có ý nghĩa cú pháp, nên dòng `s += a[i - 1];` nằm **ngoài** vòng lặp và chỉ chạy đúng 1 lần.",
      steps: [
        "**Dòng 1–2:** Khởi tạo mảng `a = {1, 2, 3, 4}`, biến tổng `s = 0`, và khai báo `i` ở phạm vi bên ngoài vòng `for` (nên sau vòng lặp `i` vẫn còn sống).",
        "**Dòng 3:** Vòng `for (i = 0; i < 4; i++);` chạy thân rỗng với `i = 0, 1, 2, 3`, sau đó tăng `i` lên `4`, thấy `4 < 4` sai thì thoát vòng lặp với `i = 4`.",
        "**Dòng 4:** Lệnh `s += a[i - 1];` chạy đúng 1 lần sau khi vòng `for` đã kết thúc. Với `i = 4`, ta có `a[i - 1] = a[3] = 4` → `s = 0 + 4 = 4`.",
        "**Dòng 5 (In kết quả):** `cout << s;` in ra **`4`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Diễn biến vòng lặp rỗng và lệnh ngoài vòng lặp",
        headers: ["Dòng", "Hành động", "i", "s"],
        rows: [
          ["Dòng 2", "Khởi tạo s = 0", "(chưa gán)", "0"],
          ["Dòng 3", "for chạy thân rỗng ; (i = 0 → 1 → 2 → 3 → 4)", "4 (khi thoát)", "0"],
          ["Dòng 4", "Chạy 1 lần: s += a[4 - 1] → s += a[3] (4)", "4", "4"],
          ["Dòng 5", "cout << s", "4", "In ra: 4"]
        ]
      },
      distractors: {
        A: "Bẫy kinh điển: tin vào thụt lề ở dòng 4 mà không nhìn thấy dấu `;` cuối dòng 3, tưởng cộng dồn `1 + 2 + 3 + 4 = 10` (thực ra nếu bỏ `;` thì `i = 0` còn truy cập `a[-1]` gây UB!).",
        B: "Nhầm rằng `i` không dùng được ở dòng 4 (chỉ lỗi nếu viết `for (int i = 0; ...)` bên trong `for`, còn ở đây `int i;` đã khai báo ở dòng 2).",
        C: "Nghĩ vòng lặp rỗng nên bỏ qua luôn lệnh `s += a[i - 1];`, dẫn đến `s` vẫn bằng `0`."
      },
      note: "Chú ý thêm: nếu sửa bỏ dấu `;` ở dòng 3 mà giữ nguyên `a[i - 1]`, khi `i = 0` chương trình sẽ đọc `a[-1]` (truy cập ngoài biên mảng — UB)! Cách đúng để tính tổng là bỏ `;` và viết `s += a[i];`.",
      trap: "Tin vào thụt lề đẹp mắt mà bỏ sót dấu `;` ngay cuối dòng `for`.",
      slideRef: "C1 – Dấu ; kết thúc câu lệnh (tr. 13)"
    }
  },
  {
    id: "P2-Q18", part: 2, num: 18, hard: false,
    prompt: "Cho biết kết quả in ra (vị trí tìm thấy và số lần lặp):",
    code: `int a[] = {1, 3, 5, 7, 9, 11, 13};
int lo = 0, hi = 6, key = 11, steps = 0, pos = -1;
while (lo <= hi) {
  int mid = (lo + hi) / 2;
  steps++;
  if (a[mid] == key) { pos = mid; break; }
  if (a[mid] < key) lo = mid + 1; else hi = mid - 1;
}
cout << pos << " " << steps;`,
    options: { A: "11 2", B: "6 2", C: "5 2", D: "5 3" },
    answer: "C",
    explanation: {
      summary: "Đoạn code cài đặt **tìm kiếm nhị phân (Binary Search)** trên mảng đã sắp xếp tăng dần: mỗi bước tính chỉ số giữa `mid = (lo + hi) / 2` (chia nguyên) và thu hẹp một nửa khoảng tìm kiếm `[lo, hi]`.",
      steps: [
        "**Dòng 1–2:** Mảng `a` gồm 7 phần tử: `a[0]=1, a[1]=3, a[2]=5, a[3]=7, a[4]=9, a[5]=11, a[6]=13`. Khởi tạo `lo = 0, hi = 6, key = 11, steps = 0, pos = -1`.",
        "**Dòng 3–8 (Lần lặp 1):** `lo = 0 <= hi = 6`. Tính `mid = (0 + 6) / 2 = 3`, `steps` tăng thành `1`. Ta có `a[3] = 7 < 11` nên cập nhật `lo = mid + 1 = 4` (giữ `hi = 6`).",
        "**Dòng 3–8 (Lần lặp 2):** `lo = 4 <= hi = 6`. Tính `mid = (4 + 6) / 2 = 5`, `steps` tăng thành `2`. Ta có `a[5] = 11 == key` → gán `pos = 5` và `break;` thoát vòng lặp.",
        "**Dòng 9 (In kết quả):** `cout << pos << \" \" << steps;` in ra **`5 2`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Lần vết tìm kiếm nhị phân với key = 11",
        headers: ["Lần lặp (steps)", "lo", "hi", "mid = (lo+hi)/2", "a[mid]", "So sánh & cập nhật"],
        rows: [
          ["1", "0", "6", "3", "7", "7 < 11 → lo = 3 + 1 = 4"],
          ["2", "4", "6", "5", "11", "11 == 11 → pos = 5, break"]
        ]
      },
      distractors: {
        A: "Nhầm `pos` là giá trị `11` (`a[mid]`) thay vì chỉ số vị trí `5` (`mid`).",
        B: "Đếm chỉ số mảng bắt đầu từ `1` (coi `11` đứng ở vị trí thứ 6) thay vì chỉ số 0-based của C/C++.",
        D: "Tính sai `lo` ở bước 1 (ví dụ quên `+ 1`, đặt `lo = mid = 3` → `mid = (3+6)/2 = 4` → thêm 1 bước nữa mới tới `5`, ra `steps = 3`)."
      },
      note: "Để tránh tràn số nguyên khi `lo + hi` rất lớn, trong thực tế nên viết `int mid = lo + (hi - lo) / 2;`.",
      trap: "Nhầm `pos` lưu giá trị phần tử (`11`) thay vì chỉ số (`5`), hoặc đếm chỉ số mảng bắt đầu từ `1`.",
      slideRef: "C4 – Tìm kiếm nhị phân (tr. 8)"
    }
  },
  {
    id: "P2-Q19", part: 2, num: 19, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {4, 9, 2, 9, 1};
int k = 0;
for (int i = 1; i < 5; i++)
  if (a[i] >= a[k]) k = i;
cout << k;`,
    options: { A: "3", B: "4", C: "1", D: "9" },
    answer: "A",
    explanation: {
      summary: "Vòng lặp tìm **chỉ số** của phần tử lớn nhất, và vì điều kiện dùng toán tử **`>=` (lớn hơn hoặc bằng)** nên khi gặp giá trị bằng với max hiện tại, biến `k` vẫn được cập nhật → trả về vị trí xuất hiện **cuối cùng** của giá trị lớn nhất.",
      steps: [
        "**Dòng 1–2:** Mảng `a = {4, 9, 2, 9, 1}` có hai phần tử lớn nhất cùng bằng `9` tại chỉ số `1` và `3`. Khởi tạo `k = 0` (`a[0] = 4`).",
        "**Dòng 3–4 (`i = 1, 2`):** `i = 1`: `a[1] = 9 >= a[0] = 4` (đúng) → `k = 1`. `i = 2`: `a[2] = 2 >= a[1] = 9` (sai) → `k` giữ `1`.",
        "**Dòng 3–4 (`i = 3, 4`):** `i = 3`: `a[3] = 9 >= a[1] = 9` (đúng nhờ dấu `=`) → cập nhật `k = 3`. `i = 4`: `a[4] = 1 >= 9` (sai) → `k` giữ `3`.",
        "**Dòng 5 (In kết quả):** `cout << k;` in chỉ số **`3`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Diễn biến biến chỉ số k qua từng lượt lặp",
        headers: ["i", "a[i]", "a[k] hiện tại", "a[i] >= a[k]?", "k sau bước"],
        rows: [
          ["Ban đầu", "—", "a[0] = 4", "—", "0"],
          ["1", "9", "a[0] = 4", "9 >= 4 (Đúng)", "1"],
          ["2", "2", "a[1] = 9", "2 >= 9 (Sai)", "1"],
          ["3", "9", "a[1] = 9", "9 >= 9 (Đúng)", "3"],
          ["4", "1", "a[3] = 9", "1 >= 9 (Sai)", "3"]
        ]
      },
      distractors: {
        B: "Đếm chỉ số mảng bắt đầu từ `1` (coi phần tử `9` thứ hai đứng ở vị trí `4`) thay vì 0-based.",
        C: "Đọc nhầm toán tử `>=` thành `>` (nếu là `>` thì tại `i = 3`, `9 > 9` sai nên `k` dừng ở vị trí đầu tiên là `1`).",
        D: "Nhầm `cout << k;` là in **giá trị lớn nhất** `a[k] = 9` thay vì in **chỉ số** `k = 3`."
      },
      note: "Ghi nhớ quy tắc tìm vị trí max: dùng `>` lấy vị trí xuất hiện **đầu tiên** (`1`), dùng `>=` lấy vị trí xuất hiện **cuối cùng** (`3`).",
      trap: "Bỏ qua dấu `=` trong `>=` (chọn `1`) hoặc nhầm in giá trị `9` thay vì chỉ số `k`.",
      slideRef: "C4 – Tìm max/min (tr. 11)"
    }
  },
  {
    id: "P2-Q20", part: 2, num: 20, hard: false,
    prompt: "Cho int a[4][5]; và giả sử địa chỉ của a[0][0] là 2000 (thập phân), sizeof(int) = 4. Địa chỉ của a[2][3] là:",
    code: null,
    options: { A: "2044", B: "2052", C: "2048", D: "2026" },
    answer: "B",
    explanation: {
      summary: "Mảng 2 chiều `T a[R][C]` trong C/C++ được lưu liên tiếp trong bộ nhớ theo **thứ tự hàng (row-major order)**. Công thức tính địa chỉ phần tử `a[i][j]` là: **`&a[i][j] = base + (i × C + j) × sizeof(T)`** (nhân với **số cột `C`**, KHÔNG phải số hàng `R`).",
      steps: [
        "**Bước 1 – Xác định các tham số:** Mảng `int a[4][5]` có số hàng `R = 4`, **số cột `C = 5`**, địa chỉ gốc `base = &a[0][0] = 2000`, kích thước mỗi phần tử `sizeof(int) = 4` byte.",
        "**Bước 2 – Tính chỉ số tuyến tính (số phần tử đứng trước `a[2][3]`):** Để đến `a[2][3]`, phải đi qua trọn `2` hàng đầu (hàng 0 và hàng 1, mỗi hàng `5` phần tử → `2 × 5 = 10` phần tử) cộng thêm `3` phần tử đầu của hàng 2 → tổng cộng `2 × 5 + 3 = 13` phần tử.",
        "**Bước 3 – Quy đổi ra byte và cộng địa chỉ gốc:** Độ lệch byte = `13 × 4 = 52` byte. Địa chỉ của `a[2][3]` = `2000 + 52 =` **`2052`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Phân bổ địa chỉ từng hàng của mảng int a[4][5] (mỗi hàng 5 × 4 = 20 byte)",
        headers: ["Hàng", "Các phần tử", "Địa chỉ bắt đầu", "Địa chỉ a[i][3]"],
        rows: [
          ["Hàng 0", "a[0][0] .. a[0][4]", "2000", "2000 + 3×4 = 2012"],
          ["Hàng 1", "a[1][0] .. a[1][4]", "2020", "2020 + 3×4 = 2032"],
          ["Hàng 2", "a[2][0] .. a[2][4]", "2040", "2040 + 3×4 = 2052  ← cần tìm"],
          ["Hàng 3", "a[3][0] .. a[3][4]", "2060", "2060 + 3×4 = 2072"]
        ]
      },
      distractors: {
        A: "Nhân nhầm `i` với **số hàng** `4` thay vì số cột `5`: `2000 + (2 × 4 + 3) × 4 = 2000 + 44 = 2044`.",
        C: "Tính nhầm chỉ số hàng/cột (ví dụ lấy `(2 × 5 + 2) × 4 = 48` → `2048`, hoặc nhầm kích thước hàng).",
        D: "Nhầm `sizeof(int) = 2` byte (`2000 + 13 × 2 = 2026`), dù đề bài đã cho rõ `sizeof(int) = 4`."
      },
      note: "Mẹo kiểm tra nhanh: mỗi hàng có `5` phần tử `int` chiếm `5 × 4 = 20` byte → đầu hàng 2 là `2000 + 2×20 = 2040`, dịch thêm 3 phần tử là `+ 12` → `2052`.",
      trap: "Nhân nhầm `i` với số hàng (`4`) thay vì số cột (`5`), hoặc quên nhân với `sizeof(int) = 4`.",
      slideRef: "C4 – Mảng 2 chiều (tr. 15)"
    }
  },
  {
    id: "P2-Q21", part: 2, num: 21, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {1, 2, 3};
for (int x : a) x *= 2;
for (int &y : a) y += 1;
for (int x : a) cout << x << " ";`,
    options: { A: "2 3 4", B: "2 4 6", C: "3 5 7", D: "1 2 3" },
    answer: "A",
    explanation: {
      summary: "Trong vòng lặp **range-based for (C++11)**, viết `for (int x : a)` sẽ tạo **bản sao (copy)** của từng phần tử nên sửa `x` KHÔNG ảnh hưởng tới mảng gốc; muốn sửa trực tiếp phần tử trong mảng phải dùng **tham chiếu (reference)** `for (int &y : a)`.",
      steps: [
        "**Dòng 1:** Khởi tạo mảng `a = {1, 2, 3}`.",
        "**Dòng 2:** `for (int x : a) x *= 2;` sao chép lần lượt `1, 2, 3` vào biến cục bộ `x` rồi nhân đôi bản sao đó. Mảng `a` không hề thay đổi, vẫn là `{1, 2, 3}`.",
        "**Dòng 3:** `for (int &y : a) y += 1;` gắn tham chiếu `y` trực tiếp vào từng ô nhớ của mảng `a`, nên `y += 1` tăng trực tiếp `a[0], a[1], a[2]` thành `{2, 3, 4}`.",
        "**Dòng 4 (In kết quả):** In từng phần tử của `a` cách nhau bởi dấu cách → kết quả **`2 3 4`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Trạng thái mảng a sau từng vòng lặp range-for",
        headers: ["Dòng", "Cú pháp vòng lặp", "Cơ chế", "Mảng a sau vòng lặp"],
        rows: [
          ["Dòng 1", "int a[] = {1, 2, 3};", "Khởi tạo", "{1, 2, 3}"],
          ["Dòng 2", "for (int x : a) x *= 2;", "Bản sao (by value) → không đổi a", "{1, 2, 3}"],
          ["Dòng 3", "for (int &y : a) y += 1;", "Tham chiếu (by reference) → sửa a", "{2, 3, 4}"],
          ["Dòng 4", "for (int x : a) cout << x...", "Đọc & in ra màn hình", "In: 2 3 4"]
        ]
      },
      distractors: {
        B: "Ngược hoàn toàn quy tắc: tưởng dòng 2 đổi mảng thành `{2, 4, 6}` còn dòng 3 không có tác dụng.",
        C: "Tưởng cả hai vòng lặp đều sửa được mảng gốc: `{1, 2, 3}` × 2 → `{2, 4, 6}`, rồi + 1 → `{3, 5, 7}`.",
        D: "Tưởng cả hai vòng range-for đều chỉ đọc, không thể sửa đổi mảng gốc nên giữ nguyên `{1, 2, 3}`."
      },
      note: "Khi chỉ cần đọc phần tử của mảng/vector kiểu lớn (như `string`, `struct`), nên viết `for (const auto &x : a)` để vừa tránh copy tốn bộ nhớ vừa đảm bảo không vô tình sửa dữ liệu.",
      trap: "Quên dấu `&` khiến tưởng vòng `for (int x : a) x *= 2;` đã nhân đôi các phần tử trong mảng `a` (chọn nhầm `3 5 7`).",
      slideRef: "C4 – Tham chiếu (tr. 18)"
    }
  },
  {
    id: "P2-Q22", part: 2, num: 22, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "a1b22c333";
int d[10] = {};
for (int i = 0; s[i]; i++)
  if (s[i] >= '0' && s[i] <= '9') d[s[i] - '0']++;
cout << d[1] << d[2] << d[3] << d[0];`,
    options: { A: "1231", B: "1230", C: "0000", D: "1223" },
    answer: "B",
    explanation: {
      summary: "Biểu thức `s[i] - '0'` dựa vào việc mã ASCII của các chữ số `'0'..'9'` (`48..57`) liên tiếp nhau để đổi ký tự chữ số sang giá trị nguyên `0..9`. Điều kiện lặp `s[i]` tự động dừng ngay khi gặp ký tự kết thúc xâu `'\\0'` (mã ASCII = `0`).",
      steps: [
        "**Dòng 1–2:** Xâu `s` lưu 10 byte: `'a','1','b','2','2','c','3','3','3','\\0'`. Mảng đếm `d[10]` khởi tạo toàn `0`.",
        "**Dòng 3–4:** Vòng lặp duyệt từng ký tự đến trước `'\\0'` (vì khi `s[9] == '\\0'`, giá trị là `0` tương đương `false` → dừng ngay). Các chữ cái `'a', 'b', 'c'` không thỏa `>= '0' && <= '9'` nên bị bỏ qua.",
        "**Dòng 4 (Đếm chữ số):** `'1'` gặp 1 lần → `d[1] = 1`; `'2'` gặp 2 lần → `d[2] = 2`; `'3'` gặp 3 lần → `d[3] = 3`; chữ số `'0'` không xuất hiện lần nào → `d[0] = 0`.",
        "**Dòng 5 (In kết quả):** Chú ý thứ tự in liền không dấu cách: `d[1]`, `d[2]`, `d[3]`, `d[0]` → kết quả **`1230`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Quét xâu s = \"a1b22c333\" và cập nhật mảng đếm d",
        headers: ["Chỉ số i", "Ký tự s[i]", "Là chữ số '0'..'9'?", "Cập nhật d[...]"],
        rows: [
          ["0, 2, 5", "'a', 'b', 'c'", "Sai", "Bỏ qua"],
          ["1", "'1'", "Đúng ('1'-'0' = 1)", "d[1] = 1"],
          ["3, 4", "'2', '2'", "Đúng ('2'-'0' = 2)", "d[2] = 1 → 2"],
          ["6, 7, 8", "'3', '3', '3'", "Đúng ('3'-'0' = 3)", "d[3] = 1 → 2 → 3"],
          ["9", "'\\0' (ASCII 0)", "Điều kiện s[i] sai → dừng", "d[0] giữ nguyên = 0"]
        ]
      },
      distractors: {
        A: "Bẫy kinh điển: nhầm rằng ký tự kết thúc xâu `'\\0'` (mã ASCII `0`) được đếm vào `d[0]`, nên chọn `1231`. Thực tế vòng lặp dừng trước khi vào thân vòng lặp, và `'\\0'` (0) cũng khác `'0'` (48)!",
        C: "Nhầm rằng `s[i] - '0'` trừ sai hoặc điều kiện `s[i]` dừng ngay ở `i = 0` nên toàn bộ `d` bằng `0`.",
        D: "Đếm nhầm số lần xuất hiện của chữ số `'2'` và `'3'` trong xâu `\"a1b22c333\"` (có hai số `2` và ba số `3`, không phải in ra `d[0]` cuối)."
      },
      note: "Phân biệt thật rõ: `'\\0'` có giá trị số là `0` (ký tự null kết thúc xâu), còn ký tự chữ số `'0'` có mã ASCII là `48`!",
      trap: "Đếm nhầm ký tự `'\\0'` cuối xâu vào `d[0]` (chọn `1231`), hoặc không để ý thứ tự in `d[0]` đặt ở cuối cùng.",
      slideRef: "C4 – Xâu ký tự (tr. 12–13)"
    }
  },
  {
    id: "P2-Q23", part: 2, num: 23, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {1, 1, 2, 2, 2, 3, 5, 5};
int n = 8, k = 1;
for (int i = 1; i < n; i++)
  if (a[i] != a[k - 1]) a[k++] = a[i];
cout << k << " " << a[k - 1] << " " << a[k];`,
    options: { A: "4 5 2", B: "4 5 0", C: "5 5 2", D: "4 5 5" },
    answer: "A",
    explanation: {
      summary: "Đây là kỹ thuật **hai chỉ số (two pointers)** loại phần tử trùng trên mảng đã sắp xếp (giống `std::unique`): các giá trị khác nhau được **dồn lên đầu mảng** `a[0..k-1]`, còn **phần đuôi `a[k..n-1]` KHÔNG bị xóa hay gán về `0`** mà vẫn giữ nguyên dữ liệu cũ!",
      steps: [
        "**Dòng 1–2:** Mảng ban đầu `a = {1, 1, 2, 2, 2, 3, 5, 5}` (`n = 8`). Khởi tạo `k = 1` (đã giữ lại phần tử đầu `a[0] = 1`).",
        "**Dòng 3–4 (`i = 1..4`):** `i = 1`: `a[1] = 1 == a[0]` → bỏ qua. `i = 2`: `a[2] = 2 != a[0] = 1` → ghi `a[1] = 2`, `k = 2` → `a = {1, 2, 2, 2, 2, 3, 5, 5}`. Với `i = 3, 4`: `a[i] = 2 == a[1]` → bỏ qua.",
        "**Dòng 3–4 (`i = 5..7`):** `i = 5`: `a[5] = 3 != a[1] = 2` → ghi `a[2] = 3`, `k = 3` → `a = {1, 2, 3, 2, 2, 3, 5, 5}`. `i = 6`: `a[6] = 5 != a[2] = 3` → ghi `a[3] = 5`, `k = 4` → `a = {1, 2, 3, 5, 2, 3, 5, 5}`. `i = 7`: `a[7] = 5 == a[3]` → bỏ qua.",
        "**Dòng 5 (In kết quả):** Ta có `k = 4`, `a[k - 1] = a[3] = 5`, và phần tử ngay sau vùng kết quả `a[k] = a[4]` vẫn giữ giá trị cũ là `2` → in ra **`4 5 2`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Diễn biến dồn phần tử không trùng lên đầu mảng a",
        headers: ["i", "a[i]", "a[k - 1]", "Hành động", "k", "Mảng a sau bước"],
        rows: [
          ["1", "1", "a[0] = 1", "Trùng → bỏ qua", "1", "{1, 1, 2, 2, 2, 3, 5, 5}"],
          ["2", "2", "a[0] = 1", "Khác → a[1] = 2", "2", "{1, 2, 2, 2, 2, 3, 5, 5}"],
          ["3, 4", "2, 2", "a[1] = 2", "Trùng → bỏ qua", "2", "{1, 2, 2, 2, 2, 3, 5, 5}"],
          ["5", "3", "a[1] = 2", "Khác → a[2] = 3", "3", "{1, 2, 3, 2, 2, 3, 5, 5}"],
          ["6", "5", "a[2] = 3", "Khác → a[3] = 5", "4", "{1, 2, 3, 5, 2, 3, 5, 5}"],
          ["7", "5", "a[3] = 5", "Trùng → bỏ qua", "4", "{1, 2, 3, 5, [2], 3, 5, 5}"]
        ]
      },
      distractors: {
        B: "Bẫy phổ biến: tưởng sau khi loại trùng thì các ô trống phía sau `a[k]` tự động trở về `0`.",
        C: "Đếm sai số phần tử khác nhau (mảng chỉ có 4 giá trị phân biệt là `1, 2, 3, 5`, không phải `5`).",
        D: "Nhầm rằng phần tử ngay sau `5` là số `5` bị trùng lặp còn sót lại (`a[4]` thực chất vốn là số `2` thứ ba của mảng gốc)."
      },
      note: "Mảng tĩnh C/C++ không bao giờ tự co kích thước; sau thuật toán này ta chỉ sử dụng `k` phần tử hợp lệ đầu tiên `a[0 .. k-1]` (đây cũng là lý do khi dùng `std::unique` trên `std::vector`, ta phải gọi thêm `v.erase(...)`).",
      trap: "Tưởng phần tử `a[k]` sau vùng dữ liệu mới bị gán về `0` (chọn `4 5 0`) hoặc bằng `5` (chọn `4 5 5`) thay vì lần vết chính xác ô `a[4]`.",
      slideRef: "C4 – Xóa phần tử trùng (tr. 9)"
    }
  },
  {
    id: "P2-Q24", part: 2, num: 24, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {1, 4, 7}, b[] = {2, 3, 8, 9}, c[7];
int i = 0, j = 0, k = 0;
while (i < 3 && j < 4)
  c[k++] = a[i] < b[j] ? a[i++] : b[j++];
cout << k << " " << c[k - 1] << " " << i << j;`,
    options: { A: "7 9 34", B: "5 7 32", C: "4 7 22", D: "5 8 32" },
    answer: "B",
    explanation: {
      summary: "Vòng lặp trộn (**merge**) hai mảng tăng dần dùng điều kiện `i < 3 && j < 4` nên sẽ dừng ngay lập tức khi **một trong hai mảng** (ở đây là mảng `a`) chạy hết phần tử — phần dư còn lại của mảng `b` (`8, 9`) **chưa** được chép vào `c`.",
      steps: [
        "**Dòng 1–2:** `a = {1, 4, 7}` (3 phần tử), `b = {2, 3, 8, 9}` (4 phần tử), `i = 0, j = 0, k = 0`.",
        "**Dòng 3–4 (3 lượt đầu):** Lượt 1: `a[0]=1 < b[0]=2` → `c[0]=1`, `i=1, k=1`. Lượt 2: `a[1]=4 < b[0]=2` sai → `c[1]=2`, `j=1, k=2`. Lượt 3: `a[1]=4 < b[1]=3` sai → `c[2]=3`, `j=2, k=3`.",
        "**Dòng 3–4 (2 lượt sau):** Lượt 4: `a[1]=4 < b[2]=8` → `c[3]=4`, `i=2, k=4`. Lượt 5: `a[2]=7 < b[2]=8` → `c[4]=7`, `i=3, k=5`. Lúc này `i == 3` làm điều kiện `i < 3 && j < 4` sai → thoát vòng lặp!",
        "**Dòng 5 (In kết quả):** Ta có `k = 5`, `c[k - 1] = c[4] = 7`, `i = 3`, `j = 2` (in liền `i` và `j` thành `32`) → kết quả **`5 7 32`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Lần vết từng bước trộn hai mảng a và b vào c",
        headers: ["Lượt", "So sánh a[i] < b[j]", "Gán c[k]", "i sau", "j sau", "k sau"],
        rows: [
          ["1", "a[0]=1 < b[0]=2 (Đúng)", "c[0] = 1", "1", "0", "1"],
          ["2", "a[1]=4 < b[0]=2 (Sai)", "c[1] = 2", "1", "1", "2"],
          ["3", "a[1]=4 < b[1]=3 (Sai)", "c[2] = 3", "1", "2", "3"],
          ["4", "a[1]=4 < b[2]=8 (Đúng)", "c[3] = 4", "2", "2", "4"],
          ["5", "a[2]=7 < b[2]=8 (Đúng)", "c[4] = 7", "3", "2", "5"],
          ["Dừng", "i < 3 sai (i = 3)", "8, 9 chưa chép", "3", "2", "5"]
        ]
      },
      distractors: {
        A: "Bẫy phổ biến: tưởng vòng lặp đã trộn xong toàn bộ cả hai mảng (7 phần tử, cuối là `9`, `i=3, j=4`), quên rằng code thiếu hai vòng `while` chép phần dư phía sau.",
        C: "Quên không tăng `i` và `k` ở lượt cuối khi lấy `a[2] = 7` (tưởng `i` dừng ở `2` và `k = 4`).",
        D: "Nhầm rằng phần tử `b[2] = 8` đã được gán vào `c[4]` thay vì `a[2] = 7`."
      },
      note: "Một thuật toán merge hoàn chỉnh luôn cần thêm hai vòng lặp vét phần dư sau vòng `while` chính: `while (i < 3) c[k++] = a[i++];` và `while (j < 4) c[k++] = b[j++];`.",
      trap: "Quên rằng điều kiện `&&` dừng vòng lặp ngay khi mảng `a` hết phần tử, không chép nốt `8, 9` của mảng `b`.",
      slideRef: "C4 – Ghép hai mảng tăng dần (tr. 9)"
    }
  },
  {
    id: "P2-Q25", part: 2, num: 25, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `void f(int *r, int n) { for (int i = 0; i < n; i++) r[i] *= 10; }
int main() {
  int m[2][3] = {{1, 2, 3}, {4, 5, 6}};
  f(m[1], 2);
  f(*m + 2, 2);
  cout << m[0][2] << " " << m[1][0] << " " << m[1][1];
}`,
    options: { A: "30 400 50", B: "30 400 500", C: "3 400 50", D: "30 40 50" },
    answer: "A",
    explanation: {
      summary: "Mảng 2 chiều lưu **liên tiếp trong bộ nhớ (contiguous row-major)**, và biểu thức `*m` tương đương `m[0]` (suy biến thành `&m[0][0]`). Do đó con trỏ `*m + 2` trỏ tới `m[0][2]` và phần tử kế tiếp `r[1]` trượt thẳng sang **`m[1][0]`** (ô đầu tiên của hàng 1)!",
      steps: [
        "**Dòng 3:** Khởi tạo `m = {{1, 2, 3}, {4, 5, 6}}`. Trong bộ nhớ phẳng, 6 phần tử xếp liền nhau: `[1, 2, 3 | 4, 5, 6]`.",
        "**Dòng 4 (`f(m[1], 2)`):** `m[1]` decay thành `&m[1][0]`. Hàm `f` nhân `10` cho `2` phần tử liên tiếp kể từ `m[1][0]` là `m[1][0]` (`4 → 40`) và `m[1][1]` (`5 → 50`). Bộ nhớ lúc này: `[1, 2, 3 | 40, 50, 6]`.",
        "**Dòng 5 (`f(*m + 2, 2)`):** `*m` chính là `m[0]` (`&m[0][0]`), nên `*m + 2` là `&m[0][2]`. Hàm `f` nhân `10` cho `2` phần tử liên tiếp kể từ `&m[0][2]`: `r[0]` chính là `m[0][2]` (`3 → 30`), và `r[1]` trượt sang phần tử ngay sau nó trong RAM chính là `m[1][0]` (`40 → 400`)!",
        "**Dòng 6 (In kết quả):** Bộ nhớ cuối là `[1, 2, 30 | 400, 50, 6]`. Lệnh `cout` in `m[0][2]`, `m[1][0]`, `m[1][1]` → kết quả **`30 400 50`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Biến đổi vùng nhớ phẳng của m[2][3] sau hai lời gọi f()",
        headers: ["Thời điểm", "m[0][0]", "m[0][1]", "m[0][2]", "m[1][0]", "m[1][1]", "m[1][2]"],
        rows: [
          ["Khởi tạo", "1", "2", "3", "4", "5", "6"],
          ["Sau f(m[1], 2)", "1", "2", "3", "40 (×10)", "50 (×10)", "6"],
          ["Sau f(*m + 2, 2)", "1", "2", "30 (×10)", "400 (×10)", "50", "6"]
        ]
      },
      distractors: {
        B: "Nhầm `f(*m + 2, 2)` nhân `10` cho 3 phần tử (hoặc nhầm `*m + 2` bằng `&m[1][0]`) khiến `m[1][1]` bị nhân thêm 10 thành `500`.",
        C: "Nhầm `*m + 2` tương đương `*(m + 1)` (bỏ qua `m[0][2]` nên giữ `3`), thực ra `*` có độ ưu tiên cao hơn `+` nên `*m + 2` là `(*m) + 2 = &m[0][2]`.",
        D: "Bẫy kinh điển: nghĩ con trỏ ở cuối hàng 0 không thể trượt sang đầu hàng 1 nên chỉ nhân `m[0][2] = 30`, để `m[1][0]` vẫn là `40`."
      },
      note: "So sánh hai biểu thức dễ nhầm: `*m + 2` là `&m[0][0] + 2 = &m[0][2]` (nhảy 2 `int`), còn `*(m + 1)` là `m[1] = &m[1][0]` (nhảy cả 1 hàng = 3 `int`).",
      trap: "Tưởng con trỏ `*m + 2` dừng lại ở cuối hàng 0 thay vì trượt tiếp sang `m[1][0]`, khiến `m[1][0]` bị nhân 10 hai lần thành `400`.",
      slideRef: "C4 – Mảng 2 chiều liên tiếp (tr. 15, 28)"
    }
  },
  {
    id: "P2-Q26", part: 2, num: 26, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {3, 3, 4};
int s = 0, n = 3, c = 0;
for (int x : a) s += x;
double avg = s / n;
for (int x : a) if (x >= avg) c++;
cout << avg << " " << c;`,
    options: { A: "3.33333 1", B: "3 1", C: "3 3", D: "3.33333 3" },
    answer: "C",
    explanation: {
      summary: "Trong C/C++, kết quả của phép chia chỉ phụ thuộc vào **kiểu của hai toán hạng**, KHÔNG phụ thuộc vào kiểu của biến bên vế trái dấu `=`. Vì cả `s` và `n` đều là `int`, `s / n` thực hiện **chia nguyên (integer division)** rồi mới chuyển thành `double`!",
      steps: [
        "**Dòng 1–3:** Tính tổng mảng `a = {3, 3, 4}`: `s = 3 + 3 + 4 = 10`, `n = 3`.",
        "**Dòng 4:** Tính vế phải `s / n = 10 / 3 = 3` (chia nguyên, cắt bỏ phần thập phân `.33333...`). Sau đó mới gán `3` vào biến `double avg` → `avg = 3.0` (khi in bằng `cout` mặc định hiển thị gọn là `3`).",
        "**Dòng 5:** Duyệt từng phần tử `x` trong `{3, 3, 4}` và kiểm tra `x >= 3.0`: `3 >= 3.0` (đúng), `3 >= 3.0` (đúng), `4 >= 3.0` (đúng) → `c = 3`.",
        "**Dòng 6 (In kết quả):** `cout << avg << \" \" << c;` in **`3 3`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến tính trung bình bị cắt phần thập phân và đếm c",
        headers: ["Bước / Dòng", "Biểu thức", "Kiểu tính toán", "Kết quả"],
        rows: [
          ["Dòng 3", "s = 3 + 3 + 4", "int", "s = 10"],
          ["Dòng 4 (vế phải)", "s / n = 10 / 3", "int / int → chia nguyên!", "3"],
          ["Dòng 4 (gán)", "double avg = 3", "int → double", "avg = 3.0 (in là 3)"],
          ["Dòng 5", "Kiểm tra 3>=3, 3>=3, 4>=3", "Cả 3 phần tử đều thỏa", "c = 3"]
        ]
      },
      distractors: {
        A: "Bẫy phổ biến nhất: tưởng khai báo `double avg` ở vế trái sẽ ép `s / n` thành chia số thực (`3.33333`), nên chỉ có duy nhất phần tử `4 >= 3.33333` (`c = 1`).",
        B: "Tính đúng `avg = 3` nhưng lại nhầm điều kiện `x >= avg` thành `x > avg` (chỉ đếm phần tử `4` nên ra `c = 1`).",
        D: "Tưởng `avg = 3.33333` nhưng vẫn đếm cả 3 phần tử `>= avg` (vô lý vì `3 < 3.33333`)."
      },
      note: "Để tính đúng trung bình số thực (`3.33333 1`), phải ép kiểu ít nhất một toán hạng sang `double` trước khi chia: `double avg = (double)s / n;` hoặc `double avg = 1.0 * s / n;`.",
      trap: "Tưởng kiểu `double` ở vế trái biến `s / n` thành phép chia thực; thực tế C/C++ tính xong `10 / 3 = 3` rồi mới chuyển thành `3.0`.",
      slideRef: "C2 – Phép toán số học (tr. 15)"
    }
  },
  {
    id: "P2-Q27", part: 2, num: 27, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[3] = {1, 2, 3}, b[3] = {1, 2, 3};
cout << (a == b);`,
    options: { A: "Lỗi biên dịch", B: "1", C: "0", D: "Lỗi khi chạy" },
    answer: "C",
    explanation: {
      summary: "Trong C/C++, **không thể** dùng toán tử `==` để so sánh nội dung hai mảng thuần (C-style array): tên mảng `a` và `b` tự động **suy biến thành con trỏ (array-to-pointer decay)** trỏ tới phần tử đầu tiên, nên `a == b` thực chất so sánh **hai địa chỉ vùng nhớ** `&a[0] == &b[0]`.",
      steps: [
        "**Dòng 1:** Cấp phát hai mảng độc lập `a` và `b` trên stack. Dù nội dung cả hai đều là `{1, 2, 3}`, chúng nằm ở hai vùng nhớ hoàn toàn tách biệt (ví dụ `&a[0] = 0x1000`, `&b[0] = 0x100C`).",
        "**Dòng 2:** Biểu thức `a == b` được trình biên dịch hiểu là `&a[0] == &b[0]`. Vì hai địa chỉ khác nhau nên phép so sánh trả về `false`.",
        "**Dòng 2 (In kết quả):** `cout` mặc định in giá trị boolean `false` dưới dạng số **`0`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Phân tích biểu thức so sánh (a == b)",
        headers: ["Biểu thức", "Ý nghĩa thực tế trong C/C++", "Kết quả", "cout in ra"],
        rows: [
          ["a", "Decay thành &a[0] (địa chỉ vùng nhớ 1)", "Ví dụ 0x7ff...00", "—"],
          ["b", "Decay thành &b[0] (địa chỉ vùng nhớ 2)", "Ví dụ 0x7ff...0C", "—"],
          ["a == b", "So sánh 2 con trỏ &a[0] == &b[0]", "false (khác địa chỉ)", "0"]
        ]
      },
      distractors: {
        A: "Cú pháp `a == b` hoàn toàn biên dịch được vì cả hai đều suy biến thành cùng kiểu `int*` (chỉ có thể nhận cảnh báo compiler ở C++20 `-Warray-compare`, không phải lỗi ở chuẩn C++11/14/17).",
        B: "Bẫy kinh điển với người mới (hoặc quen Python/JavaScript/std::vector): tưởng `a == b` so sánh từng phần tử thấy đều là `{1, 2, 3}` nên cho kết quả `true` (`1`).",
        D: "So sánh hai địa chỉ hợp lệ của hai biến cục bộ là hoàn toàn an toàn, không hề gây lỗi runtime."
      },
      note: "Để so sánh nội dung hai mảng thuần, phải dùng vòng `for` duyệt từng phần tử, `std::equal(a, a + 3, b)`, hoặc `memcmp(a, b, sizeof(a)) == 0`. Nếu dùng `std::array<int, 3>` hoặc `std::vector<int>` của C++ thì `a == b` mới so sánh nội dung và trả về `1`!",
      trap: "Nhầm `a == b` so sánh nội dung hai mảng giống `std::vector` hay `std::string`, trong khi với mảng C thuần nó chỉ so sánh hai địa chỉ khác nhau.",
      slideRef: "C4 – Mảng & Con trỏ (tr. 24–25)"
    }
  },
  {
    id: "P2-Q28", part: 2, num: 28, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int A[2][2] = {{1, 2}, {3, 4}}, B[2][2] = {{0, 1}, {1, 0}}, C[2][2] = {};
for (int i = 0; i < 2; i++)
  for (int j = 0; j < 2; j++)
    for (int k = 0; k < 2; k++)
      C[i][j] += A[i][k] * B[k][j];
cout << C[0][0] << " " << C[1][1];`,
    options: { A: "2 3", B: "1 4", C: "0 0", D: "3 2" },
    answer: "A",
    explanation: {
      summary: "Ba vòng lặp lồng nhau cài đặt công thức **nhân hai ma trận (matrix multiplication)** `C[i][j] = Σ A[i][k] * B[k][j]`. Ở đây `B = {{0, 1}, {1, 0}}` là ma trận hoán vị (permutation matrix), khi nhân bên phải `A × B` sẽ **đổi chỗ cột 0 và cột 1** của `A`.",
      steps: [
        "**Dòng 1:** Khởi tạo `A = {{1, 2}, {3, 4}}`, `B = {{0, 1}, {1, 0}}`, và `C = {{0, 0}, {0, 0}}` (khởi tạo toàn `0` nhờ `{}`).",
        "**Dòng 2–5 (Tính `C[0][0]`):** Với `i = 0, j = 0`, chạy `k = 0, 1`: `C[0][0] = A[0][0]*B[0][0] + A[0][1]*B[1][0] = 1*0 + 2*1 = 2`.",
        "**Dòng 2–5 (Tính `C[1][1]`):** Với `i = 1, j = 1`, chạy `k = 0, 1`: `C[1][1] = A[1][0]*B[0][1] + A[1][1]*B[1][1] = 3*1 + 4*0 = 3` (hai ô còn lại: `C[0][1] = 1`, `C[1][0] = 4`).",
        "**Dòng 6 (In kết quả):** `cout << C[0][0] << \" \" << C[1][1];` in **`2 3`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Tính từng phần tử của ma trận tích C = A × B",
        headers: ["Ô C[i][j]", "Biểu thức A[i][0]*B[0][j] + A[i][1]*B[1][j]", "Giá trị"],
        rows: [
          ["C[0][0]", "1 × 0 + 2 × 1", "2  ← cần in"],
          ["C[0][1]", "1 × 1 + 2 × 0", "1"],
          ["C[1][0]", "3 × 0 + 4 × 1", "4"],
          ["C[1][1]", "3 × 1 + 4 × 0", "3  ← cần in"]
        ]
      },
      distractors: {
        B: "Nhầm `B` là ma trận đơn vị `{{1, 0}, {0, 1}}` nên giữ nguyên đường chéo chính của `A` là `1 4`.",
        C: "Nhầm thành nhân từng phần tử cùng vị trí (element-wise `A[i][j] * B[i][j]`): `1*0 = 0` và `4*0 = 0` → `0 0`.",
        D: "Tính nhầm thành `B × A` (hoán vị hai **hàng** của `A` → `{{3, 4}, {1, 2}}`) có đường chéo chính là `3 2`, hoặc in ngược thứ tự `C[1][1]` trước `C[0][0]`."
      },
      note: "Luôn nhớ khởi tạo `C[2][2] = {};` về `0` trước khi cộng dồn `C[i][j] += ...`; nếu quên khởi tạo, mảng cục bộ `C` sẽ chứa rác và kết quả bị sai hoàn toàn.",
      trap: "Nhầm `B = {{0, 1}, {1, 0}}` là ma trận đơn vị (chọn `1 4`), hoặc nhân theo kiểu từng ô tương ứng (chọn `0 0`).",
      slideRef: "C4 – Bài tập nhân hai ma trận (tr. 17)"
    }
  },
  {
    id: "P2-Q29", part: 2, num: 29, hard: false,
    prompt: "Cho biết kết quả in ra (sizeof(int) = 4):",
    code: `int a[2][3];
cout << (a[1] - a[0]) << " " << (&a[1] - &a[0]) << " "
     << ((char*)a[1] - (char*)a[0]);`,
    options: { A: "1 1 12", B: "3 1 3", C: "3 3 12", D: "3 1 12" },
    answer: "D",
    explanation: {
      summary: "Trong **số học con trỏ (pointer arithmetic)**, hiệu hai con trỏ cùng kiểu `p2 - p1` bằng `(địa_chỉ_p2 - địa_chỉ_p1) / sizeof(kiểu_được_trỏ)`. Cả ba phép trừ đều đo khoảng cách từ đầu hàng 0 đến đầu hàng 1 (`12` byte), nhưng khác nhau ở **đơn vị đo**!",
      steps: [
        "**Dòng 1:** `int a[2][3]` gồm 2 hàng, mỗi hàng 3 `int` = `3 × 4 = 12` byte. Giả sử `&a[0][0] = 1000`, khi đó địa chỉ đầu hàng 1 là `&a[1][0] = 1012` (chênh lệch luôn là `12` byte).",
        "**Dòng 2 – Biểu thức 1 (`a[1] - a[0]`):** `a[1]` và `a[0]` là tên hai mảng con `int[3]`, khi trừ nhau chúng decay thành con trỏ `int*` (`&a[1][0]` và `&a[0][0]`). Đơn vị là `sizeof(int) = 4` byte → `(1012 - 1000) / 4 = 3`.",
        "**Dòng 2 – Biểu thức 2 (`&a[1] - &a[0]`):** `&a[1]` và `&a[0]` là địa chỉ của cả một hàng, có kiểu `int (*)[3]`. Đơn vị là `sizeof(int[3]) = 12` byte → `(1012 - 1000) / 12 = 1`.",
        "**Dòng 3 – Biểu thức 3 (`(char*)a[1] - (char*)a[0]`) & In kết quả:** Ép sang `char*` thì đơn vị là `sizeof(char) = 1` byte → `(1012 - 1000) / 1 = 12`. Lệnh `cout` in **`3 1 12`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "So sánh đơn vị đo của ba phép trừ con trỏ (khoảng cách thực = 12 byte)",
        headers: ["Biểu thức", "Kiểu con trỏ", "Kích thước 1 bước (byte)", "Kết quả phép trừ"],
        rows: [
          ["a[1] - a[0]", "int*", "sizeof(int) = 4", "12 / 4 = 3"],
          ["&a[1] - &a[0]", "int (*)[3]", "sizeof(int[3]) = 12", "12 / 12 = 1"],
          ["(char*)a[1] - (char*)a[0]", "char*", "sizeof(char) = 1", "12 / 1 = 12"]
        ]
      },
      distractors: {
        A: "Nhầm `a[1]` và `a[0]` có kiểu con trỏ hàng giống `&a[1]` và `&a[0]`, nên tính `a[1] - a[0] = 1` thay vì `3`.",
        B: "Quên nhân `sizeof(int) = 4` ở biểu thức thứ ba, tưởng khoảng cách byte là `3` thay vì `12`.",
        C: "Nhầm `&a[1] - &a[0]` cũng tính theo phần tử `int` (ra `3`), không phân biệt `a[i]` (decay thành `int*`) với `&a[i]` (kiểu `int (*)[3]`)."
      },
      note: "Công thức kiểm tra trực quan: giữa `a[0][0]` và `a[1][0]` cách nhau đúng **1 hàng** = **3 phần tử `int`** = **12 byte**!",
      trap: "Đánh đồng `a[i]` với `&a[i]`: dù cả hai có cùng giá trị địa chỉ số học, kiểu của chúng khác nhau (`int*` vs `int (*)[3]`) nên bước nhảy con trỏ hoàn toàn khác nhau.",
      slideRef: "C4 – Số học con trỏ (tr. 24)"
    }
  },
  {
    id: "P2-Q30", part: 2, num: 30, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int f() {
  static int a[3];
  static int i = 0;
  a[i % 3] += i;
  i++;
  return a[0] + a[1] + a[2];
}
int main() { for (int k = 0; k < 5; k++) cout << f() << " "; }`,
    options: { A: "0 0 0 0 0", B: "0 1 3 6 10", C: "0 1 3 3 5", D: "0 1 2 3 4" },
    answer: "B",
    explanation: {
      summary: "Biến và mảng cục bộ khai báo với từ khóa **`static`** chỉ được khởi tạo **duy nhất 1 lần** (mặc định bằng `0` nếu không ghi giá trị khởi tạo) và **giữ nguyên giá trị xuyên suốt các lần gọi hàm** thay vì bị hủy đi khi hàm kết thúc.",
      steps: [
        "**Dòng 2–3:** Ở lần gọi đầu tiên, `static int a[3]` tự động được khởi tạo `{0, 0, 0}` và `static int i = 0`. Các lần gọi sau bỏ qua bước khởi tạo, dùng tiếp giá trị cũ.",
        "**Dòng 4–6 (3 lần gọi đầu `k = 0, 1, 2`):** `k=0`: `a[0] += 0` → `{0, 0, 0}`, `i=1`, trả về `0`. `k=1`: `a[1] += 1` → `{0, 1, 0}`, `i=2`, trả về `1`. `k=2`: `a[2] += 2` → `{0, 1, 2}`, `i=3`, trả về `3`.",
        "**Dòng 4–6 (2 lần gọi sau `k = 3, 4`):** `k=3`: `3 % 3 = 0` nên `a[0] += 3` (cộng dồn, KHÔNG ghi đè!) → `{3, 1, 2}`, `i=4`, trả về `3 + 1 + 2 = 6`. `k=4`: `4 % 3 = 1` nên `a[1] += 4` → `{3, 5, 2}`, `i=5`, trả về `3 + 5 + 2 = 10`.",
        "**Dòng 8 (In kết quả):** Vòng `for` in 5 giá trị trả về cách nhau bởi dấu cách → kết quả **`0 1 3 6 10`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Trạng thái mảng static a[3] và biến static i qua 5 lần gọi f()",
        headers: ["Lần gọi (k)", "i trước", "i % 3", "Lệnh a[i%3] += i", "Mảng a sau lệnh", "Giá trị trả về"],
        rows: [
          ["k = 0", "0", "0", "a[0] += 0", "{0, 0, 0}", "0"],
          ["k = 1", "1", "1", "a[1] += 1", "{0, 1, 0}", "1"],
          ["k = 2", "2", "2", "a[2] += 2", "{0, 1, 2}", "3"],
          ["k = 3", "3", "0", "a[0] += 3", "{3, 1, 2}", "6"],
          ["k = 4", "4", "1", "a[1] += 4", "{3, 5, 2}", "10"]
        ]
      },
      distractors: {
        A: "Quên tác dụng của `static`, tưởng mỗi lần gọi `f()` thì cả `a` và `i` đều bị reset về `0` nên lần nào cũng trả về `0`.",
        C: "Nhầm khi `i = 3, 4` thì `a[0]` và `a[1]` bị gán đè hay reset mảng ở chu kỳ mới, hoặc tính sai phép cộng dồn `a[i % 3] += i`.",
        D: "Tưởng `a[3]` không có `static` (bị reset `{0,0,0}` mỗi lần gọi) nhưng `i` vẫn có `static` tăng `0, 1, 2, 3, 4`, dẫn đến in `0 1 2 3 4`."
      },
      note: "Nhận xét nhanh: mỗi lần gọi hàm đều cộng đúng thêm `i` vào tổng `a[0] + a[1] + a[2]`, nên dãy kết quả chính là tổng tiền tố của `0, 1, 2, 3, 4`: `0, 1, 3, 6, 10`.",
      trap: "Nhầm `static int a[3];` chứa giá trị rác (chỉ biến cục bộ **không `static`** mới chứa rác) hoặc quên rằng `+=` cộng dồn chứ không xóa giá trị cũ.",
      slideRef: "C7 – Biến static (tr. 52)"
    }
  },
  {
    id: "P2-Q31", part: 2, num: 31, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {5, 6, 7, 8};
int n = 4, k = 1;
for (int i = k; i < n - 1; i++) a[i] = a[i + 1];
n--;
cout << n << " ";
for (int x : a) cout << x;`,
    options: { A: "3 578", B: "3 5788", C: "3 5780", D: "4 5788" },
    answer: "B",
    explanation: {
      summary: "Thao tác **xóa phần tử tại vị trí `k`** trên mảng tĩnh chỉ **dịch các phần tử sau sang trái** và giảm biến quản lý kích thước logic `n`; kích thước vật lý của mảng `a` vẫn cố định là `4`, nên vòng `range-for` luôn duyệt qua **cả 4 ô nhớ**, kể cả ô cuối `a[3]` chưa bị ghi đè!",
      steps: [
        "**Dòng 1–2:** Mảng vật lý `a = {5, 6, 7, 8}` có kích thước cố định `4`, kích thước logic `n = 4`, vị trí cần xóa `k = 1` (phần tử `6`).",
        "**Dòng 3:** Vòng lặp chạy `i = 1` đến `i < 3` (tức `i = 1, 2`): `i = 1` gán `a[1] = a[2] = 7`; `i = 2` gán `a[2] = a[3] = 8`. Ô cuối `a[3]` không bị đụng tới nên vẫn giữ giá trị cũ là `8` → `a = {5, 7, 8, 8}`.",
        "**Dòng 4–5:** `n--` giảm `n` từ `4` xuống `3`. Lệnh `cout << n << \" \";` in `3 `.",
        "**Dòng 6 (In kết quả):** Vòng `for (int x : a)` duyệt theo kích thước **vật lý** của mảng (4 phần tử), KHÔNG quan tâm tới biến `n`, nên in liền `5788` → kết quả **`3 5788`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Biến đổi mảng a khi xóa phần tử tại k = 1",
        headers: ["Bước", "Thao tác", "n", "a[0]", "a[1]", "a[2]", "a[3] (ngoài n)"],
        rows: [
          ["Ban đầu", "Khởi tạo", "4", "5", "6", "7", "8"],
          ["i = 1", "a[1] = a[2]", "4", "5", "7", "7", "8"],
          ["i = 2", "a[2] = a[3]", "4", "5", "7", "8", "8"],
          ["Sau n--", "Giảm kích thước logic", "3", "5", "7", "8", "8 (vẫn còn!)"]
        ]
      },
      distractors: {
        A: "Bẫy kinh điển: tưởng giảm `n--` làm mảng `a` co lại chỉ còn 3 phần tử nên vòng `for (int x : a)` chỉ in `578`.",
        C: "Tưởng sau khi dịch trái thì ô cuối cùng `a[3]` tự động bị xóa thành `0` (`5780`).",
        D: "Quên lệnh `n--;` ở dòng 4 nên in nhầm `n = 4` thay vì `3`."
      },
      note: "Sau khi xóa phần tử trên mảng tĩnh bằng biến kích thước logic `n`, phải duyệt in bằng vòng lặp thường `for (int i = 0; i < n; i++) cout << a[i];` thay vì dùng range-for `for (int x : a)`.",
      trap: "Tưởng range-for `for (int x : a)` biết biến `n` đã giảm xuống 3, hoặc tưởng ô `a[3]` tự biến mất / thành `0`.",
      slideRef: "C4 – Xóa phần tử mảng (tr. 9)"
    }
  },
  {
    id: "P2-Q32", part: 2, num: 32, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {5, 2, 9, 1, 7};
sort(a + 1, a + 4);
for (int x : a) cout << x << " ";`,
    options: { A: "1 2 5 7 9", B: "5 1 2 7 9", C: "5 1 2 9 7", D: "1 2 9 5 7" },
    answer: "C",
    explanation: {
      summary: "Mọi thuật toán STL trong C++ (như `std::sort`, `std::reverse`, `std::find`) đều làm việc trên **khoảng nửa mở (half-open range) `[first, last)`** — tức là **bao gồm** phần tử tại `first` nhưng **KHÔNG bao gồm** phần tử tại `last`!",
      steps: [
        "**Dòng 1:** Khởi tạo mảng 5 phần tử: `a[0] = 5, a[1] = 2, a[2] = 9, a[3] = 1, a[4] = 7`.",
        "**Dòng 2 (`sort(a + 1, a + 4)`):** Tham số đầu `a + 1` là `&a[1]`, tham số cuối `a + 4` là `&a[4]` (điểm dừng ngay sau phần tử cuối được xét). Do đó `sort` chỉ sắp xếp tăng dần đoạn con gồm 3 phần tử `[a[1], a[2], a[3]]` = `{2, 9, 1}` → trở thành `{1, 2, 9}`.",
        "**Dòng 2 (Phần tử giữ nguyên):** `a[0] = 5` (đứng trước `a + 1`) và `a[4] = 7` (tại đúng biên mở `a + 4`) hoàn toàn không bị động tới.",
        "**Dòng 3 (In kết quả):** Mảng sau sắp xếp là `{5, 1, 2, 9, 7}` → in ra **`5 1 2 9 7`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Phạm vi tác động của sort(a + 1, a + 4) theo khoảng nửa mở [a+1, a+4)",
        headers: ["Chỉ số / Con trỏ", "a + 0 (a[0])", "a + 1 (a[1])", "a + 2 (a[2])", "a + 3 (a[3])", "a + 4 (a[4])"],
        rows: [
          ["Thuộc [a+1, a+4)?", "Không", "CÓ (first)", "CÓ", "CÓ", "Không (last)"],
          ["Trước sort", "5", "2", "9", "1", "7"],
          ["Sau sort", "5 (giữ)", "1", "2", "9", "7 (giữ)"]
        ]
      },
      distractors: {
        A: "Bỏ qua hai tham số `a + 1, a + 4`, tưởng `sort` sắp xếp toàn bộ mảng thành `1 2 5 7 9`.",
        B: "Bẫy phổ biến nhất: nhầm khoảng của `std::sort` là đoạn đóng `[a + 1, a + 4]` (bao gồm cả `a[4] = 7`), nên sắp xếp `{2, 9, 1, 7}` thành `{1, 2, 7, 9}` → `5 1 2 7 9`.",
        D: "Đếm chỉ số mảng bắt đầu từ `1` (coi `a + 1` là `a[0]` và `a + 4` là `a[3]`) nên sắp nhầm đoạn đầu `{5, 2, 9, 1}`."
      },
      note: "Vì quy ước nửa mở `[first, last)`, muốn sắp xếp **toàn bộ** mảng `n` phần tử ta luôn viết `sort(a, a + n);` (chú ý là `a + n`, không phải `a + n - 1`!).",
      trap: "Tưởng `sort(a + 1, a + 4)` bao gồm luôn phần tử `a[4] = 7` (chọn nhầm `5 1 2 7 9`).",
      slideRef: "C4 – Sắp xếp mảng (tr. 8)"
    }
  },
  {
    id: "P2-Q33", part: 2, num: 33, hard: true,
    prompt: "Cho biết kết quả in ra (int 4 byte):",
    code: `int a[4];
memset(a, 1, sizeof(a));
cout << a[0];`,
    options: { A: "Lỗi biên dịch", B: "1", C: "16843009", D: "0" },
    answer: "C",
    explanation: {
      summary: "Hàm `memset(ptr, value, num)` gán giá trị `(unsigned char)value` vào **TỪNG BYTE** liên tiếp trong bộ nhớ, KHÔNG phải gán cho từng phần tử `int`! Vì mỗi `int` có 4 byte, cả 4 byte của `a[0]` đều bị điền `0x01` tạo thành số `0x01010101`.",
      steps: [
        "**Dòng 1:** Khai báo mảng `a[4]` gồm `4 × 4 = 16` byte trên stack.",
        "**Dòng 2:** `memset(a, 1, sizeof(a));` ghi giá trị byte `0x01` vào toàn bộ `16` byte của mảng `a`. Riêng `a[0]` gồm 4 byte liên tiếp đều là `0x01` → biểu diễn hexa là `0x01010101`.",
        "**Dòng 3 (Quy đổi sang thập phân):** `0x01010101` = `1 × 256³ + 1 × 256² + 1 × 256¹ + 1 × 256⁰` = `16777216 + 65536 + 256 + 1` = `16843009`.",
        "**Dòng 3 (In kết quả):** `cout << a[0];` in ra **`16843009`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Cấu trúc 4 byte của a[0] sau memset(a, 1, sizeof(a))",
        headers: ["Vị trí byte", "Giá trị hexa", "Trọng số", "Đóng góp thập phân"],
        rows: [
          ["Byte 3 (cao nhất)", "0x01", "2²⁴ = 16,777,216", "16,777,216"],
          ["Byte 2", "0x01", "2¹⁶ = 65,536", "65,536"],
          ["Byte 1", "0x01", "2⁸ = 256", "256"],
          ["Byte 0 (thấp nhất)", "0x01", "2⁰ = 1", "1"],
          ["Tổng giá trị a[0]", "0x01010101", "Cộng 4 byte", "16,843,009"]
        ]
      },
      distractors: {
        A: "`memset` nhận con trỏ `void*`, tham số thứ hai `int`, tham số thứ ba `size_t`, nên cú pháp hoàn toàn hợp lệ (không lỗi biên dịch).",
        B: "Bẫy phổ biến nhất: tưởng `memset(a, 1, sizeof(a))` gán từng phần tử `a[i] = 1` giống `std::fill`.",
        D: "Nhầm rằng `memset` chỉ dùng để xóa mảng về `0` nên bỏ qua tham số `1`."
      },
      note: "Trên mảng `int`, `memset` chỉ cho đúng giá trị mong muốn với `0` (`0x00000000 = 0`) hoặc `-1` (`0xFFFFFFFF = -1` theo bù 2). Muốn gán mọi phần tử bằng `1`, hãy dùng vòng `for` hoặc `std::fill(a, a + 4, 1);`.",
      trap: "Tưởng `memset(a, 1, sizeof(a))` đặt mỗi phần tử `int` bằng `1`; thực tế nó đặt mỗi **byte** bằng `0x01` → `0x01010101 = 16843009`.",
      slideRef: "C4 – Bộ nhớ mảng (tr. 6)"
    }
  },
  {
    id: "P2-Q34", part: 2, num: 34, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int m[][3] = {1, 2, 3, 4, 5, 6, 7};
cout << sizeof(m) / sizeof(m[0]) << " " << m[2][0] << " " << m[2][2];`,
    options: { A: "7 7 0", B: "3 7 7", C: "2 7 0", D: "3 7 0" },
    answer: "D",
    explanation: {
      summary: "Khi khởi tạo mảng 2 chiều, C/C++ cho phép **bỏ trống chiều đầu tiên (số hàng)** nhưng bắt buộc ghi rõ số cột (`3`). Trình biên dịch tự tính số hàng = `⌈tổng số giá trị / số cột⌉`, và tự điền `0` cho các ô còn thiếu ở hàng cuối.",
      steps: [
        "**Dòng 1:** Danh sách khởi tạo có `7` giá trị, mỗi hàng chứa `3` phần tử → cần `⌈7 / 3⌉ = 3` hàng (`m` có kiểu thật `int[3][3]`). Các hàng lần lượt là: hàng 0 = `{1, 2, 3}`, hàng 1 = `{4, 5, 6}`, hàng 2 = `{7, 0, 0}`.",
        "**Dòng 2 – `sizeof(m) / sizeof(m[0])`:** `sizeof(m)` là kích thước cả mảng (`3 × 3 × 4 = 36` byte), `sizeof(m[0])` là kích thước 1 hàng (`3 × 4 = 12` byte) → `36 / 12 = 3` (chính là số hàng).",
        "**Dòng 2 – `m[2][0]` và `m[2][2]`:** Ở hàng cuối (hàng 2 = `{7, 0, 0}`), ta có `m[2][0] = 7` và `m[2][2] = 0`.",
        "**Dòng 2 (In kết quả):** `cout` in ba số cách nhau bởi dấu cách → kết quả **`3 7 0`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Cấu trúc các hàng trình biên dịch suy ra cho int m[][3]",
        headers: ["Hàng", "Cột 0", "Cột 1", "Cột 2", "Kích thước hàng"],
        rows: [
          ["m[0]", "1", "2", "3", "12 byte"],
          ["m[1]", "4", "5", "6", "12 byte"],
          ["m[2]", "7  (m[2][0])", "0 (tự điền)", "0  (m[2][2])", "12 byte"]
        ]
      },
      distractors: {
        A: "Nhầm `sizeof(m) / sizeof(m[0])` đếm tổng số giá trị đã ghi trong danh sách khởi tạo (`7`) thay vì đếm số hàng (`3`).",
        B: "Nghĩ giá trị `7` được lặp lại cho toàn bộ các ô còn lại của hàng 2 (`{7, 7, 7}`) thay vì điền `0`.",
        C: "Chia nguyên `7 / 3 = 2` (làm tròn xuống thay vì làm tròn lên), quên rằng phần tử thứ 7 (`7`) bắt buộc cần thêm hàng thứ 3 (`m[2]`)."
      },
      note: "Chỉ duy nhất **chiều đầu tiên** (ngoài cùng bên trái) được phép bỏ trống khi khởi tạo; viết `int m[3][] = ...;` hay `int m[][] = ...;` đều gây **lỗi biên dịch**.",
      trap: "Chia nguyên `7 / 3 = 2` (quên làm tròn lên thành 3 hàng) hoặc nhầm `sizeof(m) / sizeof(m[0])` trả về tổng số phần tử (`9` hoặc `7`).",
      slideRef: "C4 – Mảng 2 chiều (tr. 15)"
    }
  },
  {
    id: "P2-Q35", part: 2, num: 35, hard: false,
    prompt: "Đoạn code sau có lỗi gì khi chạy?",
    code: `int a[3] = {1, 2, 3}, s = 0;
for (int i = 0; i < sizeof(a); i++) s += a[i];
cout << s;`,
    options: {
      A: "Vòng lặp vô hạn",
      B: "Không lỗi, in ra 6",
      C: "Truy cập ngoài mảng vì sizeof(a) = 12 (số byte) chứ không phải 3",
      D: "Lỗi biên dịch vì so sánh int với size_t"
    },
    answer: "C",
    explanation: {
      summary: "Toán tử `sizeof(a)` luôn trả về kích thước bộ nhớ tính theo **BYTE**, KHÔNG phải số phần tử! Với `int a[3]` (`sizeof(int) = 4`), `sizeof(a) = 12`, khiến vòng lặp chạy `i = 0..11` và **truy cập vượt ngoài biên mảng (out-of-bounds access → Undefined Behavior)**.",
      steps: [
        "**Dòng 1:** Khai báo mảng `a[3]` gồm 3 phần tử hợp lệ ở chỉ số `0, 1, 2`. Tổng kích thước bộ nhớ là `sizeof(a) = 3 × 4 = 12` byte.",
        "**Dòng 2:** Điều kiện `i < sizeof(a)` tương đương `i < 12`! Vòng lặp cộng đúng `a[0], a[1], a[2]`, nhưng sau đó tiếp tục đọc trái phép `a[3], a[4], ..., a[11]` nằm ngoài vùng nhớ của mảng `a`.",
        "**Dòng 3 (Đánh giá lỗi):** Đọc ngoài biên mảng là **hành vi không xác định (Undefined Behavior — UB)**: có thể in ra số rác sai lệch hoặc gây crash chương trình. Do đó đáp án chính xác là **C**."
      ],
      trace: {
        title: "So sánh phạm vi chỉ số hợp lệ và chỉ số vòng lặp thực tế truy cập",
        headers: ["Chỉ số i", "Trạng thái truy cập a[i]", "Hậu quả"],
        rows: [
          ["i = 0, 1, 2", "Hợp lệ (trong mảng a[3])", "Cộng đúng 1 + 2 + 3 = 6"],
          ["i = 3 .. 11", "NGOÀI BIÊN MẢNG (sizeof(a) = 12)", "Đọc vùng nhớ lạ → Undefined Behavior (UB)"]
        ]
      },
      distractors: {
        A: "Biến `i` tăng đều từ `0` đến `12` rồi dừng (không tràn hay giảm ngược), nên không phải vòng lặp vô hạn.",
        B: "Nhầm `sizeof(a)` trả về số phần tử (`3`) giống `a.size()` của `std::vector` hay `len(a)` của Python.",
        D: "So sánh `int` (`i`) với `size_t` (`sizeof(a)`) hoàn toàn hợp lệ về mặt cú pháp (trình biên dịch tự chuyển đổi số học thông thường, tối đa chỉ hiện cảnh báo `-Wsign-compare`, không gây lỗi biên dịch)."
      },
      note: "Cách viết chuẩn C/C++ để lấy số phần tử mảng tĩnh là `sizeof(a) / sizeof(a[0])`, hoặc trong C++17 trở lên có thể dùng `std::size(a)` (header `<iterator>`).",
      trap: "Nhầm `sizeof(a)` là số phần tử mảng (`3`) thay vì tổng số byte (`12`), hoặc nhầm cảnh báo so sánh `int` với `size_t` là lỗi biên dịch.",
      slideRef: "C4 – Kích thước mảng (tr. 7, 26)"
    }
  },
  {
    id: "P2-Q36", part: 2, num: 36, hard: false,
    prompt: "Cho biết số cặp tìm được:",
    code: `int a[] = {1, 2, 3, 4, 6};
int i = 0, j = 4, c = 0;
while (i < j) {
  int s = a[i] + a[j];
  if (s == 7) { c++; i++; j--; }
  else if (s < 7) i++;
  else j--;
}
cout << c;`,
    options: { A: "3", B: "4", C: "2", D: "1" },
    answer: "C",
    explanation: {
      summary: "Đoạn code áp dụng kỹ thuật **hai con trỏ (two pointers)** di chuyển từ hai đầu tiến vào giữa trên mảng đã sắp xếp tăng dần để đếm số cặp `(a[i], a[j])` (`i < j`) có tổng bằng `7` trong thời gian `O(n)`.",
      steps: [
        "**Dòng 1–2:** Mảng tăng dần `a = {1, 2, 3, 4, 6}`. Khởi tạo `i = 0` (đầu mảng), `j = 4` (cuối mảng), biến đếm `c = 0`.",
        "**Dòng 3–8 (Lượt 1):** `i = 0, j = 4` → `s = a[0] + a[4] = 1 + 6 = 7 == 7` → tăng `c = 1`, dịch cả hai đầu `i = 1, j = 3`.",
        "**Dòng 3–8 (Lượt 2 & 3):** Lượt 2: `i = 1, j = 3` → `s = a[1] + a[3] = 2 + 4 = 6 < 7` → cần tổng lớn hơn nên tăng `i = 2` (giữ `j = 3`). Lượt 3: `i = 2, j = 3` → `s = a[2] + a[3] = 3 + 4 = 7 == 7` → tăng `c = 2`, dịch `i = 3, j = 2`.",
        "**Dòng 3 & Dòng 9 (Dừng và in kết quả):** Lúc này `i = 3 < j = 2` sai → thoát vòng lặp. Có đúng 2 cặp là `(1, 6)` và `(3, 4)` → in ra **`2`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Lần vết kỹ thuật hai con trỏ (i, j) tìm cặp có tổng bằng 7",
        headers: ["Lượt", "i", "j", "a[i] + a[j] = s", "Nhánh thực thi", "c sau lượt"],
        rows: [
          ["1", "0", "4", "1 + 6 = 7", "s == 7 → c++, i=1, j=3", "1"],
          ["2", "1", "3", "2 + 4 = 6", "s < 7 → i=2 (giữ j=3)", "1"],
          ["3", "2", "3", "3 + 4 = 7", "s == 7 → c++, i=3, j=2", "2"],
          ["Dừng", "3", "2", "—", "i < j sai → thoát while", "2"]
        ]
      },
      distractors: {
        A: "Đếm nhầm số **lần lặp** của vòng `while` (3 lượt) thay vì giá trị biến đếm `c` (chỉ có 2 lượt đạt `s == 7`).",
        B: "Đếm tính cả hoán vị `(1, 6), (6, 1), (3, 4), (4, 3)` thành `4`, trong khi điều kiện `i < j` đảm bảo mỗi cặp chỉ đếm đúng 1 lần.",
        D: "Nhầm nhánh `if (s == 7)` có lệnh `break;` dừng ngay sau cặp đầu tiên `(1, 6)`, hoặc dịch sai con trỏ ở lượt 2 (giảm `j` thay vì tăng `i`)."
      },
      note: "Kỹ thuật hai con trỏ này chỉ hoạt động chính xác khi mảng `a` **đã được sắp xếp tăng dần** (vì khi đó tăng `i` chắc chắn làm tổng tăng và giảm `j` chắc chắn làm tổng giảm).",
      trap: "Nhầm giữa số lần lặp vòng `while` (3) với số cặp thỏa mãn `c` (2), hoặc quên cập nhật đồng thời cả `i++` và `j--` khi `s == 7`.",
      slideRef: "C4 – Duyệt mảng (tr. 8)"
    }
  },
  {
    id: "P2-Q37", part: 2, num: 37, hard: false,
    prompt: "Cho biết mảng sau 2 lượt của selection sort (chọn phần tử nhỏ nhất):",
    code: `int a[] = {4, 3, 1, 5, 2};
for (int i = 0; i < 2; i++) {
  int m = i;
  for (int j = i + 1; j < 5; j++) if (a[j] < a[m]) m = j;
  swap(a[i], a[m]);
}
for (int x : a) cout << x << " ";`,
    options: { A: "1 2 3 4 5", B: "3 1 4 2 5", C: "1 3 4 5 2", D: "1 2 4 5 3" },
    answer: "D",
    explanation: {
      summary: "Thuật toán **sắp xếp chọn (Selection Sort)** ở mỗi lượt `i` tìm chỉ số `m` của phần tử **nhỏ nhất** trong đoạn chưa sắp xếp `a[i .. n-1]`, rồi thực hiện **đúng 1 phép hoán đổi** `swap(a[i], a[m])` (chứ không dịch mảng như Insertion Sort).",
      steps: [
        "**Dòng 1:** Mảng ban đầu `a = {4, 3, 1, 5, 2}`.",
        "**Dòng 2–6 (Lượt 1, `i = 0`):** Tìm min trong `{4, 3, 1, 5, 2}` → nhỏ nhất là `1` tại chỉ số `m = 2`. Hoán đổi `a[0]` (`4`) với `a[2]` (`1`) → mảng trở thành `{1, 3, 4, 5, 2}`.",
        "**Dòng 2–6 (Lượt 2, `i = 1`):** Tìm min trong đoạn còn lại `a[1..4] = {3, 4, 5, 2}` → nhỏ nhất là `2` tại chỉ số `m = 4`. Hoán đổi `a[1]` (`3`) với `a[4]` (`2`) → mảng trở thành `{1, 2, 4, 5, 3}`.",
        "**Dòng 7 (In kết quả):** Vòng lặp ngoài chỉ chạy `i = 0, 1` (`i < 2`) nên dừng lại. In mảng ra màn hình → **`1 2 4 5 3`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Biến đổi của mảng a qua 2 lượt Selection Sort",
        headers: ["Lượt (i)", "Đoạn tìm min a[i..4]", "Min tìm được (a[m])", "Hoán đổi", "Mảng a sau lượt"],
        rows: [
          ["Ban đầu", "—", "—", "—", "{4, 3, 1, 5, 2}"],
          ["i = 0", "{4, 3, 1, 5, 2}", "a[2] = 1 (m = 2)", "swap(a[0], a[2])", "{1, 3, 4, 5, 2}"],
          ["i = 1", "{3, 4, 5, 2}", "a[4] = 2 (m = 4)", "swap(a[1], a[4])", "{1, 2, 4, 5, 3}"]
        ]
      },
      distractors: {
        A: "Bỏ sót điều kiện `i < 2`, tưởng vòng lặp chạy đủ 4 lượt để sắp xếp hoàn toàn mảng thành `1 2 3 4 5`.",
        B: "Nhầm sang thuật toán nổi bọt (Bubble Sort) sau 1 lượt: đổi các cặp kề đẩy `5` về cuối ra `3 1 4 2 5`.",
        C: "Chỉ thực hiện đúng **1 lượt** (`i = 0`) rồi dừng, quên chưa chạy lượt thứ hai `i = 1`."
      },
      note: "Chú ý sự khác biệt giữa **Selection Sort** (`swap` trực tiếp `a[0]` với `a[2]` → `{1, 3, 4, 5, 2}`) và **chèn/dịch** (nếu rút `1` lên đầu rồi dịch phải `{4, 3}` sẽ ra `{1, 4, 3, 5, 2}`).",
      trap: "Nhầm số lượt `i < 2` là sắp xếp xong toàn bộ (chọn `1 2 3 4 5`), hoặc chỉ chạy 1 lượt (chọn `1 3 4 5 2`).",
      slideRef: "C4 – Sắp xếp mảng (tr. 8, 11)"
    }
  },
  {
    id: "P2-Q38", part: 2, num: 38, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char b[3][4] = {"ab", "cde", "f"};
cout << b[1] << " " << sizeof(b) << " " << strlen(b[2]);`,
    options: { A: "cde 12 4", B: "cde 12 1", C: "cde 3 1", D: "b 12 1" },
    answer: "B",
    explanation: {
      summary: "Mảng 2 chiều ký tự `char b[3][4]` là danh sách **3 xâu kiểu C**, mỗi hàng chiếm cố định `4` byte (tối đa 3 ký tự hiển thị + 1 ký tự kết thúc `'\\0'`). Cần phân biệt rõ **`sizeof`** (tổng số byte cấp phát) và **`strlen`** (độ dài xâu thực tế, KHÔNG tính `'\\0'`).",
      steps: [
        "**Dòng 1:** Khai báo `b[3][4]`: hàng `b[0]` chứa `{'a','b','\\0','\\0'}`, hàng `b[1]` chứa `{'c','d','e','\\0'}`, hàng `b[2]` chứa `{'f','\\0','\\0','\\0'}`.",
        "**Dòng 2 – `b[1]`:** `b[1]` là hàng thứ hai, suy biến thành `char*` trỏ tới đầu xâu `\"cde\"`. Khi truyền `char*` vào `cout <<`, C++ in toàn bộ xâu đến trước `'\\0'` → in `cde`.",
        "**Dòng 2 – `sizeof(b)`:** Tổng kích thước toàn bộ mảng 2 chiều = `3 hàng × 4 cột × sizeof(char)` = `3 × 4 × 1 = 12` byte.",
        "**Dòng 2 – `strlen(b[2])` & In kết quả:** `strlen(b[2])` đếm số ký tự trước `'\\0'` trong xâu `\"f\"` → bằng `1`. Lệnh `cout` in **`cde 12 1`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Bố trí 12 byte của mảng char b[3][4] trong bộ nhớ",
        headers: ["Hàng", "Byte [0]", "Byte [1]", "Byte [2]", "Byte [3]", "strlen(b[i])", "sizeof(b[i])"],
        rows: [
          ["b[0]", "'a'", "'b'", "'\\0'", "'\\0'", "2", "4"],
          ["b[1]", "'c'", "'d'", "'e'", "'\\0'", "3", "4"],
          ["b[2]", "'f'", "'\\0'", "'\\0'", "'\\0'", "1", "4"]
        ]
      },
      distractors: {
        A: "Nhầm `strlen(b[2])` với `sizeof(b[2])` (cho rằng bằng kích thước 4 byte của cả hàng thay vì độ dài 1 của xâu `\"f\"`).",
        C: "Nhầm `sizeof(b)` trả về số xâu/số hàng (`3`) thay vì tổng số byte (`3 × 4 = 12`).",
        D: "Nhầm `b[1]` là ký tự tại chỉ số `1` của xâu đầu tiên (`\"ab\"[1] = 'b'`), quên rằng `b` là mảng 2 chiều nên `b[1]` là cả hàng thứ hai `\"cde\"`."
      },
      note: "Chú ý giới hạn sức chứa: với cột kích thước `4`, mỗi xâu chỉ chứa tối đa `3` ký tự (`\"cde\"` là vừa khít `3 + 1 = 4` byte); nếu ghi `\"cdef\"` sẽ gây lỗi biên dịch do không đủ chỗ cho `'\\0'`!",
      trap: "Nhầm `strlen(b[2])` với `sizeof(b[2]) = 4`, hoặc nhầm `sizeof(b)` là số hàng (`3`).",
      slideRef: "C4 – Mảng ký tự & Mảng 2 chiều (tr. 12, 15)"
    }
  },
  {
    id: "P2-Q39", part: 2, num: 39, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {3, 1, 4, 1, 5};
int i = 0, s = 0;
while (i < a[0]) {
  s += a[i];
  a[0]--;
  i++;
}
cout << s << " " << a[0];`,
    options: { A: "3 2", B: "4 1", C: "8 0", D: "4 2" },
    answer: "B",
    explanation: {
      summary: "Điều kiện dừng `while (i < a[0])` được **kiểm tra lại trước mỗi lượt lặp**, trong khi cả hai vế đều thay đổi ngược chiều nhau sau mỗi lượt: `i` **tăng lên 1** còn `a[0]` **giảm đi 1** — hai giá trị tiến lại gặp nhau nhanh gấp đôi!",
      steps: [
        "**Dòng 1–2:** Khởi tạo `a = {3, 1, 4, 1, 5}`, `i = 0`, `s = 0`.",
        "**Dòng 3–7 (Lượt 1):** Kiểm tra `i = 0 < a[0] = 3` (đúng). Cộng `s += a[0]` → `s = 0 + 3 = 3`; giảm `a[0]--` → `a[0] = 2`; tăng `i++` → `i = 1`.",
        "**Dòng 3–7 (Lượt 2):** Kiểm tra `i = 1 < a[0] = 2` (đúng). Cộng `s += a[1]` → `s = 3 + 1 = 4`; giảm `a[0]--` → `a[0] = 1`; tăng `i++` → `i = 2`.",
        "**Dòng 3 & Dòng 8 (Dừng và in kết quả):** Kiểm tra `i = 2 < a[0] = 1` (sai) → thoát vòng lặp! Lúc này `s = 4` và `a[0] = 1` → in ra **`4 1`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Diễn biến s, i và a[0] qua từng lượt lặp while",
        headers: ["Lượt", "Kiểm tra i < a[0]", "s += a[i]", "a[0]--", "i++"],
        rows: [
          ["Lượt 1", "0 < 3 (Đúng)", "s = 0 + a[0] (3) = 3", "a[0] = 2", "i = 1"],
          ["Lượt 2", "1 < 2 (Đúng)", "s = 3 + a[1] (1) = 4", "a[0] = 1", "i = 2"],
          ["Lượt 3", "2 < 1 (Sai) → dừng", "—", "giữ a[0] = 1", "giữ i = 2"]
        ]
      },
      distractors: {
        A: "Dừng sớm sau 1 lượt (có thể do tưởng `i` cộng 2 hoặc đọc sai điều kiện ở lượt 2).",
        C: "Bẫy phổ biến nhất: cố định số lần lặp theo giá trị ban đầu `a[0] = 3` nên chạy đủ 3 lượt (`s = 3 + 1 + 4 = 8`, `a[0]` giảm 3 lần về `0`), quên rằng `while` đánh giá lại `a[0]` sau mỗi lượt.",
        D: "Tính đúng `s = 4` sau 2 lượt nhưng quên thực hiện `a[0]--` ở lượt thứ hai (hoặc in nhầm giá trị `i = 2` thay vì `a[0] = 1`)."
      },
      note: "Chú ý thêm thứ tự hai lệnh trong thân vòng lặp: ở lượt 1, `s += a[0]` chạy **trước** `a[0]--` nên cộng `3` (không phải `2`). Nếu đảo `a[0]--` lên trước `s += a[i]`, kết quả sẽ là `3 1`.",
      trap: "Tính nhẩm trước số lần lặp bằng giá trị ban đầu của `a[0]` (`3` lượt → ra `8 0`) mà quên rằng `a[0]` bị giảm ngay bên trong vòng lặp.",
      slideRef: "C4 – Duyệt mảng (tr. 8)"
    }
  },
  {
    id: "P2-Q40", part: 2, num: 40, hard: false,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `void f(int (&a)[4]) { cout << sizeof(a) << " "; }
void g(int *a) { cout << sizeof(a); }
int main() { int a[4]; f(a); g(a); }`,
    options: { A: "Lỗi biên dịch", B: "8 8", C: "16 8", D: "16 16" },
    answer: "C",
    explanation: {
      summary: "Tham số `int (&a)[4]` trong C++ là **tham chiếu tới mảng 4 phần tử `int` (reference to array)**: khác với cách truyền `int a[]` hay `int *a`, tham chiếu tới mảng **KHÔNG gây suy biến thành con trỏ (no array-to-pointer decay)**, nên `sizeof(a)` vẫn giữ nguyên kích thước đầy đủ của mảng!",
      steps: [
        "**Dòng 3:** Trong `main`, khai báo mảng `int a[4]` có kích thước `4 × 4 = 16` byte (với `sizeof(int) = 4`), rồi lần lượt gọi `f(a)` và `g(a)`.",
        "**Dòng 1 (`f(a)`):** Tham số `int (&a)[4]` liên kết trực tiếp (tham chiếu) tới chính mảng `int[4]` ở `main` mà không decay. Do đó `sizeof(a) = sizeof(int[4]) = 4 × 4 = 16` → in `16 `.",
        "**Dòng 2 (`g(a)`):** Khi truyền vào `void g(int *a)`, mảng `a` decay thành con trỏ `int*`. Trên hệ 64-bit, mọi con trỏ đều chiếm `8` byte → `sizeof(a) = 8` → in `8`.",
        "**Kết quả:** Toàn bộ chương trình in ra **`16 8`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "So sánh tham số của hàm f() và hàm g() trên hệ 64-bit",
        headers: ["Hàm", "Khai báo tham số", "Ý nghĩa kiểu", "Có decay?", "sizeof(a)"],
        rows: [
          ["f(a)", "int (&a)[4]", "Tham chiếu tới mảng 4 phần tử int", "KHÔNG", "4 × 4 = 16"],
          ["g(a)", "int *a", "Con trỏ tới int (địa chỉ phần tử đầu)", "CÓ", "8 (hệ 64-bit)"]
        ]
      },
      distractors: {
        A: "Nhiều bạn thấy cú pháp `int (&a)[4]` hơi lạ mắt (có ngoặc tròn quanh `&a`) nên tưởng sai cú pháp; thực ra đây là cú pháp chuẩn của C++ (ngoặc tròn là bắt buộc để phân biệt với mảng các tham chiếu vốn không hợp lệ).",
        B: "Nghĩ rằng mọi cách truyền mảng vào hàm đều suy biến thành con trỏ 8 byte nên cả `f` và `g` đều in `8`.",
        D: "Quên quy tắc array-to-pointer decay ở hàm `g(int *a)`, tưởng `sizeof(a)` vẫn đo kích thước mảng gốc `16` byte."
      },
      note: "Điểm mạnh của `void f(int (&a)[4])`: trình biên dịch kiểm tra chặt kích thước mảng lúc biên dịch — nếu gọi `f` với `int b[5];` sẽ báo lỗi biên dịch ngay! Ngoài ra ta có thể viết template `template<size_t N> void f(int (&a)[N])` để tự nhận mọi kích thước `N`.",
      trap: "Tưởng `int (&a)[4]` là lỗi cú pháp (chọn A) hoặc tưởng mảng trong `f` vẫn bị decay thành con trỏ 8 byte (chọn B).",
      slideRef: "C4 (tr. 18, 26) & C5 (tr. 5)"
    }
  }
]);

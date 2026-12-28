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
      summary: "Chỉ số lồng nhau: tính lần lượt từ TRONG ra NGOÀI.",
      steps: [
        "A[0] = 3 → A[3] = 1 → A[1] = 0.",
        "A[4] + A[3] = 2 + 1 = 3 → A[3] = 1.",
        "Kết quả: 0 1."
      ],
      trap: "Tính nhầm thành A[A[4]] + A[3] (đặt sai ngoặc).",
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
      summary: "Hai cách khởi tạo mảng 2 chiều khác nhau hoàn toàn: không ngoặc con điền liên tiếp, có ngoặc con điền theo từng hàng.",
      steps: [
        "Mảng a (không ngoặc con): điền liên tiếp → hàng 0 = {1,2,3}, hàng 1 = {4,5,0}, hàng 2 = {0,0,0} → a[1][1] = 5, a[2][0] = 0.",
        "Mảng b (có ngoặc con): mỗi {} là một hàng, phần thiếu = 0 → hàng 0 = {1,2,0}, hàng 1 = {3,4,0}, hàng 2 = {5,0,0} → b[1][1] = 4, b[2][0] = 5.",
        "a[2][0] + b[2][0] = 0 + 5 = 5 → in ra: 5 4 5."
      ],
      trap: "Áp cách điền của b cho a hoặc ngược lại.",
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
      summary: "Kích thước mảng do số trong [] quyết định (10). Khi có danh sách khởi tạo, mọi phần tử còn thiếu tự động bằng 0.",
      steps: [
        "sizeof(a) / sizeof(a[0]) = 40 / 4 = 10.",
        "a[2..9] đều được khởi tạo 0 → a[5] = 0."
      ],
      trap: "Nghĩ a[5] là rác. Chỉ mảng cục bộ KHÔNG có danh sách khởi tạo (int a[10];) mới chứa giá trị rác.",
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
      summary: "Kiểm tra số lần lặp n thật kỹ: n = 6 - 2 = 4 nên chỉ xét i = 0, 1, 2, 3.",
      steps: [
        "i = 0: A[0] = 21 (lẻ) → bỏ qua.",
        "i = 1: A[1] = 44, A[2] = 56 (cùng chẵn) → in 1.",
        "i = 2: A[2] = 56, A[3] = 33 → sai. i = 3: A[3] = 33 → sai.",
        "Cặp (66, 12) ở i = 4 không được xét vì i < 4."
      ],
      trap: "Quên trừ 2 khi tính n (ra \"14\").",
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
      summary: "Đoạn code chỉ thực hiện MỘT lượt của thuật toán nổi bọt (Bubble Sort).",
      steps: [
        "i=0: (5,1) đổi → {1, 5, 4, 2, 8}.",
        "i=1: (5,4) đổi → {1, 4, 5, 2, 8}.",
        "i=2: (5,2) đổi → {1, 4, 2, 5, 8}.",
        "i=3: (5,8) giữ nguyên → kết quả: 1 4 2 5 8."
      ],
      trap: "Chọn mảng đã sắp xếp hoàn toàn (1 2 4 5 8).",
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
      summary: "Duyệt từ TRÁI sang phải khi dịch phải sẽ ghi đè dữ liệu trước khi kịp sao chép.",
      steps: [
        "i=1: a[1] = a[0] = 1.",
        "i=2: a[2] = a[1] (đã bị đổi thành 1!) = 1.",
        "Tương tự a[3] = 1, a[4] = 1 → cả mảng thành 1 1 1 1 1.",
        "Muốn dịch phải đúng phải duyệt từ CUỐI về đầu: for (i = 4; i > 0; i--) a[i] = a[i - 1];."
      ],
      trap: "Chỉ đọc ý định của lập trình viên mà không chạy tay vòng lặp.",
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
      summary: "Mảng truyền vào hàm như con trỏ (sửa trực tiếp mảng gốc), còn biến int n truyền theo giá trị (không đổi biến ngoài hàm).",
      steps: [
        "Trong inc: a trở thành {2, 3, 4}; lệnh n = 0 chỉ đổi tham số cục bộ.",
        "Ở main: a[0] + a[2] = 2 + 4 = 6; n vẫn là 3 → in ra: 6 3."
      ],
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
      summary: "Vòng lặp chạy đủ n lần nên mảng bị đảo HAI LẦN (quay lại nguyên trạng ban đầu).",
      steps: [
        "i = 0, 1: đổi (a[0], a[4]) và (a[1], a[3]) → mảng thành {5, 4, 3, 2, 1}.",
        "i = 2: đổi a[2] với chính nó.",
        "i = 3, 4: đổi lại (a[3], a[1]) và (a[4], a[0]) → mảng quay về {1, 2, 3, 4, 5}.",
        "Cách đúng: chỉ lặp i < n / 2."
      ],
      trap: "Chọn \"5 4 3 2 1\" vì nhìn lướt thấy swap(a[i], a[n-1-i]).",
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
      summary: "Mảng tổng tiền tố (prefix sum): mỗi phần tử cộng dồn với phần tử trước ĐÃ được cập nhật.",
      steps: [
        "i=1: a[1] = 2 + 1 = 3.",
        "i=2: a[2] = 3 + 3 = 6.",
        "i=3: a[3] = 4 + 6 = 10.",
        "In a[3] rồi a[2] → 10 6."
      ],
      trap: "Cộng với giá trị cũ trước vòng lặp (ra 7 = 4 + 3).",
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
      summary: "Dùng mảng đếm tần suất (counting array) tìm phần tử xuất hiện nhiều nhất.",
      steps: [
        "cnt[2] = 3, cnt[3] = 2, cnt[5] = 1, các phần tử khác bằng 0.",
        "best đạt giá trị 2 với cnt[2] = 3; các i tiếp theo có cnt < 3 nên best không đổi.",
        "In liền best và cnt[best] → \"23\"."
      ],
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
      summary: "Tính tổng hai đường chéo của ma trận 3×3 mà KHÔNG trừ phần tử giao ở tâm.",
      steps: [
        "Đường chéo chính m[i][i]: 1 + 5 + 9 = 15.",
        "Đường chéo phụ m[i][2 - i]: 3 + 5 + 7 = 15.",
        "Tổng s = 15 + 15 = 30 (tâm m[1][1] = 5 được cộng 2 lần)."
      ],
      trap: "Chọn 25 vì tự trừ đi tâm 5 dù code không trừ.",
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
      summary: "Mảng 2 chiều lưu liên tiếp trong bộ nhớ theo từng hàng (row-major): 1, 2, 3, 4, 5, 6.",
      steps: [
        "p[4] là phần tử thứ 5 trong bộ nhớ phẳng = m[1][1] = 5.",
        "*(*(m + 1) + 1) ≡ m[1][1] = 5.",
        "m[0] là hàng đầu tiên có kiểu int[3] → sizeof(m[0]) = 3 × 4 = 12."
      ],
      trap: "Nghĩ sizeof(m[0]) là 4 (1 int) hoặc 8 (con trỏ).",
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
      summary: "Tham số int a[][3] được trình biên dịch hiểu là int (*a)[3] – con trỏ tới hàng gồm 3 int.",
      steps: [
        "sizeof(a) = kích thước con trỏ = 8 byte (64-bit).",
        "a[0] là một hàng thật kiểu int[3] → sizeof(a[0]) = 3 × 4 = 12.",
        "a[1][0] = m[1][0] = 4 → in ra: 8 12 4."
      ],
      trap: "Đây là lý do khi truyền mảng 2 chiều vào hàm BẮT BUỘC phải ghi rõ số cột (3) để trình biên dịch biết bước nhảy a + 1.",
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
      summary: "Danh sách khởi tạo thiếu phần tử thì được (bổ sung 0), nhưng THỪA phần tử so với kích thước khai báo thì lỗi biên dịch.",
      steps: [
        "(1) Có 4 giá trị cho mảng 3 phần tử → lỗi \"too many initializers\".",
        "(2) Hợp lệ: tự suy ra kích thước 2.",
        "(3) Hợp lệ: mọi phần tử bằng 0.",
        "(4) Hợp lệ: điền liên tiếp {{1, 2}, {3, 0}}."
      ],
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
      summary: "Tham số thứ 3 của memcpy là SỐ BYTE, không phải số phần tử.",
      steps: [
        "memcpy(b, a, 5) chép đúng 5 byte: cả 4 byte của a[0] (= 1) và 1 byte ĐẦU TIÊN của a[1].",
        "258 = 0x00000102. Trên máy little-endian, byte đầu tiên (thấp nhất) là 0x02.",
        "b[1] nhận 0x02 vào byte thấp nhất, 3 byte còn lại giữ 0 → b[1] = 2. b[2] = 0 → in ra: 1 2 0."
      ],
      trap: "Nghĩ tham số thứ 3 của memcpy là số phần tử; cách đúng để chép n phần tử là memcpy(b, a, n * sizeof(int)).",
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
      summary: "Hai vòng lặp tìm vị trí xuất hiện đầu tiên và cuối cùng của giá trị 7 trong mảng.",
      steps: [
        "Vòng 1 duyệt từ đầu, gặp a[1] == 7 thì break → in 1.",
        "Vòng 2 có thân rỗng (dấu ; ngay sau for): lùi i từ 4 xuống 3, thấy a[3] == 7 nên điều kiện a[i] != 7 sai → dừng với i = 3."
      ],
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
      summary: "Dấu chấm phẩy ; ngay sau for(...) là một câu lệnh rỗng – đó mới là thân vòng lặp.",
      steps: [
        "Vòng lặp chạy rỗng cho đến khi i = 4 thì thoát.",
        "Lệnh s += a[i - 1]; (dù thụt lề) nằm NGOÀI vòng lặp, chỉ chạy đúng 1 lần với i = 4 → s = a[3] = 4."
      ],
      trap: "Tin vào thụt lề mà bỏ sót dấu ; cuối dòng for.",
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
      summary: "Lần vết thuật toán tìm kiếm nhị phân (Binary Search) trên mảng tăng dần.",
      steps: [
        "Bước 1 (steps = 1): lo = 0, hi = 6 → mid = 3, a[3] = 7 < 11 → lo = 4.",
        "Bước 2 (steps = 2): lo = 4, hi = 6 → mid = 5, a[5] = 11 == key → pos = 5, break.",
        "In ra: 5 2."
      ],
      trap: "Nhầm pos là giá trị 11 thay vì chỉ số 5.",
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
      summary: "So sánh >= cập nhật k cả khi bằng giá trị lớn nhất hiện tại → tìm chỉ số xuất hiện CUỐI CÙNG của max.",
      steps: [
        "i=1: a[1]=9 >= a[0]=4 → k = 1.",
        "i=3: a[3]=9 >= a[1]=9 → k = 3.",
        "In ra k = 3 (nếu dùng > thì k = 1)."
      ],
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
      summary: "Mảng 2 chiều lưu theo hàng (row-major): địa chỉ a[i][j] = base + (i × số_cột + j) × sizeof(kiểu).",
      steps: [
        "Vị trí phẳng = 2 × 5 + 3 = 13.",
        "Địa chỉ = 2000 + 13 × 4 = 2052."
      ],
      trap: "Nhân nhầm với số hàng (2 × 4 + 3 = 11 → 2044) hoặc quên nhân sizeof(int).",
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
      summary: "Phân biệt duyệt theo giá trị (bản sao) và duyệt theo tham chiếu (&) trong vòng lặp range-for.",
      steps: [
        "for (int x : a) x *= 2;: x là bản sao → mảng a vẫn là {1, 2, 3}.",
        "for (int &y : a) y += 1;: y là tham chiếu tới phần tử thật → mảng a thành {2, 3, 4}."
      ],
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
      summary: "s[i] - '0' chuyển ký tự chữ số sang giá trị số nguyên 0..9 để làm chỉ số mảng đếm.",
      steps: [
        "'1' xuất hiện 1 lần → d[1] = 1.",
        "'2' xuất hiện 2 lần → d[2] = 2.",
        "'3' xuất hiện 3 lần → d[3] = 3.",
        "'0' không xuất hiện → d[0] = 0 (vòng lặp dừng tại '\\0', không đếm '\\0'). Kết quả: 1230."
      ],
      trap: "Đếm nhầm ký tự '\\0' cuối xâu thành chữ số 0.",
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
      summary: "Thuật toán loại phần tử trùng trên mảng đã sắp xếp (tương tự std::unique): ghi đè phần tử khác biệt lên đầu mảng, phần đuôi phía sau KHÔNG bị xóa.",
      steps: [
        "Ghi lần lượt: a[1] = 2 (k=2), a[2] = 3 (k=3), a[3] = 5 (k=4).",
        "Sau vòng lặp, mảng a là: {1, 2, 3, 5, 2, 3, 5, 5}.",
        "k = 4, a[k - 1] = a[3] = 5, và a[k] = a[4] vẫn là giá trị cũ 2 → in ra: 4 5 2."
      ],
      trap: "Nghĩ các phần tử từ vị trí k trở đi bị đặt về 0 hoặc biến mất.",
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
      summary: "Vòng lặp trộn (merge) hai mảng tăng dần dừng ngay khi MỘT trong hai mảng hết phần tử.",
      steps: [
        "c lần lượt nhận: 1 (i=1), 2 (j=1), 3 (j=2), 4 (i=2), 7 (i=3).",
        "Lúc này i == 3 nên điều kiện (i < 3 && j < 4) sai → dừng (8, 9 chưa được chép).",
        "k = 5, c[4] = 7, i = 3, j = 2 → in ra: 5 7 32."
      ],
      trap: "Quên rằng vòng lặp dừng khi mảng a hết, chưa chép phần dư của mảng b.",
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
      summary: "Các hàng của mảng 2 chiều nằm liên tiếp trong bộ nhớ nên con trỏ đi hết hàng 0 sẽ trượt sang đầu hàng 1.",
      steps: [
        "f(m[1], 2): nhân 10 cho m[1][0] và m[1][1] → m = {{1, 2, 3}, {40, 50, 6}}.",
        "*m + 2 = &m[0][2]. 2 phần tử liên tiếp từ đó là m[0][2] (= 3) và m[1][0] (= 40!).",
        "f(*m + 2, 2) biến m[0][2] = 30 và m[1][0] = 400 → in ra: 30 400 50."
      ],
      trap: "Nghĩ con trỏ *m + 2 dừng ở cuối hàng 0.",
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
      summary: "s / n là phép chia hai số NGUYÊN nên bỏ phần thập phân TRƯỚC khi gán vào double avg.",
      steps: [
        "s = 3 + 3 + 4 = 10, n = 3.",
        "s / n = 10 / 3 = 3 (chia nguyên) → avg = 3.0.",
        "Cả 3 phần tử (3, 3, 4) đều >= 3.0 → c = 3. In ra: 3 3."
      ],
      trap: "Nghĩ khai báo double ở vế trái sẽ làm phép chia s / n thành chia số thực (phải ép (double)s / n).",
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
      summary: "Trong phép so sánh ==, tên mảng a và b decay thành con trỏ → so sánh ĐỊA CHỈ hai mảng khác nhau → false (0).",
      steps: [
        "a và b là hai vùng nhớ khác nhau trên stack nên &a[0] != &b[0] → in 0.",
        "Muốn so sánh nội dung phải dùng vòng lặp, std::equal hoặc memcmp."
      ],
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
      summary: "Đây là phép nhân hai ma trận C = A × B, với B là ma trận hoán vị cột.",
      steps: [
        "C[0][0] = A[0][0]*B[0][0] + A[0][1]*B[1][0] = 1*0 + 2*1 = 2.",
        "C[1][1] = A[1][0]*B[0][1] + A[1][1]*B[1][1] = 3*1 + 4*0 = 3.",
        "In ra: 2 3."
      ],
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
      summary: "Cùng là khoảng cách giữa hàng 0 và hàng 1 nhưng đơn vị đo phụ thuộc vào kiểu con trỏ.",
      steps: [
        "a[1] - a[0]: hai con trỏ int* → tính theo phần tử int → 3.",
        "&a[1] - &a[0]: hai con trỏ hàng int (*)[3] → tính theo hàng → 1.",
        "(char*)a[1] - (char*)a[0]: tính theo byte → 3 × 4 = 12."
      ],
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
      summary: "Mảng và biến static cục bộ chỉ khởi tạo một lần (mặc định bằng 0) và giữ nguyên giá trị giữa các lần gọi hàm.",
      steps: [
        "Mỗi lần gọi cộng thêm i (= 0, 1, 2, 3, 4) vào một phần tử của mảng a.",
        "Tổng a[0] + a[1] + a[2] tích lũy lần lượt là: 0, 0+1=1, 1+2=3, 3+3=6, 6+4=10."
      ],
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
      summary: "Xóa phần tử ở vị trí k = 1 bằng cách dời các phần tử sau sang trái và giảm n, nhưng kích thước vật lý của mảng vẫn là 4.",
      steps: [
        "Dời trái: a[1] = 7, a[2] = 8; a[3] vẫn giữ nguyên giá trị cũ là 8.",
        "n giảm còn 3.",
        "Vòng range-for duyệt cả 4 phần tử vật lý của mảng a → in \"3 5788\"."
      ],
      trap: "Nghĩ phần tử cuối biến mất hoặc thành 0.",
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
      summary: "Các thuật toán STL như std::sort dùng khoảng NỬA MỞ [first, last) – không bao gồm phần tử last.",
      steps: [
        "sort(a + 1, a + 4) chỉ sắp xếp 3 phần tử a[1], a[2], a[3] = {2, 9, 1} → thành {1, 2, 9}.",
        "a[0] = 5 và a[4] = 7 giữ nguyên → in ra: 5 1 2 9 7."
      ],
      trap: "Tưởng a + 4 (tức a[4] = 7) cũng được sắp xếp.",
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
      summary: "memset gán từng BYTE một, KHÔNG phải từng phần tử int!",
      steps: [
        "Mỗi int gồm 4 byte đều bị đặt thành 0x01.",
        "a[0] = 0x01010101 = 16777216 + 65536 + 256 + 1 = 16843009.",
        "Lưu ý: memset chỉ dùng an toàn cho mảng int với giá trị 0 (0x00000000) hoặc -1 (0xFFFFFFFF); muốn gán 1 dùng vòng lặp hoặc std::fill."
      ],
      trap: "Nghĩ memset(a, 1, sizeof(a)) đặt a[i] = 1.",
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
      summary: "Mảng 2 chiều được phép bỏ trống chiều đầu tiên (số hàng): trình biên dịch tự suy ra số hàng = làm tròn lên (số giá trị / số cột).",
      steps: [
        "7 giá trị chia thành hàng 3 phần tử → 3 hàng: {1,2,3}, {4,5,6}, {7,0,0}.",
        "Số hàng = sizeof(m) / sizeof(m[0]) = 36 / 12 = 3.",
        "m[2][0] = 7, m[2][2] = 0 → in ra: 3 7 0."
      ],
      trap: "Chỉ được bỏ trống chiều đầu; int m[][] sẽ gây lỗi biên dịch.",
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
      summary: "sizeof(a) trả về kích thước theo BYTE (3 × 4 = 12), không phải số phần tử.",
      steps: [
        "Vòng lặp chạy i từ 0 đến 11, đọc a[3]..a[11] vượt ngoài mảng → hành vi không xác định (UB).",
        "So sánh int với size_t chỉ sinh cảnh báo (-Wsign-compare), không phải lỗi biên dịch.",
        "Sửa đúng: i < sizeof(a) / sizeof(a[0])."
      ],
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
      summary: "Kỹ thuật hai con trỏ (two pointers) trên mảng đã sắp xếp tìm cặp có tổng bằng 7.",
      steps: [
        "i=0, j=4: 1 + 6 = 7 → c = 1, i = 1, j = 3.",
        "i=1, j=3: 2 + 4 = 6 < 7 → i = 2.",
        "i=2, j=3: 3 + 4 = 7 → c = 2, i = 3, j = 2 → dừng (i >= j).",
        "Có 2 cặp: (1, 6) và (3, 4) → in 2."
      ],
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
      summary: "Selection sort mỗi lượt tìm phần tử nhỏ nhất trong đoạn còn lại rồi hoán đổi đúng 1 lần về vị trí i.",
      steps: [
        "Lượt 1 (i=0): min của {4,3,1,5,2} là 1 (chỉ số 2) → đổi a[0] và a[2] → {1, 3, 4, 5, 2}.",
        "Lượt 2 (i=1): min của {3,4,5,2} là 2 (chỉ số 4) → đổi a[1] và a[4] → {1, 2, 4, 5, 3}."
      ],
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
      summary: "Mảng 2 chiều char b[3][4] gồm 3 hàng, mỗi hàng chứa tối đa 3 ký tự + 1 ký tự '\\0'.",
      steps: [
        "b[1] là hàng 1, decay thành char* → in \"cde\".",
        "sizeof(b) = 3 × 4 × 1 = 12.",
        "strlen(b[2]) = độ dài xâu \"f\" = 1 → in ra: cde 12 1."
      ],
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
      summary: "Điều kiện dừng while (i < a[0]) phụ thuộc vào a[0] – vốn bị giảm đi sau mỗi lượt lặp.",
      steps: [
        "Lượt 1: i=0 < a[0]=3 → s = 0 + a[0] = 3; a[0] giảm còn 2; i = 1.",
        "Lượt 2: i=1 < a[0]=2 → s = 3 + a[1] = 4; a[0] giảm còn 1; i = 2.",
        "Kiểm tra i=2 < a[0]=1 sai → dừng. In ra: 4 1."
      ],
      trap: "Tính trước số lần lặp là 3 theo giá trị ban đầu của a[0].",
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
      summary: "int (&a)[4] là THAM CHIẾU TỚI MẢNG 4 int: mảng KHÔNG bị decay thành con trỏ nên vẫn giữ nguyên kích thước.",
      steps: [
        "Trong f: a là tham chiếu tới int[4] → sizeof(a) = 4 × 4 = 16.",
        "Trong g: a là con trỏ int* → sizeof(a) = 8 (hệ 64-bit). In ra: 16 8."
      ],
      slideRef: "C4 (tr. 18, 26) & C5 (tr. 5)"
    }
  }
]);

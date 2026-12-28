// PHẦN I. CON TRỎ (40 câu)
window.ET2031_QUESTIONS = (window.ET2031_QUESTIONS || []).concat([
  {
    id: "P1-Q1", part: 1, num: 1, hard: false,
    prompt: "Cho biết kết quả in ra màn hình:",
    code: `int a[] = {3, 8, 13, 21};
int *p = a + 1;
int r = *p++ * 2;
int s = ++*p;
cout << r << " " << s << " " << *p << " " << a[2];`,
    options: { A: "18 14 14 13", B: "16 22 22 13", C: "16 13 13 14", D: "16 14 14 14" },
    answer: "D",
    explanation: {
      summary: "Bài kiểm tra **độ ưu tiên toán tử (operator precedence)** giữa `*` và `++` trên con trỏ. Toán tử hậu tố `p++` ưu tiên cao hơn `*`, nên `*p++` nghĩa là `*(p++)`: **lấy giá trị tại vị trí cũ rồi mới dịch con trỏ `p`**. Ngược lại, `++*p` gồm hai toán tử tiền tố một ngôi cùng mức ưu tiên, kết hợp **phải → trái**, nên nghĩa là `++(*p)`: **tăng trực tiếp giá trị được trỏ** và không dịch `p`.",
      steps: [
        "**Dòng 1–2:** Khởi tạo mảng `a = {3, 8, 13, 21}`. Con trỏ `p = a + 1` trỏ tới `a[1]` (giá trị `8`).",
        "**Dòng 3:** Xét `r = *p++ * 2`. Vì `p++` là hậu tố ưu tiên cao hơn `*`, biểu thức tương đương `*(p++) * 2`: đọc `*p` cũ là `a[1] = 8`, tính `r = 8 * 2 = 16`, rồi dịch con trỏ `p` sang `&a[2]` (giá trị `13`). Mảng `a` chưa thay đổi.",
        "**Dòng 4:** Xét `s = ++*p`. Kết hợp phải → trái cho `++(*p)`: vì `p` đang trỏ `a[2]`, lệnh này tăng trực tiếp `a[2]` từ `13` lên `14`, rồi trả về giá trị mới nên `s = 14`. Con trỏ `p` vẫn trỏ `&a[2]`.",
        "**Dòng 5 (In kết quả):** `r = 16`, `s = 14`, `*p = a[2] = 14`, `a[2] = 14` → in ra **`16 14 14 14`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Diễn biến con trỏ p và mảng a qua từng dòng",
        headers: ["Dòng", "Câu lệnh", "p trỏ tới", "Giá trị mới tính", "Mảng a"],
        rows: [
          ["1–2", "`int *p = a + 1;`", "`&a[1]` (val `8`)", "—", "`{3, 8, 13, 21}`"],
          ["3", "`int r = *p++ * 2;`", "`&a[2]` (val `13`)", "`r = 8 * 2 = 16`", "`{3, 8, 13, 21}`"],
          ["4", "`int s = ++*p;`", "`&a[2]` (val `14`)", "`s = 14`", "`{3, 8, 14, 21}`"],
          ["5", "`cout << ...`", "`&a[2]` (val `14`)", "In: `16 14 14 14`", "`{3, 8, 14, 21}`"]
        ]
      },
      distractors: {
        A: "Nhầm `*p++` tăng giá trị `8` lên `9` trước khi nhân `2` (ra `r = 18`) và quên rằng `++*p` sửa trực tiếp `a[2]` từ `13` lên `14`.",
        B: "Hiểu sai `++*p` là dịch con trỏ `p` sang `a[3]` (`21`) rồi tăng lên `22` (thực tế `++*p` không dịch `p`, chỉ tăng `*p` là `a[2]`).",
        C: "Nhầm `++*p` (tiền tố) thành hậu tố `(*p)++` nên cho `s = 13`, đồng thời quên rằng sau lệnh tăng thì `*p` đã bằng `14`."
      },
      note: "Mẹo nhớ nhanh: hậu tố đi với biến sát nó (`*p++` dịch con trỏ); muốn tăng giá trị tại `p` bằng hậu tố phải thêm ngoặc `(*p)++`.",
      trap: "Nhiều bạn nghĩ `*p++` tăng giá trị `8 → 9` (đó là `(*p)++`), hoặc nhầm `++*p` là dịch con trỏ sang `a[3]`.",
      source: "Biến thể câu 1 bài tập trên lớp",
      slideRef: "C4 – Mảng & Con trỏ (tr. 24–26)"
    }
  },
  {
    id: "P1-Q2", part: 1, num: 2, hard: false,
    prompt: "Cho biết giá trị của x, y, z được in ra:",
    code: `int x = 1, y = 2, z = 3;
int *p = &x, *q = &y;
int **pp = &p;
*pp = q;
**pp += 5;
pp = &q;
*pp = &z;
**pp *= 2;
*p += 1;
cout << x << " " << y << " " << z;`,
    options: { A: "8 2 6", B: "1 8 3", C: "1 7 6", D: "1 8 6" },
    answer: "D",
    explanation: {
      summary: "**Con trỏ cấp 2 (pointer to pointer)** `pp` lưu địa chỉ của một biến con trỏ cấp 1 (`p` hoặc `q`). Do đó, `*pp` **chính là bản thân con trỏ** mà `pp` đang trỏ tới, còn `**pp` là biến `int` cuối cùng ở cuối chuỗi trỏ.",
      steps: [
        "**Dòng 1–3:** Khởi tạo `x = 1`, `y = 2`, `z = 3`; `p = &x`, `q = &y`; và `pp = &p` (vậy `*pp` là `p`, `**pp` là `x`).",
        "**Dòng 4:** `*pp = q;` tương đương `p = q;` → `p` đổi hướng từ `&x` sang `&y`. Lúc này cả `p` và `q` đều trỏ tới `y`.",
        "**Dòng 5:** `**pp += 5;` → vì `pp = &p` và `p = &y`, nên `**pp` chính là `*p` tức `y` → `y = 2 + 5 = 7`.",
        "**Dòng 6–7:** `pp = &q;` làm `pp` chuyển sang trỏ biến con trỏ `q` (lưu ý: `p` không hề bị đổi, vẫn là `&y`). Sau đó `*pp = &z;` tương đương `q = &z;` → `q` trỏ sang `z`.",
        "**Dòng 8:** `**pp *= 2;` → lúc này `**pp` là `*q` tức `z` → `z = 3 * 2 = 6`.",
        "**Dòng 9–10 (In kết quả):** `*p += 1;` tăng biến mà `p` đang trỏ — mà `p` vẫn là `&y` từ dòng 4 — nên `y = 7 + 1 = 8`, còn `x` vẫn là `1`. In ra **`1 8 6`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Theo dõi hướng trỏ của pp, p, q và giá trị x, y, z",
        headers: ["Dòng", "Câu lệnh", "pp trỏ", "p trỏ", "q trỏ", "x, y, z"],
        rows: [
          ["1–3", "Khởi tạo", "`&p`", "`&x`", "`&y`", "`1, 2, 3`"],
          ["4", "`*pp = q;`", "`&p`", "`&y`", "`&y`", "`1, 2, 3`"],
          ["5", "`**pp += 5;`", "`&p`", "`&y`", "`&y`", "`1, 7, 3`"],
          ["6–7", "`pp = &q; *pp = &z;`", "`&q`", "`&y`", "`&z`", "`1, 7, 3`"],
          ["8", "`**pp *= 2;`", "`&q`", "`&y`", "`&z`", "`1, 7, 6`"],
          ["9", "`*p += 1;`", "`&q`", "`&y`", "`&z`", "`1, 8, 6`"]
        ]
      },
      distractors: {
        A: "Bỏ qua lệnh `*pp = q;` ở dòng 4 nên tưởng `p` vẫn trỏ `&x`, làm cả `**pp += 5` và `*p += 1` cộng dồn vào `x` (`1 + 5 + 1` hoặc nhầm thành `8`), giữ nguyên `y = 2`.",
        B: "Quên tác dụng của dòng 7–8 (`*pp = &z; **pp *= 2;`), tưởng `z` chưa bị nhân đôi nên vẫn giữ `z = 3`.",
        C: "Quên dòng 9 `*p += 1` tác động lên `y` (vì `p` đã trỏ `&y`), hoặc nhầm dòng 9 cộng vào `x` rồi quên cập nhật `x`."
      },
      note: "Khi lần theo bài con trỏ cấp 2, luôn vẽ nhanh 3 cột `pp`, `p`, `q` để thấy rõ mỗi lệnh gán đang thay đổi **mũi tên** nào hay thay đổi **số nguyên** nào.",
      trap: "Quên rằng dòng `*pp = q` đã đổi `p` sang trỏ `y`, nên tới dòng 9 tưởng `*p += 1` tăng `x`.",
      term: { name: "Con trỏ cấp 2 (pointer to pointer)", desc: "Biến lưu địa chỉ của một biến con trỏ khác; dùng để thay đổi chính con trỏ đó từ xa (ví dụ trong hàm)." },
      source: "Nâng cấp câu 3 bài tập trên lớp (con trỏ cấp 2)",
      slideRef: "C4 – Mảng & Con trỏ (tr. 27)"
    }
  },
  {
    id: "P1-Q3", part: 1, num: 3, hard: false,
    prompt: "Cho biết kết quả in ra màn hình:",
    code: `void reset(int *p) { p = new int(100); }
void setp(int **pp) { *pp = new int(7); }
int main() {
  int x = 5;
  int *q = &x;
  reset(q); cout << *q << " ";
  setp(&q); cout << *q << " " << x;
}`,
    options: { A: "5 7 5", B: "100 7 7", C: "100 7 5", D: "5 7 7" },
    answer: "A",
    explanation: {
      summary: "C/C++ truyền tham số **theo giá trị (pass by value)** — kể cả khi tham số là con trỏ. Muốn một hàm làm thay đổi **chính địa chỉ lưu trong con trỏ `q`** của `main`, ta phải truyền **địa chỉ của con trỏ** (`int **pp`) hoặc **tham chiếu tới con trỏ** (`int *&p`).",
      steps: [
        "**Dòng 4–5:** Trong `main`, khởi tạo `x = 5` và `q = &x` (nên `*q == 5`).",
        "**Dòng 6 (gọi `reset(q)`):** Tham số `p` của `reset` chỉ là **bản sao cục bộ** chứa cùng địa chỉ `&x`. Ở dòng 1, `p = new int(100)` chỉ đổi hướng bản sao `p` sang vùng nhớ heap chứa `100` (vùng nhớ này bị rò rỉ khi hàm kết thúc); biến `q` trong `main` vẫn là `&x` → `cout << *q` in **`5 `**.",
        "**Dòng 7 (gọi `setp(&q)`):** Truyền địa chỉ `&q` vào `int **pp`. Ở dòng 2, `*pp = new int(7)` ghi địa chỉ vùng nhớ heap mới chứa `7` trực tiếp vào chính biến `q` của `main`. Lưu ý: lệnh này chỉ **đổi mũi tên `q`**, hoàn toàn không ghi đè lên `x` (vẫn là `5`).",
        "**Dòng 7 (In tiếp):** `*q` lúc này là `7`, `x` vẫn là `5` → in tiếp **`7 5`**. Toàn bộ kết quả là **`5 7 5`**, khớp đáp án **A**."
      ],
      trace: {
        title: "So sánh tác động của reset(q) và setp(&q)",
        headers: ["Bước", "Lời gọi", "Tham số nhận", "q trong main sau lệnh", "x", "In ra"],
        rows: [
          ["Dòng 4–5", "Khởi tạo", "—", "`&x`", "`5`", "—"],
          ["Dòng 6", "`reset(q)`", "Bản sao `p = &x`", "Vẫn `&x` (chỉ đổi bản sao `p`)", "`5`", "`5 `"],
          ["Dòng 7", "`setp(&q)`", "`pp = &q`", "Địa chỉ heap `new int(7)`", "`5`", "`7 5`"]
        ]
      },
      distractors: {
        B: "Mắc cả hai lỗi: tưởng `reset(q)` đổi được `q` trong `main` (in `100`) VÀ tưởng `*pp = new int(7)` ghi đè số `7` vào biến `x`.",
        C: "Tưởng truyền con trỏ `int *p` là truyền tham chiếu cho chính con trỏ `q`, nên nhầm `reset(q)` làm `q` trỏ tới `100`.",
        D: "Hiểu đúng `reset(q)` không đổi `q`, nhưng nhầm `*pp = new int(7)` gán giá trị `7` cho `x` (thực ra nó gán **địa chỉ mới** cho `q`, bỏ rơi `x`)."
      },
      note: "Nếu viết `void reset(int *&p) { p = new int(100); }` (tham chiếu tới con trỏ) thì `q` mới bị đổi hướng thành `100`. Ngoài ra, nhớ `delete` vùng heap tạo bằng `new` trong thực tế để tránh rò rỉ bộ nhớ.",
      trap: "Phương án `5 7 7` cho rằng `*pp = new int(7)` ghi `7` vào `x` — sai, nó thay địa chỉ lưu trong `q` chứ không ghi vào vùng `q` đang trỏ.",
      source: "Biến thể câu 4 bài tập trên lớp",
      slideRef: "C5 – Hàm (tr. 10–12) & C4 (tr. 27)"
    }
  },
  {
    id: "P1-Q4", part: 1, num: 4, hard: true,
    prompt: "Cho struct S { int a; double b; }; S arr[4]; và giả sử địa chỉ của arr[0] là 1000 (hệ thập phân). Địa chỉ của arr[3].b là:",
    code: null,
    options: { A: "1056", B: "1044", C: "1048", D: "1036" },
    answer: "A",
    explanation: {
      summary: "Để tìm địa chỉ một thành viên trong mảng `struct`, ta áp dụng công thức: **`&arr[i].member = &arr[0] + i × sizeof(S) + offsetof(S, member)`**. Phải tính đúng **căn lề bộ nhớ (alignment)** và **byte đệm (padding)** của `struct` trước khi nhân.",
      steps: [
        "**Bước 1 – Tính bố trí & `sizeof(S)`:** Thành viên `int a` chiếm `4` byte tại offset `0..3`. Thành viên tiếp theo là `double b` kích thước `8` byte, đòi hỏi địa chỉ (offset) phải chia hết cho `8`. Do đó trình biên dịch chèn `4` byte đệm (padding) tại offset `4..7`, rồi đặt `b` tại offset `8..15`. Tổng kích thước: `sizeof(S) = 16` byte (chia hết cho căn lề lớn nhất `8`).",
        "**Bước 2 – Tính địa chỉ đầu phần tử `arr[3]`:** `&arr[3] = &arr[0] + 3 × sizeof(S) = 1000 + 3 × 16 = 1048`.",
        "**Bước 3 – Cộng offset của thành viên `b`:** Vì `b` nằm ở offset `8` trong mỗi `struct S`, ta có `&arr[3].b = 1048 + 8 = 1056` → khớp đáp án **A**."
      ],
      trace: {
        title: "Bố trí bộ nhớ của struct S (16 byte) và mảng arr[4]",
        headers: ["Thành phần / Phần tử", "Offset trong S", "Kích thước", "Khoảng địa chỉ"],
        rows: [
          ["`arr[0]` (`a` / pad / `b`)", "`0` / `4..7` / `8`", "`4 + 4 + 8 = 16` B", "`1000 .. 1015`"],
          ["`arr[1]`", "`0..15`", "`16` B", "`1016 .. 1031`"],
          ["`arr[2]`", "`0..15`", "`16` B", "`1032 .. 1047`"],
          ["`arr[3].a` (+ 4 B padding)", "`0..3` (+ `4..7`)", "`4 + 4` B", "`1048 .. 1055`"],
          ["`arr[3].b` (cần tìm)", "`8..15`", "`8` B", "**`1056`** `.. 1063`"]
        ]
      },
      distractors: {
        B: "Quên padding nên tính sai `sizeof(S) = 4 + 8 = 12`, ra `&arr[3] = 1036`, rồi lại cộng `8` thành `1044` (mâu thuẫn vì nếu không padding thì offset của `b` phải là `4`, ra `1040`).",
        C: "Tính đúng `sizeof(S) = 16` và `&arr[3] = 1000 + 3 × 16 = 1048`, nhưng **quên cộng offset `8`** của thành viên `b` (`1048` là địa chỉ của `arr[3].a`).",
        D: "Quên cả padding (`sizeof(S) = 12`) lẫn offset của `b`: chỉ tính `1000 + 3 × 12 = 1036`."
      },
      note: "Nếu đảo thứ tự khai báo thành `struct S { double b; int a; };`, trình biên dịch vẫn phải thêm `4` byte đệm ở cuối (tail padding) để `sizeof(S)` chia hết cho `8` (`sizeof(S)` vẫn là `16`), nhưng lúc đó `offset` của `b` là `0` nên `&arr[3].b` sẽ là `1048`.",
      trap: "Tính `sizeof(S) = 12` (quên 4 byte padding trước `double`) hoặc tính xong `&arr[3] = 1048` thì dừng mà quên cộng offset `8` của `b`.",
      term: { name: "Padding (đệm)", desc: "Các byte trống trình biên dịch chèn giữa các thành viên để mỗi thành viên nằm ở địa chỉ chia hết cho yêu cầu căn lề (alignment) của kiểu đó." },
      source: "Nâng cấp câu 10 đề 2023.2 (địa chỉ phần tử mảng) + alignment",
      slideRef: "C4 – Mảng & Con trỏ (tr. 24)"
    }
  },
  {
    id: "P1-Q5", part: 1, num: 5, hard: true,
    prompt: "Trên máy little-endian, cho biết kết quả in ra:",
    code: `int x = 0x00434241;
cout << (char*)&x;`,
    options: { A: "4407873", B: "CBA", C: "Không in gì vì byte đầu tiên bằng 0", D: "ABC" },
    answer: "D",
    explanation: {
      summary: "Trên kiến trúc **little-endian**, byte có trọng số **thấp nhất** của số nguyên nhiều byte được lưu ở **địa chỉ thấp nhất**. Khi ép `&x` sang `char*`, `cout` xem 4 byte của `x` là một **xâu ký tự C (C-string)** và in từng ký tự cho đến khi gặp byte `0x00` (`'\\0'`).",
      steps: [
        "**Dòng 1:** Tách `x = 0x00434241` thành 4 byte từ trọng số cao đến thấp: `0x00` (MSB), `0x43`, `0x42`, `0x41` (LSB).",
        "**Quy tắc little-endian:** Byte thấp nhất `0x41` đặt ở địa chỉ đầu `&x`, kế tiếp tăng dần địa chỉ là `0x42`, `0x43`, và cuối cùng `0x00`.",
        "**Dòng 2 (In kết quả):** Tra bảng mã ASCII: `0x41 = 65 = 'A'`, `0x42 = 66 = 'B'`, `0x43 = 67 = 'C'`, `0x00 = '\\0'` (ký tự kết thúc xâu). `cout << (char*)&x` in lần lượt từ địa chỉ thấp lên cao → **`ABC`**, khớp đáp án **D**."
      ],
      trace: {
        title: "4 byte của x = 0x00434241 trong bộ nhớ (little-endian)",
        headers: ["Địa chỉ", "Giá trị hex", "Giá trị thập phân", "Ký tự ASCII"],
        rows: [
          ["`(char*)&x + 0`", "`0x41`", "`65`", "`'A'`"],
          ["`(char*)&x + 1`", "`0x42`", "`66`", "`'B'`"],
          ["`(char*)&x + 2`", "`0x43`", "`67`", "`'C'`"],
          ["`(char*)&x + 3`", "`0x00`", "`0`", "`'\\0'` (dừng in)"]
        ]
      },
      distractors: {
        A: "`4407873` là giá trị thập phân của `0x00434241` nếu ta in `cout << x;` (không ép kiểu sang `char*`).",
        B: "Đảo thứ tự đọc từ byte `0x43` → `0x42` → `0x41` thành `CBA` mà bỏ qua byte `0x00` đứng trước trên big-endian.",
        C: "Giả sử lưu theo **big-endian** (`0x00, 0x43, 0x42, 0x41`): byte đầu tiên là `'\\0'` nên không in gì — trái với giả thiết little-endian của đề."
      },
      note: "Ép địa chỉ bất kỳ đối tượng nào sang `char*` hoặc `unsigned char*` để đọc từng byte là hoàn toàn hợp lệ theo chuẩn C/C++. Mẹo nhớ ASCII: `'A' = 65 = 0x41`, `'a' = 97 = 0x61`, `'0' = 48 = 0x30`.",
      trap: "Đọc số hex từ trái sang phải (`00 43 42 41`) rồi tưởng byte đầu bằng `0` nên chọn \"không in gì\" — đó là cách lưu **big-endian**.",
      term: { name: "Little-endian", desc: "Cách lưu số nhiều byte: byte có trọng số thấp nhất nằm ở địa chỉ nhỏ nhất (x86, ARM mặc định)." },
      source: "Nâng cấp câu 1 đề 2022.1 (ép kiểu con trỏ + endian)",
      slideRef: "C1 – Mã nhị phân (tr. 4) & C4 (tr. 6)"
    }
  },
  {
    id: "P1-Q6", part: 1, num: 6, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[3][4], k = 0;
for (int i = 0; i < 3; i++)
  for (int j = 0; j < 4; j++) a[i][j] = k++;
int (*row)[4] = a + 1;
cout << row[1][2] << " " << *(*row + 3) << " " << (*(row + 1))[0];`,
    options: { A: "10 3 8", B: "6 7 4", C: "10 7 8", D: "9 7 5" },
    answer: "C",
    explanation: {
      summary: "Khai báo `int (*row)[4]` là **con trỏ tới một hàng gồm 4 phần tử `int` (pointer to array)**. Vì bước nhảy của `row` là cả một hàng (`4 × 4 = 16` byte), nên `row + d` dịch chuyển đi `d` hàng; còn `*row` có kiểu `int[4]` sẽ suy biến (decay) thành `int*` trỏ tới phần tử đầu của hàng đó (bước nhảy `1` phần tử `int`).",
      steps: [
        "**Dòng 1–3:** Hai vòng lặp điền lần lượt các số `0..11` vào mảng `a[3][4]` theo công thức `a[i][j] = 4*i + j`: hàng 0 là `{0, 1, 2, 3}`, hàng 1 là `{4, 5, 6, 7}`, hàng 2 là `{8, 9, 10, 11}`.",
        "**Dòng 4:** `a` suy biến thành `int (*)[4]` trỏ tới hàng 0 (`&a[0]`), nên `row = a + 1` trỏ tới **hàng 1** (`&a[1]`).",
        "**Dòng 5 – biểu thức 1 (`row[1][2]`):** Tương đương `(*(row + 1))[2]` → từ hàng 1 tiến thêm 1 hàng sang hàng 2, lấy cột 2 = `a[2][2] = 10`.",
        "**Dòng 5 – biểu thức 2 (`*(*row + 3)`):** `*row` là hàng 1 (suy biến thành `&a[1][0]`), cộng `3` sang `&a[1][3]`, giải tham chiếu ra `a[1][3] = 7`.",
        "**Dòng 5 – biểu thức 3 (`(*(row + 1))[0]`):** `row + 1` trỏ tới hàng 2 (`&a[2]`), `*(row + 1)` là hàng 2, lấy phần tử `[0]` = `a[2][0] = 8`. Kết quả in ra: **`10 7 8`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Bảng giá trị a[3][4] và quy đổi 3 biểu thức từ row = &a[1]",
        headers: ["Biểu thức", "Bước nhảy con trỏ", "Quy về phần tử mảng a", "Giá trị"],
        rows: [
          ["`row`", "`a + 1` (nhảy 1 hàng)", "Hàng 1: `{4, 5, 6, 7}`", "`&a[1]`"],
          ["`row[1][2]`", "Từ hàng 1 tiến 1 hàng, cột 2", "`a[1 + 1][2] = a[2][2]`", "`10`"],
          ["`*(*row + 3)`", "`*row` là `&a[1][0]`, tiến 3 `int`", "`a[1][0 + 3] = a[1][3]`", "`7`"],
          ["`(*(row + 1))[0]`", "`row + 1` là hàng 2, lấy cột 0", "`a[1 + 1][0] = a[2][0]`", "`8`"]
        ]
      },
      distractors: {
        A: "Tính đúng biểu thức 1 và 3, nhưng ở `*(*row + 3)` lại quên `row` đang ở hàng 1 nên lấy nhầm `a[0][3] = 3`.",
        B: "Quên rằng `row = a + 1` đã ở hàng 1 sẵn rồi, nên tưởng `row[1][2]` là `a[1][2] = 6` và `(*(row + 1))[0]` là `a[1][0] = 4`.",
        D: "Nhầm bước nhảy của `row + 1` là 1 phần tử `int` thay vì 1 hàng (tính `4 + 1 = 5` cho biểu thức cuối và đếm lệch sang `9`)."
      },
      note: "Công thức tổng quát: nếu `row = a + r`, thì `row[i][j]` luôn bằng `a[r + i][j]`, còn `*(*row + k)` bằng `a[r][k]`.",
      trap: "Coi `row` như `int*` thường (bước nhảy 1 `int`) hoặc quên `row` đang bắt đầu ở hàng `1` chứ không phải hàng `0`.",
      term: { name: "Con trỏ tới mảng", desc: "T (*p)[N] – trỏ tới cả một mảng N phần tử; p+1 tăng N*sizeof(T) byte. Khác với T *p[N] là mảng N con trỏ." },
      source: "Nâng cấp câu 2 bài tập trên lớp (mảng 2 chiều)",
      slideRef: "C4 – Mảng 2 chiều & Con trỏ (tr. 15–28)"
    }
  },
  {
    id: "P1-Q7", part: 1, num: 7, hard: false,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `void f(int a[10]) { cout << sizeof(a) << " "; }
int main() {
  int a[10];
  cout << sizeof(a) << " ";
  f(a);
  cout << sizeof(&a[0]);
}`,
    options: { A: "40 40 8", B: "10 10 8", C: "40 8 8", D: "40 40 4" },
    answer: "C",
    explanation: {
      summary: "Trong C/C++, tham số hàm viết dạng mảng như `int a[10]` luôn được trình biên dịch **tự động chuyển thành con trỏ `int *a`** (kích thước `10` bị bỏ qua). Do đó `sizeof(a)` trong `main` đo **cả mảng thật**, còn `sizeof(a)` trong `f` chỉ đo **kích thước một con trỏ** (`8` byte trên hệ 64-bit).",
      steps: [
        "**Dòng 3–4:** Trong `main`, `a` là mảng thật gồm `10` phần tử `int` (`4` byte/phần tử). Toán tử `sizeof` là một trong các ngoại lệ **không** làm mảng suy biến thành con trỏ → `sizeof(a) = 10 × 4 = 40`, in **`40 `**.",
        "**Dòng 5 & Dòng 1:** Khi gọi `f(a)`, `a` suy biến thành `&a[0]` (`int*`). Trong hàm `f`, tham số `int a[10]` thực chất có kiểu `int*` → trên hệ 64-bit, `sizeof(a) = 8`, in **`8 `**.",
        "**Dòng 6 (In tiếp):** `&a[0]` là địa chỉ của phần tử `a[0]`, có kiểu `int*` → `sizeof(&a[0]) = 8`, in **`8`**. Kết quả đầy đủ: **`40 8 8`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Kiểu thực sự và giá trị sizeof ở từng vị trí (64-bit)",
        headers: ["Vị trí", "Biểu thức", "Kiểu thực tế", "Giá trị sizeof"],
        rows: [
          ["Dòng 4 (`main`)", "`sizeof(a)`", "`int[10]` (mảng thật)", "`10 × 4 = 40` byte"],
          ["Dòng 1 (trong `f`)", "`sizeof(a)`", "`int*` (tham số bị decay)", "`8` byte"],
          ["Dòng 6 (`main`)", "`sizeof(&a[0])`", "`int*` (địa chỉ 1 phần tử)", "`8` byte"]
        ]
      },
      distractors: {
        A: "Tưởng ghi rõ `int a[10]` trong khai báo hàm `f` thì mảng được giữ nguyên kích thước `40` byte khi truyền vào hàm.",
        B: "Nhầm `sizeof(a)` trả về **số phần tử** (`10`) thay vì **số byte** (`10 × 4 = 40`), đồng thời cũng tưởng hàm `f` giữ nguyên mảng.",
        D: "Vừa nhầm `sizeof(a)` trong `f` là `40`, vừa nhầm `sizeof(&a[0])` là kích thước 1 phần tử `int` (`4` byte) thay vì kích thước con trỏ `int*` (`8` byte)."
      },
      note: "Đây là lý do khi truyền mảng C vào hàm ta luôn phải truyền kèm biến kích thước `int n` (hoặc dùng tham chiếu tới mảng `int (&a)[10]` / `std::array` / `std::vector`).",
      trap: "Tưởng `sizeof(a)` trong hàm vẫn là `40` vì thấy chữ `[10]` ở khai báo tham số.",
      term: { name: "Decay (suy biến mảng)", desc: "Trong hầu hết biểu thức, tên mảng tự chuyển thành con trỏ tới phần tử đầu. Ngoại lệ: sizeof(a), &a, và khởi tạo tham chiếu tới mảng." },
      slideRef: "C4 – Mảng & Con trỏ (tr. 26) & C5 (tr. 5)"
    }
  },
  {
    id: "P1-Q8", part: 1, num: 8, hard: false,
    prompt: "Những dòng nào gây LỖI BIÊN DỊCH?",
    code: `int x = 1, y = 2;
const int *p = &x; // (1)
int *const q = &x; // (2)
p = &y;            // (3)
*p = 5;            // (4)
q = &y;            // (5)
*q = 5;            // (6)`,
    options: { A: "(3) và (6)", B: "(2) và (4)", C: "Chỉ (5)", D: "(4) và (5)" },
    answer: "D",
    explanation: {
      summary: "Quy tắc vàng phân biệt `const` với con trỏ (đọc từ tên biến sang trái): **`const` bên trái dấu `*`** khóa **dữ liệu được trỏ** (`*p` chỉ đọc), còn **`const` bên phải dấu `*`** khóa **chính biến con trỏ** (`q` không đổi địa chỉ được).",
      steps: [
        "**Dòng 1–2 (`(1)`):** `const int *p = &x;` — `p` là con trỏ trỏ tới `int` hằng (*pointer to const int*). Khởi tạo từ `&x` hoàn toàn hợp lệ (tự thêm quyền chỉ đọc).",
        "**Dòng 3 (`(2)`):** `int *const q = &x;` — `q` là con trỏ hằng trỏ tới `int` (*const pointer to int*). Vì là hằng nên bắt buộc khởi tạo ngay lúc khai báo — đã khởi tạo `= &x` nên hợp lệ.",
        "**Dòng 4 (`(3)`) & Dòng 5 (`(4)`):** Với `p`, ta **được** đổi hướng trỏ `p = &y;` → `(3)` hợp lệ; nhưng **không được** sửa giá trị qua `p` nên `*p = 5;` → **`(4)` LỖI BIÊN DỊCH**.",
        "**Dòng 6 (`(5)`) & Dòng 7 (`(6)`):** Với `q`, ta **không được** đổi hướng trỏ nên `q = &y;` → **`(5)` LỖI BIÊN DỊCH**; nhưng **được** sửa dữ liệu mà `q` trỏ tới nên `*q = 5;` → `(6)` hợp lệ. Vậy các dòng lỗi là **`(4)` và `(5)`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Kiểm tra tính hợp lệ của 6 dòng (1)–(6)",
        headers: ["Nhãn", "Câu lệnh", "Hợp lệ?", "Lý do"],
        rows: [
          ["`(1)`", "`const int *p = &x;`", "Hợp lệ", "`p` trỏ dữ liệu chỉ đọc, đổi hướng `p` được"],
          ["`(2)`", "`int *const q = &x;`", "Hợp lệ", "`q` cố định địa chỉ `&x`, sửa `*q` được"],
          ["`(3)`", "`p = &y;`", "Hợp lệ", "`p` không phải con trỏ hằng"],
          ["`(4)`", "`*p = 5;`", "**LỖI**", "Không được ghi vào dữ liệu qua con trỏ tới `const int`"],
          ["`(5)`", "`q = &y;`", "**LỖI**", "Không được gán lại địa chỉ cho con trỏ hằng `*const q`"],
          ["`(6)`", "`*q = 5;`", "Hợp lệ", "Dữ liệu `int` mà `q` trỏ tới không phải hằng"]
        ]
      },
      distractors: {
        A: "Đảo ngược hoàn toàn quy tắc `const` trước và sau dấu `*`: tưởng `const int *p` khóa `p` và `int *const q` khóa `*q`.",
        B: "Nghĩ sai rằng cú pháp `int *const q = &x;` ở `(2)` là sai cú pháp, nên bỏ sót lỗi thực sự ở `(5)`.",
        C: "Nhận ra `q = &y;` ở `(5)` sai nhưng quên rằng `*p = 5;` ở `(4)` cũng bị cấm vì `p` trỏ tới `const int` (dù bản thân `x` không phải `const`)."
      },
      note: "Nếu muốn khóa **cả địa chỉ lẫn dữ liệu**, viết `const int *const r = &x;`. Ngoài ra `const int *p` và `int const *p` hoàn toàn giống nhau (đều có `const` nằm bên trái dấu `*`).",
      trap: "Lẫn vị trí của từ khóa `const` trước và sau dấu `*`, hoặc nghĩ vì `x` không `const` nên `*p = 5` vẫn được phép.",
      slideRef: "C4 – Con trỏ & C5 (tr. 5)"
    }
  },
  {
    id: "P1-Q9", part: 1, num: 9, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `const char *names[] = {"Ha", "Noi", "HUST"};
const char **pp = names;
cout << *++pp << " " << **pp << " " << *(*(pp + 1) + 1);`,
    options: { A: "Noi N U", B: "Ha N U", C: "Noi N H", D: "Ha H a" },
    answer: "A",
    explanation: {
      summary: "`names` là mảng 3 con trỏ `const char*` (mỗi phần tử trỏ tới đầu một xâu ký tự), nên `pp` có kiểu `const char**` trỏ vào phần tử của `names`. Từ C++17, chuỗi toán tử `<<` được đánh giá **chặt chẽ từ trái sang phải**, nên hiệu ứng phụ `++pp` ở biểu thức đầu tiên có tác dụng ngay cho hai biểu thức phía sau.",
      steps: [
        "**Dòng 1–2:** `names[0] = \"Ha\"`, `names[1] = \"Noi\"`, `names[2] = \"HUST\"`. Con trỏ cấp 2 `pp = names` ban đầu trỏ tới `&names[0]`.",
        "**Dòng 3 – biểu thức 1 (`*++pp`):** Hai toán tử tiền tố kết hợp phải → trái là `*(++pp)`: tăng `pp` trước từ `&names[0]` sang `&names[1]`, rồi giải tham chiếu được `names[1]` (kiểu `const char*`) → `cout` in xâu **`Noi`**.",
        "**Dòng 3 – biểu thức 2 (`**pp`):** Lúc này `pp` đang trỏ `&names[1]`. `*pp` là địa chỉ ký tự đầu của `\"Noi\"`, nên `**pp` (kiểu `char`) là ký tự đầu tiên **`'N'`** → in **`N`**.",
        "**Dòng 3 – biểu thức 3 (`*(*(pp + 1) + 1)`):** `pp + 1` là `&names[2]` (không làm thay đổi `pp`), `*(pp + 1)` là `names[2]` trỏ tới `'H'` trong `\"HUST\"`, cộng `1` dịch sang ký tự chỉ số 1 là `'U'`, giải tham chiếu ra **`'U'`**. Kết quả: **`Noi N U`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Đánh giá lần lượt 3 biểu thức trong lệnh cout (trái → phải)",
        headers: ["Biểu thức", "pp sau bước", "Kiểu kết quả", "Giá trị in ra"],
        rows: [
          ["Khởi tạo", "`&names[0]` (`\"Ha\"`)", "—", "—"],
          ["`*++pp`", "`&names[1]` (`\"Noi\"`)", "`const char*`", "`Noi`"],
          ["`**pp`", "`&names[1]` (`\"Noi\"`)", "`char`", "`N`"],
          ["`*(*(pp + 1) + 1)`", "`&names[1]` (không đổi)", "`char` (`names[2][1]`)", "`U`"]
        ]
      },
      distractors: {
        B: "Nhầm `*++pp` (tiền tố) thành `*pp++` (hậu tố), nên tưởng biểu thức đầu in `\"Ha\"` rồi mới dịch `pp` sang `\"Noi\"`.",
        C: "Quên bước `+ 1` phía ngoài ở `*(*(pp + 1) + 1)` nên lấy ký tự đầu `'H'` của `\"HUST\"` thay vì ký tự thứ hai `'U'`.",
        D: "Quên hoàn toàn hiệu ứng tăng `pp` của `++pp`, tưởng `pp` vẫn ở `&names[0]` suốt cả dòng (`\"Ha\"`, `'H'`, và `names[0][1] = 'a'`)."
      },
      note: "Cần chú ý kiểu trả về khi dùng `cout`: `*pp` có kiểu `const char*` nên in **cả xâu**, còn `**pp` có kiểu `char` nên chỉ in **1 ký tự**.",
      trap: "Quên rằng `++pp` đã thay đổi `pp` vĩnh viễn sang `&names[1]` nên ở hai biểu thức sau `pp` không còn trỏ `names[0]` nữa.",
      slideRef: "C4 – Con trỏ cấp 2 & Xâu (tr. 27, 31)"
    }
  },
  {
    id: "P1-Q10", part: 1, num: 10, hard: false,
    prompt: "Đoạn code sau gặp vấn đề gì khi chạy?",
    code: `int *p = new int[5];
int *q = p;
delete[] p;
p = nullptr;
delete[] q;`,
    options: {
      A: "Rò rỉ bộ nhớ 5 phần tử int",
      B: "Lỗi biên dịch: không được delete q",
      C: "Giải phóng cùng một vùng nhớ hai lần",
      D: "Không lỗi vì p đã được gán nullptr"
    },
    answer: "C",
    explanation: {
      summary: "Khi gán `q = p`, hai con trỏ cùng lưu **một địa chỉ duy nhất** trỏ tới cùng mảng heap (aliasing). Gán `p = nullptr` chỉ sửa nội dung biến `p`, hoàn toàn **không** ảnh hưởng tới biến `q` — nên `delete[] q` sẽ giải phóng lại vùng nhớ đã trả về hệ thống (**double free**).",
      steps: [
        "**Dòng 1–2:** Cấp phát động 1 mảng 5 `int` trên heap (giả sử tại địa chỉ `0x2000`). Cả `p` và `q` đều mang giá trị `0x2000`.",
        "**Dòng 3:** `delete[] p;` trả vùng nhớ `0x2000` về cho hệ điều hành. Lúc này cả `p` và `q` đều trở thành **con trỏ treo (dangling pointer)** vì vẫn giữ địa chỉ `0x2000` không còn hợp lệ.",
        "**Dòng 4:** `p = nullptr;` chỉ xóa địa chỉ trong riêng biến `p`; biến `q` vẫn giữ nguyên `0x2000`.",
        "**Dòng 5:** `delete[] q;` gọi giải phóng `0x2000` **lần thứ hai** → lỗi **double free** (Undefined Behavior, thường làm hỏng heap hoặc crash ngay lập tức), khớp đáp án **C**."
      ],
      trace: {
        title: "Trạng thái con trỏ p, q và vùng nhớ heap 0x2000",
        headers: ["Dòng", "Câu lệnh", "Giá trị p", "Giá trị q", "Trạng thái vùng 0x2000"],
        rows: [
          ["1", "`int *p = new int[5];`", "`0x2000`", "—", "Đang cấp phát (hợp lệ)"],
          ["2", "`int *q = p;`", "`0x2000`", "`0x2000`", "Đang cấp phát (2 con trỏ cùng trỏ)"],
          ["3", "`delete[] p;`", "`0x2000` (treo)", "`0x2000` (treo)", "Đã giải phóng lần 1"],
          ["4", "`p = nullptr;`", "`nullptr`", "`0x2000` (vẫn treo!)", "Đã giải phóng"],
          ["5", "`delete[] q;`", "`nullptr`", "`0x2000`", "**LỖI DOUBLE FREE!**"]
        ]
      },
      distractors: {
        A: "Vùng nhớ đã được giải phóng ở dòng 3 nên không bị rò rỉ; vấn đề ngược lại là giải phóng thừa lần thứ hai.",
        B: "Trình biên dịch C++ không theo dõi quyền sở hữu vùng nhớ động lúc biên dịch nên `delete[] q;` hoàn toàn biên dịch thành công (chỉ lỗi lúc chạy).",
        D: "`delete[] nullptr` mới an toàn (không làm gì), nhưng ở dòng 5 ta gọi `delete[] q` trong khi `q` vẫn giữ địa chỉ cũ chứ không phải `nullptr`."
      },
      note: "Nguyên tắc sở hữu (ownership): chỉ duy nhất một con trỏ (hoặc tốt nhất là `std::vector` / `std::unique_ptr`) chịu trách nhiệm giải phóng một vùng nhớ động.",
      trap: "Nghĩ rằng gán `p = nullptr` thì mọi con trỏ từng trỏ cùng vùng nhớ cũng thành `nullptr` theo.",
      term: { name: "Dangling pointer (con trỏ treo)", desc: "Con trỏ vẫn giữ địa chỉ của vùng nhớ đã bị giải phóng hoặc đã hết thời gian sống." },
      source: "Biến thể câu 5 đề 2023.1 / câu 8 đề 2022.1",
      slideRef: "C4 – Cấp phát bộ nhớ động (tr. 29–30)"
    }
  },
  {
    id: "P1-Q11", part: 1, num: 11, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {10, 20, 30, 40, 50};
int *p = &a[1], *q = &a[4];
cout << q - p << " " << *q - *p << " " << (p < q);`,
    options: { A: "12 30 1", B: "4 40 1", C: "3 30 0", D: "3 30 1" },
    answer: "D",
    explanation: {
      summary: "Trong **số học con trỏ (pointer arithmetic)**, hiệu `q - p` của hai con trỏ cùng kiểu trỏ vào cùng một mảng trả về **số phần tử chênh lệch** (`(địa chỉ q - địa chỉ p) / sizeof(T)`), chứ không phải số byte. Còn `*q - *p` là hiệu hai **giá trị** mà chúng trỏ tới.",
      steps: [
        "**Dòng 1–2:** Mảng `a` có 5 phần tử: `a[0]=10, a[1]=20, a[2]=30, a[3]=40, a[4]=50`. Con trỏ `p = &a[1]` (`*p = 20`) và `q = &a[4]` (`*q = 50`).",
        "**Dòng 3 – biểu thức 1 (`q - p`):** Khoảng cách theo đơn vị phần tử `int` là chỉ số `4 - 1 = 3`.",
        "**Dòng 3 – biểu thức 2 (`*q - *p`):** Hiệu giá trị tại hai vị trí là `a[4] - a[1] = 50 - 20 = 30`.",
        "**Dòng 3 – biểu thức 3 (`(p < q)`):** Vì các phần tử mảng nằm liên tiếp theo chiều tăng địa chỉ và chỉ số `1 < 4`, nên `p < q` đúng (`true`), `cout` in số **`1`**. Kết quả: **`3 30 1`**, khớp đáp án **D**."
      ],
      trace: {
        title: "So sánh 3 phép toán trên p = &a[1] và q = &a[4]",
        headers: ["Biểu thức", "Ý nghĩa", "Phép tính", "Kết quả in"],
        rows: [
          ["`q - p`", "Chênh lệch chỉ số (số phần tử `int`)", "`4 - 1`", "`3`"],
          ["`*q - *p`", "Chênh lệch giá trị tại hai ô nhớ", "`50 - 20`", "`30`"],
          ["`(p < q)`", "So sánh vị trí địa chỉ trong mảng", "`&a[1] < &a[4]` (`true`)", "`1`"]
        ]
      },
      distractors: {
        A: "Tính `q - p` ra **số byte** (`3 × 4 = 12`) — chỉ ra `12` nếu ép hai con trỏ sang `char*` trước khi trừ.",
        B: "Đếm nhầm mảng bắt đầu từ chỉ số 1 hoặc nhầm `p = &a[0]` (`a[0] = 10`) nên tính `4 - 0 = 4` và `50 - 10 = 40`.",
        C: "Nhầm chiều so sánh `p < q` thành sai (`0`), quên rằng phần tử có chỉ số lớn hơn luôn nằm ở địa chỉ cao hơn."
      },
      note: "Lưu ý: C/C++ chỉ cho phép **trừ** hai con trỏ (không cho phép cộng `p + q`!), và phép trừ/so sánh chỉ hợp lệ khi hai con trỏ trỏ vào cùng một mảng (hoặc vị trí sau phần tử cuối).",
      trap: "Phương án `12` là số byte (`3 × 4`) — bẫy rất phổ biến khi quên phép trừ con trỏ tự chia cho `sizeof(int)`.",
      slideRef: "C4 – Số học con trỏ (tr. 24)"
    }
  },
  {
    id: "P1-Q12", part: 1, num: 12, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }
int main() {
  int (*ops[])(int, int) = {add, mul};
  int (*f)(int, int) = ops[1];
  cout << f(ops[0](2, 3), (*ops)(1, 1));
}`,
    options: { A: "12", B: "5", C: "7", D: "10" },
    answer: "D",
    explanation: {
      summary: "`int (*ops[])(int, int)` là **mảng các con trỏ hàm (array of function pointers)** nhận `(int, int)` và trả về `int`. Tên mảng `ops` suy biến thành con trỏ trỏ tới phần tử đầu tiên, nên **`*ops` hoàn toàn tương đương `ops[0]`** (`add`).",
      steps: [
        "**Dòng 1–2:** Định nghĩa hai hàm `add(a, b) = a + b` và `mul(a, b) = a * b`.",
        "**Dòng 4–5:** Khởi tạo `ops[0] = add`, `ops[1] = mul`. Gán con trỏ hàm `f = ops[1]`, tức là `f` trỏ tới hàm `mul`.",
        "**Dòng 6 – tính hai đối số cho `f`:** Đối số 1: `ops[0](2, 3) = add(2, 3) = 5`. Đối số 2: `(*ops)(1, 1) = ops[0](1, 1) = add(1, 1) = 2`.",
        "**Dòng 6 – gọi `f` và in:** `f(5, 2) = mul(5, 2) = 5 * 2 = 10` → in ra **`10`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Lần theo từng lời gọi con trỏ hàm ở dòng 6",
        headers: ["Biểu thức", "Con trỏ hàm tương ứng", "Lời gọi thực tế", "Giá trị trả về"],
        rows: [
          ["`ops[0](2, 3)`", "`ops[0]` → `add`", "`add(2, 3)`", "`5`"],
          ["`(*ops)(1, 1)`", "`*ops` ≡ `ops[0]` → `add`", "`add(1, 1)`", "`2`"],
          ["`f(5, 2)`", "`f = ops[1]` → `mul`", "`mul(5, 2)`", "**`10`**"]
        ]
      },
      distractors: {
        A: "Nhầm `ops[0](2, 3)` là `mul(2, 3) = 6`, rồi tính `6 * 2 = 12`.",
        B: "Nhầm `(*ops)` gọi sang `ops[1]` (`mul`) nên tính `(*ops)(1, 1) = mul(1, 1) = 1`, suy ra `mul(5, 1) = 5`.",
        C: "Nhầm `f` là `add` (thay vì `mul`) nên cộng hai đối số `5 + 2 = 7`."
      },
      note: "Để gọi hàm qua con trỏ `f`, viết `f(5, 2)` hay `(*f)(5, 2)` đều đúng. Với mảng `ops`, `*ops` là giải tham chiếu **mảng** để lấy phần tử `ops[0]`, sau đó gọi `ops[0](1, 1)`.",
      trap: "Đọc `(*ops)` nhầm thành gọi `ops[1]` (`mul`) nên ra `5 × 1 = 5`; thực ra `*ops` luôn là phần tử đầu `ops[0]` (`add`).",
      term: { name: "Con trỏ hàm", desc: "R (*f)(Args) lưu địa chỉ một hàm; gọi bằng f(...) hoặc (*f)(...). Tên hàm tự chuyển thành con trỏ hàm." },
      slideRef: "C5 – Con trỏ hàm (tr. 17)"
    }
  },
  {
    id: "P1-Q13", part: 1, num: 13, hard: true,
    prompt: "Trên máy little-endian, cho biết kết quả in ra:",
    code: `void show(void *p, char type) {
  if (type == 'i') cout << *(int*)p;
  else if (type == 'c') cout << *(char*)p;
  else cout << *(double*)p;
}
int main() {
  int n = 66; double d = 1.5;
  show(&n, 'c'); show(&d, 'd'); show(&n, 'i');
}`,
    options: { A: "B1.566", B: "B1566", C: "661.566", D: "66 1.5 66" },
    answer: "A",
    explanation: {
      summary: "`void*` là **con trỏ tổng quát không kiểu (generic pointer)**: không thể giải tham chiếu trực tiếp mà phải ép kiểu trước. **Kiểu được ép sang** quyết định cả số byte đọc từ bộ nhớ lẫn cách `cout` định dạng đầu ra (in ký tự với `char`, in số với `int`/`double`).",
      steps: [
        "**Dòng 7:** Khởi tạo `int n = 66` (`0x00000042`). Trên máy **little-endian**, 4 byte của `n` theo thứ tự địa chỉ tăng dần là `0x42, 0x00, 0x00, 0x00` (byte thấp nhất là `66` nằm ngay ở địa chỉ `&n`). Và `double d = 1.5`.",
        "**Dòng 8 – lời gọi 1 (`show(&n, 'c')`):** Vào dòng 3, ép `p` sang `char*` rồi đọc 1 byte đầu tiên của `n` → nhận giá trị `66`, chính là mã ASCII của **`'B'`** (`'A'=65, 'B'=66`). Vì kiểu biểu thức là `char`, `cout` in ký tự **`B`**.",
        "**Dòng 8 – lời gọi 2 (`show(&d, 'd')`):** Vào dòng 4, đọc `*(double*)p` → in **`1.5`** liền ngay sau `B` (không có dấu cách).",
        "**Dòng 8 – lời gọi 3 (`show(&n, 'i')`):** Vào dòng 2, đọc đủ 4 byte `*(int*)p` → in **`66`** liền sau `1.5`. Tổng chuỗi in ra: **`B1.566`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Kết quả từng lần gọi hàm show(...)",
        headers: ["Lời gọi (dòng 8)", "Nhánh thực thi", "Dữ liệu đọc được", "cout in ra"],
        rows: [
          ["`show(&n, 'c')`", "`*(char*)p` (dòng 3)", "Byte đầu của `n` = `66` (`'B'`)", "`B`"],
          ["`show(&d, 'd')`", "`*(double*)p` (dòng 4)", "`double` = `1.5`", "`1.5`"],
          ["`show(&n, 'i')`", "`*(int*)p` (dòng 2)", "`int` = `66`", "`66`"],
          ["Tổng hợp", "Không có dấu cách", "Ghép nối liên tiếp", "**`B1.566`**"]
        ]
      },
      distractors: {
        B: "Quên dấu chấm thập phân khi in `double 1.5`, tưởng in ra `15` thay vì `1.5`.",
        C: "Nghĩ `*(char*)p` vẫn in ra con số `66` (quên rằng `cout` in giá trị kiểu `char` dưới dạng ký tự ASCII `'B'`).",
        D: "Vừa nhầm `*(char*)p` in ra số `66`, vừa tưởng các lệnh `cout` tự động chèn dấu cách giữa các lần in."
      },
      note: "Nếu chạy trên máy **big-endian**, byte đầu tiên của `int n = 66` lại là `0x00` (`'\\0'`), không phải `66`! Vì vậy đọc `int` qua `char*` phụ thuộc mạnh vào endianness.",
      trap: "Nghĩ `*(char*)p` in ra số `66` (thực tế `cout` in `char` dưới dạng ký tự `'B'`) và quên rằng không có dấu cách giữa các lệnh `cout`.",
      slideRef: "C1 (tr. 4) & C4 (tr. 23)"
    }
  },
  {
    id: "P1-Q14", part: 1, num: 14, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `struct P { int x, y; };
P arr[] = {{1, 2}, {3, 4}, {5, 6}};
P *p = arr;
cout << p++->x << " ";
cout << (++p)->y << " ";
cout << (p - 1)->x;`,
    options: { A: "1 6 3", B: "1 4 3", C: "3 6 3", D: "1 6 5" },
    answer: "A",
    explanation: {
      summary: "Toán tử hậu tố `++` và toán tử truy cập thành viên qua con trỏ `->` có **cùng độ ưu tiên cao nhất**, kết hợp **từ trái sang phải**. Do đó `p++->x` được hiểu là `(p++)->x`: **lấy thành viên `x` tại vị trí cũ rồi mới tăng `p` sang phần tử `struct` kế tiếp**.",
      steps: [
        "**Dòng 1–3:** Khởi tạo mảng 3 phần tử `P`: `arr[0]={1,2}`, `arr[1]={3,4}`, `arr[2]={5,6}`. Con trỏ `p = arr` trỏ tới `&arr[0]`.",
        "**Dòng 4 (`p++->x`):** Tương đương `(p++)->x`: dùng `p` cũ (`&arr[0]`) để lấy `arr[0].x = 1`, sau đó tăng `p` sang `&arr[1]`. In **`1 `**.",
        "**Dòng 5 (`(++p)->y`):** Tăng tiền tố `++p` trước từ `&arr[1]` lên `&arr[2]`, rồi lấy `arr[2].y = 6`. In **`6 `**.",
        "**Dòng 6 (`(p - 1)->x`):** `p` đang ở `&arr[2]`, nên `p - 1` là `&arr[1]` (không thay đổi `p`), lấy `arr[1].x = 3`. In **`3`**. Kết quả: **`1 6 3`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Diễn biến con trỏ p trên mảng struct P",
        headers: ["Dòng", "Biểu thức", "Phần tử được truy cập", "p sau lệnh", "In ra"],
        rows: [
          ["3", "`P *p = arr;`", "—", "`&arr[0]` `{1,2}`", "—"],
          ["4", "`p++->x`", "`arr[0].x = 1`", "`&arr[1]` `{3,4}`", "`1 `"],
          ["5", "`(++p)->y`", "`arr[2].y = 6`", "`&arr[2]` `{5,6}`", "`6 `"],
          ["6", "`(p - 1)->x`", "`arr[1].x = 3`", "`&arr[2]` `{5,6}`", "`3`"]
        ]
      },
      distractors: {
        B: "Quên tác dụng dịch `p` của `p++` ở dòng 4 nên tưởng tới dòng 5 `++p` chỉ mới tới `arr[1]` (lấy `arr[1].y = 4`).",
        C: "Nhầm `p++->x` tăng `p` trước rồi mới truy cập `x`, nên lấy `arr[1].x = 3` ở dòng 4.",
        D: "Tính đúng hai số đầu `1 6`, nhưng ở dòng 6 lại quên phép `- 1` nên lấy `p->x = arr[2].x = 5`."
      },
      note: "Chú ý sự khác biệt giữa `p++->x` (tăng con trỏ `p` sang phần tử `struct` kế tiếp) và `p->x++` (tăng giá trị trường `x` bên trong `struct` hiện tại).",
      trap: "Tưởng `p++->x` tăng `p` trước rồi mới lấy `x` (ra `3`), hoặc quên `p` đã tiến lên `arr[1]` sau dòng 4.",
      slideRef: "C2 – Toán tử (tr. 14) & C4 (tr. 24)"
    }
  },
  {
    id: "P1-Q15", part: 1, num: 15, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {1, 5, 9};
int *p = a;
int x = (*p)++;
int y = *p++;
int z = ++*p;
cout << x << " " << y << " " << z << " " << a[0] << " " << a[1];`,
    options: { A: "2 2 6 2 6", B: "1 5 6 2 6", C: "1 1 6 1 6", D: "1 2 6 2 6" },
    answer: "D",
    explanation: {
      summary: "Bài tổng hợp **3 dạng kết hợp `*` và `++` dễ nhầm nhất**: `(*p)++` tăng **giá trị** (trả giá trị cũ, giữ nguyên `p`); `*p++` đọc giá trị hiện tại rồi **dịch con trỏ `p`**; còn `++*p` tăng **giá trị** (trả giá trị mới, giữ nguyên `p`).",
      steps: [
        "**Dòng 1–2:** Khởi tạo `a = {1, 5, 9}` và `p = &a[0]`.",
        "**Dòng 3 (`x = (*p)++`):** Dấu ngoặc buộc lấy `*p` (tức `a[0]`) rồi mới hậu tố `++`: `x` nhận giá trị cũ `1`, sau đó `a[0]` tăng từ `1` lên `2`. Con trỏ `p` **vẫn trỏ `&a[0]`**!",
        "**Dòng 4 (`y = *p++`):** Tương đương `*(p++)`: đọc giá trị tại `p` **hiện tại** (là `a[0]` lúc này đã thành `2`, không phải `1`!), gán `y = 2`, rồi mới dịch `p` sang `&a[1]` (giá trị `5`).",
        "**Dòng 5 (`z = ++*p`):** Tương đương `++(*p)`: tăng trực tiếp `a[1]` từ `5` lên `6` và trả về giá trị mới `z = 6`. Con trỏ `p` vẫn ở `&a[1]`.",
        "**Dòng 6 (In kết quả):** `x = 1`, `y = 2`, `z = 6`, `a[0] = 2`, `a[1] = 6` → in ra **`1 2 6 2 6`**, khớp đáp án **D**."
      ],
      trace: {
        title: "So sánh từng dòng biến đổi p, x, y, z và mảng a",
        headers: ["Dòng", "Biểu thức", "Tác động lên giá trị / p", "Biến nhận", "p sau lệnh", "Mảng a"],
        rows: [
          ["1–2", "`int *p = a;`", "Khởi tạo", "—", "`&a[0]`", "`{1, 5, 9}`"],
          ["3", "`x = (*p)++`", "Tăng `a[0]`: `1 → 2` (giữ `p`)", "`x = 1` (cũ)", "`&a[0]`", "`{2, 5, 9}`"],
          ["4", "`y = *p++`", "Đọc `a[0]`, dịch `p → &a[1]`", "`y = 2`", "`&a[1]`", "`{2, 5, 9}`"],
          ["5", "`z = ++*p`", "Tăng `a[1]`: `5 → 6` (giữ `p`)", "`z = 6` (mới)", "`&a[1]`", "`{2, 6, 9}`"]
        ]
      },
      distractors: {
        A: "Nhầm `(*p)++` ở dòng 3 trả về giá trị **mới** (`2`) giống tiền tố `++(*p)` nên ra `x = 2`.",
        B: "Nhầm `*p++` ở dòng 4 dịch `p` sang `a[1]` **trước** rồi mới đọc (giống `*++p`), nên ra `y = 5` thay vì `2`.",
        C: "Nghĩ dòng 3 không sửa `a[0]` (giữ nguyên `a[0] = 1`), kéo theo cả `y` và `a[0]` đều bằng `1`."
      },
      note: "Bảng nhớ nhanh 4 dạng kinh điển: `(*p)++` (tăng val, trả cũ) | `++*p` (tăng val, trả mới) | `*p++` (lấy val cũ, rồi tăng ptr) | `*++p` (tăng ptr trước, rồi lấy val mới).",
      trap: "Bẫy kép: `y` bằng `2` chứ không phải `1` vì dòng 3 đã sửa `a[0]`; và `y` cũng không phải `5` vì `*p++` đọc trước khi dịch `p`.",
      slideRef: "C4 – Con trỏ (tr. 24) & C2 (tr. 16)"
    }
  },
  {
    id: "P1-Q16", part: 1, num: 16, hard: false,
    prompt: "Phát biểu nào đúng về đoạn code sau?",
    code: `int *p;
*p = 5;
cout << *p;`,
    options: {
      A: "p chưa trỏ tới vùng nhớ hợp lệ nên ghi *p là hành vi không xác định (thường gây crash)",
      B: "In ra 0 vì con trỏ cục bộ mặc định bằng NULL",
      C: "Lỗi biên dịch vì p chưa được khởi tạo",
      D: "Luôn in ra 5"
    },
    answer: "A",
    explanation: {
      summary: "Biến con trỏ cục bộ không khởi tạo chứa **giá trị rác (uninitialized / wild pointer)** trỏ tới một địa chỉ ngẫu nhiên. Giải tham chiếu và ghi vào `*p` là **hành vi không xác định (Undefined Behavior — UB)**, thường gây lỗi truy cập bộ nhớ (Segmentation Fault / crash).",
      steps: [
        "**Dòng 1 (`int *p;`):** Cấp phát biến con trỏ `p` trên stack, nhưng **không** tự gán `nullptr` và cũng **không** cấp phát vùng nhớ `int` cho nó trỏ tới. `p` chứa địa chỉ rác.",
        "**Dòng 2 (`*p = 5;`):** Cố ghi số `5` vào địa chỉ rác đó. Vì vùng nhớ này không thuộc quyền ghi của chương trình (hoặc đè lên dữ liệu khác), hành động này gây **Undefined Behavior** (thường crash ngay).",
        "**Dòng 3 (`cout << *p;`):** Nếu chưa crash ở dòng 2, việc đọc lại `*p` vẫn nằm trong trạng thái UB → không thể đảm bảo kết quả, khớp đáp án **A**."
      ],
      trace: {
        title: "Phân tích từng dòng và hành vi của trình biên dịch / runtime",
        headers: ["Dòng", "Câu lệnh", "Trình biên dịch", "Khi chạy (Runtime)"],
        rows: [
          ["1", "`int *p;`", "Hợp lệ (chỉ cảnh báo với `-Wall`)", "`p` chứa địa chỉ rác (wild pointer)"],
          ["2", "`*p = 5;`", "Hợp lệ về cú pháp", "**UB**: ghi vào vùng nhớ bất hợp pháp → thường crash"],
          ["3", "`cout << *p;`", "Hợp lệ về cú pháp", "Không bao giờ tới hoặc kết quả không đảm bảo"]
        ]
      },
      distractors: {
        B: "Sai hai điểm: biến cục bộ **không** tự khởi tạo `NULL`/`nullptr` (chỉ biến toàn cục hoặc `static` mới mặc định bằng `0`/`nullptr`), và dù có là `NULL` thì `*p = 5` vẫn gây crash chứ không in `0`.",
        C: "Chuẩn C/C++ không bắt buộc trình biên dịch báo lỗi khi dùng biến chưa khởi tạo (nó chỉ đưa ra warning nếu bật `-Wall`).",
        D: "Đôi khi chương trình có thể \"tình cờ\" in ra `5` nếu địa chỉ rác tình cờ rơi vào vùng ghi được, nhưng hoàn toàn không \"luôn in ra 5\"."
      },
      note: "Luôn khởi tạo con trỏ ngay khi khai báo: hoặc gán `int *p = nullptr;`, hoặc cho trỏ tới biến hợp lệ (`int x; int *p = &x;` hay `int *p = new int;`).",
      trap: "Chỉ biến **toàn cục** hoặc **`static`** mới được khởi tạo mặc định bằng `0`/`nullptr`; biến cục bộ thường luôn chứa rác.",
      term: { name: "Undefined behavior (UB)", desc: "Hành vi mà chuẩn C/C++ không quy định; chương trình có thể cho bất kỳ kết quả nào, kể cả \"chạy đúng\" một cách tình cờ." },
      slideRef: "C4 – Con trỏ NULL & chưa khởi tạo (tr. 23)"
    }
  },
  {
    id: "P1-Q17", part: 1, num: 17, hard: false,
    prompt: "Hàm nào trả về con trỏ vẫn dùng an toàn sau khi hàm kết thúc?",
    code: `int *f1() { int x = 1; return &x; }
int *f2() { static int x = 1; return &x; }
int *f3(int x) { return &x; }
int *f4() { int a[3] = {1}; return a; }`,
    options: { A: "f3", B: "f2", C: "f4", D: "f1" },
    answer: "B",
    explanation: {
      summary: "Biến cục bộ thường, tham số hàm, và mảng cục bộ đều có **thời gian lưu trữ tự động (automatic storage duration)** nằm trên **stack** và bị hủy ngay khi hàm `return`. Chỉ có biến **`static` cục bộ** (hoặc vùng nhớ cấp phát bằng `new`) mới tồn tại sau khi hàm kết thúc.",
      steps: [
        "**Dòng 1 (`f1`):** `int x = 1` là biến cục bộ trên stack → bị hủy khi `f1` thoát → `&x` trở thành con trỏ treo (không an toàn).",
        "**Dòng 2 (`f2`):** `static int x = 1` được lưu trong vùng nhớ tĩnh (**static/data segment**), tồn tại suốt vòng đời chương trình → trả về `&x` **hoàn toàn an toàn**, khớp đáp án **B**.",
        "**Dòng 3 (`f3`):** Tham số `int x` cũng là biến cục bộ trên stack của `f3` → bị hủy khi hàm kết thúc → `&x` là con trỏ treo.",
        "**Dòng 4 (`f4`):** `int a[3]` là mảng cục bộ trên stack; lệnh `return a;` suy biến `a` thành `&a[0]` — vẫn là địa chỉ trên stack đã bị thu hồi → con trỏ treo."
      ],
      trace: {
        title: "So sánh vùng nhớ và vòng đời biến trả về của 4 hàm",
        headers: ["Dòng", "Hàm", "Biến lấy địa chỉ", "Vùng nhớ", "An toàn sau return?"],
        rows: [
          ["1", "`f1()`", "Biến cục bộ `x`", "Stack (automatic)", "Không — con trỏ treo"],
          ["2", "`f2()`", "Biến `static int x`", "Data segment (static)", "**Có — sống suốt chương trình**"],
          ["3", "`f3(int x)`", "Tham số `x`", "Stack (automatic)", "Không — con trỏ treo"],
          ["4", "`f4()`", "Mảng cục bộ `a` (`&a[0]`)", "Stack (automatic)", "Không — con trỏ treo"]
        ]
      },
      distractors: {
        A: "Tưởng tham số `int x` được truyền từ hàm gọi sang nên vẫn sống sau khi `f3` kết thúc — sai, vì truyền theo giá trị tạo ra bản sao trên stack của `f3`.",
        C: "Thấy `return a;` không có dấu `&` nên tưởng mảng được \"trả nguyên bản\" ra ngoài; thực tế `a` tự suy biến thành `&a[0]` của mảng cục bộ đã bị hủy.",
        D: "Quên rằng biến cục bộ `x` bị thu hồi ngay khi stack frame của `f1` đóng lại."
      },
      note: "Ngoài `static`, hai cách an toàn khác để hàm trả về con trỏ là: (1) cấp phát trên heap bằng `new` (người gọi phải nhớ `delete`), hoặc (2) trả về con trỏ trỏ vào đối tượng do người gọi truyền vào.",
      trap: "`f4` trông \"khác\" vì trả tên mảng không có dấu `&`, nhưng tên mảng suy biến thành địa chỉ phần tử đầu của mảng cục bộ — vẫn là con trỏ treo.",
      term: { name: "Storage duration (thời gian lưu trữ)", desc: "automatic: sống trong khối lệnh; static: sống suốt chương trình; dynamic: từ new tới delete." },
      slideRef: "C7 – Biến static (tr. 52)"
    }
  },
  {
    id: "P1-Q18", part: 1, num: 18, hard: false,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `int (*p)[5];
int *q[5];
cout << sizeof(p) << " " << sizeof(q) << " " << sizeof(*p);`,
    options: { A: "8 8 20", B: "40 8 20", C: "8 40 20", D: "40 40 8" },
    answer: "C",
    explanation: {
      summary: "Phân biệt hai khai báo kinh điển theo độ ưu tiên (`[]` ưu tiên cao hơn `*`): `int (*p)[5]` là **1 con trỏ tới mảng 5 `int`** (dấu ngoặc gắn `*` vào `p` trước), còn `int *q[5]` là **mảng gồm 5 con trỏ `int*`** (`[5]` gắn vào `q` trước).",
      steps: [
        "**Dòng 1 (`int (*p)[5];`):** `p` là một biến con trỏ duy nhất (kiểu `int (*)[5]`). Trên hệ 64-bit, mọi con trỏ dữ liệu đều chiếm **`8` byte** → `sizeof(p) = 8`.",
        "**Dòng 2 (`int *q[5];`):** `q` là một mảng gồm `5` phần tử, mỗi phần tử có kiểu `int*` (`8` byte) → `sizeof(q) = 5 × 8 = 40` byte.",
        "**Dòng 3 (`sizeof(*p)`):** Vì `p` trỏ tới cả một mảng `int[5]`, nên `*p` có kiểu là mảng `int[5]` → `sizeof(*p) = 5 × 4 = 20` byte. Lưu ý `sizeof` chỉ xét **kiểu** lúc biên dịch chứ không truy cập bộ nhớ thật, nên không lỗi dù `p` chưa khởi tạo.",
        "**Kết quả in ra:** **`8 40 20`**, khớp đáp án **C**."
      ],
      trace: {
        title: "So sánh kiểu và kích thước của p, q, *p trên hệ 64-bit",
        headers: ["Biểu thức", "Kiểu dữ liệu", "Bản chất", "Kích thước (byte)"],
        rows: [
          ["`p`", "`int (*)[5]`", "1 con trỏ trỏ tới mảng `int[5]`", "`8`"],
          ["`q`", "`int *[5]`", "Mảng gồm 5 con trỏ `int*`", "`5 × 8 = 40`"],
          ["`*p`", "`int [5]`", "Cả một mảng 5 số nguyên `int`", "`5 × 4 = 20`"]
        ]
      },
      distractors: {
        A: "Nhầm `q` cũng là 1 con trỏ (`sizeof(q) = 8`) thay vì mảng 5 con trỏ (`40`).",
        B: "Đảo ngược hoàn toàn ý nghĩa giữa `int (*p)[5]` và `int *q[5]` (tưởng `p` có kích thước `40` còn `q` có kích thước `8`).",
        D: "Vừa nhầm `p` có kích thước `40`, vừa tưởng `*p` chỉ là 1 con trỏ `8` byte thay vì mảng `int[5]` (`20` byte)."
      },
      note: "Mẹo đọc khai báo C/C++ (quy tắc xoắn ốc — Spiral Rule): bắt đầu từ tên biến, nhìn sang **phải** trước (`[]`, `()`), rồi nhìn sang **trái** (`*`), trừ khi bị dấu ngoặc `()` ép rẽ trái trước.",
      trap: "Đảo ngược ý nghĩa của `int (*p)[5]` và `int *q[5]`, hoặc lo sợ `sizeof(*p)` gây crash vì `p` chưa khởi tạo.",
      slideRef: "C4 – Con trỏ & Mảng (tr. 26–27)"
    }
  },
  {
    id: "P1-Q19", part: 1, num: 19, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {4, 7, 1, 9};
cout << 2[a] << " " << *(a + 3) - 1[a];`,
    options: { A: "1 8", B: "7 2", C: "Lỗi biên dịch", D: "1 2" },
    answer: "D",
    explanation: {
      summary: "Theo chuẩn C/C++, toán tử chỉ số `E1[E2]` được định nghĩa chính xác là **`*(E1 + E2)`**. Vì phép cộng con trỏ và số nguyên có tính **giao hoán** (`2 + a ≡ a + 2`), nên `2[a]` hoàn toàn hợp lệ và bằng `*(2 + a) = *(a + 2) = a[2]`.",
      steps: [
        "**Dòng 1:** Khởi tạo mảng `a` gồm 4 phần tử: `a[0] = 4`, `a[1] = 7`, `a[2] = 1`, `a[3] = 9`.",
        "**Dòng 2 – biểu thức 1 (`2[a]`):** Quy đổi `2[a] = *(2 + a) = *(a + 2) = a[2] = 1`.",
        "**Dòng 2 – biểu thức 2 (`*(a + 3) - 1[a]`):** Ta có `*(a + 3) = a[3] = 9` và `1[a] = *(1 + a) = a[1] = 7`. Hiệu là `9 - 7 = 2`.",
        "**Kết quả in ra:** **`1 2`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Quy đổi các biểu thức chỉ số trên a = {4, 7, 1, 9}",
        headers: ["Biểu thức", "Định nghĩa theo chuẩn", "Tương đương", "Giá trị"],
        rows: [
          ["`2[a]`", "`*(2 + a)`", "`a[2]`", "`1`"],
          ["`*(a + 3)`", "`*(a + 3)`", "`a[3]`", "`9`"],
          ["`1[a]`", "`*(1 + a)`", "`a[1]`", "`7`"],
          ["`*(a + 3) - 1[a]`", "`a[3] - a[1]`", "`9 - 7`", "`2`"]
        ]
      },
      distractors: {
        A: "Tính đúng `2[a] = 1`, nhưng ở `*(a + 3) - 1[a]` lại lấy `9 - 1 = 8` (quên `[a]` của `1[a]`, coi nó là số `1`).",
        B: "Đếm nhầm mảng bắt đầu từ chỉ số 1 (`2[a]` lấy phần tử thứ hai là `7`), nhưng lại tính đúng vế sau là `2`.",
        C: "Bị vẻ ngoài lạ mắt của `2[a]` và `1[a]` đánh lừa, tưởng sai cú pháp C/C++."
      },
      note: "Dù `i[a]` hoàn toàn hợp lệ về mặt ngữ pháp chuẩn C/C++, trong code thực tế luôn viết `a[i]` để dễ đọc; câu hỏi dạng này kiểm tra bạn có thực sự hiểu bản chất `a[i] ≡ *(a + i)` hay không.",
      trap: "Nghĩ `2[a]` là lỗi cú pháp và vội chọn \"Lỗi biên dịch\".",
      slideRef: "C4 – Con trỏ và mảng (tr. 25, 28)"
    }
  },
  {
    id: "P1-Q20", part: 1, num: 20, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `void sw(int *a, int *b) {
  int *t = a; a = b; b = t;
  *a = *a + *b;
}
int main() {
  int x = 2, y = 5;
  sw(&x, &y);
  cout << x << " " << y;
}`,
    options: { A: "7 5", B: "7 2", C: "2 7", D: "5 2" },
    answer: "C",
    explanation: {
      summary: "Hàm `sw` chỉ hoán đổi **hai biến con trỏ cục bộ `a` và `b`** chứ không hoán đổi giá trị của `x` và `y`. Tuy nhiên sau khi đổi hướng trỏ, **`a` trỏ tới `y`** và **`b` trỏ tới `x`** — nên lệnh `*a = *a + *b` ở dòng tiếp theo sẽ ghi tổng `7` vào biến **`y`**!",
      steps: [
        "**Dòng 6–7:** Khởi tạo `x = 2`, `y = 5` trong `main`, rồi gọi `sw(&x, &y)`. Khi vào hàm `sw`, tham số cục bộ `a = &x` (`*a = 2`) và `b = &y` (`*b = 5`).",
        "**Dòng 2:** `int *t = a; a = b; b = t;` chỉ hoán đổi hai địa chỉ chứa trong `a` và `b`. Sau dòng này: `a = &y` (`*a = 5`) và `b = &x` (`*b = 2`). Giá trị của `x` và `y` vẫn là `2` và `5`.",
        "**Dòng 3:** `*a = *a + *b;` → vế phải tính `*a + *b = 5 + 2 = 7`; vế trái `*a` lúc này là **`y`** (vì `a` đang trỏ `&y`), nên lệnh gán **`y = 7`**. Biến `x` không hề bị ghi đè nên vẫn bằng `2`.",
        "**Dòng 8 (In kết quả):** `cout << x << \" \" << y;` in ra **`2 7`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Theo dõi hướng trỏ a, b trong sw() và giá trị x, y ở main()",
        headers: ["Dòng", "Câu lệnh", "a trỏ tới", "b trỏ tới", "x", "y"],
        rows: [
          ["6–7", "Gọi `sw(&x, &y)`", "`&x`", "`&y`", "`2`", "`5`"],
          ["2", "`int *t = a; a = b; b = t;`", "`&y`", "`&x`", "`2`", "`5`"],
          ["3", "`*a = *a + *b;`", "`&y`", "`&x`", "`2`", "`5 + 2 = 7`"],
          ["8", "`cout << x << \" \" << y;`", "—", "—", "`2`", "`7`"]
        ]
      },
      distractors: {
        A: "Biết dòng 2 không đổi giá trị `x, y` nhưng lại quên rằng `a` đã đổi sang trỏ `&y`, nên ghi nhầm tổng `7` vào `x` (thành `7 5`).",
        B: "Nghĩ dòng 2 hoán vị thật sự giá trị `x` và `y` thành `5` và `2`, rồi dòng 3 cộng vào `x` (`5 + 2 = 7`) ra `7 2`.",
        D: "Chỉ thấy tên hàm `sw` và 3 lệnh hoán đổi ở dòng 2, tưởng hàm hoán vị `x, y` thành `5 2` và quên luôn dòng 3."
      },
      note: "Để thực sự hoán đổi giá trị của `x` và `y`, dòng 2 phải thao tác trên **dữ liệu** (`int t = *a; *a = *b; *b = t;`), không phải trên địa chỉ (`int *t = a; a = b; b = t;`).",
      trap: "Bẫy 1: nghĩ hàm hoán vị `x, y` (ra `5 2` hoặc `7 2`). Bẫy 2: quên sau khi đổi thì `a` trỏ `y` nên cộng nhầm vào `x` (ra `7 5`).",
      source: "Nâng cấp câu 3 đề 2024.1 (hoán vị con trỏ)",
      slideRef: "C5 – Truyền con trỏ (tr. 12)"
    }
  },
  {
    id: "P1-Q21", part: 1, num: 21, hard: true,
    prompt: "Trên máy little-endian, sizeof(int) = 4, cho biết kết quả in ra:",
    code: `int a[] = {1, 2, 3, 4};
char *c = (char*)a;
int *p = (int*)(c + 8);
cout << *p << " " << (int)c[4];`,
    options: { A: "3 0", B: "3 2", C: "9 5", D: "2 0" },
    answer: "B",
    explanation: {
      summary: "Ép địa chỉ mảng `int` sang `char*` làm **bước nhảy con trỏ trở thành `1` byte**. Kết hợp với quy tắc **little-endian** (byte thấp nhất nằm ở địa chỉ nhỏ nhất của mỗi `int` 4 byte), ta xác định chính xác từng byte của mảng `a`.",
      steps: [
        "**Dòng 1–2:** Mảng `a = {1, 2, 3, 4}` chiếm `4 × 4 = 16` byte liên tiếp. Trên máy little-endian: `a[0] = 1` ở byte `0..3` (`01 00 00 00`), `a[1] = 2` ở byte `4..7` (`02 00 00 00`), `a[2] = 3` ở byte `8..11` (`03 00 00 00`), `a[3] = 4` ở byte `12..15` (`04 00 00 00`). `c = (char*)a` trỏ byte `0`.",
        "**Dòng 3:** Vì `c` là `char*`, `c + 8` dịch đúng **`8` byte** = `8 / 4 = 2` phần tử `int`, trỏ ngay vào đầu `a[2]`. Ép lại thành `int*` rồi gán cho `p` → `p == &a[2]`, nên `*p = a[2] = 3`.",
        "**Dòng 4 (`(int)c[4]`):** `c[4]` là byte có offset `4`, chính là byte **đầu tiên** (trọng số thấp nhất) của `a[1] = 2`. Vì little-endian, byte đó chứa giá trị `0x02 = 2` → ép `(int)c[4]` ra **`2`**.",
        "**Kết quả in ra:** **`3 2`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Bản đồ 16 byte của mảng a trong bộ nhớ (little-endian)",
        headers: ["Phần tử", "Byte offset (chỉ số của c)", "4 byte (hex)", "Truy cập trong code"],
        rows: [
          ["`a[0] = 1`", "`c[0..3]`", "`01 00 00 00`", "`c` trỏ `c[0]`"],
          ["`a[1] = 2`", "`c[4..7]`", "**`02`** `00 00 00`", "`c[4] = 2`"],
          ["`a[2] = 3`", "`c[8..11]`", "`03 00 00 00`", "`p = (int*)(c + 8)` → `*p = 3`"],
          ["`a[3] = 4`", "`c[12..15]`", "`04 00 00 00`", "—"]
        ]
      },
      distractors: {
        A: "Tính đúng `*p = 3`, nhưng lại đọc `a[1] = 2` theo kiểu **big-endian** (`00 00 00 02`) nên tưởng byte đầu `c[4]` bằng `0`.",
        C: "Cộng nhầm con số `+ 8` vào giá trị `a[0] = 1` (`1 + 8 = 9`) và `+ 4` vào `1` (`1 + 4 = 5`), quên đây là phép cộng **địa chỉ**.",
        D: "Đếm nhầm `c + 8` rơi vào `a[1] = 2` (tưởng `sizeof(int) = 8`) và cũng đọc sai endianness cho `c[4] = 0`."
      },
      note: "Nếu chạy trên máy **big-endian**, `a[1] = 2` lưu là `00 00 00 02`, khi đó `(int)c[4]` sẽ là `0` còn `(int)c[7]` mới là `2`.",
      trap: "Nhầm `c + 8` dịch 8 phần tử `int`, hoặc quên máy little-endian đặt byte có giá trị `2` ở đầu (`c[4]`) chứ không phải ở cuối (`c[7]`).",
      slideRef: "C4 – Mảng & Con trỏ (tr. 6, 24)"
    }
  },
  {
    id: "P1-Q22", part: 1, num: 22, hard: true,
    prompt: "Sau đoạn code, có bao nhiêu khối nhớ cấp phát động bị rò rỉ (không được giải phóng)?",
    code: `int **m = new int*[3];
for (int i = 0; i < 3; i++) m[i] = new int[i + 1];
// ... sử dụng m ...
delete[] m;`,
    options: { A: "3", B: "6", C: "0", D: "1" },
    answer: "A",
    explanation: {
      summary: "Mỗi lệnh `new` / `new[]` tạo ra **1 khối nhớ (allocation)** riêng trên heap và phải có đúng **1 lệnh `delete` / `delete[]` tương ứng**. Lệnh `delete[] m;` chỉ giải phóng mảng con trỏ hàng, hoàn toàn **không tự động giải phóng** các hàng mà `m[i]` trỏ tới.",
      steps: [
        "**Dòng 1:** `new int*[3]` cấp phát **khối nhớ #0** — mảng gồm 3 con trỏ `int*` (`m[0], m[1], m[2]`).",
        "**Dòng 2:** Vòng `for` chạy 3 lần (`i = 0, 1, 2`), gọi `new int[i + 1]` 3 lần, tạo thêm **3 khối nhớ riêng biệt**: khối #1 (`int[1]`), khối #2 (`int[2]`), khối #3 (`int[3]`). Tổng cộng đã cấp phát `1 + 3 = 4` khối nhớ.",
        "**Dòng 4 (`delete[] m;`):** Chỉ giải phóng duy nhất **khối nhớ #0** (chứa 3 con trỏ `m[0..2]`). Ngay khi mảng con trỏ `m` bị hủy, ta mất sạch địa chỉ của 3 khối hàng `#1, #2, #3` → **rò rỉ đúng `3` khối nhớ**, khớp đáp án **A**."
      ],
      trace: {
        title: "Kiểm kê tất cả các khối nhớ cấp phát động (new[])",
        headers: ["Khối nhớ", "Lệnh cấp phát", "Kích thước", "Được delete[]?", "Trạng thái sau dòng 4"],
        rows: [
          ["Khối #0 (`m`)", "`new int*[3]` (dòng 1)", "`3 × sizeof(int*)`", "Có (dòng 4)", "Đã giải phóng"],
          ["Khối #1 (`m[0]`)", "`new int[1]` (`i=0`)", "`1` phần tử `int`", "**Không**", "**Bị rò rỉ (leak #1)**"],
          ["Khối #2 (`m[1]`)", "`new int[2]` (`i=1`)", "`2` phần tử `int`", "**Không**", "**Bị rò rỉ (leak #2)**"],
          ["Khối #3 (`m[2]`)", "`new int[3]` (`i=2`)", "`3` phần tử `int`", "**Không**", "**Bị rò rỉ (leak #3)**"]
        ]
      },
      distractors: {
        B: "Đếm tổng **số phần tử `int`** bị rò rỉ (`1 + 2 + 3 = 6`) thay vì số **khối nhớ cấp phát (allocations)** (`3`).",
        C: "Tưởng `delete[] m;` sẽ đệ quy tự động giải phóng luôn toàn bộ các mảng con `m[0], m[1], m[2]` — C++ không có cơ chế đó.",
        D: "Nhầm cả mảng 2 chiều động là 1 khối nhớ lớn liền nhau nên tưởng chỉ rò rỉ 1 khối."
      },
      note: "Cách giải phóng đúng mảng 2 chiều động là giải phóng **từ trong ra ngoài** (ngược thứ tự cấp phát): `for (int i = 0; i < 3; i++) delete[] m[i];` TRƯỚC, rồi mới `delete[] m;`.",
      trap: "Đếm `6` = tổng số phần tử `int` (`1 + 2 + 3`) — chú ý đề hỏi số **khối nhớ** cấp phát động bị rò rỉ (`3`).",
      term: { name: "Memory leak (rò rỉ bộ nhớ)", desc: "Vùng nhớ cấp phát động không còn con trỏ nào giữ địa chỉ nên không thể giải phóng được nữa." },
      slideRef: "C4 – Cấp phát bộ nhớ động (tr. 29–30)"
    }
  },
  {
    id: "P1-Q23", part: 1, num: 23, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `const char *s = "hello";
int n = 0;
while (*s++) n++;
cout << n << " " << (int)*(s - 1);`,
    options: { A: "5 111", B: "5 0", C: "6 0", D: "4 111" },
    answer: "B",
    explanation: {
      summary: "Biểu thức `*s++` có nghĩa là `*(s++)`: đọc ký tự tại `s` để kiểm tra điều kiện `while`, và **luôn luôn tăng `s` lên 1** — kể cả ở **lần kiểm tra cuối cùng** khi gặp `'\\0'` (làm điều kiện sai và thoát vòng lặp)!",
      steps: [
        "**Dòng 1–2:** Xâu `\"hello\"` trong bộ nhớ gồm 6 ký tự: `'h'` (idx 0), `'e'` (1), `'l'` (2), `'l'` (3), `'o'` (4), và ký tự kết thúc **`'\\0'`** (idx 5, mã ASCII `0`). Ban đầu `s` trỏ idx `0`, `n = 0`.",
        "**Dòng 3 (5 lần lặp đầu):** Lần lượt đọc `'h','e','l','l','o'` (đều khác `0` → điều kiện `true`), mỗi lần đều tăng `s` lên 1 và thực thi `n++`. Sau khi xử lý `'o'`, `n = 5` và `s` trỏ tới idx `5` (`'\\0'`).",
        "**Dòng 3 (Lần kiểm tra thứ 6 – thoát vòng):** Đọc `*s` được `'\\0'` (bằng `0` → điều kiện `false`, **không** chạy `n++`), **nhưng `s++` vẫn được thực thi**, đẩy `s` nhảy qua `'\\0'` sang vị trí **idx `6` (ngay sau `'\\0'`)**!",
        "**Dòng 4 (In kết quả):** `n = 5`. Vì `s` đang ở idx `6`, nên `s - 1` trỏ đúng vào idx `5` là `'\\0'`, suy ra `(int)*(s - 1) = (int)'\\0' = 0`. In ra **`5 0`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Diễn biến vòng lặp while (*s++) trên \"hello\\0\"",
        headers: ["Lần kiểm tra", "s trước kiểm tra", "*s đọc được", "Điều kiện", "s sau kiểm tra", "n sau bước"],
        rows: [
          ["1", "idx `0` (`'h'`)", "`'h'` (≠ 0)", "`true`", "idx `1`", "`1`"],
          ["2", "idx `1` (`'e'`)", "`'e'` (≠ 0)", "`true`", "idx `2`", "`2`"],
          ["3", "idx `2` (`'l'`)", "`'l'` (≠ 0)", "`true`", "idx `3`", "`3`"],
          ["4", "idx `3` (`'l'`)", "`'l'` (≠ 0)", "`true`", "idx `4`", "`4`"],
          ["5", "idx `4` (`'o'`)", "`'o'` (≠ 0)", "`true`", "idx `5` (`'\\0'`)", "`5`"],
          ["6 (thoát)", "idx `5` (`'\\0'`)", "`'\\0'` (= 0)", "`false`", "**idx `6` (sau `'\\0'`)**", "`5` (dừng)"]
        ]
      },
      distractors: {
        A: "Nghĩ khi điều kiện `while` sai thì `s++` không chạy nữa nên tưởng `s` dừng ở `'\\0'` (idx 5), từ đó nhầm `*(s - 1)` là `'o'` (mã ASCII `111`).",
        C: "Đếm nhầm cả ký tự `'\\0'` vào biến `n` (`n = 6`), quên rằng khi đọc `'\\0'` thân vòng lặp `n++` không được chạy.",
        D: "Đếm thiếu `n = 4` (tưởng dừng sớm trước `'o'`) đồng thời nhầm `*(s - 1)` là `'o'` (`111`)."
      },
      note: "Nếu muốn `s` dừng đúng tại `'\\0'` khi kết thúc vòng lặp, phải viết `while (*s) { n++; s++; }` — khi đó `*(s - 1)` mới là `'o'` (`111`).",
      trap: "Nghĩ `s` dừng ngay tại `'\\0'` nên `*(s - 1)` là `'o'` (mã ASCII `111`) — thực ra `s++` vẫn chạy ở lần kiểm tra sai cuối cùng!",
      slideRef: "C4 – Con trỏ và xâu ký tự (tr. 31)"
    }
  },
  {
    id: "P1-Q24", part: 1, num: 24, hard: false,
    prompt: "Dòng nào gây LỖI BIÊN DỊCH?",
    code: `int a[5] = {1, 2, 3, 4, 5};
int *p = a;
p++;          // (1)
a++;          // (2)
*(a + 1) = 9; // (3)
p = a + 4;    // (4)`,
    options: { A: "(3)", B: "(2)", C: "(4)", D: "(1)" },
    answer: "B",
    explanation: {
      summary: "**Tên mảng KHÔNG phải là biến con trỏ**: `a` đại diện cho một khối vùng nhớ cố định trên stack (không phải *modifiable lvalue*), nên ta **không thể** gán lại hay dùng `a++` để thay đổi địa chỉ gốc của mảng `a`.",
      steps: [
        "**Dòng 1–2:** Khai báo mảng `a[5]` và con trỏ thật `p = a` (lúc này `a` suy biến thành giá trị địa chỉ `&a[0]`).",
        "**Dòng 3 (`(1) p++;`):** Hợp lệ — `p` là một biến con trỏ thực thụ nên có thể thay đổi địa chỉ lưu bên trong nó (`p` tiến sang `&a[1]`).",
        "**Dòng 4 (`(2) a++;`):** **LỖI BIÊN DỊCH** — `a` là tên mảng, không thể sửa đổi địa chỉ của `a` (trình biên dịch báo: `lvalue required as increment operand`).",
        "**Dòng 5 (`(3) *(a + 1) = 9;`) & Dòng 6 (`(4) p = a + 4;`):** Đều hợp lệ — cả hai chỉ **đọc** giá trị địa chỉ suy biến của `a` rồi cộng thêm offset (`a` không bị thay đổi). `*(a + 1) = 9` tương đương `a[1] = 9`. Đáp án là **B**."
      ],
      trace: {
        title: "Kiểm tra tính hợp lệ của 4 lệnh (1)–(4)",
        headers: ["Nhãn", "Câu lệnh", "Có sửa địa chỉ của a?", "Hợp lệ?"],
        rows: [
          ["`(1)`", "`p++;`", "Không (sửa biến con trỏ `p`)", "Hợp lệ"],
          ["`(2)`", "`a++;`", "**Có** (cố tăng tên mảng `a`)", "**LỖI BIÊN DỊCH**"],
          ["`(3)`", "`*(a + 1) = 9;`", "Không (ghi vào `a[1]`)", "Hợp lệ"],
          ["`(4)`", "`p = a + 4;`", "Không (chỉ đọc địa chỉ `a + 4` gán cho `p`)", "Hợp lệ"]
        ]
      },
      distractors: {
        A: "Nhầm `*(a + 1) = 9` là thay đổi tên mảng `a`; thực ra `a + 1` chỉ tính địa chỉ tạm của `a[1]` rồi ghi `9` vào phần tử `a[1]`.",
        C: "Tưởng không được lấy `a + 4` để gán cho `p`; thực ra `a + 4` hoàn toàn hợp lệ (`&a[4]`) và không hề thay đổi `a`.",
        D: "Nhầm `p` giống tên mảng `a` nên nghĩ không tăng được `p++`."
      },
      note: "Có thể hình dung tên mảng `a` gần giống một \"con trỏ hằng\" (không gán lại được như `a++`, `a = ...`), nhưng khác con trỏ ở chỗ `sizeof(a)` bằng cả kích thước mảng (`20` byte) chứ không phải `8` byte.",
      trap: "Đánh đồng hoàn toàn giữa tên mảng và biến con trỏ nên tưởng `a++` cũng chạy được như `p++`.",
      slideRef: "C4 – Khác biệt mảng và con trỏ (tr. 25–26)"
    }
  },
  {
    id: "P1-Q25", part: 1, num: 25, hard: false,
    prompt: "Cho biết kết quả in ra (sizeof(int) = 4):",
    code: `int a[10];
cout << (&a[7] - a) << " " << ((char*)&a[7] - (char*)a);`,
    options: { A: "7 7", B: "28 28", C: "7 28", D: "28 7" },
    answer: "C",
    explanation: {
      summary: "Hiệu hai con trỏ cùng kiểu `T*` luôn được tự động chia cho **`sizeof(T)`**: `p2 - p1 = (địa chỉ p2 - địa chỉ p1) / sizeof(T)`. Vì vậy cùng khoảng cách bộ nhớ giữa `a[0]` và `a[7]`, trừ hai `int*` ra **số phần tử `int`**, còn trừ hai `char*` ra **số byte**.",
      steps: [
        "**Dòng 1:** Khai báo mảng `int a[10]`. Với `sizeof(int) = 4`, khoảng cách địa chỉ thực tế giữa `&a[7]` và `&a[0]` là `7 × 4 = 28` byte.",
        "**Dòng 2 – biểu thức 1 (`&a[7] - a`):** `a` suy biến thành `&a[0]` (kiểu `int*`), `&a[7]` cũng có kiểu `int*`. Phép trừ chia khoảng cách byte cho `sizeof(int) = 4`: `28 / 4 = 7`.",
        "**Dòng 2 – biểu thức 2 (`(char*)&a[7] - (char*)a`):** Cả hai con trỏ đã được ép sang `char*` (`sizeof(char) = 1`). Phép trừ chia khoảng cách byte cho `1`: `28 / 1 = 28`.",
        "**Kết quả in ra:** **`7 28`**, khớp đáp án **C**."
      ],
      trace: {
        title: "So sánh hiệu địa chỉ theo int* và theo char* (giả sử a ở địa chỉ 1000)",
        headers: ["Biểu thức", "Kiểu con trỏ", "Chênh lệch byte", "Chia sizeof(T)", "Kết quả"],
        rows: [
          ["`&a[7] - a`", "`int*` (`4` B)", "`1028 - 1000 = 28`", "`28 / 4`", "**`7`**"],
          ["`(char*)&a[7] - (char*)a`", "`char*` (`1` B)", "`1028 - 1000 = 28`", "`28 / 1`", "**`28`**"]
        ]
      },
      distractors: {
        A: "Quên rằng ép sang `char*` đổi đơn vị đo từ `4` byte thành `1` byte nên tưởng cả hai phép trừ đều ra `7`.",
        B: "Nghĩ hiệu hai con trỏ lúc nào cũng trả về số byte thô (`28`) mà không chia cho `sizeof(int)`.",
        D: "Đảo ngược kết quả giữa `int*` và `char*` (tưởng `int*` nhân 4 ra `28`, còn `char*` là `7`)."
      },
      note: "Kỹ thuật `(char*)p2 - (char*)p1` là cách chuẩn trong C/C++ để đo chính xác khoảng cách **theo byte** giữa hai vị trí trong cùng một đối tượng hoặc mảng.",
      trap: "Nghĩ hiệu hai con trỏ `int*` trả về số byte (`28`), hoặc tưởng ép sang `char*` không làm thay đổi kết quả phép trừ.",
      slideRef: "C4 – Số học con trỏ (tr. 24)"
    }
  },
  {
    id: "P1-Q26", part: 1, num: 26, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[5] = {1, 2, 3, 4, 5};
int *p = (int*)(&a + 1);
cout << *(p - 1) << " " << *(a + 1);`,
    options: { A: "2 2", B: "Giá trị rác 2", C: "5 2", D: "1 2" },
    answer: "C",
    explanation: {
      summary: "Dù `a` và `&a` có **cùng giá trị số học địa chỉ** (đều là địa chỉ đầu mảng), nhưng **kiểu** của chúng hoàn toàn khác nhau: `a` suy biến thành `int*` (bước nhảy `1` phần tử = `4` byte), còn `&a` có kiểu **`int (*)[5]`** — con trỏ tới **cả mảng 5 phần tử** (bước nhảy cả mảng = `5 × 4 = 20` byte)!",
      steps: [
        "**Dòng 1:** Khởi tạo mảng `a = {1, 2, 3, 4, 5}` (giả sử đặt tại địa chỉ `1000..1019`).",
        "**Dòng 2 (`int *p = (int*)(&a + 1);`):** Vì `&a` có kiểu `int (*)[5]`, nên `&a + 1` nhảy qua **toàn bộ 5 phần tử** (`1000 + 20 = 1020`), trỏ vào vị trí **ngay sau `a[4]`** (tức tương đương `&a[5]`). Sau đó ép về `int*` gán cho `p`.",
        "**Dòng 3 – biểu thức 1 (`*(p - 1)`):** Vì `p` có kiểu `int*` đang ở `&a[5]`, `p - 1` lùi lại **1 phần tử `int`** (`4` byte) → trỏ đúng vào `&a[4]` → `*(p - 1) = a[4] = 5`.",
        "**Dòng 3 – biểu thức 2 (`*(a + 1)`):** `a` suy biến thành `&a[0]` (`int*`), nên `a + 1` là `&a[1]` → `*(a + 1) = a[1] = 2`. Kết quả: **`5 2`**, khớp đáp án **C**."
      ],
      trace: {
        title: "So sánh bước nhảy của &a + 1 và a + 1 (giả sử &a[0] = 1000)",
        headers: ["Biểu thức", "Kiểu dữ liệu", "Bước nhảy", "Địa chỉ đích", "Phần tử tương ứng"],
        rows: [
          ["`a` (decay)", "`int*`", "`4` byte", "`1000`", "`&a[0]` (val `1`)"],
          ["`a + 1`", "`int*`", "`+4` byte", "`1004`", "`&a[1]` (val **`2`**)"],
          ["`&a`", "`int (*)[5]`", "`20` byte", "`1000`", "Cả mảng `a[0..4]`"],
          ["`&a + 1` (→ `p`)", "`int (*)[5]` → `int*`", "`+20` byte", "`1020`", "`&a[5]` (sau cuối mảng)"],
          ["`p - 1`", "`int*`", "`-4` byte", "`1016`", "`&a[4]` (val **`5`**)"]
        ]
      },
      distractors: {
        A: "Nhầm `*(p - 1)` bằng `a[1] = 2` (tưởng `p` trỏ `a[2]`, không phân biệt đúng bước nhảy của `&a + 1`).",
        B: "Hiểu `&a + 1` vượt ra ngoài mảng nhưng quên dòng 3 lùi lại `p - 1` vào trong mảng (`a[4]`), nên tưởng đang đọc vùng nhớ rác ngoài mảng.",
        D: "Coi `&a + 1` giống hệt `a + 1` (`&a[1]`), rồi lùi `p - 1` quay lại `&a[0] = 1`."
      },
      note: "Câu hỏi cực kỳ kinh điển trong đề thi và phỏng vấn C/C++: `*((int*)(&a + 1) - 1)` luôn lấy ra **phần tử cuối cùng** của mảng tĩnh `a` bất kể kích thước mảng là bao nhiêu.",
      trap: "Coi `&a + 1` giống hệt `a + 1` (ra `1 2`), hoặc nghĩ truy cập `*(p - 1)` bị tràn mảng ra giá trị rác.",
      slideRef: "C4 – Mảng & Con trỏ (tr. 24–26)"
    }
  },
  {
    id: "P1-Q27", part: 1, num: 27, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int *p = new int(5);
int *q = p;
delete p;
p = nullptr;
cout << (p == nullptr) << " " << (q == nullptr);`,
    options: { A: "0 0", B: "1 0", C: "1 1", D: "0 1" },
    answer: "B",
    explanation: {
      summary: "Lệnh `delete p;` chỉ giải phóng **vùng nhớ trên heap** mà `p` trỏ tới, hoàn toàn **không tự động đặt `p` hay bất kỳ bản sao con trỏ nào khác về `nullptr`**. Việc gán `p = nullptr;` ở dòng 4 chỉ thay đổi riêng biến `p`, còn `q` vẫn giữ nguyên địa chỉ cũ.",
      steps: [
        "**Dòng 1–2:** Cấp phát động 1 biến `int` giá trị `5` trên heap (giả sử ở địa chỉ `0x3000`). Gán `p = 0x3000`, sau đó sao chép địa chỉ đó sang `q = 0x3000`.",
        "**Dòng 3:** `delete p;` trả vùng nhớ `0x3000` về hệ thống. Cả `p` và `q` vẫn chứa số `0x3000` (cả hai chưa phải `nullptr`).",
        "**Dòng 4:** `p = nullptr;` đặt riêng biến `p` về `0` (`nullptr`); biến `q` không được đụng tới nên vẫn chứa `0x3000` (trở thành con trỏ treo — dangling pointer).",
        "**Dòng 5 (In kết quả):** `(p == nullptr)` là `true` → in **`1`**; `(q == nullptr)` là `false` (vì `0x3000 != nullptr`) → in **`0`**. Kết quả: **`1 0`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Giá trị lưu trong hai biến con trỏ p và q sau từng dòng",
        headers: ["Dòng", "Câu lệnh", "Giá trị của p", "Giá trị của q", "p == nullptr / q == nullptr"],
        rows: [
          ["1–2", "`int *p = new int(5); int *q = p;`", "`0x3000`", "`0x3000`", "`0 / 0`"],
          ["3", "`delete p;`", "`0x3000` (treo)", "`0x3000` (treo)", "`0 / 0`"],
          ["4", "`p = nullptr;`", "`nullptr`", "`0x3000` (treo)", "**`1 / 0`**"]
        ]
      },
      distractors: {
        A: "Quên dòng 4 `p = nullptr;` đã gán `p` thành `nullptr` nên tưởng cả hai đều khác `nullptr` (`0 0`).",
        C: "Tưởng `delete p;` hoặc `p = nullptr;` tự động đồng bộ hóa khiến mọi con trỏ từng trỏ cùng vùng nhớ (cả `q`) cũng thành `nullptr` (`1 1`).",
        D: "Nhầm ngược giữa `p` và `q` (tưởng `q` thành `nullptr` còn `p` thì không)."
      },
      note: "Chú ý: so sánh địa chỉ của con trỏ treo (`q == nullptr`) khác với việc giải tham chiếu `*q` — tuy nhiên để an toàn tuyệt đối, không nên giữ các con trỏ phụ sau khi đã `delete`.",
      trap: "Nghĩ sau `delete p; p = nullptr;` thì cả `p` lẫn bản sao `q` đều tự động trở thành `nullptr`.",
      slideRef: "C4 – Con trỏ NULL & Cấp phát động (tr. 23, 29)"
    }
  },
  {
    id: "P1-Q28", part: 1, num: 28, hard: false,
    prompt: "Đoạn code sau có vấn đề gì?",
    code: `int *p = (int*)malloc(5 * sizeof(int));
for (int i = 0; i < 5; i++) p[i] = i;
delete[] p;`,
    options: {
      A: "Không khớp cặp cấp phát/giải phóng: malloc phải đi với free",
      B: "Rò rỉ bộ nhớ vì delete[] không giải phóng vùng nhớ của malloc",
      C: "Không có vấn đề vì malloc và new[] tương đương",
      D: "Lỗi biên dịch: không thể ép void* sang int*"
    },
    answer: "A",
    explanation: {
      summary: "Trong C/C++, các cặp cấp phát và giải phóng bộ nhớ động phải **khớp tuyệt đối**: **`malloc`/`calloc`/`realloc` ↔ `free`**, **`new` ↔ `delete`**, **`new[]` ↔ `delete[]`**. Trộn lẫn `malloc` với `delete[]` là **hành vi không xác định (Undefined Behavior)**.",
      steps: [
        "**Dòng 1:** `malloc(5 * sizeof(int))` cấp phát `20` byte theo cơ chế cấp phát của C, trả về `void*`; ép kiểu `(int*)` trong C++ là hợp lệ về mặt biên dịch.",
        "**Dòng 2:** Ghi `p[0..4] = 0..4` hợp lệ (trong biên 5 phần tử `int`).",
        "**Dòng 3 (`delete[] p;`):** Dùng toán tử `delete[]` của C++ để giải phóng vùng nhớ do `malloc` của C cấp phát → **sai cặp (alloc-dealloc mismatch)**, gây Undefined Behavior (vì `new[]`/`delete[]` có thể lưu metadata khác và gọi hàm quản lý heap khác với `malloc`/`free`). Đáp án đúng là **A**."
      ],
      trace: {
        title: "Bảng đối chiếu các cặp cấp phát / giải phóng chuẩn trong C/C++",
        headers: ["Hàm / Toán tử cấp phát", "Hàm / Toán tử giải phóng ĐÚNG", "Trong đoạn code", "Kết luận"],
        rows: [
          ["`malloc` / `calloc` / `realloc`", "`free(p)`", "Dùng `malloc` + `delete[]`", "**Sai cặp (UB)**"],
          ["`new T`", "`delete p`", "—", "Khớp chuẩn C++"],
          ["`new T[n]`", "`delete[] p`", "—", "Khớp chuẩn C++"]
        ]
      },
      distractors: {
        B: "Nói chỉ \"rò rỉ bộ nhớ\" là chưa đúng bản chất — `delete[]` không im lặng bỏ qua vùng nhớ của `malloc`, mà có thể gây **crash / hỏng cấu trúc heap** (Undefined Behavior).",
        C: "`malloc` và `new[]` **không** tương đương: `new[]` gọi constructor (với kiểu lớp), ném ngoại lệ `std::bad_alloc` khi hết bộ nhớ, và có thể dùng allocator/metadata riêng so với `malloc`.",
        D: "Trong C++ không cho phép chuyển ngầm định từ `void*` sang `int*`, nhưng ở dòng 1 đã **ép kiểu tường minh `(int*)`** nên hoàn toàn biên dịch được."
      },
      note: "Cách sửa đơn giản: đổi dòng 3 thành `free(p);` (nếu dùng `malloc`), hoặc đổi dòng 1 thành `int *p = new int[5];` (nếu dùng `delete[]`, khuyến khích trong C++).",
      trap: "Tưởng `malloc` và `new[]` hoàn toàn tương đương vì đôi khi trên một số trình biên dịch chúng cùng trỏ về một heap và không crash ngay.",
      slideRef: "C4 – Cấp phát bộ nhớ động (tr. 29–30)"
    }
  },
  {
    id: "P1-Q29", part: 1, num: 29, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void f(int *p) { p++; *p = 9; }
int main() {
  int a[3] = {1, 2, 3};
  f(a);
  cout << a[0] << a[1] << a[2];
}`,
    options: { A: "123", B: "923", C: "193", D: "199" },
    answer: "C",
    explanation: {
      summary: "Khi truyền mảng `a` vào `void f(int *p)`, `p` nhận **bản sao địa chỉ `&a[0]`**. Phép dịch `p++` chỉ làm thay đổi bản sao con trỏ `p` cục bộ, nhưng sau khi `p` đã trỏ sang `&a[1]`, lệnh `*p = 9` ghi thẳng vào **vùng nhớ thật của mảng `a` trong `main`**.",
      steps: [
        "**Dòng 3–4:** Trong `main`, khởi tạo `a = {1, 2, 3}`. Gọi `f(a)` truyền địa chỉ `&a[0]` vào tham số `p` của hàm `f`.",
        "**Dòng 1 – bước 1 (`p++`):** Dịch con trỏ cục bộ `p` từ `&a[0]` sang `&a[1]` (giá trị `2`).",
        "**Dòng 1 – bước 2 (`*p = 9`):** Giải tham chiếu `p` (lúc này là `a[1]`) và gán giá trị `9` → mảng `a` trong `main` trở thành `{1, 9, 3}`.",
        "**Dòng 5 (In kết quả):** In liên tiếp không dấu cách `a[0]`, `a[1]`, `a[2]` → **`193`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Diễn biến con trỏ p trong f() và mảng a trong main()",
        headers: ["Bước", "Câu lệnh", "p trỏ tới", "Mảng a trong main"],
        rows: [
          ["Dòng 3–4", "Gọi `f(a)`", "`&a[0]`", "`{1, 2, 3}`"],
          ["Dòng 1a", "`p++;`", "`&a[1]`", "`{1, 2, 3}`"],
          ["Dòng 1b", "`*p = 9;`", "`&a[1]`", "`{1, 9, 3}`"],
          ["Dòng 5", "`cout << a[0] << a[1] << a[2];`", "—", "In ra: **`193`**"]
        ]
      },
      distractors: {
        A: "Nhầm rằng vì `p` được truyền theo giá trị nên mọi thao tác trong `f` (kể cả `*p = 9`) đều không làm thay đổi mảng `a` ở `main`.",
        B: "Bỏ qua lệnh `p++` trước đó, tưởng `*p = 9` ghi đè vào `a[0]` thành `923`.",
        D: "Nghĩ nhầm `p++` là vòng lặp sửa toàn bộ các phần tử từ `a[1]` trở đi thành `9` (`199`)."
      },
      note: "Phân biệt rõ: sửa **bản thân con trỏ** (`p++`, `p = ...`) chỉ có tác dụng cục bộ trong hàm, còn sửa **nội dung tại nơi con trỏ trỏ tới** (`*p = 9`, `p[1] = 9`) luôn tác động trực tiếp lên dữ liệu gốc ở hàm gọi.",
      trap: "Lẫn lộn giữa \"truyền con trỏ theo giá trị không đổi được biến con trỏ bên ngoài\" với \"không đổi được dữ liệu qua `*p`\".",
      slideRef: "C5 – Truyền con trỏ (tr. 11–12)"
    }
  },
  {
    id: "P1-Q30", part: 1, num: 30, hard: false,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `int a[6];
int *p = a;
cout << sizeof(a) / sizeof(*a) << " " << sizeof(p) / sizeof(*p);`,
    options: { A: "6 6", B: "6 2", C: "24 2", D: "6 1" },
    answer: "B",
    explanation: {
      summary: "Mẹo kinh điển `sizeof(a) / sizeof(*a)` để tính số phần tử **chỉ đúng với mảng thật**, hoàn toàn **sai khi áp dụng cho con trỏ `p`** vì `sizeof(p)` là kích thước bản thân biến con trỏ (`8` byte trên hệ 64-bit), không phải kích thước mảng mà nó trỏ tới!",
      steps: [
        "**Dòng 1–2:** `a` là mảng thật gồm `6` số nguyên `int` (`4` byte/phần tử). `p = a` là một biến con trỏ kiểu `int*` (kích thước `8` byte trên hệ 64-bit).",
        "**Dòng 3 – biểu thức 1 (`sizeof(a) / sizeof(*a)`):** `sizeof(a) = 6 × 4 = 24` byte; `*a` có kiểu `int` nên `sizeof(*a) = 4` byte → `24 / 4 = 6`.",
        "**Dòng 3 – biểu thức 2 (`sizeof(p) / sizeof(*p)`):** `sizeof(p) = 8` byte (hệ 64-bit); `*p` có kiểu `int` nên `sizeof(*p) = 4` byte → `8 / 4 = 2`.",
        "**Kết quả in ra:** **`6 2`**, khớp đáp án **B**."
      ],
      trace: {
        title: "So sánh sizeof(a)/sizeof(*a) và sizeof(p)/sizeof(*p) trên hệ 64-bit",
        headers: ["Biểu thức", "Tử số (byte)", "Mẫu số (byte)", "Thương số"],
        rows: [
          ["`sizeof(a) / sizeof(*a)`", "`sizeof(int[6]) = 24`", "`sizeof(int) = 4`", "`24 / 4 = 6`"],
          ["`sizeof(p) / sizeof(*p)`", "`sizeof(int*) = 8`", "`sizeof(int) = 4`", "`8 / 4 = 2`"]
        ]
      },
      distractors: {
        A: "Nghĩ vì `p = a` nên `sizeof(p)` cũng bằng kích thước cả mảng `a` (`24` byte), suy ra thương thứ hai cũng bằng `6`.",
        C: "Quên chia `sizeof(a)` cho `sizeof(*a)` ở biểu thức đầu nên giữ nguyên số byte `24`.",
        D: "Tính theo hệ **32-bit** (`sizeof(p) = 4`, nên `4 / 4 = 1`) — trái với giả thiết **hệ 64-bit** của đề."
      },
      note: "Trên hệ **32-bit**, `sizeof(p) = 4` nên `sizeof(p) / sizeof(*p)` sẽ ra `1`. Từ C++17, nên dùng `std::size(a)` (sẽ báo lỗi biên dịch ngay nếu lỡ truyền con trỏ `p` vào!).",
      trap: "Áp dụng công thức đếm số phần tử mảng cho biến con trỏ `p`, hoặc quên hệ 64-bit có `sizeof(p) = 8`.",
      slideRef: "C4 – Khác biệt mảng và con trỏ (tr. 26)"
    }
  },
  {
    id: "P1-Q31", part: 1, num: 31, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 3, y = 1, z = 2;
int *a[] = {&x, &y, &z};
if (*a[0] > *a[1]) { int *t = a[0]; a[0] = a[1]; a[1] = t; }
cout << *a[0] << " " << x << " " << *a[1] << " " << y;`,
    options: { A: "3 3 1 1", B: "1 3 3 1", C: "1 1 3 3", D: "1 3 1 3" },
    answer: "B",
    explanation: {
      summary: "Đoạn code minh họa **kỹ thuật sắp xếp gián tiếp qua mảng con trỏ**: lệnh bên trong `if` chỉ **hoán đổi hai con trỏ `a[0]` và `a[1]`** (đổi nơi trỏ), còn giá trị của hai biến gốc `x` và `y` **hoàn toàn không thay đổi**.",
      steps: [
        "**Dòng 1–2:** Khởi tạo `x = 3, y = 1, z = 2`. Mảng con trỏ `a` ban đầu gồm: `a[0] = &x` (`*a[0] = 3`), `a[1] = &y` (`*a[1] = 1`), `a[2] = &z` (`*a[2] = 2`).",
        "**Dòng 3:** Điều kiện `*a[0] > *a[1]` là `3 > 1` (`true`). Khối lệnh `{ int *t = a[0]; a[0] = a[1]; a[1] = t; }` đổi chỗ hai địa chỉ trong `a[0]` và `a[1]`. Sau lệnh này: **`a[0] = &y`** (`*a[0] = 1`), **`a[1] = &x`** (`*a[1] = 3`). Biến `x` vẫn bằng `3`, biến `y` vẫn bằng `1`.",
        "**Dòng 4 (In kết quả):** `*a[0] = 1`, `x = 3`, `*a[1] = 3`, `y = 1` → in ra **`1 3 3 1`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Trạng thái mảng con trỏ a và các biến gốc x, y trước & sau lệnh if",
        headers: ["Thời điểm", "a[0] (*a[0])", "a[1] (*a[1])", "x", "y"],
        rows: [
          ["Trước `if` (dòng 2)", "`&x` (`3`)", "`&y` (`1`)", "`3`", "`1`"],
          ["Sau `if` (dòng 3)", "`&y` (**`1`**)", "`&x` (**`3`**)", "**`3`**", "**`1`**"]
        ]
      },
      distractors: {
        A: "Cho rằng điều kiện `if` sai hoặc hoán đổi không có tác dụng nên giữ nguyên `*a[0] = 3` và `*a[1] = 1`.",
        C: "Nhầm lệnh hoán đổi con trỏ thành hoán đổi giá trị biến gốc `x` và `y`, tưởng `x` thành `1` và `y` thành `3`.",
        D: "Nhầm thứ tự hai số cuối (in `y` trước `*a[1]`), hoặc tưởng `y` bị đổi thành `3`."
      },
      note: "Kỹ thuật sắp xếp mảng con trỏ (thay vì hoán đổi bản thân đối tượng) cực hữu ích khi mỗi phần tử là một `struct` kích thước lớn (hàng trăm byte), giúp tránh tốn chi phí sao chép dữ liệu lớn.",
      trap: "Tưởng hoán đổi `a[0]` và `a[1]` cũng làm hoán đổi giá trị của `x` và `y`.",
      slideRef: "C4 – Con trỏ (tr. 21)"
    }
  },
  {
    id: "P1-Q32", part: 1, num: 32, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "HUST";
char *p = s + strlen(s) - 1;
while (p > s) cout << *p--;
cout << *p;`,
    options: { A: "TSU", B: "HUST", C: "TSUH", D: "SUH" },
    answer: "C",
    explanation: {
      summary: "Đoạn code duyệt ngược xâu từ ký tự cuối về ký tự đầu bằng con trỏ. Biểu thức `*p--` tương đương `*(p--)`: **in ký tự tại vị trí hiện tại rồi mới lùi `p` về trước 1 bước**.",
      steps: [
        "**Dòng 1–2:** Xâu `s` gồm `s[0]='H', s[1]='U', s[2]='S', s[3]='T', s[4]='\\0'`. Ta có `strlen(s) = 4`, nên `p = s + 4 - 1 = s + 3 = &s[3]` (trỏ `'T'`).",
        "**Dòng 3 (`while (p > s) cout << *p--;`):** Vòng lặp chạy chừng nào `p` còn đứng sau `&s[0]`: lần 1 in `'T'` rồi lùi `p → &s[2]`; lần 2 in `'S'` rồi lùi `p → &s[1]`; lần 3 in `'U'` rồi lùi `p → &s[0]`. Khi `p == s`, điều kiện `p > s` sai nên dừng vòng lặp (đã in `TSU`).",
        "**Dòng 4 (`cout << *p;`):** Lúc này `p == &s[0]`, nên `*p` là `'H'` → in tiếp `'H'`. Toàn bộ chuỗi in ra: **`TSUH`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Diễn biến con trỏ p khi duyệt ngược xâu \"HUST\"",
        headers: ["Bước", "p trước lệnh", "p > s?", "In ra", "p sau lệnh"],
        rows: [
          ["Lặp 1 (dòng 3)", "`&s[3]` (`'T'`)", "`true`", "`T`", "`&s[2]` (`'S'`)"],
          ["Lặp 2 (dòng 3)", "`&s[2]` (`'S'`)", "`true`", "`S`", "`&s[1]` (`'U'`)"],
          ["Lặp 3 (dòng 3)", "`&s[1]` (`'U'`)", "`true`", "`U`", "`&s[0]` (`'H'`)"],
          ["Thoát lặp", "`&s[0]` (`'H'`)", "`false`", "—", "`&s[0]` (`'H'`)"],
          ["Dòng 4", "`&s[0]` (`'H'`)", "—", "`H`", "Tổng: **`TSUH`**"]
        ]
      },
      distractors: {
        A: "Bỏ sót lệnh `cout << *p;` ở dòng 4 nên dừng lại sau vòng `while` với kết quả thiếu `'H'` (`TSU`).",
        B: "Quên rằng `p` bắt đầu từ cuối xâu và đi lùi (`p--`), nên đọc xuôi thành `HUST`.",
        D: "Nhầm `*p--` (hậu tố) thành `*--p` (tiền tố) nên tưởng bỏ qua `'T'`, chỉ in từ `'S'` ngược về `'H'` (`SUH`)."
      },
      note: "Vì sao code viết `while (p > s)` rồi mới `cout << *p;` thay vì `while (p >= s) cout << *p--;`? Vì nếu dùng `p >= s`, ở lần cuối `p--` sẽ tạo ra con trỏ `s - 1` (trước phần tử đầu mảng) — theo chuẩn C/C++, chỉ riêng việc **tạo ra** địa chỉ `s - 1` đã là Undefined Behavior!",
      trap: "Bỏ sót dòng 4 `cout << *p;` (chọn `TSU`) hoặc nhầm `*p--` giảm `p` trước khi in (chọn `SUH`).",
      slideRef: "C4 – Con trỏ và xâu ký tự (tr. 31)"
    }
  },
  {
    id: "P1-Q33", part: 1, num: 33, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int *p = new int[4]{2, 4, 6, 8};
int *q = p + 3;
cout << *q - *p << " " << q - p << " " << p[q - p - 1];
delete[] p;`,
    options: { A: "6 12 6", B: "8 3 4", C: "6 3 6", D: "6 3 8" },
    answer: "C",
    explanation: {
      summary: "Các phép toán số học con trỏ (`+`, `-`, `[]`, `*`) hoạt động **y hệt nhau** trên mảng động cấp phát bằng `new[]` và mảng tĩnh. Chú ý phân biệt hiệu **giá trị** (`*q - *p`) với hiệu **vị trí phần tử** (`q - p`).",
      steps: [
        "**Dòng 1–2:** Cấp phát mảng động 4 `int`: `p[0]=2, p[1]=4, p[2]=6, p[3]=8`. Gán `q = p + 3 = &p[3]` (nên `*q = 8`, `*p = 2`).",
        "**Dòng 3 – biểu thức 1 (`*q - *p`):** Hiệu hai giá trị: `8 - 2 = 6`.",
        "**Dòng 3 – biểu thức 2 (`q - p`):** Hiệu hai con trỏ `int*`: `(p + 3) - p = 3` phần tử.",
        "**Dòng 3 – biểu thức 3 (`p[q - p - 1]`):** Thay `q - p = 3` vào chỉ số: `p[3 - 1] = p[2] = 6`. Dòng 4 giải phóng bộ nhớ hợp lệ. Kết quả in ra: **`6 3 6`**, khớp đáp án **C**."
      ],
      trace: {
        title: "Tính từng biểu thức trên mảng động p = {2, 4, 6, 8} với q = p + 3",
        headers: ["Biểu thức", "Thay số", "Kết quả"],
        rows: [
          ["`*q - *p`", "`p[3] - p[0] = 8 - 2`", "**`6`**"],
          ["`q - p`", "`(p + 3) - p` (số phần tử `int`)", "**`3`**"],
          ["`p[q - p - 1]`", "`p[3 - 1] = p[2]`", "**`6`**"]
        ]
      },
      distractors: {
        A: "Tính nhầm `q - p` theo **số byte** (`3 × 4 = 12`) thay vì số phần tử `int` (`3`).",
        B: "Quên trừ `*p = 2` ở biểu thức đầu (lấy nguyên `*q = 8`), và tính sai chỉ số cuối thành `p[1] = 4`.",
        D: "Quên `- 1` ở biểu thức cuối nên tính `p[q - p] = p[3] = 8` thay vì `p[2] = 6`."
      },
      note: "Dòng 4 dùng `delete[] p;` (có ngoặc vuông `[]`) khớp đúng với `new int[4]` ở dòng 1 — không bao giờ dùng `delete p;` (thiếu `[]`) cho mảng động!",
      trap: "Tính `q - p` thành `12` byte, hoặc đọc nhanh quên `- 1` trong `p[q - p - 1]`.",
      slideRef: "C4 – Cấp phát động & Số học con trỏ (tr. 24, 29)"
    }
  },
  {
    id: "P1-Q34", part: 1, num: 34, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int *b = new int[3]();
int *c = new int[3]{7};
cout << b[1] << " " << c[0] << " " << c[2];
delete[] b; delete[] c;`,
    options: { A: "0 7 0", B: "0 7 7", C: "Giá trị rác, 7, 0", D: "0 7 giá trị rác" },
    answer: "A",
    explanation: {
      summary: "Phân biệt **3 cách khởi tạo mảng động với `new[]`** trong C++: (1) `new int[3]` không có ngoặc → **không khởi tạo (rác)**; (2) `new int[3]()` có cặp ngoặc tròn → **value-initialization (mọi phần tử bằng `0`)**; (3) `new int[3]{7}` có ngoặc nhọn → phần tử đầu là `7`, **các phần tử còn thiếu tự gán bằng `0`**.",
      steps: [
        "**Dòng 1 (`int *b = new int[3]();`):** Cặp ngoặc `()` kích hoạt *value-initialization*, khởi tạo toàn bộ 3 phần tử bằng `0`: `b = {0, 0, 0}` → `b[1] = 0`.",
        "**Dòng 2 (`int *c = new int[3]{7};`):** Khởi tạo danh sách (*aggregate/list initialization*): phần tử đầu `c[0] = 7`, hai phần tử còn lại chưa liệt kê tự động được khởi tạo về `0` → `c = {7, 0, 0}`, nên `c[0] = 7` và `c[2] = 0`.",
        "**Dòng 3–4 (In & giải phóng):** In ra `b[1]`, `c[0]`, `c[2]` → **`0 7 0`**, khớp đáp án **A**."
      ],
      trace: {
        title: "So sánh 3 cú pháp cấp phát mảng động new int[3]",
        headers: ["Cú pháp", "Cơ chế khởi tạo", "Giá trị các phần tử", "Trong bài"],
        rows: [
          ["`new int[3]`", "Default-init (không gán)", "`{rác, rác, rác}`", "(không dùng ở đây)"],
          ["`new int[3]()`", "Value-init (zero-init)", "`{0, 0, 0}`", "`b[1] = 0`"],
          ["`new int[3]{7}`", "List-init (thiếu → `0`)", "`{7, 0, 0}`", "`c[0] = 7`, `c[2] = 0`"]
        ]
      },
      distractors: {
        B: "Nghĩ nhầm `{7}` điền giá trị `7` cho **tất cả** mọi phần tử trong mảng `c` (thực tế chỉ điền cho `c[0]`, phần còn lại bằng `0`).",
        C: "Quên tác dụng của cặp ngoặc `()` ở `new int[3]()`, tưởng mảng `b` cũng chứa giá trị rác như `new int[3]`.",
        D: "Tưởng trong `new int[3]{7}` chỉ khởi tạo `c[0] = 7` còn `c[1], c[2]` bị bỏ trống thành giá trị rác."
      },
      note: "Muốn điền toàn bộ mảng bằng một giá trị khác `0` (như `7`), dùng `std::fill(c, c + 3, 7)` hoặc dùng `std::vector<int>(3, 7)` — tuyệt đối không viết `{7}` với hy vọng điền hết bằng `7`.",
      trap: "Nghĩ `{7}` gán `7` cho tất cả phần tử, hoặc quên tác dụng điền `0` của cặp ngoặc `()` trong `new int[3]()`.",
      source: "Nâng cấp câu 28 đề 2024.1 (new int[2] chưa khởi tạo)",
      slideRef: "C4 – Cấp phát bộ nhớ động (tr. 29)"
    }
  },
  {
    id: "P1-Q35", part: 1, num: 35, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void advance2(int *&p) { p += 2; }
int main() {
  int a[] = {1, 2, 3, 4, 5};
  int *p = a;
  advance2(p);
  advance2(p);
  cout << *p << " " << p - a;
}`,
    options: { A: "5 4", B: "3 2", C: "Lỗi biên dịch", D: "1 0" },
    answer: "A",
    explanation: {
      summary: "Tham số `int *&p` (đọc từ phải sang trái) là **tham chiếu tới một con trỏ `int*` (reference to pointer)**. Nhờ dấu `&`, biến `p` trong `advance2` là **bí danh trực tiếp** của biến con trỏ `p` trong `main`, nên `p += 2` làm thay đổi thẳng biến `p` ở `main`.",
      steps: [
        "**Dòng 3–4:** Trong `main`, khởi tạo `a = {1, 2, 3, 4, 5}` và con trỏ `p = &a[0]` (`*p = 1`).",
        "**Dòng 5 (`advance2(p);` lần 1):** Do truyền bằng tham chiếu `int *&p`, lệnh `p += 2` ở dòng 1 dịch trực tiếp con trỏ `p` của `main` từ `&a[0]` sang `&a[2]` (giá trị `3`).",
        "**Dòng 6 (`advance2(p);` lần 2):** Tiếp tục dịch trực tiếp `p` từ `&a[2]` sang `&a[4]` (giá trị `5`).",
        "**Dòng 7 (In kết quả):** `*p = a[4] = 5` và `p - a = &a[4] - &a[0] = 4` → in ra **`5 4`**, khớp đáp án **A**."
      ],
      trace: {
        title: "Diễn biến biến p trong main() qua hai lần gọi advance2(p)",
        headers: ["Dòng", "Câu lệnh", "p trong main", "*p", "p - a"],
        rows: [
          ["4", "`int *p = a;`", "`&a[0]`", "`1`", "`0`"],
          ["5", "`advance2(p);` (lần 1)", "`&a[2]`", "`3`", "`2`"],
          ["6", "`advance2(p);` (lần 2)", "`&a[4]`", "`5`", "`4`"],
          ["7", "`cout << *p << \" \" << p - a;`", "`&a[4]`", "In: **`5`**", "In: **`4`**"]
        ]
      },
      distractors: {
        B: "Chỉ tính một lần gọi `advance2(p)` (ra `&a[2]`, `*p = 3`, `p - a = 2`), bỏ sót lần gọi thứ hai ở dòng 6.",
        C: "Thấy cú pháp `int *&p` lạ mắt nên tưởng sai cú pháp C++ (thực tế tham chiếu tới con trỏ hoàn toàn hợp lệ; chỉ có \"con trỏ tới tham chiếu\" `int &*p` mới là lỗi biên dịch).",
        D: "Bỏ qua dấu `&` trong `int *&p`, tưởng truyền theo giá trị `int *p` nên nghĩ `p` trong `main` vẫn ở `&a[0]` (`1 0`)."
      },
      note: "Trong C++, `int *&p` là giải pháp gọn gàng và an toàn hơn hẳn so với `int **pp` (con trỏ cấp 2 kiểu C) mỗi khi hàm cần thay đổi chính con trỏ của nơi gọi.",
      trap: "Lẫn `int *&p` (tham chiếu tới con trỏ — hợp lệ) với `int &*p` (con trỏ tới tham chiếu — lỗi), hoặc quên mất tác dụng của dấu `&`.",
      slideRef: "C4 (tr. 18) & C5 – Tham chiếu (tr. 5, 12)"
    }
  },
  {
    id: "P1-Q36", part: 1, num: 36, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int a[] = {10, 20, 30, 40};
int *p = &a[3];
cout << p[-2] << " " << *(p - 3) + p[0];`,
    options: { A: "20 70", B: "20 50", C: "Lỗi biên dịch 50", D: "30 50" },
    answer: "B",
    explanation: {
      summary: "Theo định nghĩa `p[k] ≡ *(p + k)`, **chỉ số âm hoàn toàn hợp lệ trong C/C++** đối với con trỏ, miễn là vị trí đích `p + k` vẫn nằm trong biên hợp lệ của mảng!",
      steps: [
        "**Dòng 1–2:** Mảng `a` gồm `a[0]=10, a[1]=20, a[2]=30, a[3]=40`. Con trỏ `p = &a[3]` đang đứng ở phần tử cuối cùng.",
        "**Dòng 3 – biểu thức 1 (`p[-2]`):** Quy đổi `p[-2] = *(p - 2) = *(&a[3] - 2) = a[3 - 2] = a[1] = 20`.",
        "**Dòng 3 – biểu thức 2 (`*(p - 3) + p[0]`):** Ta có `*(p - 3) = a[3 - 3] = a[0] = 10`, và `p[0] = *(p + 0) = a[3] = 40`. Tổng là `10 + 40 = 50`.",
        "**Kết quả in ra:** **`20 50`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Quy đổi các chỉ số từ vị trí gốc p = &a[3]",
        headers: ["Biểu thức", "Tương đương con trỏ", "Phần tử mảng a", "Giá trị"],
        rows: [
          ["`p[0]`", "`*(p + 0)`", "`a[3]`", "`40`"],
          ["`p[-1]`", "`*(p - 1)`", "`a[2]`", "`30`"],
          ["`p[-2]`", "`*(p - 2)`", "`a[1]`", "**`20`**"],
          ["`*(p - 3)`", "`p[-3]`", "`a[0]`", "**`10`**"]
        ]
      },
      distractors: {
        A: "Tính nhầm `*(p - 3)` thành `a[2] = 30` rồi cộng `40` ra `70` (đếm lệch mất 2 bước).",
        C: "Tưởng C/C++ cấm chỉ số âm trong toán tử `[]` nên chọn \"Lỗi biên dịch\" — thực tế chỉ số âm trên con trỏ hợp lệ hoàn toàn nếu đích nằm trong mảng.",
        D: "Tính nhầm `p[-2]` là `a[2] = 30` (lùi chỉ 1 bước thay vì 2 bước từ `a[3]`)."
      },
      note: "Chú ý: viết `a[-1]` với tên mảng `a` thì ra ngoài biên mảng (Undefined Behavior), còn viết `p[-1]` khi `p` trỏ vào giữa hoặc cuối mảng (`p = &a[3]`) thì hoàn toàn hợp lệ và an toàn.",
      trap: "Thấy chỉ số âm `p[-2]` vội nghĩ là lỗi biên dịch, hoặc lùi sai số bước từ `&a[3]`.",
      slideRef: "C4 – Chỉ số âm với con trỏ (tr. 26)"
    }
  },
  {
    id: "P1-Q37", part: 1, num: 37, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `const int *find(const int *a, int n, int key) {
  for (int i = 0; i < n; i++)
    if (a[i] == key) return a + i;
  return nullptr;
}
int main() {
  int a[] = {4, 8, 15, 16, 23};
  const int *r = find(a, 5, 16), *s = find(a, 5, 7);
  cout << (r - a) << " " << (s ? *s : -1) << " " << *(r - 1) + *(r + 1);
}`,
    options: { A: "3 0 31", B: "3 -1 38", C: "16 -1 38", D: "4 -1 38" },
    answer: "B",
    explanation: {
      summary: "Hàm `find` trả về **con trỏ `a + i`** trỏ tới phần tử khớp `key`, hoặc **`nullptr`** nếu không tìm thấy. Khi dùng kết quả con trỏ, ta luôn phải kiểm tra khác `nullptr` (`s ? *s : -1`) trước khi giải tham chiếu để tránh crash.",
      steps: [
        "**Dòng 7–8 (tìm `16`):** Mảng `a = {4, 8, 15, 16, 23}`. Giá trị `16` nằm ở chỉ số `i = 3`, nên `find(a, 5, 16)` trả về `r = a + 3 = &a[3]`.",
        "**Dòng 8 (tìm `7`):** `7` không xuất hiện trong `a`, vòng `for` chạy hết và dòng 4 trả về `s = nullptr`.",
        "**Dòng 9 – biểu thức 1 (`r - a`):** Hiệu hai con trỏ cùng mảng trả về **chỉ số**: `&a[3] - &a[0] = 3`.",
        "**Dòng 9 – biểu thức 2 (`s ? *s : -1`):** Vì `s == nullptr` (đánh giá là `false`), toán tử ba ngôi không giải tham chiếu `*s` mà trả về **`-1`**.",
        "**Dòng 9 – biểu thức 3 (`*(r - 1) + *(r + 1)`):** `r - 1 = &a[2]` (`15`), `r + 1 = &a[4]` (`23`) → tổng `15 + 23 = 38`. Kết quả: **`3 -1 38`**, khớp đáp án **B**."
      ],
      trace: {
        title: "Kết quả tìm kiếm và đánh giá 3 biểu thức ở dòng 9",
        headers: ["Biểu thức", "Trạng thái con trỏ", "Quy đổi / Phép tính", "In ra"],
        rows: [
          ["`r = find(a, 5, 16)`", "`r = &a[3]` (`16`)", "Tìm thấy tại `i = 3`", "—"],
          ["`s = find(a, 5, 7)`", "`s = nullptr`", "Không tìm thấy", "—"],
          ["`r - a`", "`&a[3] - &a[0]`", "Chỉ số phần tử `= 3`", "**`3`**"],
          ["`s ? *s : -1`", "`s` là `nullptr` (`false`)", "Chọn nhánh sai `-1`", "**`-1`**"],
          ["`*(r - 1) + *(r + 1)`", "`&a[2]` và `&a[4]`", "`15 + 23 = 38`", "**`38`**"]
        ]
      },
      distractors: {
        A: "Nhầm `s ? *s : -1` trả về `0` (giá trị số của `nullptr`) và cộng nhầm `8 + 23 = 31` thay vì `15 + 23 = 38`.",
        C: "Nhầm `(r - a)` in ra **giá trị** `16` tại `r` thay vì **chỉ số** `3`.",
        D: "Đếm chỉ số mảng bắt đầu từ `1` (nên tưởng `16` là phần tử thứ `4`, ghi `r - a = 4`)."
      },
      note: "Toán tử ba ngôi `s ? *s : -1` sử dụng đánh giá lười (short-circuit): chỉ giải tham chiếu `*s` khi `s != nullptr`, nhờ vậy hoàn toàn an toàn không gây Segmentation Fault.",
      trap: "In ra giá trị `16` thay vì chỉ số `r - a = 3`, hoặc đếm chỉ số bắt đầu từ `1` ra `4`.",
      slideRef: "C4 – Con trỏ NULL & Số học con trỏ (tr. 23–24)"
    }
  },
  {
    id: "P1-Q38", part: 1, num: 38, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void make(int **out, int n) {
  *out = new int[n];
  for (int i = 0; i < n; i++) (*out)[i] = i * i;
}
int main() {
  int *a = nullptr;
  make(&a, 4);
  cout << *(a + 2) + a[1] << " " << *a + 3[a];
  delete[] a;
}`,
    options: { A: "5 3", B: "Lỗi chạy: a vẫn là nullptr", C: "6 9", D: "5 9" },
    answer: "D",
    explanation: {
      summary: "Truyền `&a` (kiểu `int**`) vào `make(int **out, int n)` cho phép hàm cấp phát mảng động trên heap và **ghi địa chỉ mảng mới trực tiếp vào biến `a` ở `main`**. Cần dấu ngoặc ở `(*out)[i]` vì toán tử `[]` ưu tiên cao hơn `*`.",
      steps: [
        "**Dòng 6–7:** Khởi tạo `a = nullptr` rồi gọi `make(&a, 4)` → trong `make`, `out = &a` nên `*out` chính là biến `a` ở `main`.",
        "**Dòng 2–3:** `*out = new int[4];` gán địa chỉ mảng 4 `int` cho `a`. Vòng `for` (`i = 0..3`) gán `(*out)[i] = i * i`, tức `a[0] = 0, a[1] = 1, a[2] = 4, a[3] = 9`.",
        "**Dòng 8 – biểu thức 1 (`*(a + 2) + a[1]`):** `a[2] + a[1] = 4 + 1 = 5`.",
        "**Dòng 8 – biểu thức 2 (`*a + 3[a]`):** `*a = a[0] = 0`, và theo tính giao hoán `3[a] = *(3 + a) = a[3] = 9` → `0 + 9 = 9`. Dòng 9 giải phóng `delete[] a;` hợp lệ. Kết quả in ra: **`5 9`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Giá trị mảng động a và các biểu thức ở dòng 8",
        headers: ["Bước / Biểu thức", "Nội dung chi tiết", "Giá trị"],
        rows: [
          ["Dòng 2–3 (`make`)", "`a = {0*0, 1*1, 2*2, 3*3}`", "`{0, 1, 4, 9}`"],
          ["`*(a + 2) + a[1]`", "`a[2] + a[1] = 4 + 1`", "**`5`**"],
          ["`*a + 3[a]`", "`a[0] + a[3] = 0 + 9`", "**`9`**"]
        ]
      },
      distractors: {
        A: "Tính nhầm `3[a]` bằng số `3` (hoặc nhầm `a[3] = 3`) nên ra `0 + 3 = 3`.",
        B: "Nhầm `make(&a, 4)` giống trường hợp truyền `int *out` theo giá trị (như câu 3) nên tưởng `a` ở `main` vẫn là `nullptr`.",
        C: "Tính nhầm `a[2]` hoặc `a[1]` (ví dụ `4 + 2 = 6`) ở biểu thức đầu."
      },
      note: "Nếu ở dòng 3 quên dấu ngoặc viết `*out[i]`, trình biên dịch sẽ hiểu thành `*(out[i])` — tức truy cập vùng nhớ ngoài biến `a` (lỗi nghiêm trọng)! Luôn viết `(*out)[i]` khi lập chỉ số từ con trỏ cấp 2.",
      trap: "Nhầm `3[a]` với số `3`, hoặc quên rằng truyền `&a` (kiểu `int**`) thực sự thay đổi được biến `a` ở `main`.",
      slideRef: "C4 – Con trỏ cấp 2 & new[] (tr. 27, 29)"
    }
  },
  {
    id: "P1-Q39", part: 1, num: 39, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `double d[3] = {1.5, 2.5, 3.5};
double *pd = d;
char *pc = (char*)d;
pd += 2;
pc += 2;
cout << *pd << " " << ((char*)pd - pc);`,
    options: { A: "3.5 0", B: "3.5 14", C: "3.5 2", D: "2.5 14" },
    answer: "B",
    explanation: {
      summary: "Cùng là câu lệnh `+= 2`, nhưng **số byte thực tế dịch chuyển phụ thuộc hoàn toàn vào kích thước kiểu dữ liệu mà con trỏ trỏ tới**: `p += n` luôn cộng **`n × sizeof(*p)`** byte vào địa chỉ.",
      steps: [
        "**Dòng 1–3:** Mảng `double d[3] = {1.5, 2.5, 3.5}` có `sizeof(double) = 8` byte/phần tử. Giả sử `d` bắt đầu tại địa chỉ `1000`: ban đầu cả `pd` (`double*`) và `pc` (`char*`) đều mang địa chỉ `1000`.",
        "**Dòng 4 (`pd += 2;`):** Vì `pd` là `double*` (`8` byte), `pd` tiến thêm `2 × 8 = 16` byte → địa chỉ `1016` (chính là `&d[2]`, chứa `3.5`).",
        "**Dòng 5 (`pc += 2;`):** Vì `pc` là `char*` (`1` byte), `pc` chỉ tiến thêm `2 × 1 = 2` byte → địa chỉ `1002`.",
        "**Dòng 6 (In kết quả):** `*pd = d[2] = 3.5`. Khoảng cách theo đơn vị `char*` (1 byte): `(char*)pd - pc = 1016 - 1002 = 14`. In ra **`3.5 14`**, khớp đáp án **B**."
      ],
      trace: {
        title: "So sánh địa chỉ của pd (double*) và pc (char*) (giả sử &d[0] = 1000)",
        headers: ["Dòng", "Câu lệnh", "Địa chỉ pd", "Địa chỉ pc", "Ghi chú"],
        rows: [
          ["2–3", "Khởi tạo `pd`, `pc`", "`1000` (`&d[0]`)", "`1000`", "Cùng bắt đầu tại `1000`"],
          ["4", "`pd += 2;` (`+2 × 8` B)", "`1016` (`&d[2]`)", "`1000`", "`*pd = 3.5`"],
          ["5", "`pc += 2;` (`+2 × 1` B)", "`1016`", "`1002`", "Chỉ dịch `2` byte"],
          ["6", "`(char*)pd - pc`", "`1016`", "`1002`", "`1016 - 1002 =` **`14`**"]
        ]
      },
      distractors: {
        A: "Nghĩ vì cả `pd` và `pc` đều bắt đầu tại `d` rồi cùng `+= 2` nên hai con trỏ phải trỏ cùng một chỗ (hiệu bằng `0`).",
        C: "Quên sự khác biệt kích thước giữa `double` (`8` B) và `char` (`1` B), đoán chênh lệch bằng `2`.",
        D: "Tính đúng chênh lệch byte `14`, nhưng lại đếm sai `d[2]` thành `2.5` (nhầm chỉ số `0, 1, 2` với `1, 2, 3`)."
      },
      note: "Nếu mảng là `int` (`4` byte) thay vì `double` (`8` byte), thì `pd += 2` dịch `8` byte, `pc += 2` dịch `2` byte, và `(char*)pd - pc` sẽ là `8 - 2 = 6`.",
      trap: "Nghĩ hai con trỏ cùng xuất phát từ `d` và cùng `+= 2` thì sẽ trỏ cùng một địa chỉ (hiệu `0`).",
      slideRef: "C4 – Số học con trỏ (tr. 24)"
    }
  },
  {
    id: "P1-Q40", part: 1, num: 40, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `char s1[] = "abc", s2[] = "xyz";
char *arr[] = {s1, s2};
char **pp = arr;
(*pp)[1] = 'Q';
*(*(pp + 1) + 2) = 'W';
pp[0] = s2;
cout << s1 << " " << s2 << " " << arr[0];`,
    options: { A: "Qbc xyW xyW", B: "aQc xyW aQc", C: "abc xyz xyz", D: "aQc xyW xyW" },
    answer: "D",
    explanation: {
      summary: "`arr` là **mảng 2 con trỏ `char*`** trỏ tới hai mảng ký tự `s1` và `s2` (có thể sửa được nội dung), còn `pp` là con trỏ cấp 2 trỏ tới `&arr[0]`. Lưu ý quan trọng: gán con trỏ `pp[0] = s2;` chỉ **đổi địa chỉ lưu trong `arr[0]`**, hoàn toàn **không** sao chép nội dung `s2` sang `s1`!",
      steps: [
        "**Dòng 1–3:** Khởi tạo hai mảng ký tự `s1 = \"abc\"`, `s2 = \"xyz\"`. Khởi tạo `arr[0] = s1`, `arr[1] = s2`, và `pp = &arr[0]`.",
        "**Dòng 4 (`(*pp)[1] = 'Q';`):** `*pp` chính là `arr[0]` (đang trỏ `s1`), nên `(*pp)[1]` là `s1[1]` → sửa `'b'` thành `'Q'`. Lúc này **`s1 = \"aQc\"`**.",
        "**Dòng 5 (`*(*(pp + 1) + 2) = 'W';`):** `pp + 1` là `&arr[1]`, `*(pp + 1)` là `arr[1]` (trỏ `s2`), cộng `2` trỏ tới `s2[2]` → sửa `'z'` thành `'W'`. Lúc này **`s2 = \"xyW\"`**.",
        "**Dòng 6 (`pp[0] = s2;`):** `pp[0]` chính là `arr[0]`. Gán `arr[0] = s2` đổi mũi tên `arr[0]` từ `s1` sang trỏ `s2` (mảng `s1` vẫn giữ nguyên `\"aQc\"`!).",
        "**Dòng 7 (In kết quả):** `s1 = \"aQc\"`, `s2 = \"xyW\"`, và `arr[0]` đang trỏ `s2` nên in `\"xyW\"` → **`aQc xyW xyW`**, khớp đáp án **D**."
      ],
      trace: {
        title: "Theo dõi nội dung s1, s2 và hướng trỏ của arr[0], arr[1]",
        headers: ["Dòng", "Câu lệnh", "s1", "s2", "arr[0] trỏ", "arr[1] trỏ"],
        rows: [
          ["1–3", "Khởi tạo", "`\"abc\"`", "`\"xyz\"`", "`s1`", "`s2`"],
          ["4", "`(*pp)[1] = 'Q';`", "`\"aQc\"`", "`\"xyz\"`", "`s1`", "`s2`"],
          ["5", "`*(*(pp + 1) + 2) = 'W';`", "`\"aQc\"`", "`\"xyW\"`", "`s1`", "`s2`"],
          ["6", "`pp[0] = s2;`", "`\"aQc\"`", "`\"xyW\"`", "**`s2`**", "`s2`"],
          ["7", "`cout << s1 << \" \" << s2 << \" \" << arr[0];`", "`aQc`", "`xyW`", "`xyW`", "—"]
        ]
      },
      distractors: {
        A: "Đếm nhầm chỉ số `[1]` trong `(*pp)[1] = 'Q'` thành ký tự đầu tiên `s1[0]` (`\"Qbc\"`) thay vì ký tự thứ hai `s1[1]` (`\"aQc\"`).",
        B: "Bỏ qua dòng 6 `pp[0] = s2;`, tưởng `arr[0]` vẫn trỏ tới `s1` (`\"aQc\"`).",
        C: "Cho rằng các phép ghi ở dòng 4–5 không tác động lên `s1` và `s2` nên giữ nguyên `\"abc\"` và `\"xyz\"`."
      },
      note: "Phân biệt hai khái niệm: `char s1[] = \"abc\";` tạo **mảng ký tự trên stack** (sửa từng ký tự như `s1[1] = 'Q'` hoàn toàn hợp lệ), khác với `const char *s1 = \"abc\";` trỏ tới **string literal chỉ đọc** (sửa sẽ gây UB/crash).",
      trap: "Tưởng `pp[0] = s2` sao chép nội dung xâu `s2` đè vào `s1` (ra `xyW xyW xyW`), hoặc quên `pp[0]` chính là `arr[0]` (ra `aQc xyW aQc`).",
      slideRef: "C4 – Con trỏ cấp 2 & Xâu (tr. 27, 31)"
    }
  }
]);

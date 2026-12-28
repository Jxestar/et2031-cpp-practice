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
      summary: "Quy tắc **căn lề bộ nhớ (struct alignment & padding)**: mỗi thành viên phải đặt tại offset chia hết cho `alignof` của nó (`char`: 1, `short`: 2, `int`: 4), và tổng kích thước struct phải làm tròn lên bội số của `alignof` lớn nhất trong struct. Chỉ cần đổi thứ tự khai báo thành viên là kích thước struct có thể giảm đáng kể!",
      steps: [
        "**Dòng 1 (`struct A`):** `a` (`char`, 1 byte) ở offset `0`; `b` (`int`, 4 byte, căn lề 4) cần offset chia hết cho 4 nên chèn **3 byte đệm** (`1..3`), đặt `b` ở `4..7`; `c` (`char`, 1 byte) ở offset `8`. Tổng mới là 9 byte, nhưng `alignof(A) = 4` nên chèn thêm **3 byte đệm cuối (tail padding)** (`9..11`) → `sizeof(A) = 12`.",
        "**Dòng 2 (`struct B`):** Gom 2 biến `char` đứng cạnh nhau: `a` ở `0`, `c` ở `1`, chèn **2 byte đệm** (`2..3`), đặt `b` (`int`) ở `4..7`. Tổng là 8 byte, đã chia hết cho 4 → `sizeof(B) = 8`.",
        "**Dòng 3 (`struct C`):** `a` ở `0`; `b` (`short`, căn lề 2) cần chèn **1 byte đệm** (`1`) rồi đặt ở `2..3`; `c` ở `4`; `d` (`int`, căn lề 4) cần chèn **3 byte đệm** (`5..7`) rồi đặt ở `8..11`. Tổng là 12 byte, đã chia hết cho 4 → `sizeof(C) = 12`.",
        "**Dòng 4 (In kết quả):** In 3 giá trị cách nhau bởi dấu cách → **`12 8 12`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Bố trí bộ nhớ (byte offset) của 3 struct A, B, C",
        headers: ["Struct", "Bố trí từng byte (offset)", "Tổng thô", "alignof tối đa", "sizeof()"],
        rows: [
          ["A", "`a`@0 | pad@1..3 | `b`@4..7 | `c`@8 | pad@9..11", "9 byte", "4 (`int`)", "**12**"],
          ["B", "`a`@0 | `c`@1 | pad@2..3 | `b`@4..7", "8 byte", "4 (`int`)", "**8**"],
          ["C", "`a`@0 | pad@1 | `b`@2..3 | `c`@4 | pad@5..7 | `d`@8..11", "12 byte", "4 (`int`)", "**12**"]
        ]
      },
      distractors: {
        A: "Nghĩ rằng cứ có cùng tập thành viên (`2 char + 1 int`) thì kích thước luôn bằng nhau là 12, quên rằng đổi thứ tự trong `B` giúp gộp 2 `char` vào cùng 1 khối 4 byte.",
        C: "Tính đúng `A = 12` và `B = 8`, nhưng trong `C` cộng dồn `1 + 2 + 1 + 4 = 8` mà bỏ qua padding trước `short b` (1 byte) và trước `int d` (3 byte).",
        D: "Cộng trực tiếp kích thước các thành viên (`1+4+1=6`, `1+1+4=6`, `1+2+1+4=8`) mà hoàn toàn bỏ qua quy tắc căn lề và byte đệm (padding)."
      },
      note: "Mẹo tối ưu bộ nhớ thực tế: sắp xếp các thành viên trong struct theo thứ tự kích thước **giảm dần** (hoặc tăng dần) như `int d; short b; char a; char c;` thì `struct C` sẽ giảm từ 12 xuống chỉ còn 8 byte!",
      trap: "Cộng trực tiếp kích thước các thành viên mà quên byte đệm ở giữa (internal padding) và byte đệm ở cuối (tail padding).",
      term: "Struct alignment & padding (Căn lề và đệm byte)",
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
      summary: "Mảng `char[N]` có yêu cầu căn lề bằng với kiểu phần tử của nó (`alignof(char) = 1`), còn `float` và `int` đều có kích thước 4 byte và căn lề 4 (`alignof = 4`). Do đó kích thước cuối cùng của `SV` phải chia hết cho 4.",
      steps: [
        "**Dòng 2 (`char ten[30]`):** Bắt đầu tại offset `0`, chiếm 30 byte (`0..29`).",
        "**Dòng 3 (`float gpa`):** Cần offset chia hết cho 4. Offset kế tiếp là `30` không chia hết cho 4 nên chèn **2 byte đệm** (`30..31`), đặt `gpa` tại `32..35`.",
        "**Dòng 4 (`int id`):** Offset kế tiếp là `36`, đã chia hết cho 4 nên không cần đệm, đặt `id` tại `36..39`.",
        "**Dòng 5 (`char lop[5]`):** Căn lề 1, đặt ngay tại `40..44` (5 byte). Tổng tạm thời là `45` byte.",
        "**Làm tròn cuối struct (tail padding):** `alignof(SV) = max(1, 4, 4, 1) = 4`. Số nhỏ nhất ≥ 45 chia hết cho 4 là `48` (chèn **3 byte đệm cuối** `45..47`) → `sizeof(SV) =` **`48`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Bảng offset từng thành viên của struct SV",
        headers: ["Thành viên", "Kiểu & kích thước", "Căn lề", "Offset thực tế", "Ghi chú padding"],
        rows: [
          ["`ten`", "`char[30]` (30 B)", "1", "`0 .. 29`", "Không cần đệm"],
          ["(đệm)", "— (2 B)", "—", "`30 .. 31`", "Đệm để `gpa` chia hết cho 4"],
          ["`gpa`", "`float` (4 B)", "4", "`32 .. 35`", "32 chia hết cho 4"],
          ["`id`", "`int` (4 B)", "4", "`36 .. 39`", "36 chia hết cho 4"],
          ["`lop`", "`char[5]` (5 B)", "1", "`40 .. 44`", "Căn lề 1"],
          ["(đệm cuối)", "— (3 B)", "—", "`45 .. 47`", "Làm tròn lên bội của 4 → **48 B**"]
        ]
      },
      distractors: {
        A: "Cộng thuần `30 + 4 + 4 + 5 = 43` mà quên cả 2 byte đệm trước `gpa` và 3 byte đệm cuối struct.",
        B: "Cộng thuần thành `43` rồi làm tròn lên bội của 4 thành `44`, quên mất 2 byte đệm nằm ngay giữa `ten[30]` và `gpa`.",
        D: "Tính đúng 2 byte đệm trước `gpa` (được `45` byte ở cuối `lop`), nhưng quên mất quy tắc **tail padding** làm tròn tổng kích thước lên bội của 4."
      },
      note: "Cần phân biệt: `alignof(char[30])` vẫn là `1` (không phải 30!), nên `char lop[5]` đặt ngay sau `id` ở offset `40` mà không bị đệm trước nó.",
      trap: "Tính xong đệm giữa (ra 45) rồi dừng lại mà quên bước làm tròn lên bội của `alignof` lớn nhất ở cuối struct.",
      term: "Tail padding (Đệm cuối struct)",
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
      summary: "Khác với `struct` (cộng dồn từng thành viên), các thành viên của **`union` (hợp)** dùng chung một vùng nhớ nên `sizeof(union)` = kích thước của thành viên **lớn nhất**, làm tròn lên bội của `alignof` **lớn nhất** trong union đó. Khi đặt union vào trong struct, union vẫn giữ nguyên `alignof` của nó.",
      steps: [
        "**Dòng 1 (`union U`):** Các thành viên có kích thước `7` (`char[7]`, căn 1), `2` (`short`, căn 2), `4` (`int`, căn 4). Kích thước lớn nhất là `7`, `alignof(U) = max(1, 2, 4) = 4`. Làm tròn `7` lên bội của 4 → `sizeof(U) = 8`.",
        "**Dòng 2 (`union V`):** Các thành viên có kích thước `9` (`char[9]`, căn 1) và `8` (`double`, căn 8). Kích thước lớn nhất là `9`, `alignof(V) = max(1, 8) = 8`. Làm tròn `9` lên bội của 8 → `sizeof(V) = 16`.",
        "**Dòng 3 (`struct W`):** `x` (`char`, 1 byte) ở offset `0`. Thành viên kế tiếp là `U u` có kích thước `8` byte và **căn lề `alignof(U) = 4`** → phải chèn **3 byte đệm** (`1..3`), đặt `u` ở offset `4..11`. Tổng `12` byte, chia hết cho 4 → `sizeof(W) = 12`.",
        "**Dòng 4 (In kết quả):** In `sizeof(U)`, `sizeof(V)`, `sizeof(W)` → **`8 16 12`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "So sánh kích thước và căn lề của U, V, W",
        headers: ["Kiểu", "Thành viên lớn nhất / bố trí", "alignof", "Làm tròn", "sizeof()"],
        rows: [
          ["`union U`", "`char c[7]` (7 B), `short` (2 B), `int` (4 B) dùng chung", "4 (`int`)", "7 → bội 4", "**8**"],
          ["`union V`", "`char c[9]` (9 B), `double` (8 B) dùng chung", "8 (`double`)", "9 → bội 8", "**16**"],
          ["`struct W`", "`x`@0 | pad@1..3 | `u`@4..11 (8 B)", "4 (`U`)", "12 → bội 4", "**12**"]
        ]
      },
      distractors: {
        A: "Tính đúng `sizeof(U) = 8` và `sizeof(V) = 16`, nhưng khi tính `struct W` lại cộng `1 + 8 = 9` mà quên chèn 3 byte đệm vì `alignof(U) = 4`.",
        B: "Chỉ lấy đúng kích thước thành viên lớn nhất của union (`7` và `9`) mà quên làm tròn lên bội của `alignof`, rồi lấy `1 + 7 = 8` cho `W`.",
        D: "Nhầm `union` với `struct` nên cộng dồn kích thước các thành viên: `7+2+4=13`, `9+8=17`, `1+13=14`."
      },
      note: "Vì `alignof(U)` là `4` chứ không phải `8`, nên trong `W`, `u` bắt đầu ở offset `4` (chỉ đệm 3 byte), không phải offset `8`.",
      trap: "Cộng kích thước các thành viên của union như struct (ra 13, 17), hoặc quên làm tròn kích thước union lên bội của `alignof` lớn nhất.",
      term: "Union size & alignment (Kích thước và căn lề của union)",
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
      summary: "Trong `union`, `u.i` (4 byte) và `u.c[4]` (4 byte) chiếm **chung một vùng nhớ**. Trên kiến trúc **little-endian** (như x86/x64), **byte thấp nhất (LSB)** của số nguyên được lưu ở **địa chỉ thấp nhất** (`u.c[0]`), còn byte cao nhất (MSB) lưu ở địa chỉ cao nhất (`u.c[3]`).",
      steps: [
        "**Dòng 1:** Khai báo biến union `u` có `int i` và `char c[4]` chia sẻ cùng 4 byte bộ nhớ.",
        "**Dòng 2:** Gán `u.i = 0x41424344`. Tách thành 4 byte hex từ cao đến thấp: `0x41` (`'A'` = 65), `0x42` (`'B'` = 66), `0x43` (`'C'` = 67), `0x44` (`'D'` = 68). Vì máy là **little-endian**, thứ tự lưu trong bộ nhớ đảo ngược lại: `u.c[0] = 0x44`, `u.c[1] = 0x43`, `u.c[2] = 0x42`, `u.c[3] = 0x41`.",
        "**Dòng 3 (In kết quả):** `printf(\"%c%c\", u.c[0], u.c[3])` in liền 2 ký tự ASCII tương ứng với `0x44` (`'D'`) và `0x41` (`'A'`) → **`DA`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Bố trí 4 byte của 0x41424344 trên máy little-endian",
        headers: ["Phần tử mảng", "Địa chỉ tương đối", "Giá trị Hex", "Thập phân", "Ký tự ASCII"],
        rows: [
          ["`u.c[0]`", "`base + 0` (thấp nhất)", "`0x44` (LSB)", "68", "`'D'` ← in thứ 1"],
          ["`u.c[1]`", "`base + 1`", "`0x43`", "67", "`'C'`"],
          ["`u.c[2]`", "`base + 2`", "`0x42`", "66", "`'B'`"],
          ["`u.c[3]`", "`base + 3` (cao nhất)", "`0x41` (MSB)", "65", "`'A'` ← in thứ 2"]
        ]
      },
      distractors: {
        A: "Hiểu nhầm thứ tự big-endian (lưu từ trái sang phải) và đọc nhầm `u.c[0], u.c[1]` thay vì `u.c[0], u.c[3]`.",
        C: "Đây là kết quả trên máy **big-endian** (lưu `0x41` ở `c[0]` và `0x44` ở `c[3]`), ngược với giả thiết little-endian của đề bài.",
        D: "Xác định đúng little-endian (`c[0] = 'D'`, `c[1] = 'C'`) nhưng đọc nhầm chỉ số thứ hai là `u.c[1]` thay vì `u.c[3]`."
      },
      note: "Mẹo nhớ ASCII nhanh trong thi ET2031: `'A' = 65 = 0x41`, `'a' = 97 = 0x61`, `'0' = 48 = 0x30`. Còn **Little-endian** = **Little** (byte nhỏ/thấp) đứng ở **đầu** (địa chỉ nhỏ)!",
      trap: "Đọc số hex `0x41424344` từ trái sang phải rồi gán ngay `c[0] = 0x41` (đó là big-endian, không phải little-endian).",
      term: "Little-endian (Thứ tự byte nhỏ trước)",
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
      summary: "`union` **không ép kiểu giá trị** từ `float` sang `int`, mà diễn giải **trực tiếp 32 bit** biểu diễn số thực dấu phẩy động chuẩn **IEEE-754 (single precision)** của `1.0f` dưới dạng một số nguyên `int` (kỹ thuật **type punning** trong C).",
      steps: [
        "**Dòng 1–2:** Khai báo union `n` gồm `int i` (4 byte) và `float f` (4 byte) dùng chung 32 bit. Gán `n.i = 0` xóa toàn bộ 32 bit về 0.",
        "**Dòng 3 (`n.f = 1.0f`):** Ghi đè toàn bộ 32 bit bằng mã IEEE-754 của `1.0f`. Viết chuẩn hóa: `1.0 = (+1) × 1.0 × 2^0`, suy ra: bit dấu `S = 0`; số mũ thực `e = 0` → số mũ lệch (biased exponent) `E = 0 + 127 = 127 = 0111 1111₂`; phần định trị (mantissa/fraction) `M = 000...0₂` (23 bit 0).",
        "**Ghép 32 bit sang hệ 16:** `0 01111111 00000000000000000000000₂` chia thành từng nhóm 4 bit: `0011 1111 1000 0000 0000 0000 0000 0000₂` = `0x3F800000`.",
        "**Dòng 4 (In kết quả):** `printf(\"%X\", n.i)` in 32 bit đó theo hệ 16 chữ hoa → **`3F800000`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Cấu trúc 32 bit chuẩn IEEE-754 của 1.0f",
        headers: ["Trường", "Số bit", "Giá trị thập phân", "Chuỗi nhị phân", "Gộp thành Hex"],
        rows: [
          ["Dấu (`S`)", "1 bit (bit 31)", "`+` → `0`", "`0`", "Nhóm 1: `0011` = `3`"],
          ["Số mũ (`E`)", "8 bit (30..23)", "`0 + 127 = 127`", "`01111111`", "Nhóm 2: `1111` = `F`"],
          ["Định trị (`M`)", "23 bit (22..0)", "`0` (sau dấu phẩy của `1.0`)", "`0000...0` (23 bit 0)", "Nhóm 3..8: `1000`=`8`, rồi 5 số `0`"],
          ["**Tổng hợp**", "**32 bit**", "`+1.0 × 2^0`", "`0011 1111 1000 0000...`", "**`3F800000`**"]
        ]
      },
      distractors: {
        B: "Nghĩ rằng `n.i` và `n.f` nằm ở 2 vùng nhớ tách biệt như `struct`, nên gán `n.f = 1.0f` không làm thay đổi `n.i = 0`.",
        C: "Nhầm cơ chế của `union` với phép ép kiểu `int i = (int)1.0f;` cho ra số nguyên `1`.",
        D: "Nhớ nhầm số mũ lệch hoặc ghép sai ranh giới nhóm 4 bit (nhầm 1 bit dấu + 8 bit mũ thành thẳng `0x10000000`)."
      },
      note: "Công thức kiểm tra nhanh: `2.0f` có `E = 128` (`0x40000000`), `1.0f` có `E = 127` (`0x3F800000`), `-1.0f` đổi bit dấu thành 1 (`0xBF800000`).",
      trap: "Nghĩ `n.i = 1` vì tưởng union tự động chuyển đổi giá trị `float` sang `int` như phép ép kiểu.",
      term: "IEEE-754 single precision & Type punning",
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
      summary: "Trong C/C++, bạn **không thể gán trực tiếp** hai mảng trần (`int b[3] = a;` sẽ lỗi), nhưng khi mảng cố định được **bọc bên trong một `struct`**, phép sao chép/gán struct (`S y = x;`) sẽ tự động **sao chép từng phần tử** (copy toàn bộ vùng nhớ của mảng) sang một bản sao độc lập.",
      steps: [
        "**Dòng 1–2:** Định nghĩa `struct S` chứa mảng cố định `int a[3]`, khởi tạo `x.a = {1, 2, 3}`.",
        "**Dòng 3 (`S y = x;`):** Hợp lệ 100%! Trình biên dịch sao chép toàn bộ 12 byte của `x` sang vùng nhớ riêng của `y`, nên `y.a = {1, 2, 3}` độc lập hoàn toàn với `x.a`.",
        "**Dòng 4 (`y.a[0] = 9;`):** Chỉ thay đổi phần tử đầu tiên của `y.a` thành `9`; `x.a[0]` vẫn giữ nguyên giá trị `1`.",
        "**Dòng 5 (In kết quả):** `cout << x.a[0] << y.a[0]` in liền `1` và `9` (không có dấu cách) → **`19`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Trạng thái 2 vùng nhớ độc lập x.a và y.a",
        headers: ["Dòng", "Lệnh thực thi", "`x.a`", "`y.a`"],
        rows: [
          ["2", "`S x = {{1, 2, 3}};`", "`{1, 2, 3}`", "Chưa tồn tại"],
          ["3", "`S y = x;`", "`{1, 2, 3}`", "`{1, 2, 3}` (bản sao riêng)"],
          ["4", "`y.a[0] = 9;`", "`{1, 2, 3}` (không đổi)", "`{9, 2, 3}`"],
          ["5", "`cout << x.a[0] << y.a[0];`", "Đọc `1`", "Đọc `9` → in **`19`**"]
        ]
      },
      distractors: {
        B: "Nghĩ rằng `y.a[0] = 9` không có tác dụng (hoặc in `x.a[0]` hai lần) nên ra `11`.",
        C: "Áp dụng cứng nhắc quy tắc \"không gán được mảng\" cho cả mảng nằm trong struct. Thực tế đây chính là cách `std::array` trong C++ hoạt động!",
        D: "Nhầm mảng cố định `int a[3]` với con trỏ `int *a`: tưởng `y` và `x` dùng chung một mảng (shallow copy) nên sửa `y.a[0]` cũng làm đổi `x.a[0]` thành `9`."
      },
      note: "Phân biệt thật kỹ: `struct S { int a[3]; };` sao chép **sâu** toàn bộ 3 số nguyên; còn `struct S { int *a; };` chỉ sao chép **nông** địa chỉ con trỏ (xem câu P5-Q21).",
      trap: "Tưởng gán struct chứa mảng bị lỗi biên dịch, hoặc nhầm mảng tĩnh trong struct với con trỏ dùng chung bộ nhớ.",
      term: "Memberwise copy (Sao chép từng thành viên struct)",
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
      summary: "Struct trong C++ tuân theo đúng 3 cơ chế truyền tham số: **truyền tham trị (`P p`)** tạo bản sao nên không đổi biến gốc; **truyền con trỏ (`P *p`)** và **truyền tham chiếu (`P &p`)** đều tác động trực tiếp lên biến gốc `a`.",
      steps: [
        "**Dòng 6:** Khởi tạo biến struct `a` với `a.x = 1`.",
        "**Dòng 7 (`f1(a); cout << a.x;`):** Hàm `f1(P p)` nhận **bản sao** của `a`. Lệnh `p.x = 10` ở dòng 2 chỉ sửa bản sao `p`, sau đó `p` bị hủy khi thoát hàm. Do đó `a.x` vẫn là `1` → in ra **`1`**.",
        "**Dòng 8 (`f2(&a);`):** Hàm `f2(P *p)` nhận địa chỉ `&a`. Lệnh `p->x = 20` ở dòng 3 ghi trực tiếp vào `a.x` → `a.x = 20`.",
        "**Dòng 8 (`f3(a); cout << a.x;`):** Hàm `f3(P &p)` nhận **tham chiếu** tới chính `a`. Lệnh `p.x += 5` ở dòng 4 cộng thêm 5 vào `a.x` → `a.x = 25` → in liền **`25`**. Ghép với lần in trước thu được **`125`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến giá trị a.x qua từng lời gọi hàm",
        headers: ["Dòng", "Lời gọi / Lệnh", "Cơ chế truyền", "`a.x` sau lệnh", "Màn hình"],
        rows: [
          ["6", "`P a = {1};`", "—", "`1`", "—"],
          ["7", "`f1(a)`", "Tham trị (bản sao `p`)", "`1` (không đổi)", "—"],
          ["7", "`cout << a.x;`", "—", "`1`", "`1`"],
          ["8", "`f2(&a)`", "Con trỏ (`p = &a`)", "`20`", "`1`"],
          ["8", "`f3(a)`", "Tham chiếu (`p` là bí danh `a`)", "`25`", "`1`"],
          ["8", "`cout << a.x;`", "—", "`25`", "**`125`**"]
        ]
      },
      distractors: {
        A: "Nghĩ `f1` sửa được `a.x = 10`, rồi bỏ qua `f2` hoặc tính nhầm `10 + 5 = 15` → ghép thành `1015`.",
        B: "Tính đúng `f1` (không đổi `1`) và `f2` (`a.x = 20`), nhưng quên mất `f3(P &p)` là tham chiếu có sửa biến gốc (cộng thêm 5).",
        D: "Nhầm struct với mảng/Java object (tưởng truyền struct luôn là tham chiếu) nên nghĩ `f1(a)` cũng đổi `a.x` thành `10`, ghép với `25` thành `1025`."
      },
      note: "Trong thực tế, khi truyền struct lớn mà **không muốn sửa**, nên dùng tham chiếu hằng `void print(const P &p)` để vừa tránh tốn chi phí sao chép vừa bảo vệ dữ liệu gốc.",
      trap: "Tưởng struct truyền vào hàm mặc định thay đổi biến gốc (giống mảng hay object trong Java/Python), trong khi C/C++ mặc định luôn truyền tham trị (copy).",
      term: "Pass by value / pointer / reference (Truyền tham trị / con trỏ / tham chiếu)",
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
      summary: "Toán tử truy cập thành viên `->` và `.` có **độ ưu tiên cao hơn** toán tử tăng tiền tố `++`. Do đó `++p->v` được nhóm là `++(p->v)` (tăng giá trị trường `v` của nút mà `p` trỏ tới), hoàn toàn **không phải** `(++p)->v` (dịch con trỏ `p`).",
      steps: [
        "**Dòng 1–3:** Tạo danh sách liên kết 3 nút: `a(v=1) -> b(v=2) -> c(v=3) -> nullptr`, và cho con trỏ `p` trỏ tới `a` (`p = &a`).",
        "**Dòng 4 – Biểu thức 1 (`p->next->v`):** `p` là `&a`, `p->next` là `&b`, nên `p->next->v` là `b.v = 2`.",
        "**Dòng 4 – Biểu thức 2 (`++p->v`):** Nhóm thành `++(p->v)` tức `++(a.v)`. Tăng `a.v` từ `1` lên `2` rồi trả về giá trị mới `2`. Lưu ý `p` **vẫn trỏ tới `a`**.",
        "**Dòng 4 – Biểu thức 3 (`(*p).next->next->v`):** `(*p)` là `a`, `(*p).next` là `&b`, `->next` là `&c`, `->v` là `c.v = 3`.",
        "**Kết quả in ra:** Ghép 3 giá trị có dấu cách → **`2 2 3`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Đánh giá từng biểu thức ở dòng 4 (p luôn trỏ tới &a)",
        headers: ["Biểu thức", "Cách nhóm theo độ ưu tiên", "Đích truy cập", "Giá trị in", "Thay đổi bộ nhớ"],
        rows: [
          ["`p->next->v`", "`(p->next)->v`", "`b.v`", "`2`", "Không đổi"],
          ["`++p->v`", "`++(p->v)`", "`a.v`", "`2`", "`a.v`: `1` → `2` (`p` giữ nguyên)"],
          ["`(*p).next->next->v`", "`(((*p).next)->next)->v`", "`c.v`", "`3`", "Không đổi"]
        ]
      },
      distractors: {
        A: "Nhầm `p->next->v` đi thẳng tới cuối danh sách (`c.v = 3`) thay vì mới đi 1 bước tới `b.v = 2`.",
        C: "Nghĩ `++p->v` tác động lên `b.v` (vừa in `2`, tăng lên `3`) thay vì lên `a.v` (`1` tăng lên `2`).",
        D: "Nhầm `(*p).next->next->v` chỉ tới nút `b` (`2`) hoặc nghĩ `++p` đã dịch con trỏ `p` làm lệch nút."
      },
      note: "Trong C++17 trở đi, toán tử `<<` được đảm bảo đánh giá nghiêm ngặt từ trái sang phải. Ở bài này dù đánh giá theo thứ tự nào thì 3 biểu thức cũng truy cập 3 nút khác nhau (`b.v`, `a.v`, `c.v`) nên kết quả luôn duy nhất là `2 2 3`.",
      trap: "Nhầm độ ưu tiên giữa `++` và `->`, tưởng `++p->v` là dịch con trỏ `(++p)->v` (sẽ gây lỗi bộ nhớ vì `a, b, c` không nằm liền kề như mảng).",
      term: "Operator precedence (`->` vs `++`)",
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
      summary: "Thao tác **xóa (gỡ) một nút khỏi danh sách liên kết đơn (singly linked list)** bằng cách nối tắt con trỏ `next` của nút đứng trước (`a.next`) trỏ thẳng sang nút đứng sau (`b.next`, tức `&c`), bỏ qua nút `b`.",
      steps: [
        "**Dòng 1–2:** Khởi tạo chuỗi liên kết `a(1) -> b(2) -> c(3) -> nullptr`.",
        "**Dòng 3–4 (Vòng `for` 1):** Điều kiện `p` tương đương `p != nullptr`. Con trỏ `p` đi qua lần lượt `&a`, `&b`, `&c` rồi thành `nullptr` và dừng. Tổng `s = 1 + 2 + 3 = 6`.",
        "**Dòng 5 (`a.next = b.next;`):** Vì `b.next` đang giữ `&c`, lệnh này gán `a.next = &c`. Danh sách mới là `a(1) -> c(3) -> nullptr` (nút `b` vẫn tồn tại trong bộ nhớ nhưng không còn nằm trên chuỗi đi từ `a`).",
        "**Dòng 6–7 (Vòng `for` 2):** Con trỏ `p` đi qua `&a` (`+1`), nhảy thẳng sang `&c` (`+3`), rồi `c.next` là `nullptr` nên dừng. Tổng `t = 1 + 3 = 4`.",
        "**Dòng 8 (In kết quả):** In `s` và `t` cách nhau bởi dấu cách → **`6 4`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Quá trình duyệt danh sách liên kết trước và sau dòng 5",
        headers: ["Vòng lặp", "Chuỗi liên kết từ `a`", "Các nút `p` đi qua", "Cộng dồn", "Kết quả"],
        rows: [
          ["Vòng 1 (dòng 4)", "`a(1) → b(2) → c(3) → null`", "`a` → `b` → `c` → `null`", "`0 + 1 + 2 + 3`", "`s = 6`"],
          ["Dòng 5", "`a.next = b.next` (`&c`)", "Nối tắt bỏ qua `b(2)`", "—", "Chuỗi còn 2 nút"],
          ["Vòng 2 (dòng 7)", "`a(1) → c(3) → null`", "`a` → `c` → `null`", "`0 + 1 + 3`", "`t = 4`"]
        ]
      },
      distractors: {
        A: "Nhầm lệnh `a.next = b.next` là bỏ nút `a` (còn `b + c = 2 + 3 = 5`) thay vì bỏ nút `b`.",
        C: "Nghĩ vì `b` không bị `delete` nên vòng lặp thứ 2 vẫn duyệt qua `b`, hoặc nhầm `a.next = b.next` không làm đổi đường đi.",
        D: "Hiểu sai điều kiện `for (...; p; ...)` ở vòng 1 (nghĩ dừng trước nút cuối nên chỉ tính `1 + 2 = 3`). Thực ra `p` và `p != nullptr` hoàn toàn tương đương."
      },
      note: "Nếu các nút được cấp phát động bằng `new`, trước khi viết `a.next = b->next` cần lưu tạm con trỏ tới `b` để `delete` tránh rò rỉ bộ nhớ (memory leak). Ở bài này `a, b, c` là biến stack nên không cần `delete`.",
      trap: "Nhầm nút bị bỏ qua là nút `a` hoặc `c`; thực tế gán `prev->next = curr->next` luôn bỏ qua nút `curr` (`b`).",
      term: "Singly linked list deletion (Gỡ nút danh sách liên kết đơn)",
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
      summary: "Khi dùng **khởi tạo tổng hợp (aggregate initialization)** với danh sách ngoặc nhọn `{...}` nhưng cung cấp **ít giá trị hơn** số thành viên, C/C++ đảm bảo mọi thành viên còn lại đều được **khởi tạo về 0 (zero-initialized)** — không bao giờ chứa rác!",
      steps: [
        "**Dòng 1:** Định nghĩa `struct T` gồm `int a`, `double b`, và mảng ký tự `char c[4]`.",
        "**Dòng 2 (`T t = {5};`):** Chỉ có 1 giá trị trong ngoặc nhọn nên `t.a = 5`; các thành viên chưa được liệt kê tự động gán về 0: `t.b = 0.0` và `t.c = {'\\0', '\\0', '\\0', '\\0'}`.",
        "**Dòng 3 (In kết quả):** `t.a` in `5`; `t.b` (`0.0`) mặc định `cout` in gọn là `0`; `strlen(t.c)` gặp ký tự kết thúc chuỗi `'\\0'` ngay tại `t.c[0]` nên trả về độ dài `0` → kết quả **`5 0 0`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Giá trị từng thành viên của t sau lệnh T t = {5};",
        headers: ["Thành viên", "Kiểu", "Giá trị được khởi tạo", "Biểu thức in ra"],
        rows: [
          ["`t.a`", "`int`", "`5` (khởi tạo tường minh)", "`t.a` → `5`"],
          ["`t.b`", "`double`", "`0.0` (tự động về 0)", "`t.b` → `0`"],
          ["`t.c`", "`char[4]`", "`{'\\0', '\\0', '\\0', '\\0'}` (tự động về 0)", "`strlen(t.c)` → `0`"]
        ]
      },
      distractors: {
        A: "Nhầm lẫn `strlen(t.c)` (độ dài chuỗi đến ký tự `'\\0'` đầu tiên = `0`) với `sizeof(t.c)` (kích thước bộ nhớ mảng = `4`).",
        B: "Tưởng rằng các thành viên không ghi giá trị sẽ nhận rác như khi khai báo không khởi tạo `T t;` (không có `= {...}`).",
        D: "Nghĩ giá trị `5` được sao chép sang cả `t.b = 5` (thực tế `{5}` chỉ gán cho thành viên đầu tiên, mọi phần còn lại đều là `0`)."
      },
      note: "Nếu viết `T t;` (không có `{}`) cho biến cục bộ trong hàm thì các thành viên MỚI chứa giá trị rác. Chỉ cần viết `T t = {};` (hoặc `T t = {0};` trong C) là toàn bộ struct sạch về 0!",
      trap: "Nhầm giữa `strlen(t.c)` (= 0) và `sizeof(t.c)` (= 4), hoặc tưởng thành viên thiếu giá trị trong `{...}` bị rác.",
      term: "Aggregate initialization (Khởi tạo tổng hợp)",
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
      summary: "Bài toán **struct lồng nhau (nested struct)** kết hợp phép **chia nguyên (integer division)**: vì `Pt` lưu tọa độ kiểu `int`, biểu thức `(0 + 5) / 2` cắt bỏ phần thập phân thành `2` chứ không ra `2.5`.",
      steps: [
        "**Dòng 1–3:** Khởi tạo `Rect r` gồm 2 điểm `Pt`: góc trên trái `r.tl = {0, 10}` (`tl.x = 0, tl.y = 10`) và góc dưới phải `r.br = {5, 0}` (`br.x = 5, br.y = 0`).",
        "**Dòng 4 (Tính diện tích):** `area = (r.br.x - r.tl.x) * (r.tl.y - r.br.y) = (5 - 0) * (10 - 0) = 5 * 10 = 50`.",
        "**Dòng 5 (Tính tâm `c`):** `c.x = (0 + 5) / 2 = 5 / 2 = 2` (chia hai số `int` lấy phần nguyên); `c.y = (10 + 0) / 2 = 10 / 2 = 5`.",
        "**Dòng 6 (In kết quả):** In `area`, `c.x`, `c.y` cách nhau bởi dấu cách → **`50 2 5`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Theo dõi giá trị các biến trong hình chữ nhật Rect",
        headers: ["Biến / Trường", "Biểu thức tính", "Phép tính cụ thể", "Giá trị lưu"],
        rows: [
          ["`r.tl`", "`{0, 10}`", "`x = 0, y = 10`", "`(0, 10)`"],
          ["`r.br`", "`{5, 0}`", "`x = 5, y = 0`", "`(5, 0)`"],
          ["`area`", "`(r.br.x - r.tl.x) * (r.tl.y - r.br.y)`", "`(5 - 0) * (10 - 0)`", "`50`"],
          ["`c.x`", "`(r.tl.x + r.br.x) / 2`", "`5 / 2` (chia `int`)", "`2`"],
          ["`c.y`", "`(r.tl.y + r.br.y) / 2`", "`10 / 2`", "`5`"]
        ]
      },
      distractors: {
        A: "Tính toán theo số học thông thường ra `5 / 2 = 2.5`, quên rằng cả tử (`int`), mẫu (`int`) và kiểu của `c.x` (`int`) đều là số nguyên.",
        B: "Đảo ngược thứ tự tọa độ `c.x` và `c.y` (in `5 2` thay vì `2 5`).",
        D: "Tính nhầm chiều cao bằng `r.br.y - r.tl.y = 0 - 10 = -10` trong khi code dòng 4 viết rõ `r.tl.y - r.br.y = 10 - 0 = +10`."
      },
      note: "Nếu muốn tâm chính xác `(2.5, 5.0)`, cần đổi kiểu trường `x, y` của `Pt` sang `double` và viết `/ 2.0`.",
      trap: "Quên phép chia nguyên `5 / 2 == 2` khi làm việc với tọa độ kiểu `int`.",
      term: "Nested struct & Integer division",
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
      summary: "Thuật toán **sắp xếp nổi bọt (Bubble Sort)** sắp xếp mảng struct **giảm dần** theo `score` (`a[j].score < a[j + 1].score` mới đổi chỗ). Vì dùng dấu `<` chặt (không phải `<=`), thuật toán có tính **ổn định (stable)**: hai phần tử bằng điểm (`An` và `Chi` cùng 7 điểm) giữ nguyên thứ tự ban đầu (`An` đứng trước `Chi`).",
      steps: [
        "**Dòng 1–2:** Khởi tạo mảng 3 struct: `a = [(\"An\", 7), (\"Binh\", 9), (\"Chi\", 7)]`.",
        "**Dòng 3–5 – Lượt `i = 0`, `j = 0`:** So sánh `a[0].score (7) < a[1].score (9)` → **Đúng**, gọi `swap(a[0], a[1])` hoán đổi toàn bộ struct (cả `name` lẫn `score`) → mảng thành `[(\"Binh\", 9), (\"An\", 7), (\"Chi\", 7)]`.",
        "**Dòng 3–5 – Lượt `i = 0`, `j = 1`:** So sánh `a[1].score (7) < a[2].score (7)` → **Sai** (7 không nhỏ hơn 7) → không đổi chỗ.",
        "**Dòng 3–5 – Lượt `i = 1`, `j = 0`:** So sánh `a[0].score (9) < a[1].score (7)` → **Sai** → không đổi chỗ. Vòng lặp kết thúc.",
        "**Dòng 6 (In kết quả):** Duyệt lần lượt mảng và in `s.name` kèm dấu cách → **`Binh An Chi `**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Diễn biến thuật toán Bubble Sort trên mảng struct a",
        headers: ["`i`", "`j`", "So sánh `a[j].score < a[j+1].score`", "Đổi chỗ?", "Mảng `a` sau bước"],
        rows: [
          ["—", "—", "Khởi tạo", "—", "`An(7), Binh(9), Chi(7)`"],
          ["`0`", "`0`", "`7 < 9` → **Đúng**", "Có (`a[0] ↔ a[1]`)", "`Binh(9), An(7), Chi(7)`"],
          ["`0`", "`1`", "`7 < 7` → Sai", "Không", "`Binh(9), An(7), Chi(7)`"],
          ["`1`", "`0`", "`9 < 7` → Sai", "Không", "`Binh(9), An(7), Chi(7)`"]
        ]
      },
      distractors: {
        B: "Nhầm chiều sắp xếp thành tăng dần (tưởng `score` nhỏ đứng trước) thay vì giảm dần (`a[j].score < a[j+1].score` đẩy phần tử nhỏ về cuối).",
        C: "Vừa nhầm chiều thành tăng dần, vừa đảo thứ tự `An` và `Chi` (bằng điểm).",
        D: "Nhầm dấu `<` thành `<=` khiến `An(7)` và `Chi(7)` đổi chỗ cho nhau (mất tính ổn định) → ra `Binh Chi An `."
      },
      note: "`std::swap(a[j], a[j+1])` hoạt động mượt mà trên struct chứa mảng `char name[10]` vì struct hỗ trợ gán/sao chép nguyên khối.",
      trap: "Nhầm chiều sắp xếp tăng/giảm của điều kiện `a[j] < a[j+1]`, hoặc nhầm hai phần tử bằng khóa bị đổi chỗ.",
      term: "Stable Bubble Sort (Sắp xếp nổi bọt ổn định)",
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
      summary: "**Trường bit (bit-field)** cho phép chỉ định chính xác số bit cấp cho từng thành viên struct. Ba trường `5 + 4 + 7 = 16` bit cùng kiểu `unsigned short` (16 bit = 2 byte) được đóng gói vừa khít vào **đúng 2 byte**. Nếu gán giá trị vượt phạm vi không dấu `0 .. 2^k - 1`, giá trị sẽ bị cắt bit cao (tương đương phép lấy dư **`mod 2^k`**).",
      steps: [
        "**Dòng 1–5 (Kích thước `Date`):** Tổng số bit là `5 + 4 + 7 = 16` bit, vừa tròn 1 đơn vị `unsigned short` (2 byte) → `sizeof(x) = 2`.",
        "**Dòng 8 – `x.d = 31`:** `d` có `5` bit không dấu → miền giá trị `0 .. 2^5 - 1 = 0 .. 31`. Giá trị `31` nằm trong miền → `x.d = 31`.",
        "**Dòng 8 – `x.m = 13`:** `m` có `4` bit không dấu → miền giá trị `0 .. 2^4 - 1 = 0 .. 15`. Giá trị `13` nằm trong miền (máy tính không kiểm tra logic lịch tháng 1..12!) → `x.m = 13`.",
        "**Dòng 8 – `x.y = 130`:** `y` có `7` bit không dấu → miền giá trị `0 .. 2^7 - 1 = 0 .. 127`. Giá trị `130` vượt quá `127` nên bị tràn (modulo `2^7 = 128`): `130 % 128 = 2` (nhị phân `10000010₂` cắt lấy 7 bit thấp → `0000010₂ = 2`).",
        "**Dòng 9 (In kết quả):** In `x.d`, `x.m`, `x.y`, `sizeof(x)` → **`31 13 2 2`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Phân bổ 16 bit và kiểm tra tràn của từng bit-field",
        headers: ["Trường", "Số bit (`k`)", "Miền không dấu (`0..2^k-1`)", "Gán vào", "Giá trị lưu (`val mod 2^k`)"],
        rows: [
          ["`x.d`", "5 bit", "`0 .. 31`", "`31`", "`31` (vừa khít)"],
          ["`x.m`", "4 bit", "`0 .. 15`", "`13`", "`13` (hợp lệ theo bit)"],
          ["`x.y`", "7 bit", "`0 .. 127`", "`130`", "`130 % 128 = 2` (tràn 7 bit)"],
          ["**Tổng**", "**16 bit = 2 byte**", "—", "—", "`sizeof(x) = 2`"]
        ]
      },
      distractors: {
        A: "Lầm tưởng trường tháng `m` tự giới hạn ở 12 (lấy `13 % 12 = 1`), quên rằng 4 bit lưu được tới `15` chứ không có logic ngày tháng.",
        C: "Bỏ qua hoàn toàn ý nghĩa bit-field `: 5, : 4, : 7`, coi như 3 biến `unsigned short` thường (`3 × 2 = 6` byte) nên `y = 130` không bị tràn.",
        D: "Tính đúng giá trị tràn bit-field (`31 13 2`), nhưng tính `sizeof(x) = 3 × 2 = 6` byte vì quên rằng 3 bit-field cùng kiểu được gộp chung vào 1 `unsigned short`."
      },
      note: "Lưu ý không thể lấy địa chỉ (`&x.d`) của một bit-field vì con trỏ chỉ trỏ tới đơn vị nhỏ nhất là 1 byte, không trỏ tới từng bit riêng lẻ.",
      trap: "Quên lấy modulo `2^k` khi gán số vượt miền bit-field (`130` cho 7 bit), hoặc nhầm `4` bit chỉ lưu được đến 12 thay vì 15.",
      term: "Bit-field (Trường bit trong struct)",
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
      summary: "Khác biệt kinh điển giữa **ngôn ngữ C thuần** và **C++**: trong C, tên thẻ struct (`P`) nằm trong không gian tên thẻ (tag namespace) riêng biệt nên khi khai báo biến **bắt buộc phải viết kèm từ khóa `struct`** (`struct P`), trừ khi bạn đã đặt bí danh kiểu bằng `typedef`.",
      steps: [
        "**Dòng 1:** Định nghĩa thẻ cấu trúc `struct P` (trong C, tên kiểu đầy đủ là `struct P`, chưa có tên kiểu độc lập `P`).",
        "**Dòng 2:** Dùng `typedef` đặt tên kiểu mới là `Q` cho một struct ẩn danh → từ đây `Q` là một tên kiểu hợp lệ dùng trực tiếp không cần từ khóa `struct`.",
        "**Dòng 3 (`(1) struct P a;`):** Có đủ từ khóa `struct` trước thẻ `P` → **Hợp lệ** trong cả C và C++.",
        "**Dòng 4 (`(2) P b;`):** Thiếu từ khóa `struct` mà chưa `typedef` tên `P` → **LỖI BIÊN DỊCH** (`unknown type name 'P'`) trong ngôn ngữ C (chỉ hợp lệ ở C++) → khớp với đáp án **B**.",
        "**Dòng 5 (`(3) Q c;`):** `Q` đã được `typedef` ở dòng 2 → **Hợp lệ**."
      ],
      trace: {
        title: "Kiểm tra tính hợp lệ của từng khai báo trong ngôn ngữ C thuần",
        headers: ["Dòng", "Khai báo", "Hợp lệ trong C?", "Hợp lệ trong C++?", "Lý do"],
        rows: [
          ["3 — `(1)`", "`struct P a;`", "**Hợp lệ**", "Hợp lệ", "Dùng đúng tên đầy đủ `struct P`"],
          ["4 — `(2)`", "`P b;`", "**LỖI BIÊN DỊCH**", "Hợp lệ", "Trong C, `P` chỉ là struct tag, chưa là tên kiểu"],
          ["5 — `(3)`", "`Q c;`", "**Hợp lệ**", "Hợp lệ", "`Q` đã được định nghĩa làm bí danh kiểu bằng `typedef`"]
        ]
      },
      distractors: {
        A: "Nghĩ rằng viết `struct P a;` là thừa từ khóa `struct`, nhưng thực chất trong C đây lại là cách viết chuẩn duy nhất khi chưa `typedef`.",
        C: "Tưởng struct ẩn danh không đặt tên thẻ sau `struct` ở dòng 2 là sai, thực tế `typedef struct { ... } Q;` hoàn toàn chuẩn C.",
        D: "Đọc lướt bỏ qua chú thích **(Ngôn ngữ C)** ở đề bài và áp dụng quy tắc của C++ (nơi cả 3 dòng đều biên dịch được)."
      },
      note: "Để viết được `P b;` trong ngôn ngữ C, ta viết `typedef struct P { int x; } P;` — cách này vừa dùng được `P b;`, vừa dùng được `struct P *next;` bên trong chính struct đó (rất phổ biến trong danh sách liên kết C).",
      trap: "Quên đọc nhãn **(Ngôn ngữ C)** trên đề bài rồi chọn \"Không có dòng nào lỗi\" theo thói quen viết C++.",
      term: "Struct tag namespace vs typedef (C vs C++)",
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
      summary: "Trình biên dịch C/C++ tự sinh sẵn toán tử **gán (`=`)** cho `struct`, nhưng **KHÔNG tự sinh toán tử so sánh bằng (`==`)** (trước khi tự nạp chồng hoặc khai báo `= default` từ C++20). Do đó biểu thức `a == b` gây **lỗi biên dịch** ngay lập tức.",
      steps: [
        "**Dòng 1:** Định nghĩa `struct P` chỉ gồm 2 biến `int x, y`, không nạp chồng `operator==`.",
        "**Dòng 3:** Khởi tạo hai biến struct `a = {1, 2}` và `b = {1, 2}` → hợp lệ.",
        "**Dòng 4 (`if (a == b)`):** Trình biên dịch tìm `operator==(P, P)` nhưng không thấy định nghĩa nào → báo **lỗi biên dịch** (`no match for 'operator=='`) → khớp với đáp án **A**."
      ],
      trace: {
        title: "Các toán tử có sẵn vs không có sẵn trên struct thuần C++",
        headers: ["Phép toán", "Ví dụ", "Có sẵn mặc định?", "Ghi chú"],
        rows: [
          ["Gán", "`a = b;`", "**Có**", "Sao chép từng thành viên (memberwise copy)"],
          ["Lấy địa chỉ", "`&a`", "**Có**", "Trả về con trỏ `P*`"],
          ["So sánh bằng", "`a == b`", "**KHÔNG**", "Phải tự viết `operator==` (hoặc `bool operator==(const P&) const = default;` từ C++20)"],
          ["So sánh thứ tự", "`a < b`", "**KHÔNG**", "Phải tự nạp chồng `operator<`"]
        ]
      },
      distractors: {
        B: "Nhầm sang ngôn ngữ Java/C#, nơi `a == b` trên đối tượng biên dịch được và so sánh tham chiếu (địa chỉ). Trong C++, `a` và `b` là giá trị struct chứ không phải con trỏ.",
        C: "Tưởng chương trình biên dịch qua được rồi mới sập lúc chạy (runtime error); thực tế lỗi thiếu toán tử được phát hiện ngay ở bước biên dịch.",
        D: "Tưởng C++ tự so sánh từng trường `a.x == b.x && a.y == b.y` như `std::tuple` hay `std::pair`."
      },
      note: "Cũng **không nên** dùng `memcmp(&a, &b, sizeof(P)) == 0` để so sánh hai struct nói chung vì các byte đệm (padding) có thể chứa giá trị rác khác nhau dù mọi thành viên đều bằng nhau! Cách chuẩn là viết: `bool operator==(const P &o) const { return x == o.x && y == o.y; }`.",
      trap: "Thấy `a = b;` viết được nên mặc định nghĩ `a == b` cũng có sẵn như phép gán.",
      term: "Operator overloading (`operator==` on struct)",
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
      summary: "Chỉ các **biến thành viên không tĩnh (non-static data members)** mới chiếm bộ nhớ bên trong mỗi đối tượng struct. Biến **`static`** nằm riêng ở vùng dữ liệu tĩnh (dùng chung cho cả kiểu `S`), còn **hàm thành viên không ảo (`void f()`)** nằm ở vùng mã lệnh (code segment) nên cả hai đều **đóng góp 0 byte** vào `sizeof(S)`.",
      steps: [
        "**Dòng 2 (`int a`):** Biến thành viên thường → chiếm 4 byte tại offset `0..3`, căn lề `4`.",
        "**Dòng 3 (`static int cnt`):** Biến tĩnh dùng chung, không nằm trong từng đối tượng `S` → **0 byte** trong `sizeof(S)`.",
        "**Dòng 4 (`void f() {}`):** Hàm thành viên không phải hàm ảo (`virtual`), không cần con trỏ `vptr` → **0 byte** trong `sizeof(S)`.",
        "**Dòng 5 (`char c`):** Biến thành viên thường → chiếm 1 byte tại offset `4`.",
        "**Dòng 7 (`sizeof(S)`):** Tổng dữ liệu là `5` byte (`0..4`), làm tròn lên bội của `alignof(int) = 4` (chèn **3 byte đệm cuối** `5..7`) → **`8`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Thành phần nào được tính vào sizeof(S)?",
        headers: ["Dòng", "Khai báo", "Nằm trong đối tượng `S`?", "Chiếm bộ nhớ", "Offset"],
        rows: [
          ["2", "`int a;`", "**Có** (non-static data)", "4 byte", "`0 .. 3`"],
          ["3", "`static int cnt;`", "Không (vùng nhớ tĩnh chung)", "0 byte", "—"],
          ["4", "`void f() {}`", "Không (code segment)", "0 byte", "—"],
          ["5", "`char c;`", "**Có** (non-static data)", "1 byte", "`4`"],
          ["—", "(đệm cuối)", "Tail padding (bội của 4)", "3 byte", "`5 .. 7` → Tổng **8**"]
        ]
      },
      distractors: {
        A: "Tính nhầm cả `static int cnt` (4 byte) và/hoặc con trỏ hàm `f` (8 byte) vào kích thước struct.",
        C: "Loại đúng `static` và hàm `f()`, lấy `4 + 1 = 5` nhưng quên bước làm tròn lên bội của `4` (3 byte tail padding).",
        D: "Cộng tất cả `int a` (4) + `static int cnt` (4) + `void f()` (8) + `char c` (1) rồi căn lề lên 24."
      },
      note: "Nếu đổi `void f() {}` thành hàm ảo `virtual void f() {}`, đối tượng `S` sẽ có thêm con trỏ bảng ảo (`vptr`, 8 byte trên hệ 64-bit) làm `sizeof(S)` tăng lên `16` byte!",
      trap: "Cộng kích thước biến `static` hoặc hàm thành viên thường vào `sizeof(S)`, hoặc quên tail padding làm ra `5`.",
      term: "Static members & sizeof (Thành phần tĩnh và kích thước đối tượng)",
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
      summary: "Hàm có thể trả về trực tiếp một `struct` tạm thời (cho phép truy cập ngay thành viên bằng dấu `.`, như `make(3).y`), đồng thời thao tác qua con trỏ `p->x` sửa trực tiếp đối tượng `v` mà `p` trỏ tới.",
      steps: [
        "**Dòng 2 (`make(int a)`):** Trả về một `struct V` có `x = a` và `y = a * 2`.",
        "**Dòng 4:** `make(3)` tạo `{3, 6}` → `.y = 6`; `make(4)` tạo `{4, 8}` → `.x = 4`. Cộng lại: `6 + 4 = 10` → in **`10 `** (có 1 dấu cách ở cuối).",
        "**Dòng 5–6:** `v = make(2) = {2, 4}` (`v.x = 2, v.y = 4`); con trỏ `p` lưu địa chỉ `&v`.",
        "**Dòng 7 (`p->x += p->y;`):** Tương đương `v.x = v.x + v.y = 2 + 4 = 6`; còn `v.y` giữ nguyên `4`.",
        "**Dòng 8 (In kết quả):** `cout << v.x << v.y` in liền `6` và `4` → ghép với phần trước thành **`10 64`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Theo dõi giá trị trả về và biến v qua từng dòng",
        headers: ["Dòng", "Lệnh", "Giá trị trung gian", "`v.x`, `v.y`", "Màn hình"],
        rows: [
          ["4", "`make(3).y + make(4).x`", "`{3, 6}.y (=6) + {4, 8}.x (=4) = 10`", "—", "`10 `"],
          ["5", "`V v = make(2);`", "`{2, 4}`", "`2`, `4`", "`10 `"],
          ["6", "`V *p = &v;`", "`p` trỏ tới `v`", "`2`, `4`", "`10 `"],
          ["7", "`p->x += p->y;`", "`v.x = 2 + 4 = 6`", "`6`, `4`", "`10 `"],
          ["8", "`cout << v.x << v.y;`", "In liền `6` và `4`", "`6`, `4`", "**`10 64`**"]
        ]
      },
      distractors: {
        A: "Quên tác dụng của dòng 7 (`p->x += p->y;`) nên vẫn in giá trị ban đầu `v.x = 2, v.y = 4` (`24`).",
        B: "Đọc nhầm dòng 4 thành `make(3).x + make(4).x = 3 + 4 = 7` thay vì `make(3).y + make(4).x = 6 + 4 = 10`.",
        C: "Đọc nhầm `make(2)` là `{4, 2}` hoặc in nhầm thứ tự khiến phần sau ra `62` thay vì `64`."
      },
      note: "Với đối tượng struct (hoặc giá trị trả về tạm thời `make(3)`) ta dùng toán tử dấu chấm `.`; còn với con trỏ tới struct (`p`) ta dùng mũi tên `->` (viết tắt của `(*p).`).",
      trap: "Đọc nhầm `.y` thành `.x` ở dòng 4, hoặc tưởng `cout << v.x << v.y` tự chèn dấu cách.",
      term: "Struct return value & arrow operator (`->`)",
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
      summary: "Chỉ thị biên dịch **`#pragma pack(push, 1)`** lưu trạng thái căn lề hiện tại rồi đặt căn lề tối đa thành **1 byte** (tắt hoàn toàn padding). Sau đó **`#pragma pack(pop)`** khôi phục căn lề mặc định trước khi khai báo `struct Q`.",
      steps: [
        "**Dòng 1–2 (`struct P` với pack = 1):** Mọi thành viên căn lề `min(alignof, 1) = 1`, xếp sát nhau không có byte đệm: `a` (`0`), `b` (`1..4`), `c` (`5..12`) → `sizeof(P) = 1 + 4 + 8 = 13`.",
        "**Dòng 3 (`#pragma pack(pop)`):** Khôi phục quy tắc căn lề mặc định của trình biên dịch (`char`: 1, `int`: 4, `double`: 8).",
        "**Dòng 4 (`struct Q` mặc định):** `a` ở `0`; chèn **3 byte đệm** (`1..3`) để `b` (`int`, căn 4) đặt ở `4..7`; kế tiếp là offset `8`, **đã chia hết cho 8** nên `c` (`double`, căn 8) đặt ngay tại `8..15` mà không cần thêm đệm! Tổng `16` byte (chia hết cho 8) → `sizeof(Q) = 16`.",
        "**Dòng 5 (In kết quả):** In `sizeof(P)` và `sizeof(Q)` → **`13 16`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "So sánh bố trí bộ nhớ của P (pack 1) và Q (mặc định)",
        headers: ["Struct", "Chế độ pack", "Bố trí từng byte (offset)", "Padding", "sizeof()"],
        rows: [
          ["`P`", "`pack(1)`", "`a`@0 | `b`@1..4 | `c`@5..12", "0 byte", "**13**"],
          ["`Q`", "Mặc định", "`a`@0 | pad@1..3 | `b`@4..7 | `c`@8..15", "3 byte (chỉ giữa `a` và `b`)", "**16**"]
        ]
      },
      distractors: {
        A: "Bỏ qua tác dụng của `#pragma pack(push, 1)` nên tính cả `P` và `Q` đều bằng `16`.",
        B: "Quên tác dụng của `#pragma pack(pop)` ở dòng 3, tưởng chế độ pack 1 vẫn áp dụng cho cả `Q` nên ra `13 13`.",
        C: "Vừa tính sai `P` (16), vừa tính sai `Q` thành `24` (nhầm rằng sau `int b` ở `4..7` vẫn cần thêm đệm trước `double c`, dù `8` đã chia hết cho 8!)."
      },
      note: "`#pragma pack(1)` thường dùng khi đọc/ghi gói tin mạng (network packet) hoặc header tệp tin nhị phân (BMP, WAV) để khớp chính xác từng byte. Nhược điểm là truy cập dữ liệu không căn lề có thể chậm hơn trên CPU.",
      trap: "Quên `#pragma pack(pop)` chỉ áp dụng `pack(1)` cho `P`, hoặc nghĩ `struct Q` tốn 24 byte thay vì 16 byte vì không kiểm tra offset `8` đã chia hết cho 8.",
      term: "#pragma pack(push/pop) (Điều khiển căn lề biên dịch)",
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
      summary: "Macro **`offsetof(S, c)`** (trong `<cstddef>`) trả về khoảng cách tính theo **byte** từ đầu `struct S` đến thành viên `c`. Đặt `double b` (căn lề 8) ngay sau `char a` tạo tới 7 byte đệm giữa, rồi cuối struct lại thêm 4 byte đệm cuối!",
      steps: [
        "**Dòng 1 – `char a`:** Nằm tại offset `0` (1 byte).",
        "**Dòng 1 – `double b`:** Yêu cầu căn lề `8`. Offset kế tiếp là `1` nên phải chèn **7 byte đệm** (`1..7`), đặt `b` tại `8..15` (8 byte).",
        "**Dòng 1 – `int c`:** Yêu cầu căn lề `4`. Offset kế tiếp là `16`, đã chia hết cho 4 nên đặt `c` ngay tại `16..19` → **`offsetof(S, c) = 16`**.",
        "**Tính `sizeof(S)`:** Tổng hiện tại là `20` byte (`0..19`). Vì `alignof(S) = alignof(double) = 8`, cần làm tròn `20` lên bội của 8 (chèn **4 byte đệm cuối** `20..23`) → **`sizeof(S) = 24`**.",
        "**Dòng 2 (In kết quả):** In `offsetof(S, c)` và `sizeof(S)` → **`16 24`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Bố trí bộ nhớ chi tiết của struct S",
        headers: ["Thành viên", "Kích thước", "Căn lề", "Offset bắt đầu", "Khoảng byte chiếm"],
        rows: [
          ["`a` (`char`)", "1 byte", "1", "`0`", "`0`"],
          ["(đệm giữa)", "7 byte", "—", "`1`", "`1 .. 7`"],
          ["`b` (`double`)", "8 byte", "8", "`8`", "`8 .. 15`"],
          ["`c` (`int`)", "4 byte", "4", "**`16`** (`offsetof`)", "`16 .. 19`"],
          ["(đệm cuối)", "4 byte", "—", "`20`", "`20 .. 23` → Tổng **24**"]
        ]
      },
      distractors: {
        A: "Tính đúng `offsetof(S, c) = 16` và tổng tạm `20` byte, nhưng quên làm tròn `sizeof(S)` lên bội của `8` (`alignof(double)`) mà tưởng `20` chia hết cho `4` là đủ.",
        C: "Nhầm `alignof(double)` là 4 thay vì 8 (đặt `b` ở `4..11` → `c` ở `12`), rồi lại làm tròn lên `24`.",
        D: "Bỏ qua hoàn toàn padding: `a`@0, `b`@1..8, `c`@9..12 → ra `9 13`."
      },
      note: "So sánh với `struct Q { char a; int b; double c; };` ở câu P5-Q18: cùng 3 kiểu `char, int, double`, chỉ cần đặt `double` ở cuối (hoặc đầu) là tiết kiệm từ **24 byte xuống 16 byte** (giảm 33% RAM)!",
      trap: "Thấy `20` chia hết cho `4` (`sizeof(int)`) nên chọn `sizeof(S) = 20`, quên rằng `alignof(S)` phải là căn lề **lớn nhất** trong struct (`8` của `double`).",
      term: "offsetof macro & max alignment",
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
      summary: "Đây là mẫu thiết kế **tagged union (union có thẻ phân loại)** dùng **union ẩn danh (anonymous union)**: các thành viên `i` và `d` của union ẩn danh được truy cập trực tiếp qua `v.i`, `v.d` như thành viên của `Value`, nhưng vẫn dùng chung một vùng nhớ `8` byte có căn lề `8`.",
      steps: [
        "**Dòng 1–4 (Kích thước `Value`):** `type` (`int`, 4 byte) ở offset `0..3`. Union ẩn danh gồm `int i` (4 B) và `double d` (8 B) nên có kích thước `max(4, 8) = 8` byte và căn lề `8`. Do đó chèn **4 byte đệm** (`4..7`), đặt union tại `8..15` → `sizeof(v) = 16`.",
        "**Dòng 6–8:** Gán thẻ `v.type = 1` và lưu giá trị thực `v.d = 2.5` vào vùng nhớ của union.",
        "**Dòng 9 (Tính biểu thức & in):** `v.d * v.type` là `double * int` → `v.type` được nâng kiểu (promotion) sang `double` (`1.0`), cho `2.5 * 1.0 = 2.5`. In `sizeof(v)` và `2.5` → **`16 2.5`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Bố trí bộ nhớ của struct Value (tagged union)",
        headers: ["Thành viên", "Kích thước", "Căn lề", "Offset", "Giá trị khi chạy"],
        rows: [
          ["`type` (`int`)", "4 byte", "4", "`0 .. 3`", "`1`"],
          ["(đệm giữa)", "4 byte", "—", "`4 .. 7`", "Đệm để union căn lề 8"],
          ["`union { i; d; }`", "8 byte (dùng chung)", "8 (`double`)", "`8 .. 15`", "`d = 2.5` (đang hoạt động)"],
          ["**Tổng `Value`**", "**16 byte**", "**8**", "`0 .. 15`", "`v.d * v.type = 2.5`"]
        ]
      },
      distractors: {
        B: "Cộng riêng `int i` (4 B) và `double d` (8 B) như struct lồng nhau (`4 + 4 + 8 = 16`, hoặc thêm đệm ra `24`), quên rằng `i` và `d` dùng chung 8 byte trong `union`.",
        C: "Tính đúng kích thước union là `8` byte nhưng cộng thẳng `4 + 8 = 12` mà quên 4 byte đệm giữa `type` và union căn lề 8.",
        D: "Tính đúng `sizeof(v) = 16`, nhưng nhầm phép nhân `double * int` bị cắt về `int` (`2`) thay vì nâng lên `double` (`2.5`)."
      },
      note: "Tagged union là nền tảng của `std::variant` trong C++17: trường `type` giúp chương trình biết thời điểm hiện tại union đang chứa `i` (ví dụ `type == 0`) hay `d` (`type == 1`) để đọc đúng thành viên hợp lệ.",
      trap: "Quên 4 byte đệm giữa `int type` và union ẩn danh căn lề 8 (ra 12), hoặc tính `i` và `d` tách riêng (ra 24).",
      term: "Tagged union & Anonymous union (Union có thẻ & union ẩn danh)",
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
      summary: "Phép sao chép mặc định của struct thực hiện **sao chép nông (shallow copy)**: khi struct chứa con trỏ `char *name`, lệnh `S b = a;` chỉ sao chép **địa chỉ** chứ không cấp phát vùng nhớ chuỗi mới. Vì vậy `a.name` và `b.name` cùng trỏ về đúng mảng `buf`!",
      steps: [
        "**Dòng 1–2:** Định nghĩa `struct S` chứa con trỏ `char *name`; tạo mảng ký tự có thể chỉnh sửa `buf = {'A', 'n', '\\0'}`.",
        "**Dòng 3–4:** `a.name` lưu địa chỉ `&buf[0]`. Lệnh `S b = a;` sao chép giá trị con trỏ nên `b.name` **cũng bằng `&buf[0]`**.",
        "**Dòng 5 (`b.name[0] = 'B';`):** Ghi ký tự `'B'` vào `buf[0]`, làm chuỗi trong `buf` biến thành `\"Bn\"`.",
        "**Dòng 6 (In kết quả):** `cout << a.name` đọc chuỗi từ `&buf[0]` đến `'\\0'` → in ra **`Bn`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Trạng thái con trỏ và mảng buf sau từng dòng",
        headers: ["Dòng", "Lệnh", "`a.name` trỏ tới", "`b.name` trỏ tới", "Nội dung `buf`"],
        rows: [
          ["2", "`char buf[] = \"An\";`", "—", "—", "`{'A', 'n', '\\0'}`"],
          ["3", "`S a = {buf};`", "`&buf[0]`", "—", "`\"An\"`"],
          ["4", "`S b = a;`", "`&buf[0]`", "`&buf[0]` (cùng địa chỉ!)", "`\"An\"`"],
          ["5", "`b.name[0] = 'B';`", "`&buf[0]`", "`&buf[0]`", "`\"Bn\"`"],
          ["6", "`cout << a.name;`", "Đọc `\"Bn\"`", "—", "In **`Bn`**"]
        ]
      },
      distractors: {
        A: "Nghĩ rằng sửa `b.name[0]` là sửa hằng chuỗi `const char*` gây lỗi. Thực tế `buf` là mảng `char buf[]` trên stack nên hoàn toàn sửa được!",
        B: "Nghĩ `b.name[0] = 'B'` chỉ in ra 1 ký tự `'B'` (nhầm với `cout << a.name[0]`), quên rằng `a.name` là chuỗi C-string nên in tới `'\\0'` (`\"Bn\"`).",
        C: "Nhầm với trường hợp mảng cố định `char name[10]` (câu P5-Q6): tưởng `S b = a;` tạo bản sao chuỗi riêng nên `a.name` vẫn là `\"An\"`."
      },
      note: "So sánh đối lập với **P5-Q6**: `struct S { int a[3]; };` sao chép **toàn bộ phần tử** (độc lập), còn `struct S { char *name; };` chỉ sao chép **địa chỉ con trỏ** (dùng chung). Trong C++ hiện đại, dùng `std::string name;` sẽ tự động sao chép sâu an toàn!",
      trap: "Tưởng `S b = a;` tạo bản sao độc lập cho cả vùng dữ liệu mà con trỏ trỏ tới (nhầm shallow copy với deep copy).",
      term: "Shallow copy (Sao chép nông)",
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
      summary: "Một struct **không thể chứa trực tiếp** một biến hoặc mảng có kiểu chính nó vì kiểu đang định nghĩa chưa hoàn chỉnh (**incomplete type**) và sẽ tạo ra kích thước vô hạn (`sizeof(N1) = 4 + sizeof(N1)`). Ngược lại, **con trỏ tới chính nó** (`N2 *next`) luôn có kích thước cố định (4 hoặc 8 byte) nên hoàn toàn hợp lệ!",
      steps: [
        "**Dòng 1 — `(1) struct N1 { int v; N1 next; };`:** Tại thời điểm khai báo thành viên `next`, kiểu `N1` chưa hoàn tất (`incomplete type`) nên trình biên dịch không thể biết `sizeof(N1)` (đệ quy vô hạn) → **LỖI BIÊN DỊCH**.",
        "**Dòng 2 — `(2) struct N2 { int v; N2 *next; };`:** Thành viên `next` là **con trỏ** (`N2*`). Trình biên dịch luôn biết kích thước con trỏ (8 byte trên 64-bit) mà không cần biết `sizeof(N2)` → **HỢP LỆ** (cấu trúc tự trỏ — nền tảng danh sách liên kết và cây).",
        "**Dòng 3 — `(3) struct N3 { int v; N3 arr[2]; };`:** Mảng 2 đối tượng `N3` trực tiếp cũng đòi hỏi kích thước của `N3` (đệ quy vô hạn `sizeof(N3) = 4 + 2 * sizeof(N3)`) → **LỖI BIÊN DỊCH**.",
        "**Kết luận:** Chỉ có khai báo **`(2)`** hợp lệ, khớp với đáp án **A**."
      ],
      trace: {
        title: "Kiểm tra tính hợp lệ của 3 khai báo struct tự tham chiếu",
        headers: ["Dòng", "Thành viên tự tham chiếu", "Kiểu đầy đủ?", "Kích thước xác định?", "Kết luận"],
        rows: [
          ["1 — `(1)`", "`N1 next;` (trực tiếp)", "Chưa hoàn chỉnh", "Vô hạn (`4 + sizeof(N1)`)", "**Lỗi biên dịch**"],
          ["2 — `(2)`", "`N2 *next;` (con trỏ)", "Chỉ cần địa chỉ", "Cố định (8 B trên 64-bit)", "**Hợp lệ**"],
          ["3 — `(3)`", "`N3 arr[2];` (mảng trực tiếp)", "Chưa hoàn chỉnh", "Vô hạn (`4 + 2·sizeof(N3)`)", "**Lỗi biên dịch**"]
        ]
      },
      distractors: {
        B: "Nghĩ rằng tên struct đã xuất hiện ở đầu dòng nên có thể dùng tự do làm kiểu thành viên trực tiếp như trong Java/Python (nơi mọi biến đối tượng bản chất đều là tham chiếu/con trỏ).",
        C: "Nhầm cú pháp struct tự trỏ: tưởng viết `N1 next;` mới là chuẩn còn dấu `*` thừa.",
        D: "Nghĩ `(1)` chứa 1 phần tử thì được, chỉ mảng `(3)` mới sai — thực tế cả `(1)` và `(3)` đều gây đệ quy kích thước vô hạn."
      },
      note: "Chú ý: mảng con trỏ như `struct Node { int v; Node *children[2]; };` (cây nhị phân) thì lại **hoàn toàn hợp lệ**, vì mỗi phần tử của mảng là một con trỏ `Node*` có kích thước cố định!",
      trap: "Quen với Java/Python/C# (biến class bản chất là reference) nên tưởng `struct N1 { N1 next; };` hợp lệ trong C++.",
      term: "Self-referential struct & Incomplete type (Struct tự trỏ & kiểu chưa hoàn chỉnh)",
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
      summary: "Mỗi phần tử trong mảng `S arr[5]` có kích thước bằng `sizeof(S)` đã bao gồm **1 byte đệm cuối (tail padding)** để `short a` của phần tử kế tiếp luôn bắt đầu ở địa chỉ chẵn (chia hết cho 2). Ép kiểu sang `char*` rồi trừ hai con trỏ sẽ trả về **khoảng cách chính xác tính bằng byte**.",
      steps: [
        "**Dòng 1 (Tính `sizeof(S)`):** `a` (`short`, 2 byte, căn 2) tại offset `0..1`; `b` (`char`, 1 byte, căn 1) tại offset `2`. Tổng thô là `3` byte, nhưng `alignof(S) = 2` nên chèn **1 byte đệm cuối** tại offset `3` → `sizeof(S) = 4` byte.",
        "**Dòng 2 (Tính `sizeof(arr)`):** Mảng `arr` gồm 5 phần tử `S` xếp liền nhau → `sizeof(arr) = 5 × 4 = 20` byte.",
        "**Dòng 3 (Tính hiệu con trỏ byte):** Địa chỉ gốc `(char*)arr` ở byte `0`. Phần tử `arr[3]` bắt đầu ở byte `3 × sizeof(S) = 3 × 4 = 12`. Thành viên `.b` nằm ở offset `2` bên trong `arr[3]`, nên `&arr[3].b` ở byte `12 + 2 = 14`. Hiệu hai con trỏ `char*` là `14 - 0 = 14`.",
        "**In kết quả:** In `sizeof(arr)` và hiệu byte → **`20 14`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Bố trí bộ nhớ của mảng S arr[5] (mỗi phần tử 4 byte)",
        headers: ["Phần tử", "Khoảng byte trong `arr`", "Vị trí `a` (`short`)", "Vị trí `b` (`char`)", "Byte đệm cuối"],
        rows: [
          ["`arr[0]`", "`0 .. 3`", "`0 .. 1`", "`2`", "`3`"],
          ["`arr[1]`", "`4 .. 7`", "`4 .. 5`", "`6`", "`7`"],
          ["`arr[2]`", "`8 .. 11`", "`8 .. 9`", "`10`", "`11`"],
          ["`arr[3]`", "`12 .. 15`", "`12 .. 13`", "**`14`** (`&arr[3].b`)", "`15`"],
          ["`arr[4]`", "`16 .. 19`", "`16 .. 17`", "`18`", "`19` → Tổng **20 B**"]
        ]
      },
      distractors: {
        A: "Tính đúng `sizeof(arr) = 20` (mỗi phần tử 4 byte), nhưng khi tính vị trí `&arr[3].b` lại quên nhân với 4 (lấy `3 × 3 + 2 = 11`).",
        B: "Tính sai `sizeof(S) = 3` nên ra `sizeof(arr) = 15`, rồi lại tính vị trí `&arr[3].b` bằng `14` (không nhất quán).",
        C: "Quên hoàn toàn 1 byte tail padding: cho `sizeof(S) = 2 + 1 = 3` → `sizeof(arr) = 5 × 3 = 15`, và `&arr[3].b` cách đầu `3 × 3 + 2 = 11`."
      },
      note: "Công thức tổng quát cực hữu ích cho đề thi: `(char*)&arr[i].field - (char*)arr == i * sizeof(S) + offsetof(S, field)`. Chú ý phải ép sang `char*` trước khi trừ; nếu trừ trực tiếp 2 con trỏ kiểu `S*` thì kết quả là số phần tử (`3`) chứ không phải số byte!",
      trap: "Bỏ qua tail padding và tính `sizeof(S) = 3` thay vì `4`.",
      term: "Tail padding & Byte pointer arithmetic",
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
      summary: "Trong **khởi tạo chỉ định (designated initializer)** của chuẩn C99, khi bạn chỉ định tên thành viên `.y = 5`, con trỏ vị trí khởi tạo được đặt tại `y`; do đó giá trị không ghi tên đứng ngay sau nó (`7`) sẽ tự động gán cho **thành viên kế tiếp theo thứ tự khai báo (`z`)**. Mọi thành viên không được nhắc tới (`x`) nhận giá trị `0`.",
      steps: [
        "**Dòng 1:** Định nghĩa `struct P` gồm 3 thành viên theo thứ tự: `x`, `y`, `z`.",
        "**Dòng 2 (`struct P p = {.y = 5, 7};`):** Phần tử thứ nhất `.y = 5` khởi tạo `p.y = 5`. Phần tử thứ hai `7` không có tên trường nên gán tiếp cho thành viên liền sau `y` là `p.z = 7`. Thành viên `p.x` không được liệt kê nên tự động khởi tạo về `0`.",
        "**Dòng 3 (In kết quả):** In `p.x`, `p.y`, `p.z` cách nhau bởi dấu cách → **`0 5 7`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Ánh xạ danh sách khởi tạo C99 vào struct P",
        headers: ["Mục trong `{.y = 5, 7}`", "Quy tắc C99", "Thành viên nhận giá trị", "Giá trị cuối"],
        rows: [
          ["(không nhắc tới)", "Thành viên bỏ qua → tự động về `0`", "`p.x`", "`0`"],
          ["`.y = 5`", "Chỉ định đích danh `.y`", "`p.y`", "`5`"],
          ["`7`", "Đi liền sau `.y` → gán cho trường kế tiếp", "`p.z`", "`7`"]
        ]
      },
      distractors: {
        B: "Bỏ qua ký hiệu `.y =`, tưởng `5` và `7` được gán tuần tự từ đầu vào `p.x = 5, p.y = 7, p.z = 0`.",
        C: "Nghĩ rằng sau khi gán `.y = 5` thì giá trị `7` quay về lấp vào chỗ trống đầu tiên là `p.x = 7` (sai — nó luôn đi tiếp về phía sau tới `p.z`).",
        D: "Nghĩ giá trị `7` không ghi tên bị bỏ qua nên chỉ có `p.y = 5` còn lại đều `0`."
      },
      note: "Lưu ý khác biệt C99 vs C++20: C99 cho phép trộn `.y = 5, 7` (có tên + không tên) và viết không theo thứ tự (`.z = 1, .x = 2`); còn C++20 chỉ cho phép designated initializers **đúng thứ tự khai báo** và **không được trộn** với phần tử không ghi tên!",
      trap: "Nghĩ số `7` quay về lấp vào `p.x` (ra `7 5 0`) thay vì tiến tiếp sang thành viên liền sau `p.y` là `p.z`.",
      term: "C99 Designated Initializer (Khởi tạo chỉ định)",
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
      summary: "Khi `p` là con trỏ trỏ tới `struct S`, `p->a` và `(*p).a` đều truy cập vào mảng `s.a` (và trong biểu thức sẽ suy biến thành con trỏ `&s.a[0]`). Do đó `int *q = p->a;` cho phép dùng số học con trỏ để sửa trực tiếp từng phần tử bên trong `s.a`.",
      steps: [
        "**Dòng 1–3:** Khởi tạo `s.a = {1, 2, 3}` và đặt `p = &s`.",
        "**Dòng 4 (Tính tổng & in):**\n  - `p->a[1]` = `s.a[1]` = `2`.\n  - `*(p->a + 2)` = `s.a[2]` = `3`.\n  - `(*p).a[0]` = `s.a[0]` = `1`.\n  Tổng = `2 + 3 + 1 = 6` → in **`6 `**.",
        "**Dòng 5–6:** `int *q = p->a;` đặt `q = &s.a[0]`. Lệnh `q++` dịch con trỏ sang phần tử tiếp theo: `q = &s.a[1]`.",
        "**Dòng 7 (`*q *= 10;`):** Nhân giá trị tại `*q` (chính là `s.a[1]`) với `10` → `s.a[1] = 2 * 10 = 20`.",
        "**Dòng 8 (In kết quả):** `cout << s.a[1]` in `20` → toàn bộ kết quả là **`6 20`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Diễn biến mảng s.a và con trỏ q qua từng dòng",
        headers: ["Dòng", "Lệnh", "`q` trỏ tới", "Mảng `s.a`", "Màn hình"],
        rows: [
          ["2–3", "`S s = {{1,2,3}}; S *p = &s;`", "—", "`[1, 2, 3]`", "—"],
          ["4", "`p->a[1] + *(p->a+2) + (*p).a[0]`", "—", "`[1, 2, 3]`", "`6 ` (`2+3+1`)"],
          ["5", "`int *q = p->a;`", "`&s.a[0]` (`1`)", "`[1, 2, 3]`", "`6 `"],
          ["6", "`q++;`", "`&s.a[1]` (`2`)", "`[1, 2, 3]`", "`6 `"],
          ["7", "`*q *= 10;`", "`&s.a[1]` (`20`)", "`[1, 20, 3]`", "`6 `"],
          ["8", "`cout << s.a[1];`", "`&s.a[1]`", "`[1, 20, 3]`", "**`6 20`**"]
        ]
      },
      distractors: {
        B: "Nghĩ `int *q = p->a;` sao chép mảng riêng nên sửa `*q` không làm thay đổi `s.a[1]` (vẫn in `2`).",
        C: "Nhầm chỉ số mảng bắt đầu từ 1, tưởng `q++` đưa `q` tới `s.a[2]` (`3`) nên nhân thành `30` (hoặc in nhầm `s.a[2]`).",
        D: "Tính sai một trong ba số hạng ở dòng 4 (ví dụ nhầm `*(p->a + 2)` là `s.a[1] = 2` → `2 + 2 + 1 = 5`)."
      },
      note: "Nhớ đẳng thức vàng về mảng và con trỏ: `p->a[i]` ≡ `(*p).a[i]` ≡ `*(p->a + i)`.",
      trap: "Nhầm `*(p->a + 2)` thành `s.a[1]`, hoặc quên `q` trỏ trực tiếp vào vùng nhớ của `s.a`.",
      term: "Pointer to struct member array (Con trỏ tới mảng thành viên)",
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
      summary: "Trong chuẩn số thực dấu phẩy động **IEEE-754**, số 0 có **hai biểu diễn bit khác nhau**: `+0.0f` (`0x00000000`, bit dấu = `0`) và **`-0.0f`** (`0x80000000`, bit dấu = `1`). Tuy nhiên về mặt toán học, chuẩn IEEE-754 quy định phép so sánh **`-0.0f == +0.0f` luôn trả về ĐÚNG (`1`)**!",
      steps: [
        "**Dòng 1–2:** Khai báo union `x` gồm `float f` và `unsigned u` dùng chung 32 bit. Gán `x.f = -0.0f` đặt bit dấu (bit 31) bằng `1`, còn 8 bit mũ và 23 bit định trị đều bằng `0` → 32 bit là `1000 0000 ... 0000₂ = 0x80000000`.",
        "**Dòng 3 – Biểu thức 1 (`x.u >> 31`):** Vì `x.u` là số nguyên không dấu (`unsigned`) có giá trị `0x80000000`, dịch phải logic 31 bit sẽ đưa bit dấu (bit 31) về vị trí bit 0 → kết quả là **`1`**.",
        "**Dòng 3 – Biểu thức 2 (`x.f == 0.0f`):** Theo chuẩn IEEE-754, `-0.0f` và `+0.0f` được coi là bằng nhau về giá trị số học nên phép so sánh `==` trả về true, tức số nguyên **`1`** trong C.",
        "**In kết quả:** `printf(\"%u %d\", 1, 1)` in ra **`1 1`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "So sánh biểu diễn IEEE-754 của +0.0f và -0.0f",
        headers: ["Giá trị", "Bit 31 (Dấu)", "Bit 30..0 (Mũ + Định trị)", "Mã Hex 32-bit", "`x.u >> 31`", "`== 0.0f`"],
        rows: [
          ["`+0.0f`", "`0`", "31 bit `0`", "`0x00000000`", "`0`", "`1` (true)"],
          ["`-0.0f` (bài này)", "**`1`**", "31 bit `0`", "`0x80000000`", "**`1`**", "**`1`** (true)"]
        ]
      },
      distractors: {
        A: "Nghĩ `-0.0f` cũng giống số nguyên `-0 == 0` (chỉ có 1 mã bit `0x00000000` ở bù 2) nên bit dấu bằng `0`.",
        B: "Biết `-0.0f` có bit dấu bằng `1` (`0x80000000`), nhưng suy ra sai rằng vì khác bit nên `-0.0f == 0.0f` phải trả về `0` (false).",
        C: "Sai cả hai vế: tưởng bit dấu là `0` và phép so sánh lại trả về `0`."
      },
      note: "Dù `-0.0f == +0.0f` là đúng, chúng vẫn có hành vi khác nhau trong một số phép toán IEEE-754: ví dụ `1.0f / +0.0f` ra `+inf`, còn `1.0f / -0.0f` ra `-inf`!",
      trap: "Nghĩ `-0.0f` không bằng `0.0f` (chọn `1 0`) hoặc nghĩ `-0.0f` không có bit dấu riêng như số nguyên bù 2 (chọn `0 1`).",
      term: "IEEE-754 signed zero (`-0.0` vs `+0.0`)",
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
      summary: "Kỹ thuật bọc `struct` gồm 4 `unsigned char` bên trong `union` với `unsigned int` thường dùng trong lập trình nhúng để tách thanh ghi 32-bit thành từng byte. Trên máy **little-endian**, byte có trọng số thấp nhất (`0x78`) nằm ở trường đầu tiên (`lo`, offset 0), và byte kế tiếp (`0x56`) nằm ở `hi` (offset 1).",
      steps: [
        "**Dòng 1–4:** `r.all` (4 byte) và `r.bytes` (gồm 4 byte liên tiếp `lo, hi, b2, b3` tại offset `0, 1, 2, 3`) chia sẻ chung cùng một vùng nhớ 4 byte.",
        "**Dòng 5 (`r.all = 0x12345678;`):** Phân tách 4 byte từ thấp đến cao của số `0x12345678`:\n  - Byte 0 (offset 0, `lo`) = `0x78` (thấp nhất — LSB).\n  - Byte 1 (offset 1, `hi`) = `0x56`.\n  - Byte 2 (offset 2, `b2`) = `0x34`.\n  - Byte 3 (offset 3, `b3`) = `0x12` (cao nhất — MSB).",
        "**Dòng 6 (In kết quả):** `printf(\"%X %X\", r.bytes.lo, r.bytes.hi)` in 2 byte theo hệ 16 chữ hoa → **`78 56`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Ánh xạ 4 byte của r.all = 0x12345678 vào struct bytes (little-endian)",
        headers: ["Offset", "Trường trong `r.bytes`", "Ý nghĩa trọng số", "Giá trị Hex"],
        rows: [
          ["`0`", "`r.bytes.lo`", "Byte thấp nhất (bits 7..0)", "**`0x78`** ← in thứ 1"],
          ["`1`", "`r.bytes.hi`", "Byte thứ 2 (bits 15..8)", "**`0x56`** ← in thứ 2"],
          ["`2`", "`r.bytes.b2`", "Byte thứ 3 (bits 23..16)", "`0x34`"],
          ["`3`", "`r.bytes.b3`", "Byte cao nhất (bits 31..24)", "`0x12`"]
        ]
      },
      distractors: {
        A: "Nhầm thứ tự big-endian và lại đảo ngược 2 byte đầu (`34 12`).",
        B: "Đây là kết quả trên máy **big-endian** (lưu `0x12` ở offset 0 và `0x34` ở offset 1), trái với đề bài little-endian.",
        C: "Xác định đúng 2 byte thấp là `56` và `78`, nhưng in ngược thứ tự (`hi` trước `lo`, tức `56 78` thay vì `78 56`)."
      },
      note: "Nếu bạn chỉ muốn lấy byte thứ 0 và byte thứ 1 một cách **độc lập với endianness** (chạy đúng trên cả little-endian lẫn big-endian), hãy dùng phép dịch bit: `lo = r.all & 0xFF;` và `hi = (r.all >> 8) & 0xFF;`.",
      trap: "Đọc `0x12345678` từ trái sang phải rồi gán `lo = 0x12, hi = 0x34`, hoặc viết ngược `56 78`.",
      term: "Register byte overlay via union (Tách byte thanh ghi bằng union)",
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
      summary: "Trong `union`, thành viên `char c` chỉ chiếm **1 byte đầu tiên** (offset 0, tức byte thấp nhất của `int i` trên máy little-endian). Do đó lệnh `u.c = 1;` **chỉ ghi đè đúng byte 0**, còn **3 byte cao (`byte 1, 2, 3`) của `u.i` vẫn giữ nguyên giá trị cũ**!",
      steps: [
        "**Dòng 1–2 (`u.i = 300;`):** Đổi `300` sang hệ 16: `300 = 256 + 44 = 1 × 16² + 2 × 16 + 12 = 0x0000012C`. Trên máy little-endian, 4 byte của `u` lưu là: `byte 0 = 0x2C`, `byte 1 = 0x01`, `byte 2 = 0x00`, `byte 3 = 0x00`.",
        "**Dòng 3 (`u.c = 1;`):** Ghi đè duy nhất `byte 0` từ `0x2C` thành `0x01`. Ba byte còn lại (`byte 1 = 0x01`, `byte 2 = 0x00`, `byte 3 = 0x00`) **không hề thay đổi**!",
        "**Đọc lại `u.i`:** Ghép 4 byte mới theo little-endian thành `0x00000101` = `1 × 256 + 1 = 257`.",
        "**Dòng 4 (In kết quả):** `printf(\"%d\", u.i)` in ra **`257`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Biến đổi từng byte trong vùng nhớ 4 byte của union u",
        headers: ["Thời điểm", "Byte 0 (offset 0 = `u.c`)", "Byte 1 (offset 1)", "Byte 2", "Byte 3", "Giá trị `u.i`"],
        rows: [
          ["Sau `u.i = 300;`", "`0x2C` (`44`)", "`0x01` (`256`)", "`0x00`", "`0x00`", "`256 + 44 = 300`"],
          ["Sau `u.c = 1;`", "**`0x01`** (`1`, bị ghi đè)", "`0x01` (giữ nguyên!)", "`0x00`", "`0x00`", "**`256 + 1 = 257`**"]
        ]
      },
      distractors: {
        B: "Nghĩ rằng gán `u.c = 1` sẽ xóa trắng cả 4 byte của union về `0` rồi đặt thành `1` — sai vì `char` chỉ ghi đúng 1 byte!",
        C: "Nhầm lệnh gán `u.c = 1` thành phép cộng dồn `300 + 1 = 301`.",
        D: "Nhầm `union` với `struct`, tưởng `u.c` và `u.i` ở 2 vùng nhớ độc lập nên `u.i` vẫn là `300`."
      },
      note: "Công thức tính nhẩm nhanh cho các bài tương tự: `u.i = (u.i & ~0xFF) | (unsigned char)u.c`. Với `300 = 256 + 44`, thay phần dư `44` (mod 256) bằng `1` → ngay lập tức ra `256 + 1 = 257`!",
      trap: "Nghĩ gán `u.c = 1` sẽ ghi đè toàn bộ 4 byte của `u.i` thành `1`, quên rằng `sizeof(char) == 1` nên 3 byte cao giữ nguyên.",
      term: "Partial overwrite in union (Ghi đè cục bộ trong union)",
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
      summary: "Từ C++14 trở đi, struct có **giá trị khởi tạo mặc định tại thành viên (default member initializer)** như `int x = 5;` vẫn là một aggregate. Khi khởi tạo bằng ngoặc nhọn `{...}`: thành viên nào được truyền giá trị sẽ nhận giá trị đó; thành viên không được truyền sẽ dùng **giá trị mặc định nếu có** (`x = 5`), ngược lại sẽ được **khởi tạo về `0`** (`y = 0`).",
      steps: [
        "**Dòng 1:** Định nghĩa `struct P` có `x` mang giá trị mặc định `5`, còn `y` không có giá trị mặc định.",
        "**Dòng 3 (`P p{};`):** Danh sách `{}` rỗng nên `p.x` nhận giá trị mặc định `5`, còn `p.y` được value-initialize về `0` (KHÔNG bị rác!).",
        "**Dòng 4 (`P q{7};`):** Truyền `7` cho thành viên đầu tiên nên `q.x = 7` (ghi đè giá trị mặc định `5`), còn `q.y` không được truyền và không có giá trị mặc định nên nhận `0`.",
        "**Dòng 5 (In kết quả):** In liền 4 số `p.x`, `p.y`, `q.x`, `q.y` (không dấu cách) → **`5070`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Giá trị các thành viên của p và q sau khởi tạo ngoặc nhọn",
        headers: ["Biến", "Cách khởi tạo", "`.x` (có mặc định `= 5`)", "`.y` (không có mặc định)"],
        rows: [
          ["`p`", "`P p{};` (rỗng)", "`5` (dùng giá trị mặc định)", "`0` (zero-initialized)"],
          ["`q`", "`P q{7};` (1 đối số)", "`7` (ghi đè giá trị mặc định)", "`0` (zero-initialized)"]
        ]
      },
      distractors: {
        A: "Nghĩ `{}` luôn ép tất cả mọi thành viên về `0` (kể cả `p.x = 5`), quên rằng giá trị mặc định tại thành viên được ưu tiên dùng trước.",
        B: "Nghĩ `q.y` mang giá trị rác (`9` bất kỳ) — thực tế chỉ khi viết `P q;` (không có `{}`) thì `q.y` mới bị rác, còn `P q{7};` luôn gán `q.y = 0`.",
        D: "Nghĩ giá trị mặc định `5` của `x` bị \"dịch\" sang cho `q.y` khi `q.x` nhận `7`."
      },
      note: "Nếu dòng 3 viết `P p;` (KHÔNG có cặp ngoặc nhọn `{}`), lúc đó `p.x` vẫn là `5` (nhờ default member initializer), nhưng `p.y` sẽ chứa **giá trị rác** vì là biến cục bộ không được khởi tạo!",
      trap: "Tưởng `P p{};` xóa `p.x = 5` về `0`, hoặc tưởng `p.y`/`q.y` bị rác như khi khai báo `P p;`.",
      term: "Default member initializer & Brace initialization (C++14)",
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
      summary: "Trong C++, sự khác biệt duy nhất giữa `struct` và `class` là **mức truy cập mặc định (default access specifier)**: các thành viên và kế thừa của **`struct` mặc định là `public`**, còn của **`class` mặc định là `private`**.",
      steps: [
        "**Dòng 1–3:** Trong `struct S`, `x` là **`public`**. Trong `class C`, `x` là **`private`**. `struct D : C {}` kế thừa công khai (`public`) từ `C` (hợp lệ hoàn toàn trong C++: `struct` có thể kế thừa từ `class` và ngược lại!).",
        "**Dòng 5 — `(1) S s; s.x = 1;`:** `S::x` là `public` nên truy cập từ `main()` hoàn toàn **hợp lệ**.",
        "**Dòng 6 — `(2) C c; c.x = 1;`:** `C::x` mặc định là **`private`**, không thể truy cập trực tiếp từ bên ngoài `class C` (hàm `main()`) → **LỖI BIÊN DỊCH** (`'int C::x' is private`) → khớp với đáp án **B**.",
        "**Dòng 7 — `(3) D d;`:** Chỉ khai báo đối tượng `d` (dùng hàm tạo mặc định là `public`), không hề truy cập vào `d.x` → **hợp lệ**."
      ],
      trace: {
        title: "Kiểm tra quyền truy cập của từng dòng trong main()",
        headers: ["Dòng", "Câu lệnh", "Quyền truy cập liên quan", "Hợp lệ?", "Giải thích"],
        rows: [
          ["5 — `(1)`", "`S s; s.x = 1;`", "`S::x` là `public` (`struct`)", "**Hợp lệ**", "Truy cập thành viên `public` bình thường"],
          ["6 — `(2)`", "`C c; c.x = 1;`", "`C::x` là `private` (`class`)", "**LỖI BIÊN DỊCH**", "Hàm `main()` không được phép truy cập biến `private`"],
          ["7 — `(3)`", "`D d;`", "`D` kế thừa `public` từ `C`", "**Hợp lệ**", "`struct` kế thừa `class` được phép; không truy cập `d.x`"]
        ]
      },
      distractors: {
        A: "Nhầm ngược quy tắc mặc định giữa `struct` và `class`.",
        C: "Nghĩ rằng `struct` không được phép kế thừa từ `class` (hoặc nghĩ `D` lỗi vì kế thừa `C::x` private — thực tế `D d;` chỉ báo lỗi nếu bạn viết `d.x = 1;`).",
        D: "Nghĩ rằng cả `struct` và `class` đều có thành viên mặc định là `private`."
      },
      note: "Nếu dòng 7 viết thêm `d.x = 1;` thì cũng sẽ lỗi biên dịch vì `x` là `private` trong lớp cha `C`, nên dù `struct D : C` kế thừa `public` thì `d.x` vẫn không truy cập được từ ngoài `C`.",
      trap: "Tưởng `struct D : C {};` không hợp lệ vì trộn từ khóa `struct` và `class` trong kế thừa.",
      term: "Default access specifier (`struct` public vs `class` private)",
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
      summary: "Biểu thức kinh điển **`sizeof(list) / sizeof(list[0])`** luôn tính ra **số lượng phần tử** của mảng tĩnh (`3`), vì kích thước mỗi struct `P` (`24` byte) được rút gọn giữa tử và mẫu (`72 / 24 = 3`). Vòng lặp sau đó tìm chỉ số `k` của người có `age` **nhỏ nhất**.",
      steps: [
        "**Dòng 1–2:** `sizeof(P)` = `20` (`char n[20]`) + `4` (`int age`, offset 20 chia hết cho 4) = `24` byte. Mảng `list` có `3` phần tử nên `sizeof(list) = 3 × 24 = 72` byte.",
        "**Dòng 3:** `n = sizeof(list) / sizeof(list[0]) = 72 / 24 = 3`.",
        "**Dòng 4–6 (Tìm chỉ số nhỏ tuổi nhất):**\n  - Ban đầu `k = 0` (`\"A\"`, 20 tuổi).\n  - `i = 1`: `list[1].age (21) < list[0].age (20)` → Sai → `k` vẫn là `0`.\n  - `i = 2`: `list[2].age (19) < list[0].age (20)` → **Đúng** → cập nhật `k = 2` (`\"C\"`, 19 tuổi).",
        "**Dòng 7 (In kết quả):** In `n` (`3`) và `list[2].n` (`\"C\"`) → **`3 C`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến vòng lặp tìm phần tử có age nhỏ nhất",
        headers: ["Bước", "`i`", "`list[i]`", "So sánh `list[i].age < list[k].age`", "`k` sau bước", "Người nhỏ nhất tạm thời"],
        rows: [
          ["Khởi tạo", "—", "—", "—", "`0`", "`\"A\"` (20)"],
          ["Lần 1", "`1`", "`{\"B\", 21}`", "`21 < 20` → Sai", "`0`", "`\"A\"` (20)"],
          ["Lần 2", "`2`", "`{\"C\", 19}`", "`19 < 20` → **Đúng**", "**`2`**", "**`\"C\"` (19)**"]
        ]
      },
      distractors: {
        A: "Nhầm `n` là tổng số byte của mảng `sizeof(list) = 72` mà quên phép chia cho `sizeof(list[0]) = 24`.",
        B: "Nghĩ `k` không được cập nhật (hoặc đọc nhầm điều kiện vòng lặp) nên vẫn giữ `list[0].n = \"A\"`.",
        D: "Nhầm `n` là kích thước 1 phần tử `sizeof(P) = 24` thay vì số phần tử `72 / 24 = 3`."
      },
      note: "Cẩn thận: `sizeof(list) / sizeof(list[0])` **chỉ hoạt động với mảng thật trong cùng phạm vi khai báo**; nếu truyền `list` vào hàm (`void f(P list[])`), `list` bị suy biến thành con trỏ `P*` nên `sizeof(list)` chỉ còn 8 byte!",
      trap: "Nhầm `sizeof(list) / sizeof(list[0])` ra tổng byte (`72`) hoặc kích thước 1 struct (`24`).",
      term: "Array length via sizeof (Tính số phần tử mảng bằng sizeof)",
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
      summary: "Dù `double d` đặt trước `char c` (không có padding ở giữa hai thành viên), struct vẫn bắt buộc có **7 byte đệm cuối (tail padding)** để tổng kích thước chia hết cho `alignof(double) = 8`, đảm bảo `arr[1].d` trong mảng nằm ở địa chỉ chia hết cho 8!",
      steps: [
        "**Dòng 1 (`sizeof(S)`):** `d` (`double`, 8 byte, căn 8) tại offset `0..7`; `c` (`char`, 1 byte) tại offset `8`. Tổng thô là `9` byte → làm tròn lên bội của `8` bằng cách chèn **7 byte đệm cuối** (`9..15`) → **`sizeof(S) = 16`**.",
        "**Dòng 2 (`sizeof(arr)`):** Mảng `S arr[2]` gồm 2 phần tử liên tiếp → `sizeof(arr) = 2 × 16 =` **`32`**.",
        "**Dòng 3–4 (Tính khoảng cách byte):**\n  - `&arr[0].c` nằm tại offset `8` (tính từ đầu mảng `arr`).\n  - `&arr[1]` bắt đầu ở offset `16` (ngay sau 7 byte đệm cuối `9..15`).\n  - Hiệu hai con trỏ `char*`: `16 - 8 =` **`8`** (gồm 1 byte của `c` + 7 byte đệm cuối).",
        "**In kết quả:** Ghép 3 giá trị → **`16 32 8`**, khớp với đáp án **B**."
      ],
      trace: {
        title: "Bố trí 32 byte của mảng S arr[2]",
        headers: ["Khoảng byte", "Thuộc phần tử", "Nội dung", "Ghi chú địa chỉ"],
        rows: [
          ["`0 .. 7`", "`arr[0]`", "`arr[0].d` (`double`, 8 B)", "`&arr[0]` ở byte `0`"],
          ["`8`", "`arr[0]`", "`arr[0].c` (`char`, 1 B)", "**`&arr[0].c` ở byte `8`**"],
          ["`9 .. 15`", "`arr[0]`", "7 byte **tail padding**", "Đệm để `arr[1]` chia hết cho 8"],
          ["`16 .. 23`", "`arr[1]`", "`arr[1].d` (`double`, 8 B)", "**`&arr[1]` ở byte `16`** (`16 - 8 = 8`)"],
          ["`24 .. 31`", "`arr[1]`", "`arr[1].c` (1 B) + 7 B padding", "Tổng `sizeof(arr) = 32`"]
        ]
      },
      distractors: {
        A: "Bỏ qua hoàn toàn 7 byte tail padding: cho `sizeof(S) = 8 + 1 = 9`, `sizeof(arr) = 18`, và nghĩ `&arr[1]` nằm sát ngay sau `arr[0].c` (cách 1 byte).",
        C: "Vừa quên tail padding (`9 18`), vừa lại chọn khoảng cách là `8` (mâu thuẫn với `sizeof(S) = 9`).",
        D: "Tính đúng `sizeof(S) = 16` và `sizeof(arr) = 32`, nhưng vẫn tưởng `arr[1]` nằm ngay sau `arr[0].c` 1 byte (nhầm padding nằm trước `c` thay vì sau `c`)."
      },
      note: "Câu này minh họa trực quan **tại sao ngôn ngữ C/C++ bắt buộc có tail padding**: nếu không có 7 byte đệm ở cuối `arr[0]`, thì `arr[1].d` sẽ bị đặt ở offset `9` (không chia hết cho 8), vi phạm căn lề CPU!",
      trap: "Nghĩ padding chỉ nằm giữa các thành viên (internal padding) mà quên 7 byte đệm ở cuối struct (tail padding).",
      term: "Tail padding in struct arrays (Đệm cuối trong mảng struct)",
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
      summary: "Bài toán hình học cơ bản trên `struct point`: hàm `distance2` tính **bình phương khoảng cách Euclid** bằng số nguyên (tránh sai số làm tròn của `sqrt` khi so sánh hai đoạn thẳng bằng nhau, ví dụ kiểm tra tam giác cân `AB == AC`).",
      steps: [
        "**Dòng 7:** Khởi tạo 3 điểm `A(0, 0)`, `B(3, 4)`, `C(-3, 4)`.",
        "**Dòng 8 — `distance2(A, B)`:** `(0 - 3)² + (0 - 4)² = (-3)² + (-4)² = 9 + 16 =` **`25`**.",
        "**Dòng 8 — `distance(A, B)`:** Gọi `sqrt(25)` trả về `5.0`, và `cout` mặc định in gọn số thực tròn thành **`5`**.",
        "**Dòng 9 — `distance2(A, B) == distance2(A, C)`:** Tính `distance2(A, C) = (0 - (-3))² + (0 - 4)² = 3² + (-4)² = 9 + 16 = 25`. Vì `25 == 25` là đúng (`true`), `cout` in số **`1`**.",
        "**In kết quả:** Ghép 3 giá trị cách nhau bởi dấu cách → **`25 5 1`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Tính giá trị từng biểu thức trong hàm main()",
        headers: ["Biểu thức", "Công thức thay số", "Giá trị trả về", "Hiển thị `cout`"],
        rows: [
          ["`distance2(A, B)`", "`(0 - 3)² + (0 - 4)² = 9 + 16`", "`25` (`int`)", "`25`"],
          ["`distance(A, B)`", "`sqrt(25)`", "`5.0` (`double`)", "`5`"],
          ["`distance2(A, C)`", "`(0 - (-3))² + (0 - 4)² = 9 + 16`", "`25` (`int`)", "(dùng so sánh)"],
          ["`distance2(A,B) == distance2(A,C)`", "`25 == 25`", "`true` (`bool`)", "`1`"]
        ]
      },
      distractors: {
        A: "Sai dấu khi bình phương tọa độ âm của `C`: tính nhầm `(-3)² = -9` nên nghĩ `distance2(A, C) != distance2(A, B)` → ra `0`.",
        B: "Quên hàm `sqrt(...)` ở dòng 5, tưởng `distance(A, B)` cũng trả về `25` giống `distance2(A, B)`.",
        C: "Nhầm phép nhân bình phương thành phép cộng khoảng cách Manhattan `|3| + |4| = 7`, rồi lấy `sqrt(7) ≈ 2.64575`."
      },
      note: "Kỹ thuật so sánh `distance2(A, B) == distance2(A, C)` (so sánh bình phương số nguyên) là kinh nghiệm thi cực quan trọng: không bao giờ gặp lỗi sai số dấu phẩy động như `sqrt(2) * sqrt(2) != 2.0`!",
      trap: "Nhầm dấu `(-3) * (-3)` thành âm, hoặc quên rằng `cout` in giá trị `bool` là `1`/`0` (không phải `true`/`false` trừ khi dùng `boolalpha`).",
      term: "Squared Euclidean distance (Bình phương khoảng cách nguyên)",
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
      summary: "Toán tử `->` và `++` hậu tố cùng nhóm ưu tiên, kết hợp **từ trái sang phải**, nên `p->v++` được hiểu là **`(p->v)++`**: lấy giá trị **cũ** của thành viên `p->v` (`a[0].v`) để gán trước, rồi mới **tăng `a[0].v` lên 1** (con trỏ `p` không hề dịch chuyển!).",
      steps: [
        "**Dòng 1–3:** Khởi tạo mảng 3 struct `a = [{1}, {2}, {3}]`, cho con trỏ `p` trỏ tới phần tử đầu `p = &a[0]`.",
        "**Dòng 4 (`(p + 1)->v += (p + 2)->v;`):** `(p + 1)->v` là `a[1].v` (`2`); `(p + 2)->v` là `a[2].v` (`3`). Cộng dồn: `a[1].v = 2 + 3 = 5`. Mảng thành `[{1}, {5}, {3}]`.",
        "**Dòng 5 (`p[2].v = p->v++;`):** `p[2].v` là `a[2].v`; `p->v++` là `(a[0].v)++` (hậu tố!). Do đó:\n  1. Lấy giá trị cũ của `a[0].v` (là **`1`**) gán cho `a[2].v` → `a[2].v = 1`.\n  2. Tăng `a[0].v` từ `1` lên **`2`**.",
        "**Dòng 6 (In kết quả):** In liền `a[0].v`, `a[1].v`, `a[2].v` → **`251`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Diễn biến mảng struct a qua từng câu lệnh",
        headers: ["Dòng", "Lệnh", "`a[0].v`", "`a[1].v`", "`a[2].v`", "Ghi chú"],
        rows: [
          ["2–3", "`S a[3]={{1},{2},{3}}; S *p=a;`", "`1`", "`2`", "`3`", "`p` trỏ `&a[0]`"],
          ["4", "`(p+1)->v += (p+2)->v;`", "`1`", "**`5`**", "`3`", "`2 + 3 = 5`"],
          ["5", "`p[2].v = p->v++;`", "**`2`**", "`5`", "**`1`**", "Gán cũ (`1`) cho `a[2].v`, rồi tăng `a[0].v` lên `2`"],
          ["6", "`cout << a[0].v << a[1].v << a[2].v;`", "`2`", "`5`", "`1`", "In **`251`**"]
        ]
      },
      distractors: {
        A: "Bỏ qua hoàn toàn tác dụng của dòng 5 (`p[2].v = p->v++;`), tưởng mảng vẫn là `1, 5, 3`.",
        B: "Nhầm `p->v++` thành `(p++)->v` hoặc tính nhầm `a[2].v = 2` mà giữ `a[0].v = 1`.",
        D: "Nhầm **hậu tố** `p->v++` với **tiền tố** `++p->v`: tưởng tăng `a[0].v` lên `2` TRƯỚC rồi mới gán `2` cho `a[2].v` → ra `252`."
      },
      note: "Nếu dòng 5 đổi thành `p[2].v = ++p->v;` (tiền tố) thì lúc đó `a[0].v` tăng lên `2` trước rồi mới gán cho `a[2].v`, kết quả mới là `252`.",
      trap: "Nhầm hậu tố `p->v++` thành tiền tố `++p->v` (ra `252`), hoặc tưởng `++` làm dịch con trỏ `p` sang `a[1]`.",
      term: "Postfix increment on struct member (`p->v++`)",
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
      summary: "Khi khởi tạo `union` bằng danh sách `{65}` (không chỉ định tên thành viên), giá trị luôn được gán cho **thành viên đầu tiên** (`char c = 65`, mã ASCII của `'A'`). Các byte còn lại của union (3 byte cao của `int i`) được **khởi tạo về `0`** (đặc biệt chắc chắn vì `u` là biến toàn cục, và theo chuẩn C các phần còn lại của khởi tạo `{...}` cũng về 0).",
      steps: [
        "**Dòng 1–2:** Định nghĩa `union U` có `char c` (thành viên đầu) và `int i` (4 byte) dùng chung bộ nhớ. Khởi tạo `u = {65}` đặt `u.c = 65` (`0x41`, ký tự `'A'`), và 3 byte còn lại (`byte 1, 2, 3`) đều bằng `0x00`.",
        "**Dòng 4 — `%c` với `u.c`:** Mã ASCII `65` tương ứng với ký tự chữ hoa **`'A'`**.",
        "**Dòng 4 — `%d` với `u.i`:** 4 byte trong bộ nhớ (little-endian) là `0x41 0x00 0x00 0x00`, diễn giải thành số nguyên `int` chính là `0x00000041 =` **`65`**.",
        "**Kết quả in ra:** `printf(\"%c %d\", u.c, u.i)` in ra **`A 65`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "4 byte bộ nhớ của biến toàn cục union U u = {65}",
        headers: ["Byte 0 (`u.c`)", "Byte 1", "Byte 2", "Byte 3", "`%c` (`u.c`)", "`%d` (`u.i`)"],
        rows: [
          ["`0x41` (`65` = `'A'`)", "`0x00`", "`0x00`", "`0x00`", "**`A`**", "**`65`**"]
        ]
      },
      distractors: {
        A: "Quên định dạng `%c` in ra ký tự ASCII (`'A'`) chứ không in ra con số `65` (chỉ `%d` mới in `65`).",
        B: "Nhầm `union` với `struct`: nghĩ khởi tạo `{65}` chỉ gán `u.c = 65` còn `u.i` nằm ở ô nhớ riêng nên nhận `0`.",
        C: "Lo ngại rằng gán `char c = 65` chỉ điền 1 byte nên 3 byte cao của `u.i` chứa rác — sai vì `u` vừa được khởi tạo bằng `{65}` lại vừa là biến toàn cục (static storage duration), nên 3 byte còn lại chắc chắn là `0`!"
      },
      note: "Nếu `u` là biến cục bộ không khởi tạo (`union U u;`) rồi mới gán `u.c = 65;` thì lúc đó 3 byte cao của `u.i` MỚI thực sự chứa giá trị rác!",
      trap: "Tưởng 3 byte còn lại của `u.i` chứa rác (chọn C), hoặc nhầm `union` với `struct` nên nghĩ `u.i = 0` (chọn B).",
      term: "Union aggregate initialization & Static zero-init",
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
      summary: "Khi lồng một `struct In` bên trong `struct Out`, `In` được coi như một khối nguyên vẹn với **`sizeof(In)` và `alignof(In)` riêng của nó** — trình biên dịch **KHÔNG BAO GIỜ** nhét `char x` hay `char y` của `Out` vào trong các byte đệm của `In`!",
      steps: [
        "**Dòng 1 (`struct In`):** `a` (`char`, 1 B) ở offset `0`; chèn **7 byte đệm** (`1..7`) để `b` (`double`, 8 B, căn 8) đặt ở `8..15`. Vậy **`sizeof(In) = 16`** và **`alignof(In) = 8`**.",
        "**Dòng 2 (`struct Out`) – `char x`:** Nằm tại offset `0` (1 byte).",
        "**Dòng 2 (`struct Out`) – `In in`:** Vì `alignof(In) = 8`, phải chèn **7 byte đệm** (`1..7`), rồi đặt toàn bộ khối `in` (16 byte) tại offset `8..23`.",
        "**Dòng 2 (`struct Out`) – `char y` & đệm cuối:** `y` nằm tại offset `24` (tổng thô `25` byte). Vì `alignof(Out) = alignof(In) = 8`, làm tròn `25` lên bội của `8` (chèn **7 byte đệm cuối** `25..31`) → **`sizeof(Out) = 32`**.",
        "**Dòng 3 (In kết quả):** In `sizeof(In)` và `sizeof(Out)` → **`16 32`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Bố trí bộ nhớ chi tiết của In (16 B) và Out (32 B)",
        headers: ["Struct", "Thành viên", "Kích thước", "Căn lề", "Offset chiếm", "Padding"],
        rows: [
          ["`In`", "`a` (`char`)", "1 B", "1", "`0`", "pad@`1..7` (7 B)"],
          ["`In`", "`b` (`double`)", "8 B", "8", "`8 .. 15`", "**Tổng `In` = 16 B**"],
          ["`Out`", "`x` (`char`)", "1 B", "1", "`0`", "pad@`1..7` (7 B)"],
          ["`Out`", "`in` (`In`)", "16 B", "8", "`8 .. 23`", "(chứa sẵn 7 B pad nội bộ)"],
          ["`Out`", "`y` (`char`)", "1 B", "1", "`24`", "pad cuối@`25..31` (7 B) → **32 B**"]
        ]
      },
      distractors: {
        A: "Bỏ qua hoàn toàn padding cho cả hai struct: `1 + 8 = 9` và `1 + 9 + 1 = 11`.",
        B: "Tính đúng `sizeof(In) = 16`, nhưng khi tính `Out` lại cộng thẳng `1 + 16 + 1 = 18` mà quên cả 7 byte đệm trước `in` lẫn 7 byte đệm cuối.",
        C: "Tưởng có thể nhét `x` hoặc `y` vào 7 byte đệm của `In` (hoặc tính thiếu 1 lần đệm 7 byte: `1 + 7 + 16 = 24` mà quên `y` đẩy vượt ngưỡng `24` sang `25 → 32`)."
      },
      note: "Chú ý sự lãng phí khổng lồ: `Out` chỉ chứa thực sự `1 + 1 + 8 + 1 = 11` byte dữ liệu nhưng tốn tới `32` byte bộ nhớ (gần 2/3 là padding)! Nếu viết phẳng `struct OutFlat { double b; char a, x, y; };` thì kích thước giảm một nửa xuống còn `16` byte.",
      trap: "Cộng `16 + 1 + 1 = 18` rồi làm tròn lên `24`, quên mất rằng `in` phải bắt đầu tại offset `8` (đã là `8 + 16 = 24`) nên thêm `char y` tại byte `24` đẩy tổng lên `25`, buộc làm tròn thành `32`!",
      term: "Nested struct alignment (Căn lề struct lồng nhau)",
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
      summary: "Lệnh `typedef struct Node { ... } Node, *PNode;` định nghĩa đồng thời **hai bí danh kiểu**: `Node` là `struct Node`, còn **`PNode` là kiểu con trỏ `struct Node*`**. Do đó `sizeof(PNode)` là kích thước con trỏ (8 byte trên hệ 64-bit), còn `*p` có kiểu `struct Node` (16 byte do 4 byte padding trước con trỏ `next`).",
      steps: [
        "**Dòng 1:** Định nghĩa `Node` (`struct Node`) và `PNode` (`struct Node*`).",
        "**Dòng 2:** Khai báo con trỏ `p` kiểu `PNode` (`struct Node*`) và cấp phát động 1 nút `Node` trên heap.",
        "**Dòng 3 — `sizeof(PNode)`:** `PNode` là kiểu con trỏ. Trên hệ **64-bit**, mọi con trỏ (trỏ tới `int`, `char`, hay `struct Node`) đều có kích thước **`8` byte**.",
        "**Dòng 3 — `sizeof(*p)`:** Vì `p` có kiểu `struct Node*`, nên `*p` có kiểu `struct Node`:\n  - `int v`: 4 byte tại offset `0..3`.\n  - Con trỏ `struct Node *next`: 8 byte, **căn lề 8** → chèn **4 byte đệm** (`4..7`), đặt `next` tại `8..15`.\n  - Tổng `sizeof(*p) = sizeof(Node) =` **`16` byte**.",
        "**In kết quả:** `printf(\"%zu %zu\", 8, 16)` in ra **`8 16`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "So sánh kiểu PNode và *p (struct Node) trên hệ 64-bit",
        headers: ["Biểu thức", "Kiểu dữ liệu thực", "Bố trí bộ nhớ", "sizeof()"],
        rows: [
          ["`PNode`", "`struct Node*` (con trỏ)", "Lưu 1 địa chỉ 64-bit", "**8**"],
          ["`*p`", "`struct Node` (struct)", "`v`@0..3 | pad@4..7 | `next`@8..15", "**16**"]
        ]
      },
      distractors: {
        A: "Đảo ngược hai vế: nhầm `PNode` là struct (`16`) và `*p` là con trỏ (`8`).",
        B: "Không nhận ra dấu `*` trước `PNode` ở dòng 1, tưởng `PNode` cũng là bí danh của `struct Node` như `Node` nên cả hai đều bằng `16`.",
        D: "Tính đúng `sizeof(PNode) = 8`, nhưng khi tính `sizeof(Node)` lại cộng thuần `4 + 8 = 12` mà quên 4 byte đệm trước con trỏ `next` căn lề 8."
      },
      note: "Đặc tả định dạng **`%zu`** trong `printf` là chuẩn C99 chuyên dùng để in giá trị kiểu `size_t` (kiểu trả về của toán tử `sizeof`).",
      trap: "Cộng `4 + 8 = 12` cho `struct Node` mà quên 4 byte đệm trước con trỏ `next` (căn lề 8 trên hệ 64-bit), hoặc quên dấu `*` trong `*PNode`.",
      term: "typedef pointer alias & 64-bit pointer alignment",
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
      summary: "Mảng trần khi truyền vào hàm sẽ **suy biến thành con trỏ (array-to-pointer decay)** nên sửa trong hàm sẽ đổi mảng gốc. Nhưng khi mảng cố định `int d[3]` được **bọc trong `struct Arr`**, hàm `Arr inc(Arr a)` nhận **bản sao độc lập (pass by value)** của toàn bộ struct — nên vòng lặp `for (int &x : a.d) x++;` chỉ sửa trên bản sao cục bộ rồi trả bản sao đó về cho `b`, còn `a` gốc trong `main()` **không hề bị thay đổi**!",
      steps: [
        "**Dòng 7:** Khởi tạo `a` trong `main()` với `a.d = {1, 2, 3}`.",
        "**Dòng 8 (`Arr b = inc(a);`):** Gọi `inc(a)` theo **tham trị**: tạo tham số cục bộ `a_copy` (bản sao độc lập có `d = {1, 2, 3}`).",
        "**Dòng 2–4 (Bên trong `inc`):** Vòng lặp range-based `for (int &x : a.d) x++;` dùng tham chiếu `int &x` để tăng từng phần tử của `a_copy.d` lên 1 → `a_copy.d = {2, 3, 4}`, rồi trả về gán cho `b` (`b.d = {2, 3, 4}`).",
        "**Dòng 9 (In kết quả):** `a` trong `main()` vẫn nguyên `{1, 2, 3}` → `a.d[0] = 1`. Còn `b.d = {2, 3, 4}` → `b.d[2] = 4`. In liền `1` và `4` → **`14`**, khớp với đáp án **A**."
      ],
      trace: {
        title: "Trạng thái 3 vùng nhớ độc lập: a (main), a (tham số inc), và b (main)",
        headers: ["Bước", "Vị trí", "`a.d` (trong `main`)", "Tham số `a.d` (trong `inc`)", "`b.d` (trong `main`)"],
        rows: [
          ["Dòng 7", "`main`", "`{1, 2, 3}`", "—", "—"],
          ["Vào `inc(a)`", "Copy tham trị", "`{1, 2, 3}`", "`{1, 2, 3}` (bản sao)", "—"],
          ["Dòng 3", "Vòng `for` (`int &x`)", "`{1, 2, 3}` (không đổi!)", "`{2, 3, 4}`", "—"],
          ["Dòng 4 & 8", "`return a` → `b`", "`{1, 2, 3}` → `a.d[0]=1`", "(đã hủy)", "`{2, 3, 4}` → `b.d[2]=4`"]
        ]
      },
      distractors: {
        B: "Quên dấu tham chiếu `&` trong `for (int &x : a.d) x++;` (tưởng vòng lặp không sửa được phần tử của mảng bên trong `inc`) nên nghĩ `b.d[2]` vẫn là `3`.",
        C: "Vừa nhầm `a` trong `main` bị sửa thành `{2, 3, 4}`, vừa đọc nhầm `b.d[2]` thành `3`.",
        D: "Nhầm mảng bọc trong struct với mảng trần (tưởng truyền mảng vào hàm luôn thay đổi biến gốc `a`) nên nghĩ `a.d[0]` cũng tăng thành `2` → ra `24`."
      },
      note: "Thấy `int &x` trong vòng `for` dễ làm người học nhầm rằng `a` gốc cũng bị sửa. Thực ra `int &x` chỉ tham chiếu tới từng phần tử của **tham số cục bộ `a`** (vốn đã là bản sao của `a` ở `main`)!",
      trap: "Áp dụng nhầm quy tắc array decay (truyền mảng trần làm đổi mảng gốc) cho struct chứa mảng, hoặc thấy `int &x` rồi tưởng sửa biến gốc.",
      term: "Struct pass-by-value vs Array decay",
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
      summary: "Khi cấp phát động mảng struct kèm danh sách khởi tạo ngoặc nhọn `new P[3]{{1, 2}, {3, 4}}` (C++11+), các phần tử thiếu ở cuối mảng (`ps[2]`) **không bị rác** mà được tự động **khởi tạo về `{0, 0}`** (value-initialized). Đồng thời nắm vững 3 cách truy cập phần tử qua con trỏ `ps`: `ps[i].`, `(ps + i)->`, và `(*ps).`.",
      steps: [
        "**Dòng 1–2:** Cấp phát động mảng 3 phần tử kiểu `P` trên heap:\n  - `ps[0] = {1, 2}` (`x = 1, y = 2`).\n  - `ps[1] = {3, 4}` (`x = 3, y = 4`).\n  - `ps[2] = {0, 0}` (thiếu trong danh sách `{...}` → tự động về `0`).",
        "**Dòng 3 (Tính từng số hạng):**\n  - `ps[1].y` = `4`.\n  - `(ps + 2)->x` = `ps[2].x` = `0`.\n  - `(*ps).y` = `ps[0].y` = `2`.",
        "**Cộng kết quả & giải phóng:** `4 + 0 + 2 =` **`6`**. Dòng 4 gọi `delete[] ps;` giải phóng đúng mảng động. Kết quả in ra **`6`**, khớp với đáp án **C**."
      ],
      trace: {
        title: "Giá trị các phần tử trên heap và đánh giá biểu thức dòng 3",
        headers: ["Biểu thức", "Tương đương", "Phần tử truy cập", "Giá trị"],
        rows: [
          ["`ps[1].y`", "`(ps + 1)->y`", "`ps[1] = {3, 4}`", "`4`"],
          ["`(ps + 2)->x`", "`ps[2].x`", "`ps[2] = {0, 0}` (tự về 0)", "`0`"],
          ["`(*ps).y`", "`ps[0].y`", "`ps[0] = {1, 2}`", "`2`"],
          ["**Tổng**", "`4 + 0 + 2`", "—", "**`6`**"]
        ]
      },
      distractors: {
        A: "Nhầm chỉ số `ps[1]` và `ps[0]` hoặc tính nhầm `ps[2]` nhận giá trị kế tiếp kiểu `3 + 4 + 2 = 9`.",
        B: "Nghĩ rằng vì chỉ liệt kê 2 phần tử cho mảng `new P[3]` nên `ps[2]` chưa được khởi tạo và chứa rác (chỉ rác nếu viết `new P[3]` không có `{...}`!).",
        D: "Đọc nhầm `(*ps).y` thành `(*ps).x` (`1`) hoặc cộng nhầm `4 + 3 + 0 = 7`."
      },
      note: "Chú ý sự khác biệt nhỏ về cú pháp `new`: `new P[3]` (không ngoặc) để lại rác; còn `new P[3]{}` hoặc `new P[3]()` sẽ khởi tạo toàn bộ 3 phần tử về `{0, 0}`.",
      trap: "Tưởng phần tử thứ 3 (`ps[2]`) chưa nêu giá trị sẽ chứa rác (chọn B), quên quy tắc danh sách khởi tạo ngoặc nhọn tự điền `0` cho phần còn thiếu.",
      term: "Dynamic array brace-initialization (`new T[N]{...}`)",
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
      summary: "Trên kiến trúc **little-endian**, các thành viên `b, g, r, a` trong struct nằm liên tiếp từ **byte thấp đến byte cao** của số nguyên 32-bit `c.rgb`: `b` ở byte 0 (bits `7..0`), `g` ở byte 1 (bits `15..8`), `r` ở byte 2 (bits `23..16`), `a` ở byte 3 (bits `31..24`).",
      steps: [
        "**Dòng 1–5:** Khai báo union `c` gồm `unsigned int rgb` và 4 kênh màu `b, g, r, a` dùng chung 4 byte. Gán `c.rgb = 0;` xóa sạch cả 4 byte về `0x00`.",
        "**Dòng 6 (`c.ch.r = 255;`):** `255 = 0xFF` được ghi vào **byte 2** (`bits 23..16`).",
        "**Dòng 7 (`c.ch.b = 0x10;`):** `0x10` được ghi vào **byte 0** (`bits 7..0`). Hai byte `g` (byte 1) và `a` (byte 3) vẫn là `0x00`.",
        "**Ghép thành `c.rgb`:** Đọc ngược từ byte cao (byte 3) xuống byte thấp (byte 0): `0x[a][r][g][b] = 0x00FF0010`.",
        "**Dòng 8 (In kết quả):** Định dạng `%06X` in hệ 16 chữ hoa, rộng tối thiểu 6 ký tự (đệm `0` bên trái nếu thiếu). Số `0x00FF0010` có đúng 6 chữ số hex có nghĩa là **`FF0010`**, khớp với đáp án **D**."
      ],
      trace: {
        title: "Ánh xạ 4 kênh màu BGRA vào 32 bit c.rgb (little-endian)",
        headers: ["Vị trí byte", "Trường `c.ch`", "Vị trí bit trong `c.rgb`", "Giá trị sau dòng 7", "Đóng góp vào Hex"],
        rows: [
          ["Byte 0 (thấp nhất)", "`c.ch.b`", "`bits 7..0`", "`0x10`", "`....10`"],
          ["Byte 1", "`c.ch.g`", "`bits 15..8`", "`0x00` (từ `c.rgb=0`)", "`..00..`"],
          ["Byte 2", "`c.ch.r`", "`bits 23..16`", "`0xFF` (`255`)", "`FF....`"],
          ["Byte 3 (cao nhất)", "`c.ch.a`", "`bits 31..24`", "`0x00` (từ `c.rgb=0`)", "(số 0 đầu không in vì đủ 6 ký tự)"]
        ]
      },
      distractors: {
        A: "Bỏ qua byte `g = 0x00` nằm giữa `r` và `b`, ghép thẳng `FF` và `10` thành `FF10` (cũng quên rằng `%06X` luôn in ít nhất 6 ký tự!).",
        B: "Đọc sai vị trí của `b, g, r` theo thứ tự big-endian (`b` ở byte 2, `g` ở byte 1, `r` ở byte 0) rồi lại nhầm kênh `r` vào vị trí `g`.",
        C: "Đây là thứ tự **big-endian** (`b` ở byte cao nhất, `r` ở byte thấp hơn: `0x1000FF`), ngược với little-endian của đề bài."
      },
      note: "Chính vì máy x86/x64 là little-endian nên định dạng màu 32-bit `0xAARRGGBB` thường được khai báo thứ tự byte trong struct đảo ngược là `{ b, g, r, a }` — giống hệt cấu trúc pixel BGRA trong ảnh BMP của Windows!",
      trap: "Đọc thứ tự `{ b, g, r, a }` từ trái sang phải thành `0x1000FF` (big-endian), hoặc quên byte `g = 00` nằm giữa `r` và `b` (ra `FF10`).",
      term: "BGRA color union & Little-endian byte order",
      slideRef: "Union & Little-endian"
    }
  }
]);

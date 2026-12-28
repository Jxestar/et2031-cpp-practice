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
      summary: "Tách từng biểu thức theo độ ưu tiên. Toán tử hậu tố p++ có ưu tiên cao hơn *, nên *p++ = \"lấy giá trị tại p rồi mới tăng p\". Còn ++*p gồm hai toán tử một ngôi cùng mức, kết hợp phải → trái: ++(*p) tăng giá trị được trỏ.",
      steps: [
        "Ban đầu p = a + 1 = &a[1] (giá trị 8).",
        "r = *p++ * 2 = 8 * 2 = 16, sau đó p dịch sang trỏ a[2] (giá trị 13).",
        "s = ++*p tăng trực tiếp a[2] từ 13 lên 14 và trả về s = 14.",
        "Lúc này *p = a[2] = 14 → in ra: 16 14 14 14."
      ],
      trap: "Nhiều bạn nghĩ *p++ tăng giá trị 8 → 9 (đó là (*p)++).",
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
      summary: "Con trỏ cấp 2 pp chứa địa chỉ của một con trỏ. *pp CHÍNH LÀ con trỏ mà pp đang trỏ tới (p hoặc q), còn **pp là biến int cuối cùng.",
      steps: [
        "*pp = q; → pp đang trỏ p nên p = q = &y.",
        "**pp += 5; → **pp chính là *p = y → y = 2 + 5 = 7.",
        "pp = &q; *pp = &z; → giờ *pp là q, nên q = &z (lưu ý: p vẫn trỏ &y!).",
        "**pp *= 2; → **pp là *q = z → z = 3 * 2 = 6.",
        "*p += 1; → p vẫn đang trỏ y → y = 7 + 1 = 8. Kết quả: 1 8 6."
      ],
      trap: "Quên rằng dòng *pp = q đã đổi p sang trỏ y, nên tưởng *p += 1 tăng x.",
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
      summary: "C/C++ truyền tham số THEO GIÁ TRỊ – kể cả khi tham số là con trỏ. Muốn đổi chính con trỏ q của hàm gọi phải truyền địa chỉ của nó (int**) hoặc tham chiếu tới con trỏ (int*&).",
      steps: [
        "reset(q) nhận một bản sao của con trỏ q; lệnh p = new int(100) chỉ đổi bản sao, q ở main vẫn trỏ x → in 5 (vùng nhớ 100 bị rò rỉ).",
        "setp(&q) ghi địa chỉ vùng nhớ mới chứa 7 vào chính biến q (*pp = new int(7)).",
        "x không hề bị thay đổi (vẫn là 5) → in tiếp 7 5. Tổng: 5 7 5."
      ],
      trap: "Phương án \"5 7 7\" cho rằng *pp = new int(7) ghi 7 vào x – sai, nó thay địa chỉ trong q chứ không ghi vào vùng q đang trỏ.",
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
      summary: "Địa chỉ = địa chỉ đầu + (chỉ số × sizeof(phần tử)) + offset của thành viên.",
      steps: [
        "Tính sizeof(S): a (int, 4 byte) ở offset 0; b (double, cần căn lề 8) phải đặt ở offset 8 (chèn 4 byte padding từ 4..7) → sizeof(S) = 16.",
        "&arr[3] = 1000 + 3 × 16 = 1048.",
        "&arr[3].b = 1048 + 8 = 1056."
      ],
      trap: "Tính sizeof(S) = 12 (quên padding) → 1000 + 36 + 4 = 1040/1044; hoặc quên cộng offset của b → 1048.",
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
      summary: "(char*)&x nhìn 4 byte của x như một xâu ký tự C; cout với char* sẽ in từng ký tự tới khi gặp byte 0 ('\\0').",
      steps: [
        "Trên máy little-endian, byte THẤP nhất nằm ở địa chỉ thấp nhất.",
        "4 byte của 0x00434241 trong bộ nhớ theo thứ tự tăng dần địa chỉ là: 0x41, 0x42, 0x43, 0x00.",
        "Trong bảng mã ASCII: 0x41 = 'A', 0x42 = 'B', 0x43 = 'C', 0x00 = '\\0' → in ra \"ABC\".",
        "Lưu ý: ép sang char* để đọc từng byte của bất kỳ đối tượng nào là hợp lệ theo chuẩn."
      ],
      trap: "Đọc số hex từ trái sang (00 43 42 41) rồi kết luận byte đầu = 0 → \"không in gì\" – đó là cách lưu big-endian. 4407873 là giá trị thập phân của x nếu không ép kiểu.",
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
      summary: "int (*row)[4] là con trỏ tới MỘT HÀNG gồm 4 int, nên row + 1 nhảy 1 hàng (16 byte). Mảng có giá trị a[i][j] = 4*i + j.",
      steps: [
        "row = a + 1 → row trỏ tới hàng 1 ({4, 5, 6, 7}).",
        "row[1][2] = hàng (1 + 1), cột 2 = a[2][2] = 4*2 + 2 = 10.",
        "*row là hàng 1 (decay thành int* trỏ a[1][0]) → *(*row + 3) = a[1][3] = 7.",
        "*(row + 1) là hàng 2 → phần tử [0] = a[2][0] = 8. Kết quả: 10 7 8."
      ],
      trap: "Coi row như int* thường (bước nhảy 1 int) sẽ ra các số 5, 6...",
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
      summary: "Tham số khai báo dạng mảng int a[10] bị trình biên dịch chuyển thành int *a (con số 10 bị bỏ qua).",
      steps: [
        "Trong main, a là mảng thật gồm 10 int → sizeof(a) = 10 × 4 = 40.",
        "Trong hàm f, a là con trỏ int* → sizeof(a) = 8 (hệ 64-bit).",
        "&a[0] có kiểu int* → sizeof(&a[0]) = 8. Kết quả: 40 8 8."
      ],
      trap: "Tưởng sizeof trong hàm vẫn là 40. Đây là lý do khi truyền mảng vào hàm phải truyền thêm số phần tử n.",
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
      summary: "Mẹo đọc khai báo: đọc từ tên biến sang trái. Quy tắc vàng: const bên trái dấu * bảo vệ DỮ LIỆU, const bên phải dấu * bảo vệ CON TRỎ.",
      steps: [
        "const int *p: p là con trỏ tới int hằng → được đổi địa chỉ p = &y (3 hợp lệ), KHÔNG được sửa *p = 5 (4 LỖI).",
        "int *const q: q là con trỏ hằng tới int → KHÔNG được đổi q = &y (5 LỖI), nhưng ĐƯỢC sửa *q = 5 (6 hợp lệ)."
      ],
      trap: "Lẫn vị trí của từ khóa const trước và sau dấu *.",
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
      summary: "names là mảng 3 con trỏ char; pp trỏ phần tử đầu (names[0]). Chú ý: từ C++17 toán tử << đánh giá từ trái sang phải.",
      steps: [
        "*++pp: tăng pp trước (trỏ names[1]) rồi giải tham chiếu → xâu \"Noi\".",
        "**pp: lúc này pp đang trỏ names[1] (\"Noi\"), ký tự đầu là 'N'.",
        "*(pp + 1) = names[2] = \"HUST\"; cộng 1 dịch sang ký tự thứ 2 → 'U'. Kết quả: Noi N U."
      ],
      trap: "Quên rằng ++pp đã thay đổi pp vĩnh viễn nên ở các biểu thức sau pp không còn trỏ names[0].",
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
      summary: "q và p cùng giữ MỘT địa chỉ vùng nhớ heap. Gán p = nullptr chỉ làm sạch biến p, không ảnh hưởng tới q.",
      steps: [
        "delete[] p đã trả vùng nhớ về hệ thống; p = nullptr chỉ đổi biến p.",
        "q vẫn giữ địa chỉ cũ (dangling pointer).",
        "delete[] q giải phóng lần hai → lỗi double free (hành vi không xác định; AddressSanitizer báo \"attempting double-free\")."
      ],
      trap: "Nghĩ rằng gán nullptr cho p thì \"mọi bản sao\" đều an toàn. delete nullptr thì vô hại, nhưng q không phải nullptr.",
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
      summary: "Hiệu hai con trỏ cùng mảng trả về số PHẦN TỬ chênh lệch giữa chúng (không phải số byte).",
      steps: [
        "q - p = 4 - 1 = 3 phần tử.",
        "*q - *p = 50 - 20 = 30.",
        "p đứng trước q trong mảng nên địa chỉ p < q đúng → 1. Kết quả: 3 30 1."
      ],
      trap: "Phương án 12 là số byte (3 × 4) – chỉ đúng khi ép về char*.",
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
      summary: "ops là mảng 2 con trỏ hàm: ops[0] = add, ops[1] = mul. Tên mảng ops decay thành con trỏ tới phần tử đầu nên *ops ≡ ops[0] = add.",
      steps: [
        "f = ops[1] = mul.",
        "ops[0](2, 3) = add(2, 3) = 5.",
        "(*ops)(1, 1) = ops[0](1, 1) = add(1, 1) = 2.",
        "f(5, 2) = mul(5, 2) = 10."
      ],
      trap: "Đọc (*ops) thành gọi ops[1]; thực ra *ops luôn là phần tử đầu ops[0].",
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
      summary: "void* là con trỏ không kiểu: muốn đọc dữ liệu phải ép lại sang con trỏ có kiểu – và CÁCH ÉP quyết định cách đọc bộ nhớ và cách cout định dạng.",
      steps: [
        "show(&n, 'c'): đọc 1 byte đầu của n. Vì little-endian, byte thấp nhất là 66 = mã ASCII của 'B'. Do kiểu là char nên cout in ký tự 'B'.",
        "show(&d, 'd'): đọc double → in \"1.5\".",
        "show(&n, 'i'): đọc int → in \"66\".",
        "Không có dấu cách giữa các lần in → \"B1.566\"."
      ],
      trap: "Nghĩ *(char*)p in ra số 66 (thực tế cout in char dưới dạng ký tự).",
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
      summary: "Hậu tố ++ và toán tử -> có cùng độ ưu tiên, kết hợp từ trái sang phải.",
      steps: [
        "p++->x: lấy p->x với p cũ (arr[0].x = 1), sau đó p tiến lên arr[1].",
        "(++p)->y: tăng p lên arr[2] trước, rồi lấy arr[2].y = 6.",
        "(p - 1)->x: arr[1].x = 3. Kết quả: 1 6 3."
      ],
      trap: "Tưởng p++->x tăng p trước rồi mới lấy x (ra 3).",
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
      summary: "Ba dạng dễ nhầm nhất của con trỏ: (*p)++ tăng giá trị (trả cũ), *p++ lấy giá trị rồi dịch con trỏ, ++*p tăng giá trị (trả mới).",
      steps: [
        "x = (*p)++: tăng giá trị a[0] từ 1 lên 2, trả giá trị cũ → x = 1, a[0] = 2, p vẫn trỏ a[0].",
        "y = *p++: đọc giá trị tại p lúc này (a[0] = 2!), rồi tăng con trỏ p → &a[1]. Vậy y = 2.",
        "z = ++*p: tăng giá trị a[1] từ 5 lên 6 và trả 6 → z = 6, a[1] = 6.",
        "In ra: 1 2 6 2 6."
      ],
      trap: "Bẫy kép: y bằng 2 chứ không phải 1 vì dòng trước đã sửa a[0]; phương án \"1 5 6 2 6\" nhầm rằng *p++ đọc a[1] trước.",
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
      summary: "Biến cục bộ không được khởi tạo chứa giá trị rác; p là con trỏ hoang (wild pointer) trỏ tới địa chỉ ngẫu nhiên.",
      steps: [
        "Ghi *p = 5 vào vùng nhớ ngẫu nhiên là hành vi không xác định (Undefined Behavior): thường gây crash (segmentation fault), ghi đè bộ nhớ, hoặc tình cờ in 5.",
        "Trình biên dịch KHÔNG báo lỗi biên dịch (chỉ cảnh báo với -Wall)."
      ],
      trap: "Chỉ biến toàn cục hoặc static mới được khởi tạo mặc định bằng 0/nullptr.",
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
      summary: "Biến cục bộ thường (kể cả tham số và mảng cục bộ) nằm trên stack và bị hủy ngay khi hàm kết thúc → trả về địa chỉ của chúng tạo ra con trỏ treo.",
      steps: [
        "f1 (biến cục bộ x), f3 (tham số x), f4 (mảng cục bộ a decay thành &a[0]) đều trả về địa chỉ vùng nhớ stack đã bị hủy.",
        "f2 dùng biến static cục bộ: lưu ở vùng dữ liệu tĩnh, tồn tại suốt vòng đời chương trình → trả &x hoàn toàn an toàn."
      ],
      trap: "f4 trông \"khác\" vì trả tên mảng, nhưng tên mảng decay thành địa chỉ phần tử đầu của mảng cục bộ – vẫn bị treo.",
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
      summary: "Đọc khai báo theo quy tắc độ ưu tiên ([] cao hơn *):",
      steps: [
        "int (*p)[5]: dấu ngoặc làm p là CON TRỎ tới mảng 5 int → sizeof(p) = 8.",
        "int *q[5]: q là MẢNG 5 con trỏ int* → sizeof(q) = 5 × 8 = 40.",
        "*p có kiểu là cả mảng int[5] → sizeof(*p) = 5 × 4 = 20 (sizeof không thực thi truy cập bộ nhớ nên không lỗi dù p chưa khởi tạo)."
      ],
      trap: "Đảo ngược ý nghĩa của int (*p)[5] và int *q[5].",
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
      summary: "Theo chuẩn C/C++, E1[E2] được định nghĩa chính xác là *(E1 + E2). Phép cộng có tính giao hoán nên 2[a] ≡ *(2 + a) ≡ a[2].",
      steps: [
        "2[a] = a[2] = 1.",
        "*(a + 3) = a[3] = 9; 1[a] = a[1] = 7.",
        "9 - 7 = 2 → in ra: 1 2."
      ],
      trap: "Nghĩ 2[a] sai cú pháp và chọn \"Lỗi biên dịch\".",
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
      summary: "Hàm sw hoán đổi hai BẢN SAO con trỏ a, b chứ không hoán đổi giá trị x, y. Tuy nhiên sau khi đổi, a trỏ tới y và b trỏ tới x.",
      steps: [
        "Ban đầu a = &x (2), b = &y (5).",
        "Hoán đổi con trỏ cục bộ: a = &y, b = &x.",
        "*a = *a + *b ghi vào biến mà a đang trỏ (chính là y!): y = 5 + 2 = 7.",
        "x vẫn bằng 2 → in ra: 2 7."
      ],
      trap: "Bẫy 1: nghĩ hàm hoán vị x, y (ra 5 2). Bẫy 2: quên sau khi đổi a trỏ y nên ghi nhầm vào x (ra 7 5).",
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
      summary: "Ép sang char* làm bước nhảy con trỏ trở thành 1 byte.",
      steps: [
        "c + 8 dịch 8 byte = 2 phần tử int → trỏ tới đầu a[2] (= 3). Ép lại int* rồi giải tham chiếu *p = 3.",
        "c[4] là byte đầu tiên (địa chỉ thấp nhất) của a[1] = 2.",
        "Trên máy little-endian, 2 lưu là 0x02 0x00 0x00 0x00 → byte đầu c[4] = 2. Kết quả: 3 2."
      ],
      trap: "Tính c + 8 như int* (nhảy 8 phần tử, ra ngoài mảng) hoặc tưởng c[4] = a[4].",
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
      summary: "Có tổng cộng 4 lần gọi new: 1 lần cấp mảng con trỏ m và 3 lần cấp 3 hàng. Lệnh delete[] m chỉ giải phóng mảng con trỏ, KHÔNG tự động giải phóng các vùng mà m[i] trỏ tới.",
      steps: [
        "3 khối nhớ của 3 hàng (new int[1], new int[2], new int[3]) không được delete[] và mất địa chỉ → rò rỉ 3 khối (24 byte).",
        "Cách đúng: duyệt for (int i = 0; i < 3; i++) delete[] m[i]; TRƯỚC, sau đó mới delete[] m;."
      ],
      trap: "Đếm 6 = tổng số phần tử int (1+2+3) – câu hỏi hỏi số KHỐI nhớ (allocations).",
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
      summary: "Mỗi lần kiểm tra điều kiện, *s++ đọc ký tự rồi LUÔN tăng s – kể cả ở lần cuối đọc ký tự '\\0' làm vòng lặp dừng.",
      steps: [
        "5 ký tự 'h','e','l','l','o' đều khác 0 → n tăng lên 5.",
        "Lần thứ 6: đọc *s = '\\0' (false → dừng), nhưng s++ VẪN chạy → s trỏ ngay SAU '\\0'.",
        "Do đó *(s - 1) chính là '\\0' → ép sang int bằng 0. Kết quả: 5 0."
      ],
      trap: "Nghĩ s dừng tại '\\0' nên *(s - 1) là 'o' (mã ASCII 111).",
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
      summary: "Tên mảng không phải là biến con trỏ: nó đại diện cho vùng nhớ cố định, không phải lvalue có thể gán hay tăng giảm.",
      steps: [
        "(2) a++ cố thay đổi địa chỉ của mảng → LỖI BIÊN DỊCH.",
        "(1) p++ hợp lệ vì p là biến con trỏ thật.",
        "(3) *(a + 1) = 9 và (4) p = a + 4 chỉ dùng giá trị địa chỉ (decay) của a → hợp lệ."
      ],
      trap: "Đánh đồng hoàn toàn giữa mảng và con trỏ.",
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
      summary: "Hiệu hai con trỏ cùng mảng tính theo đơn vị kích thước của KIỂU mà con trỏ trỏ tới.",
      steps: [
        "&a[7] - a: hai con trỏ int* → chênh lệch 7 phần tử int → 7.",
        "(char*)&a[7] - (char*)a: hai con trỏ char* (1 byte) → chênh lệch 7 × 4 = 28 byte."
      ],
      trap: "Nghĩ hiệu con trỏ luôn là số byte.",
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
      summary: "Phân biệt a (decay thành int*, bước nhảy 4 byte) với &a (kiểu int (*)[5] – con trỏ tới CẢ MẢNG, bước nhảy 20 byte).",
      steps: [
        "&a + 1 nhảy qua toàn bộ mảng 5 phần tử → trỏ ngay sau a[4].",
        "Ép về int* rồi lùi 1 phần tử (p - 1) → trỏ đúng a[4] = 5.",
        "*(a + 1) = a[1] = 2 → in ra: 5 2."
      ],
      trap: "Coi &a + 1 giống hệt a + 1.",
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
      summary: "delete p chỉ giải phóng vùng nhớ trên heap, KHÔNG tự đổi giá trị bất kỳ con trỏ nào.",
      steps: [
        "Ta tự gán p = nullptr nên (p == nullptr) là true → 1.",
        "q vẫn giữ địa chỉ cũ (con trỏ treo) chứ không thành nullptr → (q == nullptr) là false → 0."
      ],
      trap: "Nghĩ sau delete p thì cả p và q đều thành nullptr.",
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
      summary: "Các cặp cấp phát/giải phóng phải khớp tuyệt đối: malloc/calloc/realloc ↔ free; new ↔ delete; new[] ↔ delete[].",
      steps: [
        "Dùng lẫn malloc với delete[] là hành vi không xác định (AddressSanitizer báo \"alloc-dealloc-mismatch\").",
        "Code vẫn biên dịch được (ép (int*) từ void* hợp lệ), nhưng new[] có thể lưu thêm metadata và dùng allocator khác malloc."
      ],
      trap: "Tưởng malloc và new[] hoàn toàn tương đương.",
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
      summary: "Thay đổi giá trị con trỏ (p++) là cục bộ trong hàm, nhưng thay đổi dữ liệu qua con trỏ (*p = 9) tác động trực tiếp lên vùng nhớ thật.",
      steps: [
        "p nhận bản sao địa chỉ &a[0].",
        "p++ dịch p sang &a[1].",
        "*p = 9 ghi 9 vào a[1] → mảng thành {1, 9, 3} → in \"193\"."
      ],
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
      summary: "Công thức sizeof(a)/sizeof(*a) chỉ đếm số phần tử đúng với MẢNG thật, không đúng với con trỏ.",
      steps: [
        "Với mảng a: sizeof(a) = 6 × 4 = 24, sizeof(*a) = 4 → 24 / 4 = 6.",
        "Với con trỏ p (64-bit): sizeof(p) = 8, sizeof(*p) = 4 → 8 / 4 = 2."
      ],
      trap: "Áp công thức đếm phần tử mảng cho con trỏ.",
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
      summary: "Lệnh hoán đổi đổi chỗ hai CON TRỎ trong mảng a, không hề thay đổi giá trị của x và y (kỹ thuật sắp xếp gián tiếp).",
      steps: [
        "*a[0] = 3 > *a[1] = 1 nên hoán đổi a[0] và a[1].",
        "Sau đó: a[0] = &y (*a[0] = 1), a[1] = &x (*a[1] = 3).",
        "x vẫn là 3, y vẫn là 1 → in ra: 1 3 3 1."
      ],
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
      summary: "Duyệt ngược xâu từ ký tự cuối về đầu bằng con trỏ.",
      steps: [
        "p bắt đầu ở 'T' (s + 3).",
        "Vòng while (p > s) in *p rồi lùi p: in 'T', 'S', 'U'. Khi p == s thì dừng.",
        "Lệnh cuối in *p = 'H' → tổng \"TSUH\".",
        "Viết p > s thay vì p >= s để tránh tạo con trỏ s - 1 (ra ngoài mảng là UB)."
      ],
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
      summary: "Kết hợp số học con trỏ với mảng cấp phát động.",
      steps: [
        "*q = p[3] = 8, *p = p[0] = 2 → *q - *p = 6.",
        "q - p = 3 phần tử.",
        "p[q - p - 1] = p[3 - 1] = p[2] = 6 → in ra: 6 3 6."
      ],
      trap: "Tính q - p theo byte (ra 12).",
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
      summary: "Phân biệt 3 cách cấp phát động mảng với new[]: không ngoặc (rác), () (toàn 0), và {7} (phần thiếu = 0).",
      steps: [
        "new int[3] (không ngoặc) → không khởi tạo (giá trị rác – câu 28 đề 2024.1).",
        "new int[3]() → value-initialization: mọi phần tử = 0 → b[1] = 0.",
        "new int[3]{7} → c[0] = 7, các phần tử còn thiếu tự khởi tạo 0 → c[2] = 0."
      ],
      trap: "Nghĩ {7} gán 7 cho tất cả phần tử.",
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
      summary: "int *&p là THAM CHIẾU tới một con trỏ int*: hàm thao tác trực tiếp trên biến p của main (không phải bản sao).",
      steps: [
        "Lần gọi 1: p tiến 2 phần tử → &a[2].",
        "Lần gọi 2: p tiến thêm 2 phần tử → &a[4].",
        "*p = a[4] = 5, p - a = 4 → in ra: 5 4."
      ],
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
      summary: "Chỉ số âm hoàn toàn hợp lệ miễn phần tử đích vẫn nằm trong biên mảng.",
      steps: [
        "p = &a[3] (giá trị 40).",
        "p[-2] = *(p - 2) = a[1] = 20.",
        "*(p - 3) = a[0] = 10; p[0] = a[3] = 40 → 10 + 40 = 50. Kết quả: 20 50."
      ],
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
      summary: "Hàm find trả về con trỏ tới phần tử tìm thấy hoặc nullptr.",
      steps: [
        "16 nằm ở a[3] nên r = &a[3] → r - a = 3 (chỉ số).",
        "7 không có trong mảng → s = nullptr → (s ? *s : -1) = -1 (an toàn, không giải tham chiếu nullptr).",
        "*(r - 1) + *(r + 1) = a[2] + a[4] = 15 + 23 = 38 → in ra: 3 -1 38."
      ],
      trap: "In ra giá trị 16 thay vì chỉ số r - a = 3.",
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
      summary: "Truyền &a (kiểu int**) cho phép hàm cấp phát động và gán địa chỉ mới vào chính biến a ở main.",
      steps: [
        "Mảng được điền: a = {0, 1, 4, 9}. Lưu ý cần ngoặc (*out)[i] vì [] ưu tiên hơn *.",
        "*(a + 2) + a[1] = 4 + 1 = 5.",
        "*a + 3[a] = a[0] + a[3] = 0 + 9 = 9 → in ra: 5 9."
      ],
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
      summary: "Cùng là phép += 2 nhưng bước nhảy con trỏ phụ thuộc kích thước kiểu dữ liệu được trỏ tới.",
      steps: [
        "pd là double* (8 byte/phần tử): pd += 2 dịch 2 × 8 = 16 byte → trỏ d[2] = 3.5.",
        "pc là char* (1 byte/phần tử): pc += 2 chỉ dịch 2 byte.",
        "Khoảng cách tính theo byte: (char*)pd - pc = 16 - 2 = 14 → in ra: 3.5 14."
      ],
      trap: "Nghĩ hai con trỏ cùng trỏ một vị trí vì đều += 2.",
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
      summary: "arr chứa hai con trỏ trỏ vào s1 và s2; pp trỏ vào mảng arr.",
      steps: [
        "(*pp)[1] = arr[0][1] = s1[1] = 'Q' → s1 thành \"aQc\".",
        "*(pp + 1) = arr[1] = s2; + 2 trỏ tới s2[2] = 'W' → s2 thành \"xyW\".",
        "pp[0] = s2 đổi phần tử arr[0] sang trỏ tới s2 (s1 không bị ảnh hưởng).",
        "In ra: s1 = \"aQc\", s2 = \"xyW\", arr[0] = \"xyW\" → \"aQc xyW xyW\"."
      ],
      trap: "Tưởng pp[0] = s2 sao chép nội dung xâu vào s1 (gán con trỏ chỉ đổi địa chỉ).",
      slideRef: "C4 – Con trỏ cấp 2 & Xâu (tr. 27, 31)"
    }
  }
]);

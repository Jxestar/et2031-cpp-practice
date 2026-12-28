// PHẦN IV. XÂU KÝ TỰ, CHUỖI (40 câu)
window.ET2031_QUESTIONS = (window.ET2031_QUESTIONS || []).concat([
  {
    id: "P4-Q1", part: 4, num: 1, hard: true,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `char s[10] = "Ha\\0Noi";
cout << sizeof(s) << " " << strlen(s) << " "
     << sizeof("Ha\\0Noi") << " " << s + 3;`,
    options: { A: "7 2 7 Ha", B: "10 2 7 Noi", C: "10 6 7 Noi", D: "10 2 6 Noi" },
    answer: "B",
    explanation: {
      summary: "Phân biệt sizeof mảng (kích thước khai báo), strlen (đếm tới '\\0' đầu tiên), và sizeof literal xâu (tính cả '\\0' cuối).",
      steps: [
        "sizeof(s) = kích thước mảng = 10.",
        "strlen(s) gặp '\\0' ở chỉ số 2 nên dừng → 2.",
        "sizeof(\"Ha\\0Noi\") = 6 ký tự ('H','a','\\0','N','o','i') + 1 ký tự '\\0' kết thúc = 7.",
        "s + 3 trỏ tới 'N' → in \"Noi\" (dữ liệu sau '\\0' vẫn nằm trong mảng). Kết quả: 10 2 7 Noi."
      ],
      trap: "Coi strlen = 6 vì nhìn thấy 6 chữ cái.",
      source: "Nâng cấp câu 5 bài tập trên lớp (sizeof/strlen)",
      slideRef: "C2 (tr. 7, 11) & C4 (tr. 12)"
    }
  },
  {
    id: "P4-Q2", part: 4, num: 2, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "Lap Trinh 2024";
for (int i = 0; s[i] != '\\0'; i++)
  if (isalpha(s[i])) s[i] ^= 32;
cout << s;`,
    options: { A: "lap trinh 2024", B: "Lap Trinh 2024", C: "lAP tRINH 2024", D: "LAP TRINH 2024" },
    answer: "C",
    explanation: {
      summary: "Trong ASCII, chữ hoa và chữ thường cùng một chữ cái chỉ khác nhau đúng bit 5 (giá trị 32): 'A' = 65, 'a' = 97.",
      steps: [
        "XOR với 32 (^= 32) đảo bit 5 → biến chữ hoa thành thường và thường thành hoa.",
        "Chỉ áp dụng khi isalpha(s[i]) đúng nên dấu cách và số 2024 giữ nguyên → \"lAP tRINH 2024\"."
      ],
      source: "Biến thể câu 32 đề 2024.1",
      slideRef: "C4 – Xâu ký tự (tr. 13)"
    }
  },
  {
    id: "P4-Q3", part: 4, num: 3, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "DHBK Ha Noi";
char *p = strchr(s, ' ');
*p = '\\0';
cout << s << "|" << p + 1;`,
    options: { A: "DHBK| Ha Noi", B: "DHBK|", C: "DHBK Ha Noi|Ha Noi", D: "DHBK|Ha Noi" },
    answer: "D",
    explanation: {
      summary: "strchr(s, ' ') trả về con trỏ tới dấu cách đầu tiên. Ghi '\\0' vào đó cắt xâu thành hai phần.",
      steps: [
        "s kết thúc tại vị trí dấu cách đầu → \"DHBK\".",
        "p + 1 trỏ tới 'H' → \"Ha Noi\" → in ra \"DHBK|Ha Noi\"."
      ],
      source: "Biến thể câu 39 đề 2024.1",
      slideRef: "C4 – Con trỏ và xâu ký tự (tr. 31)"
    }
  },
  {
    id: "P4-Q4", part: 4, num: 4, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "C:\\\\new\\table";
cout << strlen(s) << " " << sizeof(s);`,
    options: { A: "13 14", B: "11 12", C: "12 13", D: "10 11" },
    answer: "B",
    explanation: {
      summary: "Mỗi chuỗi thoát (escape sequence) chỉ chiếm ĐÚNG 1 ký tự trong xâu.",
      steps: [
        "\\\\ là 1 ký tự '\\' (lưu ý: không có \\n vì dấu \\ thứ hai đã ghép với dấu \\ đầu!).",
        "\\t là 1 ký tự TAB.",
        "Đếm từng ký tự: C, :, \\, n, e, w, TAB, a, b, l, e → 11 ký tự.",
        "strlen(s) = 11, sizeof(s) = 11 + 1 ('\\0') = 12."
      ],
      trap: "Đếm số ký tự nhìn thấy trong mã nguồn (13) hoặc tách nhầm \\n.",
      source: "Nâng cấp câu 20 đề 2024.1 (đếm ký tự)",
      slideRef: "C2 – Các ký tự đặc biệt (tr. 7)"
    }
  },
  {
    id: "P4-Q5", part: 4, num: 5, hard: false,
    prompt: "Dòng nào gây LỖI BIÊN DỊCH?",
    code: `const char *p = "abc";
char s[] = "abc";
s[0] = 'X';  // (1)
p = s;       // (2)
p[1] = 'Y';  // (3)
s[1] = p[2]; // (4)`,
    options: { A: "(4)", B: "(3)", C: "(1)", D: "(2)" },
    answer: "B",
    explanation: {
      summary: "p có kiểu const char*: được phép đổi địa chỉ mà p trỏ tới, nhưng KHÔNG được ghi dữ liệu qua p (kể cả khi p đang trỏ vào mảng s không const).",
      steps: [
        "(1) s là mảng char riêng → sửa được.",
        "(2) p trỏ sang s → hợp lệ.",
        "(3) p[1] = 'Y' cố ghi qua con trỏ const char* → LỖI BIÊN DỊCH.",
        "(4) Chỉ đọc p[2] → hợp lệ."
      ],
      slideRef: "C4 – Con trỏ và xâu (tr. 31)"
    }
  },
  {
    id: "P4-Q6", part: 4, num: 6, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char a[] = "hi", b[] = "hi";
string x = "hi", y = "hi";
cout << (a == b) << (x == y) << (strcmp(a, b) == 0) << (x == a);`,
    options: { A: "1111", B: "0011", C: "0111", D: "0101" },
    answer: "C",
    explanation: {
      summary: "So sánh hai mảng char bằng == chỉ so ĐỊA CHỈ; còn std::string::operator== và strcmp so NỘI DUNG.",
      steps: [
        "a == b: hai mảng ở hai địa chỉ khác nhau → 0.",
        "x == y: so nội dung std::string → 1.",
        "strcmp(a, b) == 0: bằng nhau trả 0 → 1.",
        "x == a: std::string có overload so sánh với const char* → 1. Kết quả: 0111."
      ],
      slideRef: "C4 – Xâu ký tự (tr. 12)"
    }
  },
  {
    id: "P4-Q7", part: 4, num: 7, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << (strcmp("abc", "abd") < 0)
     << (strcmp("Zebra", "apple") < 0)
     << (strcmp("app", "apple") < 0);`,
    options: { A: "101", B: "111", C: "011", D: "110" },
    answer: "B",
    explanation: {
      summary: "strcmp so sánh từng ký tự theo MÃ ASCII, dừng ở vị trí khác nhau đầu tiên.",
      steps: [
        "\"abc\" vs \"abd\": 'c'(99) < 'd'(100) → âm → 1.",
        "\"Zebra\" vs \"apple\": 'Z'(90) < 'a'(97) → mọi chữ HOA đều nhỏ hơn mọi chữ thường → 1.",
        "\"app\" vs \"apple\": ở vị trí 3, '\\0'(0) < 'l' → tiền tố luôn nhỏ hơn → 1. Tổng: 111."
      ],
      trap: "So sánh theo thứ tự từ điển tiếng Anh thông thường (nghĩ Zebra > apple).",
      slideRef: "C2 – Mã ASCII (tr. 6)"
    }
  },
  {
    id: "P4-Q8", part: 4, num: 8, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[20] = "ab";
strcat(s, "cd");
strncat(s, "efgh", 2);
cout << s << strlen(s);`,
    options: { A: "abef4", B: "abcdef8", C: "abcdef6", D: "abcdefgh8" },
    answer: "C",
    explanation: {
      summary: "strcat nối toàn bộ xâu; strncat nối tối đa n ký tự đầu và luôn tự thêm '\\0'.",
      steps: [
        "strcat(s, \"cd\") → \"abcd\".",
        "strncat(s, \"efgh\", 2) → nối \"ef\" và '\\0' → \"abcdef\".",
        "strlen(s) = 6 → in \"abcdef6\"."
      ],
      slideRef: "C4 – Xâu ký tự (tr. 12)"
    }
  },
  {
    id: "P4-Q9", part: 4, num: 9, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "programming";
cout << s.find('g') << " " << s.rfind('g') << " " << s.substr(3, 4);`,
    options: { A: "3 10 gr", B: "3 10 gram", C: "4 11 gram", D: "3 10 gramm" },
    answer: "B",
    explanation: {
      summary: "Chỉ số string bắt đầu từ 0; substr(pos, len) lấy len ký tự bắt đầu từ pos.",
      steps: [
        "p(0) r(1) o(2) g(3) r(4) a(5) m(6) m(7) i(8) n(9) g(10).",
        "find('g') = 3; rfind('g') = 10.",
        "substr(3, 4) lấy 4 ký tự từ vị trí 3 → \"gram\"."
      ],
      trap: "Hiểu nhầm tham số thứ 2 của substr là vị trí kết thúc (như Python/Java).",
      slideRef: "C4 – Xâu ký tự"
    }
  },
  {
    id: "P4-Q10", part: 4, num: 10, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "abc";
cout << (s.find('z') == string::npos) << " " << (int)s.find('z');`,
    options: { A: "1 3", B: "0 -1", C: "1 -1", D: "0 0" },
    answer: "C",
    explanation: {
      summary: "Khi không tìm thấy, string::find trả về string::npos (giá trị max của size_t, toàn bit 1).",
      steps: [
        "s.find('z') == string::npos đúng → 1.",
        "Ép size_t toàn bit 1 sang int (32-bit bù 2) → -1. Kết quả: 1 -1."
      ],
      trap: "Viết if (s.find(x)) sẽ sai vì vị trí 0 cho false còn npos lại cho true.",
      slideRef: "C4 – Xâu ký tự"
    }
  },
  {
    id: "P4-Q11", part: 4, num: 11, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char c = 'A' + 2;
cout << c << " " << c + 1 << " " << (char)(c + 1);`,
    options: { A: "C 68 68", B: "C D D", C: "67 68 D", D: "C 68 D" },
    answer: "D",
    explanation: {
      summary: "Trong biểu thức số học, char được nâng kiểu lên int (integral promotion).",
      steps: [
        "c = 'A' + 2 = 67 = 'C' (kiểu char → cout in 'C').",
        "c + 1 có kiểu int = 68 → cout in số 68.",
        "(char)(c + 1) ép về char → in 'D'. Kết quả: C 68 D."
      ],
      slideRef: "C2 – Ký tự & Mã ASCII (tr. 6)"
    }
  },
  {
    id: "P4-Q12", part: 4, num: 12, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int x = 2024, i = 0;
char buf[10];
do {
  buf[i++] = x % 10 + '0';
  x /= 10;
} while (x);
buf[i] = '\\0';
cout << buf << " " << i;`,
    options: { A: "202 3", B: "2024 4", C: "4202 4", D: "4202 5" },
    answer: "C",
    explanation: {
      summary: "x % 10 tách chữ số hàng đơn vị trước nên mảng buf lưu các chữ số theo thứ tự ngược.",
      steps: [
        "Lần lượt ghi '4', '2', '0', '2' và i tăng lên 4.",
        "Ghi buf[4] = '\\0' → buf = \"4202\", i = 4 → in \"4202 4\"."
      ],
      source: "Biến thể câu 22 đề 2024.1 (đổi số ra xâu)",
      slideRef: "C4 – Xâu ký tự (tr. 13)"
    }
  },
  {
    id: "P4-Q13", part: 4, num: 13, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `const char *s = "size(1024)";
const char *p = strchr(s, '(') + 1;
int v = 0;
while (isdigit(*p)) v = v * 10 + (*p++ - '0');
cout << v + 1;`,
    options: { A: "1025", B: "5", C: "1024", D: "10241" },
    answer: "A",
    explanation: {
      summary: "Thuật toán chuyển chuỗi chữ số thành số nguyên (tương tự atoi).",
      steps: [
        "p bắt đầu ngay sau '(' tức ở '1', đọc lần lượt '1','0','2','4' rồi dừng ở ')'.",
        "v = 1024 (kiểu int) → v + 1 = 1025."
      ],
      trap: "Nghĩ v + 1 là nối xâu thành \"10241\".",
      source: "Liên hệ hàm get_value() đề 2023.1 (tự luận)",
      slideRef: "C4 – Đổi xâu thành số (tr. 13)"
    }
  },
  {
    id: "P4-Q14", part: 4, num: 14, hard: false,
    prompt: "Hàm Process() trả về gì với lời gọi Process(\"Bach Khoa\", 4)?",
    code: `char *Process(const char *src, int n) {
  int len = strlen(src);
  char *dst = new char[n + 1];
  for (int i = 0; i < n; i++) dst[i] = src[len - n + i];
  dst[n] = 0;
  return dst;
}`,
    options: { A: "\"Khoa\"", B: "\"Bach\"", C: "\"aohK\"", D: "\"h Kh\"" },
    answer: "A",
    explanation: {
      summary: "Hàm lấy n ký tự bên PHẢI của xâu (giống hàm RIGHT trong Excel).",
      steps: [
        "len = strlen(\"Bach Khoa\") = 9, n = 4 → len - n = 5.",
        "Chép src[5..8] = \"Khoa\" và thêm dst[4] = '\\0'."
      ],
      source: "Biến thể câu 6 đề 2022.1 (lấy n ký tự bên trái)",
      slideRef: "C4 – Xâu & Cấp phát động (tr. 29, 31)"
    }
  },
  {
    id: "P4-Q15", part: 4, num: 15, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `bool pal(const char *s) {
  int i = 0, j = strlen(s);
  while (i < j)
    if (s[i++] != s[j--]) return false;
  return true;
}
int main() { cout << pal("aba") << pal("a") << pal(""); }`,
    options: { A: "011", B: "111", C: "001", D: "000" },
    answer: "C",
    explanation: {
      summary: "Lỗi lệch 1 (off-by-one): j khởi tạo bằng strlen(s) trỏ vào ký tự '\\0' thay vì strlen(s) - 1!",
      steps: [
        "pal(\"aba\"): so s[0] ('a') với s[3] ('\\0') → khác → 0.",
        "pal(\"a\"): so s[0] ('a') với s[1] ('\\0') → khác → 0.",
        "pal(\"\"): i = 0, j = 0 → không vào vòng lặp → trả true (1). Kết quả: 001."
      ],
      trap: "Nghĩ hàm kiểm tra đối xứng viết đúng và chọn 111.",
      slideRef: "C4 – Xâu kết thúc NULL (tr. 12)"
    }
  },
  {
    id: "P4-Q16", part: 4, num: 16, hard: true,
    prompt: "Người dùng nhập \"5\", Enter, \"Hello\", Enter. Cho biết kết quả in ra:",
    code: `int n;
string line;
cin >> n;
getline(cin, line);
cout << n << "[" << line << "]";`,
    options: { A: "5[ Hello]", B: "0[5]", C: "5[Hello]", D: "5[]" },
    answer: "D",
    explanation: {
      summary: "cin >> n đọc số 5 nhưng để lại ký tự xuống dòng '\\n' trong bộ đệm nhập.",
      steps: [
        "getline(cin, line) gặp ngay '\\n' còn sót lại → đọc xâu RỖNG \"\" và dừng ngay lập tức.",
        "In ra: 5[]. (Cách sửa: thêm cin.ignore(); trước getline.)"
      ],
      trap: "Nghĩ getline tự bỏ qua ký tự Enter sau cin >> n.",
      slideRef: "C2 – Vào/ra cin (tr. 12) & C4 (tr. 12)"
    }
  },
  {
    id: "P4-Q17", part: 4, num: 17, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "ab";
s = s + "cd" + 'e';
s += 'f' + 1;
cout << s << s.length();`,
    options: { A: "abcdef17", B: "abcde103 8", C: "abcdef1 7", D: "abcdeg6" },
    answer: "D",
    explanation: {
      summary: "'f' + 1 tính ra số nguyên 103, sau đó s += 103 gọi operator+=(char) chuyển 103 thành ký tự 'g'.",
      steps: [
        "s = s + \"cd\" + 'e' → \"abcde\".",
        "'f' (102) + 1 = 103 → ép ngầm sang char là 'g' → s thành \"abcdeg\".",
        "Độ dài = 6 → in \"abcdeg6\"."
      ],
      trap: "Nghĩ nối thêm \"f1\" hoặc chuỗi \"103\".",
      slideRef: "C2 – Ký tự là số nguyên (tr. 6)"
    }
  },
  {
    id: "P4-Q18", part: 4, num: 18, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = " Ky thuat lap trinh ";
int cnt = 0;
bool in = false;
for (int i = 0; s[i]; i++) {
  if (s[i] != ' ' && !in) { cnt++; in = true; }
  else if (s[i] == ' ') in = false;
}
cout << cnt;`,
    options: { A: "3", B: "4", C: "5", D: "6" },
    answer: "B",
    explanation: {
      summary: "Đếm số từ bằng biến trạng thái in: chỉ tăng cnt khi chuyển từ ngoài từ sang trong từ.",
      steps: [
        "Các từ trong xâu: \"Ky\", \"thuat\", \"lap\", \"trinh\" → 4 từ.",
        "Dấu cách ở đầu, cuối hay nhiều dấu cách liên tiếp không làm tăng sai bộ đếm."
      ],
      slideRef: "C4 – Duyệt xâu ký tự (tr. 12)"
    }
  },
  {
    id: "P4-Q19", part: 4, num: 19, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `void removeChar(char *s, char c) {
  int k = 0;
  for (int i = 0; s[i]; i++)
    if (s[i] != c) s[k++] = s[i];
  s[k] = 0;
}
int main() {
  char s[] = "banana";
  removeChar(s, 'a');
  cout << s << " " << sizeof(s);
}`,
    options: { A: "bnn 7", B: "bnn 4", C: "bnnana 7", D: "bnn 3" },
    answer: "A",
    explanation: {
      summary: "removeChar xóa mọi ký tự 'a' tại chỗ (còn \"bnn\"), nhưng sizeof(s) là kích thước tĩnh của mảng khai báo ban đầu.",
      steps: [
        "s ban đầu \"banana\" có 6 ký tự + '\\0' = 7 byte → sizeof(s) luôn bằng 7.",
        "Sau khi xóa 'a', s = \"bnn\" → in ra: bnn 7."
      ],
      source: "Liên hệ hàm remove() đề 2022.1 (tự luận)",
      slideRef: "C4 – Xâu & sizeof (tr. 12, 26)"
    }
  },
  {
    id: "P4-Q20", part: 4, num: 20, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << toupper('a') << (char)toupper('b');`,
    options: { A: "A66", B: "AB", C: "65B", D: "6566" },
    answer: "C",
    explanation: {
      summary: "Hàm toupper() và tolower() trong <cctype> có kiểu trả về là int, không phải char!",
      steps: [
        "toupper('a') trả về int 65 → cout in số \"65\".",
        "(char)toupper('b') ép 66 sang char → cout in 'B'. Kết quả: \"65B\"."
      ],
      trap: "Tưởng toupper trả về char nên chọn \"AB\".",
      slideRef: "C2 – Kiểu char & int (tr. 6)"
    }
  },
  {
    id: "P4-Q21", part: 4, num: 21, hard: false,
    prompt: "Cho biết kết quả in ra (hệ 64-bit):",
    code: `const char *arr[] = {"one", "three", "seven"};
cout << sizeof(arr) << " " << strlen(arr[1]) << " " << sizeof(arr[2]);`,
    options: { A: "24 5 6", B: "24 5 8", C: "3 5 8", D: "15 5 6" },
    answer: "B",
    explanation: {
      summary: "arr là mảng 3 con trỏ const char*, mỗi con trỏ chiếm 8 byte (64-bit).",
      steps: [
        "sizeof(arr) = 3 × 8 = 24.",
        "strlen(arr[1]) = strlen(\"three\") = 5.",
        "arr[2] là một con trỏ const char* → sizeof(arr[2]) = 8 (không phải độ dài xâu \"seven\")."
      ],
      slideRef: "C4 – Con trỏ & sizeof (tr. 26, 31)"
    }
  },
  {
    id: "P4-Q22", part: 4, num: 22, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "hello";
s.erase(1, 2);
s.insert(0, "Y");
s.replace(2, 1, "XYZ");
cout << s << s.size();`,
    options: { A: "YXYZlo6", B: "YhXYZlo7", C: "YhlXYZ6", D: "YhXYZo6" },
    answer: "D",
    explanation: {
      summary: "Lần vết từng thao tác chỉnh sửa trên std::string.",
      steps: [
        "Ban đầu: \"hello\".",
        "erase(1, 2): xóa 2 ký tự từ vị trí 1 (\"el\") → \"hlo\".",
        "insert(0, \"Y\"): chèn \"Y\" vào đầu → \"Yhlo\".",
        "replace(2, 1, \"XYZ\"): thay 1 ký tự ở vị trí 2 ('l') bằng \"XYZ\" → \"YhXYZo\", kích thước 6 → \"YhXYZo6\"."
      ],
      slideRef: "C4 – Xâu ký tự"
    }
  },
  {
    id: "P4-Q23", part: 4, num: 23, hard: true,
    prompt: "Cho biết kết quả in ra (char có dấu, như g++ trên x86):",
    code: `char c = 200;
cout << (int)c << " " << (c > 100);`,
    options: { A: "200 0", B: "-56 0", C: "200 1", D: "-56 1" },
    answer: "B",
    explanation: {
      summary: "char có dấu chỉ biểu diễn từ -128 đến 127. Giá trị 200 bị tràn và hiểu theo bù 2 thành 200 - 256 = -56.",
      steps: [
        "200 = 1100 1000₂ → theo bù 2 là -56 → (int)c = -56.",
        "-56 > 100 là sai → 0. Kết quả: -56 0."
      ],
      trap: "Khi đếm tần suất ký tự có mã > 127 (như UTF-8 tiếng Việt), cnt[c]++ sẽ ra chỉ số âm nếu không ép (unsigned char)c.",
      slideRef: "C2 – Vùng giá trị char (tr. 9)"
    }
  },
  {
    id: "P4-Q24", part: 4, num: 24, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << atoi("12abc") + atoi("abc12") << " " << stoi(" -7x");`,
    options: { A: "12 -7", B: "12abc12 -7", C: "24 -7", D: "0 0" },
    answer: "A",
    explanation: {
      summary: "atoi/stoi bỏ khoảng trắng đầu, đọc dấu và các chữ số liên tiếp, dừng ngay tại ký tự không phải chữ số.",
      steps: [
        "atoi(\"12abc\") = 12.",
        "atoi(\"abc12\") = 0 (không có chữ số ở đầu; atoi trả 0 thay vì ném ngoại lệ như stoi).",
        "stoi(\" -7x\") = -7 → kết quả: 12 -7."
      ],
      slideRef: "C4 – Đổi xâu thành số (tr. 13)"
    }
  },
  {
    id: "P4-Q25", part: 4, num: 25, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char hexd(int a) { return a < 10 ? a | 0x30 : a - 10 + 'a'; }
int main() {
  int x = 0xBE;
  cout << hexd(x >> 4) << hexd(x & 15) << hexd(7);
}`,
    options: { A: "11147", B: "BE7", C: "be7", D: "eb7" },
    answer: "C",
    explanation: {
      summary: "Hàm hexd đổi giá trị 0..15 thành ký tự hệ 16 chữ thường ('0'..'9', 'a'..'f').",
      steps: [
        "x = 0xBE: 4 bit cao x >> 4 = 0xB = 11 → 11 - 10 + 'a' = 'b'.",
        "4 bit thấp x & 15 = 0xE = 14 → 14 - 10 + 'a' = 'e'.",
        "hexd(7): 7 | 0x30 = 0x37 = '7' → in \"be7\"."
      ],
      source: "Biến thể câu 20 đề 2022.1 (hàm convert)",
      slideRef: "C2 – Hệ cơ số 16 & Bitwise (tr. 6, 19)"
    }
  },
  {
    id: "P4-Q26", part: 4, num: 26, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string a = "10", b = "9";
cout << (a < b) << (stoi(a) < stoi(b));`,
    options: { A: "10", B: "11", C: "01", D: "00" },
    answer: "A",
    explanation: {
      summary: "So sánh std::string là so sánh từ điển từng ký tự một, KHÔNG so sánh theo giá trị số.",
      steps: [
        "\"10\" < \"9\": xét ký tự đầu '1'(49) < '9'(57) → đúng (1).",
        "stoi(a) < stoi(b): 10 < 9 → sai (0). In ra: 10."
      ],
      slideRef: "C2 – Mã ASCII (tr. 6)"
    }
  },
  {
    id: "P4-Q27", part: 4, num: 27, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "mississippi";
cout << count(s.begin(), s.end(), 's') << s.find("ss", 3);`,
    options: { A: "35", B: "25", C: "45", D: "42" },
    answer: "C",
    explanation: {
      summary: "find(sub, pos) tìm lần xuất hiện đầu tiên bắt đầu từ chỉ số >= pos.",
      steps: [
        "Trong \"mississippi\" có 4 chữ 's' → count = 4.",
        "m(0) i(1) s(2) s(3) i(4) s(5) s(6) ...: bắt đầu tìm \"ss\" từ vị trí 3 (\"sissippi\") → tìm thấy ở chỉ số 5.",
        "In liền 4 và 5 → \"45\"."
      ],
      slideRef: "C4 – Xâu ký tự"
    }
  },
  {
    id: "P4-Q28", part: 4, num: 28, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `char d[6] = "xxxxx";
strncpy(d, "Hi", 4);
cout << d << " " << d[4];`,
    options: { A: "Hix x", B: "Hixxx x", C: "Hi (d[4] là ký tự rỗng)", D: "Hi x" },
    answer: "D",
    explanation: {
      summary: "strncpy(d, src, n) chép src; nếu src ngắn hơn n thì đệm thêm '\\0' cho đủ ĐÚNG n byte, các byte sau n giữ nguyên.",
      steps: [
        "d[0..3] nhận 'H', 'i', '\\0', '\\0'.",
        "d[4] giữ nguyên 'x' (d[5] vẫn là '\\0').",
        "cout << d dừng ở d[2] ('\\0') → in \"Hi\"; d[4] in 'x' → \"Hi x\"."
      ],
      trap: "Lưu ý chiều ngược lại: nếu src dài >= n thì strncpy KHÔNG thêm '\\0'.",
      slideRef: "C4 – Xâu ký tự (tr. 12)"
    }
  },
  {
    id: "P4-Q29", part: 4, num: 29, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `const char *s = "ABCDE";
cout << s + 2 << " " << *(s + 2) << " " << s[4] - s[0];`,
    options: { A: "CDE C 4", B: "CDE 67 4", C: "CDE C E", D: "C C 4" },
    answer: "A",
    explanation: {
      summary: "Phân biệt con trỏ const char* (in cả xâu), char (in 1 ký tự), và hiệu hai char (ra kiểu int).",
      steps: [
        "s + 2 có kiểu const char* trỏ tới 'C' → in \"CDE\".",
        "*(s + 2) có kiểu char → in 'C'.",
        "s[4] - s[0] = 'E' - 'A' = 69 - 65 = 4 (kiểu int) → in 4. Kết quả: CDE C 4."
      ],
      slideRef: "C4 – Con trỏ và xâu ký tự (tr. 31)"
    }
  },
  {
    id: "P4-Q30", part: 4, num: 30, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char buf[20];
sprintf(buf, "%03d|%-3s|%x", 7, "ab", 255);
cout << buf;`,
    options: { A: "007|ab |ff", B: "007|ab |FF", C: "007| ab|255", D: "7|ab|ff" },
    answer: "A",
    explanation: {
      summary: "Phân tích từng đặc tả định dạng của sprintf.",
      steps: [
        "%03d với 7: rộng 3, đệm số 0 bên trái → \"007\".",
        "%-3s với \"ab\": rộng 3, dấu '-' căn TRÁI (đệm khoảng trắng bên phải) → \"ab \".",
        "%x với 255: hệ 16 chữ thường → \"ff\" (%X mới là \"FF\"). Tổng: \"007|ab |ff\"."
      ],
      slideRef: "C2 – Định dạng vào/ra"
    }
  },
  {
    id: "P4-Q31", part: 4, num: 31, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `printf("%c%d", 66, 'B');`,
    options: { A: "B66", B: "BB", C: "66B", D: "6666" },
    answer: "A",
    explanation: {
      summary: "Với printf, đặc tả định dạng quyết định cách diễn giải đối số.",
      steps: [
        "%c in số 66 dưới dạng ký tự ASCII → 'B'.",
        "%d in ký tự 'B' dưới dạng số nguyên → 66 → \"B66\"."
      ],
      slideRef: "C1 (tr. 4) & C2 (tr. 6)"
    }
  },
  {
    id: "P4-Q32", part: 4, num: 32, hard: false,
    prompt: "Người dùng nhập \"abcdefg\" rồi Enter. Cho biết kết quả in ra:",
    code: `char s[5];
cin.getline(s, 5);
cout << s << strlen(s);`,
    options: { A: "abcd4", B: "abcd5", C: "abcde5", D: "abcdefg7" },
    answer: "A",
    explanation: {
      summary: "cin.getline(s, n) đọc tối đa n - 1 ký tự và luôn chừa 1 byte cuối cho ký tự '\\0'.",
      steps: [
        "n = 5 → đọc tối đa 4 ký tự: \"abcd\" + '\\0'.",
        "strlen(s) = 4 → in \"abcd4\"."
      ],
      slideRef: "C4 – Nhập xâu cin.getline (tr. 12)"
    }
  },
  {
    id: "P4-Q33", part: 4, num: 33, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `char a[10] = "#########";
const char *s = "Hi!yz";
char *d = a;
while ((*d++ = *s++) != '!');
cout << a;`,
    options: { A: "Hi!yz", B: "Hi!######", C: "Hi!", D: "Hi######" },
    answer: "B",
    explanation: {
      summary: "Vòng lặp chép từng ký tự và dừng ngay sau khi chép '!', KHÔNG chép ký tự '\\0' vào mảng a.",
      steps: [
        "3 ký tự đầu của a bị ghi đè thành 'H', 'i', '!'.",
        "6 ký tự '#' còn lại và '\\0' gốc ở a[9] vẫn giữ nguyên.",
        "cout << a in từ đầu đến a[9] → \"Hi!######\"."
      ],
      trap: "Nghĩ sau khi chép xong tự động có '\\0' sau dấu '!'.",
      slideRef: "C4 – Con trỏ và xâu (tr. 31)"
    }
  },
  {
    id: "P4-Q34", part: 4, num: 34, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `int v = 0;
for (char c : string("Education"))
  switch (tolower(c)) {
    case 'a': case 'e': case 'i': case 'o': case 'u':
      v++;
  }
cout << v;`,
    options: { A: "4", B: "1", C: "9", D: "5" },
    answer: "D",
    explanation: {
      summary: "Đếm số nguyên âm (không phân biệt hoa/thường nhờ tolower) trong từ \"Education\".",
      steps: [
        "Các nguyên âm: 'E'→'e', 'u', 'a', 'i', 'o' → đủ 5 nguyên âm → v = 5."
      ],
      slideRef: "C4 – Duyệt xâu ký tự"
    }
  },
  {
    id: "P4-Q35", part: 4, num: 35, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `const char *a[] = {"pear", "Apple", "fig"};
for (int i = 0; i < 2; i++)
  for (int j = 0; j < 2 - i; j++)
    if (strcmp(a[j], a[j + 1]) > 0) {
      const char *t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
    }
cout << a[0] << " " << a[2];`,
    options: { A: "Apple fig", B: "pear fig", C: "fig pear", D: "Apple pear" },
    answer: "D",
    explanation: {
      summary: "Sắp xếp tăng dần mảng con trỏ xâu theo thứ tự mã ASCII (strcmp).",
      steps: [
        "'A'(65) < 'f'(102) < 'p'(112) → mảng sau sắp xếp: {\"Apple\", \"fig\", \"pear\"}.",
        "a[0] = \"Apple\", a[2] = \"pear\" → in \"Apple pear\"."
      ],
      slideRef: "C4 – Sắp xếp & Con trỏ xâu"
    }
  },
  {
    id: "P4-Q36", part: 4, num: 36, hard: true,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "abc";
cout << s + "d" << " " << "abc" + 1;`,
    options: { A: "abcd b", B: "abcd abc1", C: "Lỗi biên dịch", D: "abcd bc" },
    answer: "D",
    explanation: {
      summary: "s + \"d\" là phép nối std::string, còn \"abc\" + 1 là SỐ HỌC CON TRỎ trên literal const char[4]!",
      steps: [
        "s + \"d\" = \"abcd\".",
        "\"abc\" decay thành const char* trỏ vào 'a'; cộng 1 dịch sang 'b' → cout in \"bc\".",
        "Kết quả: \"abcd bc\"."
      ],
      trap: "Nghĩ \"abc\" + 1 báo lỗi biên dịch hoặc nối ra \"abc1\" như Java/JS.",
      slideRef: "C4 – Con trỏ và xâu (tr. 24, 31)"
    }
  },
  {
    id: "P4-Q37", part: 4, num: 37, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "aaaa";
for (int i = 0; i < strlen(s); i++) s[i + 1] = '\\0';
cout << s << strlen(s);`,
    options: { A: "aaaa4", B: "a1", C: "aa2", D: "a4" },
    answer: "B",
    explanation: {
      summary: "Điều kiện i < strlen(s) được tính LẠI ở mỗi bước lặp.",
      steps: [
        "i = 0 < strlen(\"aaaa\") = 4 → gán s[1] = '\\0' → s thành \"a\".",
        "Tăng i = 1: kiểm tra 1 < strlen(\"a\") = 1 → sai → dừng ngay!",
        "In ra: \"a1\"."
      ],
      slideRef: "C4 – Xâu kết thúc NULL (tr. 12)"
    }
  },
  {
    id: "P4-Q38", part: 4, num: 38, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `cout << strlen("") << sizeof("") << ('\\0' == 0) << ("0"[0] == 48);`,
    options: { A: "0110", B: "1111", C: "0111", D: "0011" },
    answer: "C",
    explanation: {
      summary: "Phân biệt xâu rỗng \"\", ký tự NULL '\\0' (mã 0) và ký tự chữ số '0' (mã ASCII 48).",
      steps: [
        "strlen(\"\") = 0.",
        "sizeof(\"\") = 1 (vẫn chứa 1 byte '\\0').",
        "'\\0' == 0 → 1.",
        "\"0\"[0] là ký tự '0' có mã 48 → 1. Kết quả: 0111."
      ],
      slideRef: "C2 – Hằng ký tự & xâu (tr. 6–7, 11)"
    }
  },
  {
    id: "P4-Q39", part: 4, num: 39, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `char s[] = "xyz";
for (int i = 0; s[i]; i++) s[i] = (s[i] - 'a' + 3) % 26 + 'a';
cout << s;`,
    options: { A: "xyz", B: "{|}", C: "ABC", D: "abc" },
    answer: "D",
    explanation: {
      summary: "Mã hóa Caesar dịch 3 vị trí có quay vòng modulo 26 trong bảng chữ cái thường.",
      steps: [
        "'x' (23) → (23 + 3) % 26 = 0 → 'a'.",
        "'y' (24) → 1 → 'b'; 'z' (25) → 2 → 'c'.",
        "Kết quả: \"abc\"."
      ],
      trap: "Không tính % 26 sẽ ra các ký tự '{', '|', '}' đứng sau 'z' trong ASCII.",
      slideRef: "C2 – Mã ASCII (tr. 6)"
    }
  },
  {
    id: "P4-Q40", part: 4, num: 40, hard: false,
    prompt: "Cho biết kết quả in ra:",
    code: `string s = "aaa";
size_t p;
while ((p = s.find("aa")) != string::npos) s.replace(p, 2, "b");
cout << s;`,
    options: { A: "ba", B: "bb", C: "aaa", D: "b" },
    answer: "A",
    explanation: {
      summary: "Mỗi lần tìm và thay \"aa\" đầu tiên bằng \"b\".",
      steps: [
        "Lần 1: tìm thấy \"aa\" tại p = 0 → thay 2 ký tự bằng \"b\" → s thành \"ba\".",
        "Lần 2: \"ba\" không còn chứa \"aa\" → vòng lặp dừng → in \"ba\"."
      ],
      slideRef: "C4 – Xâu ký tự"
    }
  }
]);

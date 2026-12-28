// ET2031 – Kho trích dẫn chuẩn từ 6 bộ Slide bài giảng llethi (PGS.TS. Lê Thị Lan)
// & Bộ gợi ý câu trả lời từng bước dựa trên kiến thức Slide
(function () {
  const CITATIONS = [
    // ==================== SLIDE C0 ====================
    {
      id: "C0-p5",
      slideId: "C0",
      pages: [5, 6],
      pdfPage: 5,
      pageLabel: "Slide C0 · tr. 5–6",
      title: "Tổng quan C (hướng chức năng) & C++ (OOP)",
      quote: "Môn học cung cấp kiến thức lập trình có cấu trúc, lập trình hướng chức năng (bằng ngôn ngữ C) và lập trình hướng đối tượng (bằng ngôn ngữ C++).",
      rule: "Đọc kỹ đề xem câu hỏi áp dụng chuẩn C (C11) hay C++ (C++17) vì quy tắc struct, sizeof('a'), const, ép kiểu void* khác nhau giữa C và C++.",
      keywords: ["tổng quan", "cấu trúc", "et2031"]
    },

    // ==================== SLIDE C1 ====================
    {
      id: "C1-p4",
      slideId: "C1",
      pages: [4],
      pdfPage: 4,
      pageLabel: "Slide C1 · tr. 4",
      title: "Mã lệnh, dữ liệu & Biểu diễn nhị phân trong bộ nhớ",
      quote: "Máy tính chỉ hiểu mã nhị phân (byte, bit). Chữ cái 'A' có mã 01000001; số 65 có mã 01000001. Cách diễn giải phụ thuộc vào câu lệnh và kiểu dữ liệu đang truy xuất vùng nhớ.",
      rule: "Cùng một dãy byte trong bộ nhớ (khi ép kiểu con trỏ char*/int* hoặc dùng union) sẽ cho giá trị khác nhau tùy kiểu dữ liệu dùng để đọc nó; kết hợp thứ tự byte little-endian (byte thấp ở địa chỉ thấp).",
      keywords: ["nhị phân", "little-endian", "endian", "union", "ieee-754", "ép kiểu con trỏ", "0x", "byte", "char*"]
    },
    {
      id: "C1-p7",
      slideId: "C1",
      pages: [7],
      pdfPage: 7,
      pageLabel: "Slide C1 · tr. 7",
      title: "Phân biệt 3 loại lỗi: Cú pháp · Khi chạy · Logic",
      quote: "Lỗi cú pháp do trình biên dịch phát hiện (đôi khi bị hiểu sai sang cú pháp khác). Lỗi khi chạy xảy ra khi vi phạm điều kiện lúc thực thi. Lỗi logic do thuật toán sai, máy tính không tự phát hiện.",
      rule: "Kiểm tra theo 3 bước: (1) Có biên dịch được không? (VD: gán const, thiếu ;, sai kiểu), (2) Có lỗi khi chạy/UB không? (NULL, double free), (3) Có bẫy cú pháp hợp lệ nhưng sai logic không? (VD: if (a = 0), dấu ; sau for/if).",
      keywords: ["lỗi biên dịch", "lỗi cú pháp", "lỗi logic", "lỗi khi chạy", "compile", "runtime"]
    },
    {
      id: "C1-p8-9",
      slideId: "C1",
      pages: [8, 9],
      pdfPage: 8,
      pageLabel: "Slide C1 · tr. 8–9",
      title: "Khác biệt giữa ngôn ngữ C và C++",
      quote: "C là ngôn ngữ trung gian truy xuất bộ nhớ trực tiếp. C++ mở rộng từ C, bổ sung OOP, template, kiểu bool, kiểu mạnh, định nghĩa chồng hàm và namespace.",
      rule: "Trong C: phải viết `struct Ten a;` (nếu không typedef), `sizeof('a') == sizeof(int) == 4`, `void*` tự ép sang `T*`. Trong C++: `sizeof('a') == 1`, `struct` dùng trực tiếp làm tên kiểu, `void*` phải ép tường minh.",
      keywords: ["ngôn ngữ c", "khác biệt c và c++", "c99", "c11", "struct initialization", "designated"]
    },
    {
      id: "C1-p13",
      slideId: "C1",
      pages: [13],
      pdfPage: 13,
      pageLabel: "Slide C1 · tr. 13",
      title: "Quy tắc cú pháp, dấu ; và luồng thực thi khối lệnh",
      quote: "Phân biệt chữ hoa/thường (int ≠ Int ≠ INT). Dấu ; phân tách câu lệnh đơn; { ... } quy định một khối câu lệnh. Không có cấu trúc định hướng thì lệnh chạy tuần tự từ trên xuống.",
      rule: "Cẩn thận dấu `;` thừa ngay sau `if(...)` hoặc `for(...)` tạo ra câu lệnh rỗng; và thiếu `{ }` khiến cấu trúc điều khiển chỉ gắn với đúng 1 câu lệnh liền sau.",
      keywords: ["cú pháp", "dấu ;", "chấm phẩy", "khối lệnh", "vòng lặp", "for", "while", "do-while", "switch", "break", "continue"]
    },

    // ==================== SLIDE C2 ====================
    {
      id: "C2-p4",
      slideId: "C2",
      pages: [4],
      pdfPage: 4,
      pageLabel: "Slide C2 · tr. 4",
      title: "Chú thích & Cấu trúc hàm đệ quy (ví dụ power)",
      quote: "Chú thích /* ... */ có thể bỏ tạm đoạn mã; ví dụ hàm đệ quy power(x, n): dừng khi if (n == 0) return 1; ngược lại gọi return x * power(x, n - 1);",
      rule: "Lần vết đệ quy bằng ngăn xếp gọi hàm (call stack): phân biệt lệnh in TRƯỚC lời gọi đệ quy (in theo chiều đi xuống) và lệnh in SAU lời gọi đệ quy (in ngược khi quay lui).",
      code: "if (n == 0) return 1;\nreturn x * power(x, n - 1);",
      keywords: ["đệ quy", "recursion", "chú thích", "call stack"]
    },
    {
      id: "C2-p5",
      slideId: "C2",
      pages: [5],
      pdfPage: 5,
      pageLabel: "Slide C2 · tr. 5",
      title: "Định danh & Quy tắc đặt tên",
      quote: "Định danh chỉ dùng chữ cái, chữ số hoặc dấu gạch nối (_); ký tự đầu tiên không là chữ số; không trùng từ khóa; phân biệt hoa/thường.",
      rule: "Kiểm tra phân biệt chữ hoa/thường và phạm vi trùng tên khi gặp định danh, `typedef`, `enum` hoặc macro.",
      keywords: ["định danh", "typedef", "enum", "từ khóa"]
    },
    {
      id: "C2-p6",
      slideId: "C2",
      pages: [6],
      pdfPage: 6,
      pageLabel: "Slide C2 · tr. 6",
      title: "Hằng số, Hệ cơ số (8 / 10 / 16) & Mã ASCII",
      quote: "05 (hệ 8 – bát phân), 0x5 (hệ 16), 5u (unsigned), 5l (long), 5.0 (double), '5' (mã ASCII = 53), 'A' (mã ASCII = 65), \"5\" (xâu gồm '5' và ký tự NULL).",
      rule: "Nhớ mốc ASCII: '0'=48, 'A'=65, 'a'=97 (cách nhau 32). Số có số 0 đứng đầu (VD: `010`) là hệ BÁT PHÂN (= 8), không phải thập phân! Hậu tố `u`, `l`, `f` quyết định kiểu khi suy diễn template/overload.",
      code: "05   // hệ 8 (bát phân)\n0x5  // hệ 16 (thập lục phân)\n'A'  // mã ASCII = 65\n\"5\"  // mảng char[2]: {'5', '\\0'}",
      keywords: ["ascii", "hằng", "hệ 8", "hệ 16", "bát phân", "0x", "unsigned", "char", "ký tự là số nguyên", "literal", "enum"]
    },
    {
      id: "C2-p7",
      slideId: "C2",
      pages: [7],
      pdfPage: 7,
      pageLabel: "Slide C2 · tr. 7",
      title: "Các ký tự đặc biệt (Escape sequence)",
      quote: "\\t (TAB), \\n (ENTER), \\' (nháy đơn), \\\" (nháy kép), \\\\ (dấu \\), \\0 (ký tự NULL có giá trị bằng 0).",
      rule: "Mỗi chuỗi thoát như `\\n`, `\\t`, `\\\\`, `\\0`, `\\x41` chỉ chiếm ĐÚNG 1 byte (1 ký tự) trong xâu. Riêng `\\0` nằm giữa xâu sẽ khiến `strlen()` và `cout` dừng ngay tại đó, còn `sizeof` vẫn đếm toàn bộ mảng!",
      keywords: ["ký tự đặc biệt", "escape", "\\0", "\\n", "\\t", "\\\\"]
    },
    {
      id: "C2-p9",
      slideId: "C2",
      pages: [9],
      pdfPage: 9,
      pageLabel: "Slide C2 · tr. 9",
      title: "Kiểu dữ liệu, Kích thước & Vùng giá trị (tràn số)",
      quote: "char (1 byte: -128…127), short (2 byte), int (4 byte), unsigned (4 byte: 0…4,294,967,295), long long (8 byte), float (4 byte), double (8 byte).",
      rule: "Quy ước đề ET2031 (g++ 64-bit): char=1, short=2, int=4, long=8, float=4, double=8, con trỏ=8 byte. Khi trộn `int` âm với `unsigned`, `int` bị chuyển sang `unsigned` thành số rất lớn! `char`/`short` tự nâng lên `int` (integral promotion) trước khi tính toán.",
      keywords: ["kiểu dữ liệu", "vùng giá trị", "unsigned", "char", "float", "double", "tràn", "integral promotion", "chuyển kiểu", "sizeof", "struct", "alignment", "padding"]
    },
    {
      id: "C2-p10",
      slideId: "C2",
      pages: [10],
      pdfPage: 10,
      pageLabel: "Slide C2 · tr. 10",
      title: "Phạm vi biến trong khối { ... } (Block Scope & Shadowing)",
      quote: "Trong một khối {...}, các tên biến phải khác nhau (trùng báo lỗi redefinition). Cùng một tên biến có thể khai báo trong các khối {...} lồng nhau (biến trong che biến ngoài).",
      rule: "Biến khai báo trong `{ ... }` hoặc trong `for (int i = ...)` chỉ che tạm thời biến cùng tên bên ngoài; ra khỏi khối, biến ngoài vẫn giữ nguyên giá trị cũ. Dùng `::x` để truy cập biến toàn cục bị che.",
      keywords: ["phạm vi", "khối", "scope", "shadow", "toàn cục", "::", "redefinition"]
    },
    {
      id: "C2-p11",
      slideId: "C2",
      pages: [11],
      pdfPage: 11,
      pageLabel: "Slide C2 · tr. 11",
      title: "Toán tử sizeof(...)",
      quote: "Dùng toán tử sizeof(...) để lấy kích thước (tính bằng byte) của một kiểu, một hằng hay một biến. Ví dụ: sizeof(\"12345\") = 6 (tính cả ký tự '\\0').",
      rule: "`sizeof` được tính lúc BIÊN DỊCH nên biểu thức bên trong (như `sizeof(x++)`) KHÔNG được thực thi! Với chuỗi literal `\"abc\"`, `sizeof` luôn bằng `strlen + 1`.",
      code: "int sz = sizeof(\"12345\"); // sz = 6 (gồm '\\0')",
      keywords: ["sizeof", "kích thước", "struct", "union", "alignment", "alignof"]
    },
    {
      id: "C2-p12",
      slideId: "C2",
      pages: [12],
      pdfPage: 12,
      pageLabel: "Slide C2 · tr. 12",
      title: "Vào/ra với cin, cout & Luồng ký tự",
      quote: "cin >> dùng dấu cách, TAB hoặc ENTER để phân biệt các luồng; cout << xuất dữ liệu ra màn hình.",
      rule: "`cin >>` dừng lại ở khoảng trắng và ĐỂ LẠI ký tự `'\\n'` trong bộ đệm (dễ làm `getline()` ngay sau đó đọc chuỗi rỗng nếu không gọi `cin.ignore()`). Với `cout <<`, toán tử `<<` có ưu tiên CAO hơn `&`, `|`, `^`, `?:` nên cần ngoặc!",
      keywords: ["cin", "getline", "vào/ra", "định dạng", "iostream", "cin.ignore", "cout <<"]
    },
    {
      id: "C2-p14",
      slideId: "C2",
      pages: [14],
      pdfPage: 14,
      pageLabel: "Slide C2 · tr. 14",
      title: "Bảng phân nhóm toán tử & Thứ tự ưu tiên",
      quote: "Phân biệt gán (=) với so sánh (==), logic (&& || !) với xử lý bit (& | ~ ^ << >>). Phép so sánh và logic cho giá trị 0 hoặc 1.",
      rule: "Thứ tự ưu tiên hay bẫy (cao → thấp): `() [] -> . (hậu tố ++)` > `tiền tố ++ * & ~ !` > `* / %` > `+ -` > `<< >>` > `< <= > >=` > `== !=` > `&` > `^` > `|` > `&&` > `||` > `?:` > `=` > `,`. Chú ý: `==` CAO hơn `& | ^`, và `+` CAO hơn `<< >>`!",
      keywords: ["độ ưu tiên", "toán tử", "gán", "so sánh", "bool", "phẩy", "comma", "precedence"]
    },
    {
      id: "C2-p15",
      slideId: "C2",
      pages: [15],
      pdfPage: 15,
      pageLabel: "Slide C2 · tr. 15",
      title: "Phép toán số học (/ chia nguyên & % chia dư)",
      quote: "a / b trả về phần nguyên nếu a và b cùng là số nguyên; nếu có ít nhất một số thực thì trả về thương thực. a % b trả về phần dư (chỉ cho số nguyên).",
      rule: "Kiểm tra kiểu của TỪNG toán hạng trong phép chia: `5 / 2 == 2` (cắt phần thập phân hướng về 0), còn `5.0 / 2 == 2.5`. Dấu của `a % b` theo chuẩn C/C++ lấy theo dấu của số bị chia `a`.",
      keywords: ["số học", "chia nguyên", "phần dư", "%", "phép chia"]
    },
    {
      id: "C2-p16",
      slideId: "C2",
      pages: [16],
      pdfPage: 16,
      pageLabel: "Slide C2 · tr. 16",
      title: "Phép toán tăng/giảm tiền tố (++n) vs hậu tố (n++)",
      quote: "x = ++n → tăng n trước rồi mới lấy giá trị gán cho x (x = 6.34, n = 6.34). x = n++ → dùng giá trị cũ gán cho x (5.34) rồi mới tăng n (6.34).",
      rule: "Luôn tách rõ 2 việc: (1) giá trị mà biểu thức TRẢ VỀ ngay tại chỗ đó, và (2) giá trị của biến SAU khi thực hiện xong. Đặc biệt chú ý trong điều kiện `while (i++ < 5)` hay `a[i++]`.",
      code: "x = ++n; // tăng trước, dùng sau\nx = n++; // dùng giá trị cũ, tăng sau",
      keywords: ["tăng/giảm", "tăng giảm", "++", "--", "tiền tố", "hậu tố"]
    },
    {
      id: "C2-p17",
      slideId: "C2",
      pages: [17],
      pdfPage: 17,
      pageLabel: "Slide C2 · tr. 17",
      title: "Phép toán so sánh, Logic (&&, ||, !) & Ngắn mạch",
      quote: "a && b chỉ true khi cả hai cùng true; a || b chỉ false khi cả hai cùng false; !a phủ định giá trị chân lý.",
      rule: "Tính ngắn mạch (short-circuit): trong `A && B`, nếu `A` sai (0) thì `B` KHÔNG được đánh giá (mọi `++x` bên trong `B` không chạy!). Trong `A || B`, nếu `A` đúng (≠ 0) thì `B` cũng KHÔNG chạy! Ngược lại `&` và `|` luôn tính cả hai vế.",
      keywords: ["logic", "ngắn mạch", "short-circuit", "&&", "||", "toán tử logic vs bit"]
    },
    {
      id: "C2-p18",
      slideId: "C2",
      pages: [18],
      pdfPage: 18,
      pageLabel: "Slide C2 · tr. 18",
      title: "Toán tử điều kiện ba ngôi (?:)",
      quote: "(Biểu_thức_logic) ? Biểu_thức_1 : Biểu_thức_2 — nếu điều kiện đúng thực hiện Biểu_thức_1, ngược lại thực hiện Biểu_thức_2.",
      rule: "Toán tử `?:` kết hợp PHẢI → TRÁI khi lồng nhau (`a ? b : c ? d : e` = `a ? b : (c ? d : e)`), và hai nhánh được ép về kiểu chung (VD: `int` và `double` → `double`).",
      code: "c = (a > b) ? a : b;",
      keywords: ["điều kiện", "?:", "ba ngôi"]
    },
    {
      id: "C2-p19-20",
      slideId: "C2",
      pages: [19, 20],
      pdfPage: 19,
      pageLabel: "Slide C2 · tr. 19–20",
      title: "Các phép toán xử lý bit (&, |, ^, ~, <<, >>)",
      quote: "& (AND từng bit), | (OR), ^ (XOR), ~ (lật tất cả các bit), << (dịch trái SHL), >> (dịch phải SHR). Ví dụ: 0101 (5) & 0011 (3) = 0001 (1).",
      rule: "4 thao tác mặt nạ bit (với bit thứ k): Đặt bit `x |= (1 << k)`; Xóa bit `x &= ~(1 << k)`; Đảo bit `x ^= (1 << k)`; Kiểm tra bit `(x >> k) & 1`. Nhớ bù 2: `~x == -(x + 1)`; `x & (x - 1)` xóa bit 1 thấp nhất; `x ^ x == 0`.",
      code: "0101 (5) & 0011 (3) = 0001 (1)\n// Đặt bit k: x | (1 << k)\n// Xóa bit k: x & ~(1 << k)",
      keywords: ["phép toán bit", "bitwise", "dịch bit", "xor", "mask", "mặt nạ", "bù 2", "nhị phân", "write_to_leds", "<<", ">>"]
    },

    // ==================== SLIDE C4 ====================
    {
      id: "C4-p4-6",
      slideId: "C4",
      pages: [4, 5, 6],
      pdfPage: 6,
      pageLabel: "Slide C4 · tr. 4–6",
      title: "Mảng 1 chiều: Khai báo, Khởi tạo & Bố trí byte liên tiếp",
      quote: "Mảng một chiều là dãy phần tử cùng kiểu lưu trữ liên tiếp trong bộ nhớ. Số phần tử khởi tạo <= kích thước; phần tử còn thiếu tự động bằng 0. Mảng short {10, 256, 1024} lưu các byte 0x0A 0x00, 0x00 0x01, 0x00 0x04.",
      rule: "Mảng có `{...}` nhưng ít phần tử hơn kích thước → phần còn lại = 0 (VD: `int a[5] = {1}` → `{1,0,0,0,0}`). Mảng cục bộ không khởi tạo → giá trị rác. Byte thấp nằm ở địa chỉ thấp (little-endian).",
      keywords: ["khai báo mảng", "khởi tạo mảng", "bộ nhớ mảng", "biểu diễn byte", "liên tiếp", "little-endian"]
    },
    {
      id: "C4-p7",
      slideId: "C4",
      pages: [7],
      pdfPage: 7,
      pageLabel: "Slide C4 · tr. 7",
      title: "Tính số phần tử mảng bằng sizeof",
      quote: "Số_phần_tử = sizeof(Tên_mảng) / sizeof(Kiểu_dữ_liệu). Ví dụ: int a[] = {5, 10, 15}; → n = sizeof(a) / sizeof(int) = 3.",
      rule: "Công thức `sizeof(a) / sizeof(a[0])` CHỈ đúng tại nơi khai báo mảng thực sự; khi truyền mảng vào hàm `void f(int a[])`, `a` đã suy biến (decay) thành `int*` nên `sizeof(a) == 8`!",
      code: "int n = sizeof(a) / sizeof(int);",
      keywords: ["kích thước mảng", "số phần tử", "sizeof"]
    },
    {
      id: "C4-p8-11",
      slideId: "C4",
      pages: [8, 9, 10, 11],
      pdfPage: 8,
      pageLabel: "Slide C4 · tr. 8–11",
      title: "Thao tác mảng: Duyệt, Sắp xếp, Chèn, Xóa, Tách & Ghép",
      quote: "Các thao tác cơ bản: duyệt xuôi/ngược/nhị phân, tìm min/max, sắp xếp, chèn phần tử vào vị trí k, xóa phần tử trùng, tách/ghép hai mảng tăng dần.",
      rule: "Kiểm tra biên vòng lặp và hướng dịch chuyển: chèn phần tử phải dịch TỪ PHẢI SANG TRÁI (nếu dịch từ trái sang phải sẽ ghi đè mất dữ liệu!); đảo mảng chỉ chạy `i < n / 2` (chạy tới `n` sẽ đảo 2 lần về như cũ!).",
      keywords: ["duyệt mảng", "sắp xếp", "chèn", "dịch", "xóa phần tử", "ghép hai mảng", "tìm kiếm", "nhị phân", "mảng đếm", "max", "min", "sort"]
    },
    {
      id: "C4-p12-13",
      slideId: "C4",
      pages: [12, 13],
      pdfPage: 12,
      pageLabel: "Slide C4 · tr. 12–13",
      title: "Xâu ký tự kiểu C (C-string) & Ký tự kết thúc '\\0'",
      quote: "Xâu ký tự là mảng các ký tự kết thúc bằng ký tự NULL ('\\0' = 0). Nhập dòng dùng cin.getline(s, 100); đổi hoa/thường và đổi xâu thành số nguyên dựa trên mã ASCII.",
      rule: "`strlen(s)` đếm số ký tự TRƯỚC `'\\0'` đầu tiên, còn `sizeof(s)` là tổng kích thước mảng (tính cả `'\\0'` và phần dư). Đổi chữ hoa ↔ thường: cộng/trừ `32` (`'a' - 'A'`); đổi ký tự số sang số: `c - '0'`.",
      keywords: ["xâu ký tự", "xâu kết thúc null", "cin.getline", "strlen", "strcmp", "strcpy", "strncpy", "đổi xâu thành số", "std::string", "chuỗi"]
    },
    {
      id: "C4-p15-17",
      slideId: "C4",
      pages: [15, 16, 17],
      pdfPage: 15,
      pageLabel: "Slide C4 · tr. 15–17",
      title: "Mảng 2 chiều (Ma trận & Lưu trữ theo hàng)",
      quote: "Mảng 2 chiều có m dòng, n cột: Kiểu Tên[Số_hàng][Số_cột]; phần tử a[i][j] ở dòng i cột j được lưu liên tiếp theo từng hàng (row-major).",
      rule: "Trong bộ nhớ phẳng, `a[i][j]` nằm ở vị trí `i * C + j` (với `C` là số cột). `a` có kiểu `int (*)[C]` (tăng `a + 1` nhảy qua cả 1 HÀNG = `C * sizeof(int)` byte), còn `a[0]` có kiểu `int*` (tăng `a[0] + 1` nhảy 1 phần tử).",
      keywords: ["mảng 2 chiều", "ma trận", "row-major", "nhân hai ma trận", "dòng", "cột"]
    },
    {
      id: "C4-p18-19",
      slideId: "C4",
      pages: [18, 19],
      pdfPage: 18,
      pageLabel: "Slide C4 · tr. 18–19",
      title: "Con trỏ (kiểu *) vs Tham chiếu (kiểu &)",
      quote: "Con trỏ chứa địa chỉ của một biến khác (có thể đổi đích trỏ bằng p = &b). Tham chiếu là biến đại diện cho duy nhất một biến (gán r = 10 sửa trực tiếp biến gốc).",
      rule: "Tham chiếu bắt buộc phải khởi tạo ngay và KHÔNG bao giờ đổi sang biến khác được (viết `r = b` là chép giá trị của `b` vào biến mà `r` đại diện!). Con trỏ có thể trỏ lại sang biến khác hoặc bằng `nullptr`.",
      code: "int &r = a; r = 10; // sửa trực tiếp a\nint *p = &a; p = &b; // đổi đích trỏ sang b",
      keywords: ["tham chiếu", "reference", "con trỏ và tham chiếu"]
    },
    {
      id: "C4-p20-21",
      slideId: "C4",
      pages: [20, 21],
      pdfPage: 21,
      pageLabel: "Slide C4 · tr. 20–21",
      title: "Khai báo con trỏ, Toán tử & và *",
      quote: "Gán địa chỉ mới cho con trỏ bằng phép gán thông thường (p2 = p1). & là toán tử ngược với *: *&a tương đương a, và &*p tương đương p.",
      rule: "Khi khai báo nhiều con trỏ trên cùng dòng: `int *p, q;` thì `p` là `int*` còn `q` chỉ là `int`! Dấu `*` gắn với tên biến chứ không gắn với kiểu (cẩn thận cả với `#define` vs `typedef`).",
      keywords: ["con trỏ", "giải tham chiếu", "*&", "&*"]
    },
    {
      id: "C4-p23",
      slideId: "C4",
      pages: [23],
      pdfPage: 23,
      pageLabel: "Slide C4 · tr. 23",
      title: "Con trỏ NULL vs Con trỏ chưa khởi tạo",
      quote: "NULL là hằng con trỏ chứa địa chỉ 0 (#define NULL ((void*)0)). Không được gán giá trị qua con trỏ NULL (*p = 100 → lỗi). Phân biệt NULL với con trỏ chưa khởi tạo (trỏ địa chỉ ngẫu nhiên).",
      rule: "Giải tham chiếu `*p` khi `p == nullptr` hoặc `p` chưa khởi tạo đều gây lỗi chạy / UB. Trong điều kiện logic: `if (p)` tương đương `if (p != nullptr)`. Lưu ý `delete nullptr;` là hợp lệ (không làm gì).",
      keywords: ["null", "nullptr", "chưa khởi tạo", "dangling", "con trỏ treo"]
    },
    {
      id: "C4-p24",
      slideId: "C4",
      pages: [24],
      pdfPage: 24,
      pageLabel: "Slide C4 · tr. 24",
      title: "Số học con trỏ (+ / - / ++ / -- / hiệu 2 con trỏ)",
      quote: "Tăng giảm hay cộng địa chỉ con trỏ tương ứng với kích thước kiểu nó trỏ tới (VD: short *p ở 1504 → p++ = 1506, p+3 = 1510). Hai con trỏ cùng kiểu trừ nhau cho ra SỐ PHẦN TỬ sai khác.",
      rule: "`p + k` tăng địa chỉ thêm `k × sizeof(*p)` byte. Phép trừ `p2 - p1` trả về SỐ PHẦN TỬ (đã chia cho `sizeof(*p)`), KHÔNG phải số byte! Nhớ độ ưu tiên: `*p++` = lấy `*p` rồi tăng `p`; `(*p)++` = tăng giá trị tại `p`; `++*p` = tăng giá trị tại `p` rồi dùng.",
      code: "// short* p = 1504 (sizeof(short) = 2)\n// p++ -> 1506;  p + 3 -> 1510;  (p+3) - p == 3",
      keywords: ["số học con trỏ", "*p++", "(*p)++", "++*p", "địa chỉ", "cộng địa chỉ", "trừ con trỏ"]
    },
    {
      id: "C4-p25",
      slideId: "C4",
      pages: [25],
      pdfPage: 25,
      pageLabel: "Slide C4 · tr. 25",
      title: "Mảng là con trỏ tĩnh & Tương đương a[i] ≡ *(a + i)",
      quote: "Mảng là một con trỏ tĩnh (không thể gán địa chỉ mới: arr = &x → lỗi biên dịch). Có thể thao tác *(arr + 2) như arr[2] và p[2] như *(p + 2).",
      rule: "`arr++` hoặc `arr = p` luôn LỖI BIÊN DỊCH vì tên mảng không phải lvalue thay đổi được. Do `a[i]` định nghĩa là `*(a + i)`, biểu thức `i[a]` cũng hoàn toàn hợp lệ và bằng `a[i]`!",
      keywords: ["con trỏ tĩnh", "mảng và con trỏ", "a[i]", "*(a+i)", "i[a]"]
    },
    {
      id: "C4-p26",
      slideId: "C4",
      pages: [26],
      pdfPage: 26,
      pageLabel: "Slide C4 · tr. 26",
      title: "Khác biệt Mảng vs Con trỏ (sizeof & Chỉ số âm)",
      quote: "sizeof(mảng) trả về tổng kích thước các phần tử, trong khi sizeof(con trỏ) trả về kích thước địa chỉ (8 byte trên hệ 64-bit). Với bản chất con trỏ, chỉ số âm p[-1] hợp lệ (truy cập phần tử ngay trước p).",
      rule: "So sánh `sizeof(arr)` (= `N × sizeof(T)`) với `sizeof(p)` (= `8` byte trên 64-bit). Với `p = arr + 2`, `p[-1]` tương đương `*(p - 1)` = `arr[1]`.",
      code: "int *p = arr + 2;\np[-1] = 10; // tương đương arr[1] = 10",
      keywords: ["khác biệt mảng và con trỏ", "chỉ số âm", "p[-1]", "sizeof"]
    },
    {
      id: "C4-p27",
      slideId: "C4",
      pages: [27],
      pdfPage: 27,
      pageLabel: "Slide C4 · tr. 27",
      title: "Con trỏ cấp 2 (int **pp)",
      quote: "Con trỏ có thể trỏ tới một con trỏ khác: float *pX = &x; float **ppX = &pX; — *ppX chính là pX, còn **ppX là giá trị của x.",
      rule: "Vẽ 2 mũi tên: `pp → p → x`. Gán `*pp = &y` làm đổi ĐÍCH TRỎ của `p` sang `y` (không đổi `x`); còn gán `**pp = 9` mới sửa giá trị của biến cuối cùng mà `p` đang trỏ tới!",
      keywords: ["con trỏ cấp 2", "**", "pointer to pointer"]
    },
    {
      id: "C4-p28",
      slideId: "C4",
      pages: [28],
      pdfPage: 28,
      pageLabel: "Slide C4 · tr. 28",
      title: "Duyệt mảng bằng con trỏ (A + i vs p++)",
      quote: "Nếu A là biến mảng thì (A + i) là địa chỉ của A[i]. Ba vòng lặp dùng A[i], *(p + i) và p++ với *p là tương đương.",
      rule: "Cẩn thận: nếu duyệt mảng bằng cách tăng trực tiếp `p++`, sau vòng lặp `p` đã trỏ qua cuối mảng (không còn ở đầu mảng nữa — nếu dùng `delete[] p` sau đó sẽ lỗi nặng!).",
      keywords: ["duyệt mảng", "con trỏ và mảng", "a + i", "*(p + i)"]
    },
    {
      id: "C4-p29-30",
      slideId: "C4",
      pages: [29, 30],
      pdfPage: 29,
      pageLabel: "Slide C4 · tr. 29–30",
      title: "Cấp phát bộ nhớ động (new / delete / delete[])",
      quote: "new kiểu đi với delete p; new kiểu[n] đi với delete []p. Cấp phát bộ nhớ theo nhu cầu thực thi trên heap.",
      rule: "Phải khớp cặp: `new`↔`delete`, `new[]`↔`delete[]`, `malloc/calloc`↔`free`. Gọi `delete` 2 lần cùng 1 địa chỉ → double free; gán con trỏ sang vùng mới trước khi `delete` → memory leak. Chú ý `new int[n]()` khởi tạo về 0, còn `new int[n]` chứa rác.",
      code: "p = new int;     delete p;\np = new int[10]; delete []p;",
      keywords: ["cấp phát động", "cấp phát bộ nhớ động", "new", "delete", "malloc", "calloc", "free", "memory leak", "rò rỉ"]
    },
    {
      id: "C4-p31",
      slideId: "C4",
      pages: [31],
      pdfPage: 31,
      pageLabel: "Slide C4 · tr. 31",
      title: "Con trỏ & Xâu ký tự (t = s vs cấp phát + strcpy)",
      quote: "Con trỏ char* xem như xâu từ byte nó trỏ đến tới byte '\\0' đầu tiên. Phân biệt t = s (cùng trỏ một vùng nhớ) với t = new char[30]; strcpy(t, s); (hai vùng nhớ độc lập).",
      rule: "Gán `char *t = s;` chỉ chép ĐỊA CHỈ (sửa qua `t` sẽ làm đổi `s`, còn tăng `t++` làm `t` in từ vị trí tiếp theo). Chuỗi literal `\"abc\"` nằm ở vùng chỉ đọc → sửa nội dung qua `char*` gây lỗi chạy (UB).",
      code: "t = s;                    // cùng trỏ 1 vùng nhớ\nt = new char[30]; strcpy(t, s); // bản sao độc lập",
      keywords: ["con trỏ và xâu", "con trỏ xâu", "char*", "strcpy", "literal"]
    },

    // ==================== SLIDE C5 ====================
    {
      id: "C5-p4",
      slideId: "C5",
      pages: [4, 13, 14],
      pdfPage: 4,
      pageLabel: "Slide C5 · tr. 4, 14",
      title: "Prototype (nguyên mẫu) & Thứ tự khai báo hàm",
      quote: "Prototype của hàm: kiểu tên_hàm(danh sách kiểu); — tên hàm phải được khai báo trước khi gọi (đặc biệt khi hai hàm gọi đệ quy lẫn nhau).",
      rule: "Nếu hàm `foo()` gọi `goo()` được định nghĩa phía sau mà không có prototype phía trước thì sẽ LỖI BIÊN DỊCH.",
      keywords: ["prototype", "nguyên mẫu", "khai báo hàm"]
    },
    {
      id: "C5-p5",
      slideId: "C5",
      pages: [5],
      pdfPage: 5,
      pageLabel: "Slide C5 · tr. 5",
      title: "Quy tắc khai báo tham số & Từ khóa const",
      quote: "Bảng 4.2: Tham trị (kiểu tên), Mảng (kiểu tên[] ≡ kiểu *tên), Con trỏ (kiểu *tên), Tham chiếu (kiểu &tên). Dùng const để cấm thay đổi giá trị tham số trong hàm.",
      rule: "`void f(int a[])` hoàn toàn tương đương `void f(int *a)` nên trong hàm `sizeof(a)` là kích thước con trỏ (8 byte). Tham số `const int&` nhận được cả hằng số/biểu thức tạm (rvalue), còn `int&` không const chỉ nhận biến (lvalue).",
      keywords: ["quy tắc tham số", "const", "const pointer", "tham số mảng", "decay"]
    },
    {
      id: "C5-p6",
      slideId: "C5",
      pages: [6],
      pdfPage: 6,
      pageLabel: "Slide C5 · tr. 6",
      title: "Tham số mặc định (Default Arguments)",
      quote: "Tham số mặc định được đặt sẵn giá trị và phải khai báo ở CUỐI danh sách tham số; chỉ truyền đối số khi muốn khác mặc định.",
      rule: "Không được đặt tham số KHÔNG có giá trị mặc định sau tham số có giá trị mặc định! Cẩn thận xung đột mơ hồ (ambiguous) khi kết hợp tham số mặc định với nạp chồng hàm, và với hàm ảo (giá trị mặc định gắn tĩnh theo kiểu con trỏ!).",
      code: "double power(double x, int N = 2);\npower(3);    // N = 2\npower(3, 4); // N = 4",
      keywords: ["tham số mặc định", "default argument", "mặc định"]
    },
    {
      id: "C5-p10-12",
      slideId: "C5",
      pages: [10, 11, 12],
      pdfPage: 12,
      pageLabel: "Slide C5 · tr. 10–12",
      title: "Quy tắc truyền đối số (Tham trị · Con trỏ · Tham chiếu · Mảng)",
      quote: "change1(int a) không đổi x ngoài hàm; change2(int *p) đổi x qua (*p)++; change3(int &r) đổi trực tiếp x; change4(const int &r) sửa r → báo lỗi biên dịch.",
      rule: "Truyền con trỏ `void f(int *p)` vẫn là truyền giá trị của địa chỉ: sửa `*p` thì đổi biến ngoài hàm, nhưng gán `p = ...` chỉ đổi bản sao cục bộ! Muốn đổi chính con trỏ ngoài hàm phải truyền `int**` hoặc `int*&`.",
      code: "void change1(int a)  { a++; }    // x không đổi\nvoid change2(int *p) { (*p)++; } // x tăng 1\nvoid change3(int &r) { r++; }    // x tăng 1",
      keywords: ["truyền đối số", "truyền tham trị", "truyền con trỏ", "truyền mảng", "tham trị", "tham chiếu"]
    },
    {
      id: "C5-p16",
      slideId: "C5",
      pages: [16],
      pdfPage: 16,
      pageLabel: "Slide C5 · tr. 16",
      title: "Hàm inline & So sánh với Macro #define",
      quote: "Chương trình dịch thay các biểu thức của hàm inline vào biểu thức gọi hàm (không nên chứa vòng lặp).",
      rule: "Khác với `inline` (tính đối số ĐÚNG 1 lần và có kiểm tra kiểu), Macro `#define` chỉ thay thế văn bản thô trước khi biên dịch → dễ dính bẫy thiếu ngoặc `(a)*(b)` và tính lặp tác dụng phụ `SQR(x++)` (tăng `x` hai lần!).",
      keywords: ["inline", "macro", "#define", "tiền xử lý", "#", "##", "#if", "#ifdef"]
    },
    {
      id: "C5-p17",
      slideId: "C5",
      pages: [17],
      pdfPage: 17,
      pageLabel: "Slide C5 · tr. 17",
      title: "Con trỏ hàm & Đệ quy",
      quote: "int get(int x, int (*f)(int)) { return f(x); } — gọi get(5, &foo) truyền địa chỉ hàm làm tham số; hàm foo(n) tính đệ quy n * foo(n - 1).",
      rule: "Tên hàm tự chuyển thành con trỏ hàm (`foo` và `&foo` đều hợp lệ). Đọc kỹ kiểu trả về và danh sách tham số trong khai báo con trỏ hàm `ret (*fp)(args)`.",
      code: "int get(int x, int (*f)(int)) { return f(x); }",
      keywords: ["con trỏ hàm", "function pointer", "callback", "đệ quy"]
    },
    {
      id: "C5-p18",
      slideId: "C5",
      pages: [18],
      pdfPage: 18,
      pageLabel: "Slide C5 · tr. 18",
      title: "Hàm trả về tham chiếu (lvalue)",
      quote: "int& max(int &a, int &b) { return (a > b ? a : b); } — cho phép gán trực tiếp: max(x, y) = 7;",
      rule: "Hàm trả về `T&` trả về chính biến gốc nên có thể đứng vế TRÁI phép gán hoặc nối chuỗi (`return *this`). Tuyệt đối không trả tham chiếu tới biến cục bộ thường (biến bị hủy khi thoát hàm → dangling reference), nhưng trả tham chiếu tới biến `static` hoặc tham số truyền vào thì hợp lệ!",
      code: "int& max(int &a, int &b) { return a > b ? a : b; }\nmax(x, y) = 7; // gán trực tiếp vào biến lớn hơn",
      keywords: ["trả về tham chiếu", "return *this", "lvalue"]
    },
    {
      id: "C5-p19-20",
      slideId: "C5",
      pages: [19, 20],
      pdfPage: 19,
      pageLabel: "Slide C5 · tr. 19–20",
      title: "Nạp chồng hàm (Function Overloading)",
      quote: "Các hàm cùng tên phân biệt bằng kiểu hoặc số lượng tham số. Trình biên dịch tự chọn hàm khớp nhất dựa trên các đối số truyền vào (power(2, 3) → int; power(2, 3.0) → double).",
      rule: "KHÔNG thể nạp chồng chỉ bằng kiểu trả về khác nhau! Thứ tự ưu tiên khớp: (1) Khớp chính xác → (2) Nâng kiểu (char/short→int, float→double) → (3) Chuyển kiểu chuẩn. Nếu 2 bản ngang hàng nhau → lỗi biên dịch `ambiguous`!",
      keywords: ["overload", "xếp chồng", "nạp chồng hàm", "ambiguous"]
    },
    {
      id: "C5-p21",
      slideId: "C5",
      pages: [21],
      pdfPage: 21,
      pageLabel: "Slide C5 · tr. 21",
      title: "Hàm mẫu (Function Template & Instantiation)",
      quote: "template <class _T> dùng để sinh ra các hàm có cấu trúc giống nhau, chỉ khác kiểu tham số: abs(-1) sinh int abs(int), abs(2.0) sinh double abs(double).",
      rule: "Mỗi kiểu `T` khác nhau được gọi → sinh ĐÚNG 1 hàm riêng (và mỗi bản có biến `static` cục bộ RIÊNG biệt!). Cẩn thận: nếu `T` xuất hiện ở 2 tham số `f(T a, T b)` mà truyền `(int, double)` sẽ lỗi suy diễn kiểu trừ khi chỉ rõ `f<double>(...)`.",
      code: "template <class _T> _T abs(_T x) { return x < 0 ? -x : x; }\n// abs(-1) -> bản int;  abs(2.0) -> bản double",
      keywords: ["template", "hàm mẫu", "instantiation", "chuyên biệt hóa", "suy diễn kiểu"]
    },

    // ==================== SLIDE C7 ====================
    {
      id: "C7-p3-6",
      slideId: "C7",
      pages: [3, 4, 5, 6, 7],
      pdfPage: 5,
      pageLabel: "Slide C7 · tr. 3–6",
      title: "Đóng gói, Kế thừa & Khác biệt struct vs class",
      quote: "Kế thừa cho phép ADT dẫn xuất xây dựng trên nền ADT cơ sở và gọi lại phương thức lớp cha (Rectangle::Area()). struct mặc định public, class mặc định private.",
      rule: "Trong C++, `struct` và `class` chỉ khác quyền truy cập mặc định (cho cả thành viên lẫn kế thừa: `class D : B` là private inheritance, `struct D : B` là public inheritance). Khi lớp con định nghĩa hàm cùng tên lớp cha, cẩn thận che tên (name hiding) và liên kết tĩnh vs `virtual`!",
      keywords: ["struct vs class", "kế thừa", "đa hình", "virtual", "hàm ảo", "rectangle", "đóng gói", "phạm vi lớp", "trừu tượng", "override"]
    },
    {
      id: "C7-p11-12",
      slideId: "C7",
      pages: [11, 12],
      pdfPage: 11,
      pageLabel: "Slide C7 · tr. 11–12",
      title: "Truy cập thành viên đối tượng bằng . và ->",
      quote: "Truy nhập thành phần có 2 cách: dùng toán tử '.' cho đối tượng thông thường (c.setRadius(10)) và '->' cho con trỏ đối tượng (pc->setRadius(20)).",
      rule: "`p->m` tương đương `(*p).m`. Chú ý độ ưu tiên: `.` và `->` cao hơn `*`, nên `*p.m` hiểu là `*(p.m)`, muốn giải tham chiếu con trỏ trước phải viết `(*p).m` hoặc `p->m`!",
      keywords: ["truy cập đối tượng", "->", "toán tử chấm", "con trỏ struct"]
    },
    {
      id: "C7-p13",
      slideId: "C7",
      pages: [13, 14],
      pdfPage: 13,
      pageLabel: "Slide C7 · tr. 13",
      title: "Bảng quyền truy cập (public / protected / private)",
      quote: "Bên ngoài lớp: chỉ truy cập public. Lớp con (kế thừa): truy cập public và protected, KHÔNG truy cập private. Bên trong lớp: truy cập cả ba.",
      rule: "Thành viên `private` của lớp cha KHÔNG truy cập trực tiếp được trong lớp con (phải qua getter/setter `public`/`protected` hoặc `friend`). Thành viên `protected` truy cập được trong lớp con, nhưng KHÔNG truy cập được từ `main()`!",
      keywords: ["quyền truy cập", "public", "protected", "private", "access"]
    },
    {
      id: "C7-p18-19",
      slideId: "C7",
      pages: [18, 19],
      pdfPage: 18,
      pageLabel: "Slide C7 · tr. 18–19",
      title: "Hàm thành viên & Toán tử phạm vi lớp (::)",
      quote: "Hàm thành viên định nghĩa ngoài lớp dùng `Class::method(...)` và có thể truy cập thành viên private của cả đối tượng hiện tại lẫn đối tượng tham số cùng lớp (p._x).",
      rule: "Quyền truy cập trong C++ tính theo LỚP (class-level), không phải theo từng đối tượng riêng lẻ! Đối tượng `const` chỉ được phép gọi các hàm thành viên có hậu tố `const`.",
      keywords: ["hàm thành viên", "const", "point", "phạm vi"]
    },
    {
      id: "C7-p22",
      slideId: "C7",
      pages: [22, 24, 25],
      pdfPage: 22,
      pageLabel: "Slide C7 · tr. 22–25",
      title: "Hàm tạo (Constructor) & Thứ tự xây dựng đối tượng",
      quote: "Hàm tạo tự động được gọi ngay khi khai báo đối tượng; tên trùng tên lớp, không có kiểu trả về, có thể định nghĩa chồng nhiều hàm tạo.",
      rule: "Thứ tự tạo chuẩn: (1) Lớp cơ sở → (2) Các biến thành viên theo THỨ TỰ KHAI BÁO trong lớp (không phải thứ tự viết sau dấu `:`) → (3) Thân constructor. Khi bạn đã tự viết 1 constructor có tham số, trình biên dịch KHÔNG tự sinh constructor mặc định nữa!",
      keywords: ["constructor", "hàm tạo", "khởi tạo", "member initializer"]
    },
    {
      id: "C7-p23",
      slideId: "C7",
      pages: [23, 24, 25],
      pdfPage: 23,
      pageLabel: "Slide C7 · tr. 23",
      title: "Hàm hủy (Destructor) & Thứ tự hủy ngược lại",
      quote: "Hàm hủy ~TenLop() tự động được gọi ngay trước khi giải phóng đối tượng; không có tham số, không kiểu trả về, chỉ có 1 hàm hủy.",
      rule: "Đối tượng hủy theo ĐÚNG THỨ TỰ NGƯỢC LẠI lúc tạo (LIFO: tạo trước hủy sau). Đối tượng cấp bằng `new` KHÔNG gọi destructor cho đến khi có `delete`! Xóa lớp con qua con trỏ lớp cha `Base*` BẮT BUỘC cần `virtual ~Base()`.",
      keywords: ["destructor", "hàm hủy", "~", "thứ tự hủy", "virtual destructor"]
    },
    {
      id: "C7-p26-28",
      slideId: "C7",
      pages: [26, 27, 28],
      pdfPage: 26,
      pageLabel: "Slide C7 · tr. 26–28",
      title: "Hàm tạo sao chép (Copy Constructor) & Shallow Copy",
      quote: "Hàm tạo sao chép A(const A &p) tạo ra đối tượng mới có nội dung giống p — gọi khi khởi tạo A b(a), A b = a, hoặc truyền đối tượng theo giá trị.",
      rule: "Phân biệt `A b = a;` (gọi Copy Constructor) với `b = a;` (gọi `operator=`). Copy constructor mặc định chỉ chép nông (shallow copy): nếu lớp chứa con trỏ `new`, 2 đối tượng sẽ trỏ chung 1 vùng nhớ → sửa bên này đổi bên kia & double free khi hủy!",
      keywords: ["copy constructor", "sao chép", "shallow copy", "operator=", "quy tắc 3"]
    },
    {
      id: "C7-p31-33",
      slideId: "C7",
      pages: [31, 32, 33],
      pdfPage: 31,
      pageLabel: "Slide C7 · tr. 31–33",
      title: "Con trỏ this trong hàm thành viên",
      quote: "Từ khóa this trỏ đến đối tượng hiện tại — dùng khi tham số trùng tên thành viên (this->_x = _x) hoặc muốn lấy địa chỉ / trả về *this.",
      rule: "Trong `void set(int x) { x = x; }` (thiếu `this->`), tham số tự gán cho chính nó còn thành viên không đổi! Trả về `*this` theo tham chiếu (`C&`) cho phép gọi nối chuỗi `obj.f().g()`.",
      code: "this->_x = _x; // phân biệt thành viên với tham số",
      keywords: ["con trỏ this", "this->", "*this", "chaining"]
    },
    {
      id: "C7-p36",
      slideId: "C7",
      pages: [36],
      pdfPage: 36,
      pageLabel: "Slide C7 · tr. 36",
      title: "Cấu trúc móc nối (Danh sách liên kết bằng con trỏ)",
      quote: "Program 9.3: dùng con trỏ `next` liên kết các nút thành danh sách, chạy con trỏ `p = p->next` để duyệt qua từng phần tử.",
      rule: "Khi chèn/xóa nút trong danh sách liên kết, luôn cập nhật liên kết `newNode->next` TRƯỚC khi ghi đè con trỏ `head`/`curr->next` để không làm mất phần đuôi danh sách!",
      keywords: ["cấu trúc móc nối", "danh sách liên kết", "linked list", "next", "node"]
    },
    {
      id: "C7-p37-39",
      slideId: "C7",
      pages: [37, 38, 39],
      pdfPage: 37,
      pageLabel: "Slide C7 · tr. 37–39",
      title: "Hàm bạn & Lớp bạn (friend)",
      quote: "Hàm bạn không phải hàm thành viên của lớp, nhưng có thể truy cập các thành phần riêng tư (private/protected) nhờ khai báo friend bên trong lớp.",
      rule: "Hàm `friend` KHÔNG có con trỏ `this` và KHÔNG gọi bằng `obj.f()` mà gọi như hàm tự do `f(obj)`. Quan hệ `friend` có tính một chiều và KHÔNG được kế thừa sang lớp con!",
      keywords: ["friend", "hàm bạn", "lớp bạn"]
    },
    {
      id: "C7-p41-44",
      slideId: "C7",
      pages: [41, 42, 43, 44],
      pdfPage: 41,
      pageLabel: "Slide C7 · tr. 41–44",
      title: "Nạp chồng toán tử (Hàm thành viên vs Hàm friend)",
      quote: "Program 9.5: operator* là hàm thành viên nên p*2 hợp lệ nhưng 2*p LỖI biên dịch; ngược lại operator+ và operator<< là hàm bạn tự do nên cả q+3 và 3+q đều hợp lệ.",
      rule: "Toán tử thành viên yêu cầu vế TRÁI phải là đối tượng của lớp (không chuyển kiểu ngầm cho vế trái). Toán tử `<<`, `>>` bắt buộc viết dạng hàm tự do (`friend`) vì vế trái là `ostream&`/`istream&`. Phân biệt `operator++()` (tiền tố) với `operator++(int)` (hậu tố).",
      code: "cout << p * 2; // OK (hàm thành viên)\ncout << 2 * p; // LỖI!\ncout << 3 + q; // OK (friend operator+)",
      keywords: ["nạp chồng toán tử", "operator", "program 9.5", "operator<<", "operator+"]
    },
    {
      id: "C7-p46-49",
      slideId: "C7",
      pages: [46, 47, 48, 49],
      pdfPage: 46,
      pageLabel: "Slide C7 · tr. 46–49",
      title: "Quản lý mảng động trong lớp (DynamicArray)",
      quote: "Program 9.6: cấp phát p = new int[asize] trong hàm tạo, giải phóng delete[] p trong hàm hủy và trước khi cấp lại kích thước mới.",
      rule: "Mỗi lớp quản lý tài nguyên `new[]` cần đủ Quy tắc 3 (Destructor, Copy Constructor, Copy Assignment `operator=`) và kiểm tra tự gán (`if (this == &other) return *this;`).",
      keywords: ["dynamicarray", "mảng động", "program 9.6", "changeSize"]
    },
    {
      id: "C7-p51-53",
      slideId: "C7",
      pages: [51, 52, 53, 54, 55],
      pdfPage: 52,
      pageLabel: "Slide C7 · tr. 51–53",
      title: "Biến static & Hàm static trong hàm và trong lớp",
      quote: "Biến static tồn tại suốt vòng đời chương trình, chỉ khởi tạo 1 lần và giữ nguyên giá trị giữa các lần gọi hàm. Biến static trong class dùng chung cho mọi đối tượng; hàm static chỉ truy cập được thành viên static.",
      rule: "Biến `static` cục bộ trong hàm giữ giá trị qua mọi lần gọi (kể cả đệ quy!). Biến `static` của class dùng chung giữa mọi đối tượng (không tính vào `sizeof(Class)`) và phải định nghĩa bên ngoài class. Hàm `static` không có `this` → truy cập biến non-static sẽ LỖI BIÊN DỊCH!",
      code: "static unsigned count; // dùng chung mọi đối tượng\n// Hàm static KHÔNG có this -> chỉ dùng biến static",
      keywords: ["static", "biến tĩnh", "thành phần static", "hàm static", "intfactory"]
    }
  ];

  // Ghi chú mở rộng chuẩn C/C++ cho các chủ đề đề thi nâng cao từ kiến thức nền trong Slide
  const EXTENSION_NOTES = [
    {
      match: /struct alignment|alignment|padding|alignof|alignas/i,
      note: "Mở rộng chuẩn C/C++ từ Slide C2 (tr. 9, 11) & C7 (tr. 5): Mỗi thành viên trong struct đặt ở offset chia hết cho kích thước/alignment của nó; tổng sizeof(struct) làm tròn lên bội số của alignment lớn nhất."
    },
    {
      match: /\bunion\b/i,
      note: "Mở rộng chuẩn C/C++ từ Slide C1 (tr. 4) & C2 (tr. 9): Mọi thành viên của union DÙNG CHUNG 1 vùng nhớ bắt đầu ở offset 0; sizeof(union) >= kích thước thành viên lớn nhất (làm tròn theo alignment)."
    },
    {
      match: /macro|#define|#if|#ifdef|tiền xử lý/i,
      note: "Mở rộng chuẩn C/C++ từ Slide C5 (tr. 16) & C4 (tr. 23): Macro #define thay thế văn bản thô ở bước tiền xử lý (không có dấu ngoặc tự động); # chuyển tham số thành chuỗi, ## ghép 2 token thành 1."
    },
    {
      match: /\benum\b|liệt kê/i,
      note: "Mở rộng chuẩn C/C++ từ Slide C2 (tr. 5–6): Trong enum, hằng đầu mặc định = 0 (nếu không gán), hằng không gán tiếp theo = hằng liền trước + 1. Riêng enum class không tự ép kiểu ngầm sang int."
    },
    {
      match: /\bswitch\b|fall-through/i,
      note: "Mở rộng chuẩn C/C++ từ Slide C1 (tr. 13): Trong switch, nếu thiếu break chương trình sẽ 'rơi' (fall-through) chạy tiếp các case bên dưới (kể cả default) cho tới khi gặp break hoặc hết khối."
    },
    {
      match: /vòng lặp|for\b|while\b|do-while|continue|break/i,
      note: "Mở rộng chuẩn C/C++ từ Slide C1 (tr. 13) & C2 (tr. 10, 16): do-while luôn chạy thân ít nhất 1 lần; continue bỏ phần còn lại của lượt hiện tại (nhưng vẫn chạy bước cập nhật của for!); break chỉ thoát 1 vòng lặp trong cùng."
    },
    {
      match: /hàm ảo|đa hình|virtual|trừu tượng|override/i,
      note: "Mở rộng chuẩn OOP C++ từ Slide C7 (tr. 3–6, 23): Hàm virtual cho phép liên kết động qua con trỏ/tham chiếu lớp cha (thêm con trỏ vptr 8 byte vào sizeof); truyền theo giá trị gây object slicing (mất phần lớp con)."
    },
    {
      match: /\btypedef\b/i,
      note: "Mở rộng chuẩn C/C++ từ Slide C2 (tr. 5) & C4 (tr. 20): Khác với #define (thay văn bản thô), typedef tạo bí danh kiểu thực sự — nên `typedef int* P; P a, b;` khiến CẢ a và b đều là `int*`!"
    }
  ];

  // Parse all slide IDs and page numbers from slideRef string
  // e.g. "C5 – Hàm (tr. 10–12) & C4 (tr. 27)" => [{ slideId: "C5", pages: [10,11,12] }, { slideId: "C4", pages: [27] }]
  function parseSlideRefs(slideRef) {
    if (!slideRef) return [];
    const results = [];
    // Split cleanly between slide codes (C0/C1/C2/C4/C5/C7) without breaking on "&" inside Vietnamese titles like "Mảng & Con trỏ"
    const regex = /\b(C[012457])\b([\s\S]*?)(?=\bC[012457]\b|$)/g;
    let m;
    while ((m = regex.exec(slideRef)) !== null) {
      const slideId = m[1];
      const tail = m[2] || "";
      const pages = [];
      const pMatch = tail.match(/tr\.\s*([0-9,\s–-]+)/i);
      if (pMatch) {
        const parts = pMatch[1].split(",");
        for (const token of parts) {
          const range = token.trim().match(/^(\d+)\s*[–-]\s*(\d+)$/);
          if (range) {
            const a = Number(range[1]);
            const b = Number(range[2]);
            for (let p = a; p <= Math.min(b, a + 10); p++) pages.push(p);
          } else {
            const single = token.trim().match(/^(\d+)$/);
            if (single) pages.push(Number(single[1]));
          }
        }
      }
      results.push({ slideId, pages });
    }
    return results;
  }

  function scoreCitation(cit, refHay, bodyHay, partSlideIds) {
    let score = 0;
    for (const kw of cit.keywords) {
      const k = kw.toLowerCase();
      if (refHay.includes(k)) {
        score += k.length >= 6 ? 10 : 6;
      } else if (bodyHay.includes(k)) {
        score += k.length >= 6 ? 3 : 1;
      }
    }
    if (partSlideIds.includes(cit.slideId)) score += 1;
    return score;
  }

  // Resolve 1..3 verified slide citations for any question q
  function resolveSlideCitations(q) {
    const ref = (q.explanation && q.explanation.slideRef) || "";
    const parsed = parseSlideRefs(ref);
    const partMeta = (window.ET2031_META && window.ET2031_META.parts)
      ? window.ET2031_META.parts.find((p) => p.id === q.part)
      : null;
    const partSlideIds = (partMeta && partMeta.slideIds) || ["C4"];

    const refHay = [
      ref,
      (q.explanation && q.explanation.term && (q.explanation.term.name + " " + q.explanation.term.desc)) || ""
    ].join(" ").toLowerCase();

    const bodyHay = [
      q.prompt || "",
      q.code || ""
    ].join(" ").toLowerCase();

    const matched = [];
    const seen = new Set();

    function addCit(cit, explicitPage) {
      if (!cit || seen.has(cit.id)) return;
      seen.add(cit.id);
      matched.push({
        ...cit,
        pdfPage: explicitPage || cit.pdfPage
      });
    }

    // 1. Direct match from explicit slideId + page numbers in slideRef
    for (const entry of parsed) {
      const sameSlide = CITATIONS.filter((c) => c.slideId === entry.slideId);
      if (entry.pages.length > 0) {
        let hitOnPage = false;
        for (const p of entry.pages) {
          const hit = sameSlide.find((c) => c.pages.includes(p));
          if (hit) {
            addCit(hit, p);
            hitOnPage = true;
          }
        }
        // If page fell between summary cards (e.g. an exercise slide), pick closest page card in same slide
        if (!hitOnPage && sameSlide.length > 0) {
          const targetPage = entry.pages[0];
          const closest = sameSlide
            .slice()
            .sort((a, b) => Math.abs(a.pdfPage - targetPage) - Math.abs(b.pdfPage - targetPage))[0];
          addCit(closest, targetPage);
        }
      } else if (sameSlide.length > 0) {
        // Explicit slideId without page number -> rank cards within that slide by keyword relevance
        const ranked = sameSlide
          .map((c) => ({ c, s: scoreCitation(c, refHay, bodyHay, partSlideIds) }))
          .sort((a, b) => b.s - a.s);
        if (ranked[0] && ranked[0].s > 0) {
          addCit(ranked[0].c);
          if (ranked[1] && ranked[1].s >= 6 && matched.length < 2) addCit(ranked[1].c);
        } else {
          addCit(sameSlide[0]);
        }
      }
    }

    // 2. Fallback / supplement if no explicit slide code (e.g. Struct Alignment, Union, Macro, Enum, switch, loops)
    if (matched.length === 0) {
      const rankedAll = CITATIONS
        .map((c) => ({ c, s: scoreCitation(c, refHay, bodyHay, partSlideIds) }))
        .filter((x) => x.s >= 3)
        .sort((a, b) => b.s - a.s);
      if (rankedAll[0]) addCit(rankedAll[0].c);
      if (rankedAll[1] && rankedAll[1].s >= 6) addCit(rankedAll[1].c);
    }

    // 3. Guarantee at least 1 citation using part's primary slide
    if (matched.length === 0) {
      const fallback = CITATIONS.find((c) => c.slideId === partSlideIds[0]) || CITATIONS[0];
      addCit(fallback);
    }

    // Limit to 3 concise, high-signal citations
    const citations = matched.slice(0, 3);

    // Find optional extension note for advanced exam topics beyond basic slides
    const extMatch = EXTENSION_NOTES.find((e) => e.match.test(ref + " " + (q.prompt || "")));

    return {
      citations,
      extensionNote: extMatch ? extMatch.note : null,
      slideRef: ref
    };
  }

  // Deterministic 50/50 elimination: eliminates 2 wrong options so only correct answer + 1 distractor remain
  function getEliminatedOptions(q) {
    const wrong = ["A", "B", "C", "D"].filter((k) => k !== q.answer);
    // Deterministic hash from question id so it stays stable across re-renders
    let h = 0;
    for (let i = 0; i < q.id.length; i++) {
      h = (h * 31 + q.id.charCodeAt(i)) >>> 0;
    }
    const keepWrongIdx = h % wrong.length;
    return wrong.filter((_, idx) => idx !== keepWrongIdx);
  }

  // Build spoiler-safe Level 2 hint text (never leaks final option letter or answer)
  function getThinkingHint(q) {
    const exp = q.explanation || {};
    const summary = exp.summary || "";
    let trap = exp.trap || "";
    // Mask any explicit option text quote in trap if present so we don't prematurely narrow down at Level 2
    if (trap && /phương án\s*"/i.test(trap)) {
      trap = trap.replace(/Phương án\s*"[^"]*"\s*/gi, "Một phương án nhiễu ");
    }
    return {
      summary,
      trap,
      term: exp.term || null
    };
  }

  function getSlideFileUrl(slideId, pdfPage) {
    const slides = (window.ET2031_META && window.ET2031_META.slides) || [];
    const s = slides.find((item) => item.id === slideId);
    if (!s) return "#";
    return pdfPage ? `${s.file}#page=${pdfPage}` : s.file;
  }

  function getCitationById(citId) {
    return CITATIONS.find((c) => c.id === citId) || null;
  }

  window.ET2031_SLIDE_HINTS = {
    citations: CITATIONS,
    resolveSlideCitations,
    getEliminatedOptions,
    getThinkingHint,
    getSlideFileUrl,
    getCitationById
  };
})();

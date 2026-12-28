// ET2031 - Kỹ thuật lập trình C/C++ - Metadata, Quy ước, Slide llethi & Phân tích đề thi
window.ET2031_META = {
  courseCode: "ET2031",
  courseName: "Kỹ thuật lập trình C/C++",
  school: "Trường Điện – Điện tử · Đại học Bách khoa Hà Nội (HUST)",
  lecturer: "PGS.TS. Lê Thị Lan (Slide llethi)",
  examCode: "LT-2031",
  totalQuestions: 320,
  examDurationMinutes: 75,
  targetScore: 32,

  conventions: [
    "Máy 64-bit, little-endian (x86-64), trình biên dịch g++ chuẩn C++17 (câu ghi \"Ngôn ngữ C\" dùng gcc chuẩn C11).",
    "Kích thước sizeof chuẩn trong đề: char = 1, short = 2, int = 4, long = 8, float = 4, double = 8, con trỏ = 8 byte; char có dấu; float/double theo chuẩn IEEE-754.",
    "Mọi đoạn code đã có đủ #include <bits/stdc++.h> (hoặc các header C tương ứng) và using namespace std;. Đoạn không có main() được hiểu là nằm trong thân main().",
    "Câu đánh dấu ★ là câu KHÓ HƠN mức đề thi thật (11/40 câu mỗi phần, tổng 88/320 câu ≈ 27.5%).",
    "Mọi đáp án đã được biên dịch và chạy kiểm chứng thực tế bằng g++ 13.3 (C++17/C11) và clang 18 cùng AddressSanitizer + UndefinedBehaviorSanitizer."
  ],

  parts: [
    {
      id: 1,
      roman: "I",
      title: "Con trỏ",
      shortTitle: "Con trỏ",
      focus: "Số học con trỏ, thứ tự ưu tiên *p++ / (*p)++ / ++*p, con trỏ cấp 2, truyền con trỏ vào hàm, new/delete, ép kiểu con trỏ và little-endian.",
      slideIds: ["C4", "C5"],
      examWeight: 7,
      realFreq: { y221: 3, y231: 1, y232: 2, y241: 8, cls: 3, total: 17, pct: "19%" },
      refs: [
        { label: "Khai báo con trỏ, con trỏ tới mảng, con trỏ hàm", url: "https://en.cppreference.com/w/cpp/language/pointer" },
        { label: "Số học con trỏ (+ / - trên con trỏ)", url: "https://en.cppreference.com/w/cpp/language/operator_arithmetic" },
        { label: "Bảng độ ưu tiên toán tử", url: "https://en.cppreference.com/w/cpp/language/operator_precedence" },
        { label: "Array-to-pointer decay", url: "https://en.cppreference.com/w/cpp/language/array" },
        { label: "new / delete", url: "https://en.cppreference.com/w/cpp/language/new" },
        { label: "Value-initialization: new int[n]() và new int[n]{...}", url: "https://en.cppreference.com/w/cpp/language/value_initialization" }
      ]
    },
    {
      id: 2,
      roman: "II",
      title: "Mảng",
      shortTitle: "Mảng",
      focus: "Khởi tạo mảng 1–2 chiều, chỉ số lồng nhau, duyệt/dịch/đảo mảng, truyền mảng vào hàm, sizeof, bố trí bộ nhớ liên tục, thuật toán cơ bản (sắp xếp, tìm kiếm, gộp).",
      slideIds: ["C4", "C5"],
      examWeight: 3,
      realFreq: { y221: 0, y231: 0, y232: 1, y241: 4, cls: 1, total: 6, pct: "7%" },
      refs: [
        { label: "Khai báo mảng, mảng nhiều chiều", url: "https://en.cppreference.com/w/cpp/language/array" },
        { label: "Aggregate initialization (phần tử thiếu = 0)", url: "https://en.cppreference.com/w/cpp/language/aggregate_initialization" },
        { label: "std::memset (đặt từng byte)", url: "https://en.cppreference.com/w/cpp/string/byte/memset" },
        { label: "std::memcpy", url: "https://en.cppreference.com/w/cpp/string/byte/memcpy" },
        { label: "std::sort và khoảng nửa mở [first, last)", url: "https://en.cppreference.com/w/cpp/algorithm/sort" },
        { label: "Vòng lặp range-for", url: "https://en.cppreference.com/w/cpp/language/range-for" }
      ]
    },
    {
      id: 3,
      roman: "III",
      title: "Lập trình hướng đối tượng (Class)",
      shortTitle: "Class / OOP",
      focus: "Thứ tự gọi constructor/destructor, sao chép nông (shallow copy), kế thừa và hàm ảo, che tên (name hiding), nạp chồng toán tử, thành viên static, const, quyền truy cập.",
      slideIds: ["C7"],
      examWeight: 5,
      realFreq: { y221: 4, y231: 1, y232: 1, y241: 6, cls: 0, total: 12, pct: "13%" },
      refs: [
        { label: "Constructor & danh sách khởi tạo thành viên", url: "https://en.cppreference.com/w/cpp/language/constructor" },
        { label: "Destructor (thứ tự hủy)", url: "https://en.cppreference.com/w/cpp/language/destructor" },
        { label: "Hàm ảo (virtual), override", url: "https://en.cppreference.com/w/cpp/language/virtual" },
        { label: "Copy constructor / Quy tắc 3", url: "https://en.cppreference.com/w/cpp/language/copy_constructor" },
        { label: "Nạp chồng toán tử", url: "https://en.cppreference.com/w/cpp/language/operators" },
        { label: "Thành viên static", url: "https://en.cppreference.com/w/cpp/language/static" },
        { label: "Quyền truy cập (public/protected/private)", url: "https://en.cppreference.com/w/cpp/language/access" }
      ]
    },
    {
      id: 4,
      roman: "IV",
      title: "Xâu ký tự, chuỗi",
      shortTitle: "Xâu ký tự",
      focus: "Xâu kiểu C (mảng char kết thúc '\\0'), sizeof vs strlen, các hàm <cstring>, ký tự là số nguyên (mã ASCII), std::string, nhập xâu bằng cin/getline.",
      slideIds: ["C4", "C2"],
      examWeight: 5,
      realFreq: { y221: 2, y231: 1, y232: 1, y241: 5, cls: 1, total: 10, pct: "11%" },
      refs: [
        { label: "Xâu kết thúc null và các hàm <cstring>", url: "https://en.cppreference.com/w/cpp/string/byte" },
        { label: "strncpy (đệm 0, có thể không kết thúc null)", url: "https://en.cppreference.com/w/cpp/string/byte/strncpy" },
        { label: "strcmp", url: "https://en.cppreference.com/w/cpp/string/byte/strcmp" },
        { label: "std::basic_string (find, substr, npos, erase...)", url: "https://en.cppreference.com/w/cpp/string/basic_string" },
        { label: "std::getline và cin >>", url: "https://en.cppreference.com/w/cpp/string/basic_string/getline" },
        { label: "Bảng mã ASCII", url: "https://en.cppreference.com/w/cpp/language/ascii" },
        { label: "Chuỗi thoát (escape sequence)", url: "https://en.cppreference.com/w/cpp/language/escape" }
      ]
    },
    {
      id: 5,
      roman: "V",
      title: "Struct và Union",
      shortTitle: "Struct / Union",
      focus: "sizeof và padding/căn lề, offset thành viên, bit-field, sao chép struct (có mảng, có con trỏ), truyền struct vào hàm, danh sách liên kết, union dùng chung bộ nhớ và little-endian.",
      slideIds: ["C7", "C4"],
      examWeight: 3,
      realFreq: { y221: 2, y231: 0, y232: 0, y241: 1, cls: 3, total: 6, pct: "7%" },
      refs: [
        { label: "Khai báo class/struct, bố trí thành viên", url: "https://en.cppreference.com/w/cpp/language/class" },
        { label: "Căn lề (alignment) và alignof", url: "https://en.cppreference.com/w/cpp/language/object#Alignment" },
        { label: "offsetof", url: "https://en.cppreference.com/w/cpp/types/offsetof" },
        { label: "Bit-field", url: "https://en.cppreference.com/w/cpp/language/bit_field" },
        { label: "Union (C++ & C type punning)", url: "https://en.cppreference.com/w/c/language/union" },
        { label: "Designated initializer (C)", url: "https://en.cppreference.com/w/c/language/struct_initialization" }
      ]
    },
    {
      id: 6,
      roman: "VI",
      title: "Toán tử Bitwise",
      shortTitle: "Bitwise",
      focus: "Độ ưu tiên của & | ^ << >> so với == và +, dịch bit số có dấu/không dấu, bù 2, mặt nạ (mask) đặt/xóa/đảo/lấy bit, nâng kiểu (integer promotion), in nhị phân (write_to_leds, Write).",
      slideIds: ["C2", "C1"],
      examWeight: 4,
      realFreq: { y221: 2, y231: 1, y232: 2, y241: 3, cls: 2, total: 10, pct: "11%" },
      refs: [
        { label: "Toán tử bitwise và dịch bit", url: "https://en.cppreference.com/w/cpp/language/operator_arithmetic" },
        { label: "Bảng độ ưu tiên toán tử (& | ^ thấp hơn ==)", url: "https://en.cppreference.com/w/cpp/language/operator_precedence" },
        { label: "Integral promotion (char/short → int)", url: "https://en.cppreference.com/w/cpp/language/implicit_conversion" },
        { label: "Literal số nguyên: 0x, 0 (bát phân), 0b", url: "https://en.cppreference.com/w/cpp/language/integer_literal" },
        { label: "Toán tử logic && || (ngắn mạch)", url: "https://en.cppreference.com/w/cpp/language/operator_logical" }
      ]
    },
    {
      id: 7,
      roman: "VII",
      title: "Template, Đệ quy, Alignment, Macro, Enum, Typedef, Static",
      shortTitle: "Template / Macro…",
      focus: "Số hàm template được sinh ra, suy diễn kiểu, chuyên biệt hóa; vết thực thi đệ quy (in trước/sau lời gọi, biến static); alignof/alignas; macro (#, ##, thiếu ngoặc); enum; typedef vs #define; static.",
      slideIds: ["C5", "C7"],
      examWeight: 4,
      realFreq: { y221: 2, y231: 2, y232: 2, y241: 2, cls: 0, total: 8, pct: "9%" },
      refs: [
        { label: "Function template & suy diễn đối số", url: "https://en.cppreference.com/w/cpp/language/function_template" },
        { label: "Chuyên biệt hóa tường minh", url: "https://en.cppreference.com/w/cpp/language/template_specialization" },
        { label: "Macro: #define, #, ##", url: "https://en.cppreference.com/w/cpp/preprocessor/replace" },
        { label: "Điều kiện tiền xử lý #if / #ifdef", url: "https://en.cppreference.com/w/cpp/preprocessor/conditional" },
        { label: "Enum (enum thường và enum class)", url: "https://en.cppreference.com/w/cpp/language/enum" },
        { label: "typedef & alignof / alignas", url: "https://en.cppreference.com/w/cpp/language/alignas" },
        { label: "Biến static cục bộ (storage duration)", url: "https://en.cppreference.com/w/cpp/language/storage_duration" }
      ]
    },
    {
      id: 8,
      roman: "VIII",
      title: "(Bổ sung) Hàm, Tham chiếu, Toán tử và Luồng điều khiển",
      shortTitle: "Hàm / Điều khiển",
      focus: "switch \"rơi\" case (fall-through), vòng lặp đếm, ++/-- tiền tố/hậu tố, if (a = 0), tham chiếu &, truyền tham số, nạp chồng hàm & tham số mặc định, chia nguyên, chuyển kiểu ngầm, toán tử phẩy, ngắn mạch, số thực.",
      slideIds: ["C2", "C5"],
      examWeight: 9,
      realFreq: { y221: 5, y231: 4, y232: 2, y241: 11, cls: 0, total: 22, pct: "24%" },
      refs: [
        { label: "Câu lệnh switch (fall-through)", url: "https://en.cppreference.com/w/cpp/language/switch" },
        { label: "Tham chiếu (reference)", url: "https://en.cppreference.com/w/cpp/language/reference" },
        { label: "Tham số mặc định", url: "https://en.cppreference.com/w/cpp/language/default_arguments" },
        { label: "Phân giải nạp chồng hàm", url: "https://en.cppreference.com/w/cpp/language/overload_resolution" },
        { label: "Toán tử tăng/giảm & thứ tự đánh giá", url: "https://en.cppreference.com/w/cpp/language/operator_incdec" },
        { label: "Toán tử điều kiện ?: (kiểu chung)", url: "https://en.cppreference.com/w/cpp/language/operator_other" }
      ]
    }
  ],

  repeatingPatterns: [
    {
      title: "Đếm số hàm template được sinh ra (instantiation)",
      years: "2022.1 câu 15 · 2023.1 câu 2 · 2023.2 câu 13",
      desc: "Mỗi kiểu T khác nhau sinh ra 1 hàm riêng; cùng kiểu dùng lại. Cẩn thận hậu tố 4u (unsigned), 2.0 (double), 'A' (char).",
      questions: ["P7-Q1", "P7-Q2", "P7-Q3"]
    },
    {
      title: "Thứ tự gọi Constructor & Destructor (ngược lại)",
      years: "2022.1 câu 3 · 2023.1 câu 9 · 2023.2 câu 17 · 2024.1 câu 4",
      desc: "Đối tượng cục bộ hủy ngược thứ tự tạo; đối tượng cấp phát bằng new không delete thì không gọi destructor; static & toàn cục hủy sau main.",
      questions: ["P3-Q1", "P3-Q2", "P3-Q3", "P3-Q20"]
    },
    {
      title: "Tìm lỗi cấp phát động new / delete / delete[] / malloc",
      years: "2022.1 câu 8 · 2023.1 câu 5 · 2023.2 câu 18",
      desc: "Double free, rò rỉ bộ nhớ (memory leak), sao chép nông (shallow copy), sai cặp malloc↔free vs new[]↔delete[].",
      questions: ["P1-Q10", "P1-Q22", "P1-Q28", "P3-Q7"]
    },
    {
      title: "Giá trị các hằng trong enum",
      years: "2023.1 câu 8 · 2023.2 câu 19 · 2024.1 câu 6",
      desc: "Hằng không gán giá trị = hằng ngay trước + 1. Ví dụ: enum { Delete = -1, Update, Insert, Select } → Insert = 1.",
      questions: ["P7-Q30", "P7-Q31", "P7-Q32"]
    },
    {
      title: "Hàm in bit: write_to_leds & Write(value, length)",
      years: "2022.1 câu 13 · 2023.1 câu 4 · 2023.2 câu 20",
      desc: "Phân biệt in từ bit cao xuống thấp (value & (1 << --length)) vs in từ bit thấp lên cao (value & 1; value >>= 1).",
      questions: ["P6-Q3", "P6-Q4", "P6-Q5"]
    },
    {
      title: "Toán tử ++ / -- tiền tố và hậu tố",
      years: "2023.1 câu 1 · 2023.2 câu 11 · 2024.1 câu 17",
      desc: "Phân biệt b = --a (giảm trước rồi dùng) với a++ (dùng cũ rồi mới tăng), đặc biệt trong điều kiện while(i++ < 5).",
      questions: ["P8-Q6", "P8-Q17", "P8-Q40"]
    },
    {
      title: "switch không có break (fall-through)",
      years: "2022.1 câu 2 · 2024.1 câu 25",
      desc: "Khi thiếu break, chương trình chạy tiếp qua các nhãn case bên dưới, kể cả default (và default có thể đứng đầu!).",
      questions: ["P8-Q1", "P8-Q2", "P8-Q16", "P7-Q33"]
    }
  ],

  roadmap: [
    {
      week: 1,
      title: "Tuần 1: Nền tảng cốt lõi",
      parts: [1, 2, 8],
      detail: "Làm chắc Phần I (Con trỏ), Phần II (Mảng) và Phần VIII (Hàm, tham chiếu, điều khiển) – đây là nền tảng cho mọi phần sau (chiếm ~50% đề thi thật)."
    },
    {
      week: 2,
      title: "Tuần 2: Lập trình hướng đối tượng (OOP)",
      parts: [3],
      detail: "Làm Phần III (Class/OOP) – tự vẽ sơ đồ thứ tự gọi constructor/destructor và bảng vtable ra giấy cho từng câu, đối chiếu Slide C7 (llethi)."
    },
    {
      week: 3,
      title: "Tuần 3: Xâu ký tự & Struct/Union",
      parts: [4, 5],
      detail: "Làm Phần IV (Xâu ký tự) và Phần V (Struct/Union) – luyện tính nhanh sizeof, padding, offsetof và biểu diễn little-endian."
    },
    {
      week: 4,
      title: "Tuần 4: Bitwise & Chủ đề nâng cao",
      parts: [6, 7],
      detail: "Làm Phần VI (Toán tử Bitwise) và Phần VII (Template, Đệ quy, Macro, Enum, Typedef, Static) – thuộc lòng thứ tự ưu tiên toán tử."
    },
    {
      week: 5,
      title: "Tuần 5: Tổng ôn & Bấm giờ thi thử",
      parts: [1, 2, 3, 4, 5, 6, 7, 8],
      detail: "Làm lại toàn bộ các câu đã làm sai và 88 câu khó (★). Chạy Đề thi thử tổng hợp 40 câu / 75 phút (mục tiêu ≥ 32/40)."
    }
  ],

  // Nội dung tóm tắt từ 6 bộ slide chính trên lớp (llethi) của PGS.TS. Lê Thị Lan
  slides: [
    {
      id: "C0",
      code: "C0",
      file: "pdfs/llethi-C-Cplusplus-C0-Overview.pdf",
      title: "Tổng quan môn học ET2031",
      pages: 7,
      relatedParts: [1, 2, 3, 4, 5, 6, 7, 8],
      summary: "Mục tiêu, nội dung chính và cơ cấu đánh giá học phần Kỹ thuật lập trình C/C++ (PGS.TS. Lê Thị Lan).",
      sections: [
        {
          heading: "Nội dung cốt lõi học phần",
          bullets: [
            "Cung cấp kiến thức cơ bản về ngôn ngữ lập trình C và C++.",
            "Lập trình có cấu trúc & lập trình hướng chức năng (bằng ngôn ngữ C).",
            "Lập trình hướng đối tượng – OOP (bằng ngôn ngữ C++).",
            "Ứng dụng xây dựng phần mềm thực tế bằng C/C++."
          ]
        },
        {
          heading: "Cơ cấu điểm đánh giá",
          bullets: [
            "Điểm quá trình (40%): điểm danh, bài tập trên lớp, bài thực hành hàng tuần, bài kiểm tra giữa kỳ.",
            "Thi cuối kỳ (60%): Đề mới (từ 2024.1) dạng 40 câu trắc nghiệm / 75 phút (trung bình < 2 phút/câu)."
          ]
        }
      ]
    },
    {
      id: "C1",
      code: "C1",
      file: "pdfs/llethi-C-Cplusplus-C1-Introduction.pdf",
      title: "Giới thiệu C/C++ & Biên dịch",
      pages: 18,
      relatedParts: [6, 8],
      summary: "Mã lệnh – dữ liệu nhị phân, 3 loại lỗi chương trình, so sánh C vs C++, quy trình biên dịch và liên kết.",
      sections: [
        {
          heading: "Mã lệnh, dữ liệu & Nhị phân (Slide tr. 4)",
          bullets: [
            "Máy tính chỉ hiểu mã nhị phân (bit, byte). Cùng một chuỗi bit 01000001 có thể là: ký tự 'A', số nguyên 65, hoặc một mã lệnh — phụ thuộc vào kiểu dữ liệu và câu lệnh đang xử lý.",
            "Chính vì vậy trong C/C++, ép kiểu con trỏ (char*, int*) hoặc union thay đổi cách diễn giải cùng một vùng bộ nhớ."
          ]
        },
        {
          heading: "3 loại lỗi chương trình cần phân biệt khi đi thi (Slide tr. 7)",
          bullets: [
            "Lỗi cú pháp (lỗi biên dịch – compile error): vi phạm quy tắc ngôn ngữ, bị trình biên dịch từ chối (VD: a++, gán const, gọi hàm không const trên đối tượng const, thiếu ;).",
            "Lỗi khi chạy (runtime error / UB): biên dịch được nhưng vi phạm điều kiện khi thực thi (truy cập con trỏ NULL/chưa khởi tạo, double free, tràn stack, chia 0).",
            "Lỗi logic: chạy ra kết quả sai do thuật toán (VD: dịch mảng từ trái sang phải, đảo mảng chạy hết n lần, viết if(a = 0) thay vì if(a == 0))."
          ]
        },
        {
          heading: "Ngôn ngữ C vs C++ (Slide tr. 8–9, 13)",
          bullets: [
            "C (Dennis Ritchie, 1970s): ngôn ngữ trung gian (truy xuất bộ nhớ trực tiếp + lập trình có cấu trúc). Trong C: phải viết struct P a; (nếu không typedef), sizeof('a') == 4, chú thích /* ... */.",
            "C++ (Bjarne Stroustrup, 1979): mở rộng từ C, bổ sung OOP (class), lập trình tổng quát (template), kiểu bool, tham chiếu &, nạp chồng hàm (overload), namespace, chú thích //.",
            "C/C++ phân biệt chữ hoa/thường (int ≠ Int ≠ INT), kết thúc câu lệnh bằng ;, khối lệnh bằng { ... }."
          ]
        },
        {
          heading: "Quy trình biên dịch & liên kết (Slide tr. 10–11)",
          bullets: [
            "Mã nguồn (.c / .cpp) → Trình biên dịch (Compiler) → Mã đối tượng (.obj / .o) → Trình liên kết (Linker + Thư viện) → Chương trình thực thi (.exe).",
            "Biên dịch riêng rẽ từng file giúp dễ bảo trì và chỉ phải dịch lại file có thay đổi."
          ]
        }
      ]
    },
    {
      id: "C2",
      code: "C2",
      file: "pdfs/llethi-C-Cplusplus-C2-BasicComponents.pdf",
      title: "Các thành phần cơ bản & Toán tử",
      pages: 21,
      relatedParts: [4, 6, 8],
      summary: "Định danh, hằng số (hệ 8/10/16/2), ký tự thoát, kiểu dữ liệu, phạm vi biến, vào/ra cin/cout và bảng toán tử.",
      sections: [
        {
          heading: "Định danh & Hằng số (Slide tr. 5–7)",
          bullets: [
            "Định danh chỉ gồm chữ cái, chữ số, dấu gạch dưới _; ký tự đầu không phải chữ số; không trùng từ khóa.",
            "Hệ cơ số của hằng nguyên: 05 (hệ 8 – bát phân), 0x5 (hệ 16 – thập lục phân), 0b10 (hệ 2 – C++14), 5u (unsigned), 5l (long), 5.0 (double), 5.0f (float).",
            "Phân biệt '5' (char, mã ASCII 53, 1 byte) với \"5\" (mảng const char[2] gồm '5' và '\\0', sizeof = 2).",
            "Ký tự thoát (escape sequence) chỉ tính là 1 ký tự: \\t (TAB), \\n (ENTER), \\\\ (dấu \\), \\0 (NULL = 0)."
          ]
        },
        {
          heading: "Kích thước kiểu dữ liệu & Lưu ý hệ 64-bit (Slide tr. 9, 11)",
          table: {
            headers: ["Kiểu dữ liệu", "Kích thước (đề ET2031 64-bit)", "Vùng giá trị / Lưu ý"],
            rows: [
              ["char (có dấu)", "1 byte", "-128 … 127 (ASCII: '0'=48, 'A'=65, 'a'=97)"],
              ["unsigned char", "1 byte", "0 … 255 (tràn sẽ quay vòng mod 256)"],
              ["short", "2 byte", "-32,768 … 32,767"],
              ["int / unsigned", "4 byte", "int: ±2.14×10⁹; unsigned: 0 … 4,294,967,295"],
              ["long / long long", "8 byte (Linux/g++ 64-bit)", "Slide Win32 ghi long = 4, nhưng quy ước đề ET2031 (g++ 64-bit) là long = 8"],
              ["float / double", "4 byte / 8 byte", "Chuẩn IEEE-754 (lưu ý sai số 0.1 + 0.2 != 0.3)"],
              ["Con trỏ (T*)", "8 byte (64-bit)", "Mọi kiểu con trỏ (char*, int*, double*, void*) đều cùng kích thước 8 byte"]
            ]
          }
        },
        {
          heading: "Thứ tự ưu tiên toán tử hay bẫy trong đề thi (Slide tr. 14–20)",
          bullets: [
            "Từ CAO xuống THẤP: () [] -> . (hậu tố ++/--)  >  tiền tố ++/-- * & ~ ! (ép kiểu) sizeof  >  * / %  >  + -  >  << >>  >  < <= > >=  >  == !=  >  &  >  ^  >  |  >  &&  >  ||  >  ?:  >  = +=  >  phẩy (,).",
            "Bẫy hay gặp nhất: == cao hơn & (nên a & b == 2 là a & (b == 2)); + cao hơn << (1 << 2 + 1 là 1 << 3); << cao hơn & (x & 0x0F << 4 là x & 0xF0)."
          ],
          code: `// Ví dụ phép toán bit và toán tử điều kiện từ Slide C2:
int a = 2, b = 7;
int c = (a > b) ? a : b;   // c = 7
// Luôn bọc ngoặc khi kết hợp bitwise với == hoặc cout:
cout << ((a & b) == 2) << " " << (1 << 3);`
        }
      ]
    },
    {
      id: "C4",
      code: "C4",
      file: "pdfs/llethi-C-Cplusplus-C4-Array-Pointers.pdf",
      title: "Mảng, Xâu ký tự & Con trỏ",
      pages: 37,
      relatedParts: [1, 2, 4],
      summary: "Mảng 1–2 chiều, lưu trữ liên tiếp (little-endian), xâu ký tự C, con trỏ, tham chiếu, số học con trỏ, con trỏ cấp 2, cấp phát động new/delete.",
      sections: [
        {
          heading: "Mảng 1 chiều, 2 chiều & Xâu ký tự (Slide tr. 4–16)",
          bullets: [
            "Mảng lưu các phần tử cùng kiểu LIÊN TIẾP trong bộ nhớ (mảng 2 chiều lưu theo hàng – row-major: vị trí a[i][j] = i * số_cột + j).",
            "Khi có danh sách khởi tạo {1, 2} cho mảng lớn hơn int a[10], các phần tử còn thiếu tự động bằng 0. Không có danh sách khởi tạo trên mảng cục bộ → giá trị rác.",
            "Xâu kiểu C là mảng char kết thúc bởi ký tự '\\0' (giá trị 0). strlen() đếm tới '\\0' đầu tiên, còn sizeof() trả về tổng số byte của mảng."
          ]
        },
        {
          heading: "Con trỏ vs Mảng vs Tham chiếu (Slide tr. 18–28)",
          table: {
            headers: ["Đặc điểm", "Mảng (int a[5])", "Con trỏ (int *p)", "Tham chiếu (int &r = x)"],
            rows: [
              ["Thay đổi địa chỉ/đối tượng", "KHÔNG (a++ lỗi biên dịch)", "CÓ (p++, p = &y)", "KHÔNG (r = y là gán giá trị vào x)"],
              ["sizeof (64-bit)", "5 × 4 = 20 byte", "8 byte (kích thước địa chỉ)", "Bằng sizeof(x) = 4 byte"],
              ["Giá trị NULL", "Không thể NULL", "Có thể nullptr / NULL", "Phải khởi tạo ngay, không NULL"],
              ["Số học / chỉ số âm", "a[i] ≡ *(a + i) ≡ i[a]", "p + k nhảy k × sizeof(*p) byte; p[-1] hợp lệ", "Thao tác trực tiếp như biến gốc"]
            ]
          }
        },
        {
          heading: "Con trỏ cấp 2 & Cấp phát động (Slide tr. 27, 29–31)",
          bullets: [
            "Con trỏ cấp 2 (int **pp = &p): lưu địa chỉ của con trỏ khác; *pp chính là p, **pp là giá trị cuối. Dùng khi muốn hàm thay đổi chính con trỏ được truyền vào.",
            "Cấp phát động: new T đi với delete p; new T[n] đi với delete[] p; malloc() đi với free(). Tuyệt đối không trộn lẫn!",
            "Giải phóng xong nhớ gán p = nullptr để tránh con trỏ treo (dangling pointer) và double free."
          ],
          code: `// Minh họa 3 biểu thức con trỏ dễ nhầm nhất:
int a[] = {1, 5, 9}, *p = a;
int x = (*p)++;  // tăng GIÁ TRỊ a[0] (1->2), trả 1, p vẫn trỏ a[0]
int y = *p++;    // lấy giá trị tại p (2), rồi tăng CON TRỎ p -> a[1]
int z = ++*p;    // tăng giá trị tại p (a[1]: 5->6), trả 6`
        }
      ]
    },
    {
      id: "C5",
      code: "C5",
      file: "pdfs/llethi-C-Cplusplus-C5-Function.pdf",
      title: "Hàm, Tham số, Nạp chồng & Template",
      pages: 24,
      relatedParts: [1, 2, 7, 8],
      summary: "Prototype, bảng quy tắc truyền tham số, tham số mặc định, inline, con trỏ hàm, hàm trả về tham chiếu, nạp chồng (overload) và hàm mẫu (template).",
      sections: [
        {
          heading: "Bảng quy tắc truyền tham số (Slide tr. 5, 10–12)",
          table: {
            headers: ["Kiểu tham số", "Cú pháp", "Tác động lên biến ngoài hàm", "Ghi chú"],
            rows: [
              ["Tham trị", "void f(int a)", "KHÔNG đổi biến gốc (làm việc trên bản sao)", "Kể cả truyền con trỏ int* p, gán p = ... chỉ đổi bản sao"],
              ["Con trỏ", "void f(int *p)", "Đổi được dữ liệu qua *p (gọi f(&x))", "Muốn đổi chính con trỏ ngoài hàm phải dùng int** hoặc int*&"],
              ["Tham chiếu", "void f(int &r)", "Đổi trực tiếp biến gốc (gọi f(x))", "const T& nhận được cả hằng số/rvalue mà không sao chép"],
              ["Mảng", "void f(int a[], int n)", "Sửa trực tiếp mảng gốc (decay thành int*)", "Trong hàm sizeof(a) == 8 (trừ khi truyền int (&a)[N])"]
            ]
          }
        },
        {
          heading: "Tham số mặc định, Inline, Con trỏ hàm & Trả về tham chiếu (Slide tr. 6, 16–18)",
          bullets: [
            "Tham số mặc định phải đặt ở cuối danh sách tham số và được tính lại mỗi lần gọi nếu không truyền đối số.",
            "Con trỏ hàm: int (*f)(int) lưu địa chỉ hàm, truyền làm callback. Tên hàm tự chuyển thành con trỏ hàm.",
            "Hàm trả về tham chiếu (int& max(int &a, int &b)) trả về lvalue → có thể đứng bên trái phép gán: max(x, y) = 7; (tuyệt đối không trả tham chiếu/địa chỉ biến cục bộ thường!)."
          ]
        },
        {
          heading: "Nạp chồng hàm (Overload) & Hàm mẫu (Template) (Slide tr. 19–21)",
          bullets: [
            "Nạp chồng hàm: các hàm cùng tên phân biệt bởi số lượng hoặc kiểu tham số (KHÔNG phân biệt chỉ bởi kiểu trả về). Tránh mơ hồ (ambiguous) khi kết hợp tham số mặc định!",
            "Hàm mẫu template <class T>: trình biên dịch sinh (instantiate) đúng 1 bản cho mỗi kiểu T khác nhau được dùng. Khi suy diễn kiểu, Max(2, 3.5) gây lỗi biên dịch vì mâu thuẫn int vs double; phải viết Max<double>(2, 3.5)."
          ],
          code: `template <class T>
T absVal(T x) { return (x < 0 ? -x : x); }
// absVal(-1) -> sinh int absVal<int>(int)
// absVal(2.0) -> sinh double absVal<double>(double)`
        }
      ]
    },
    {
      id: "C7",
      code: "C7",
      file: "pdfs/llethi-C-Cplusplus-C7-Class.pdf",
      title: "Lớp, Đối tượng & OOP (Class)",
      pages: 61,
      relatedParts: [3, 5, 7],
      summary: "ADT, đóng gói, kế thừa, bảng quyền truy cập, constructor/destructor/copy constructor, con trỏ this, hàm friend, nạp chồng toán tử, mảng động và static.",
      sections: [
        {
          heading: "Bảng quyền truy cập & Sự khác biệt struct vs class (Slide tr. 5–6, 13)",
          table: {
            headers: ["Phạm vi truy cập", "public", "protected", "private"],
            rows: [
              ["Bên trong lớp (và hàm/lớp friend)", "Được", "Được", "Được"],
              ["Lớp con (kế thừa)", "Được", "Được", "KHÔNG được"],
              ["Bên ngoài lớp (hàm main, hàm tự do)", "Được", "KHÔNG được", "KHÔNG được"]
            ]
          },
          bullets: [
            "Trong C++, struct và class chỉ khác nhau ở quyền mặc định: struct mặc định public, class mặc định private (cho cả thành viên và kế thừa)."
          ]
        },
        {
          heading: "Constructor, Destructor & Copy Constructor (Slide tr. 22–28)",
          bullets: [
            "Thứ tự xây dựng: (1) Lớp cơ sở (theo thứ tự kế thừa) → (2) Thành viên (theo thứ tự KHAI BÁO trong lớp, không theo danh sách khởi tạo!) → (3) Thân constructor.",
            "Thứ tự hủy: ĐÚNG NGƯỢC LẠI thứ tự tạo. Lớp dùng đa hình phải có virtual ~Base().",
            "Copy constructor ngầm định sao chép nông (shallow copy): nếu lớp giữ con trỏ new[], phải tự viết Destructor + Copy Constructor + operator= (Quy tắc 3) để tránh rò rỉ và double free."
          ]
        },
        {
          heading: "Con trỏ this, Hàm bạn (friend) & Nạp chồng toán tử (Slide tr. 31–44)",
          bullets: [
            "this là con trỏ trỏ tới đối tượng hiện tại (dùng để phân biệt this->x = x khi tham số trùng tên thành viên, hoặc return *this cho method chaining).",
            "Hàm bạn (friend) không phải hàm thành viên nhưng truy cập được thành viên private/protected. Quan hệ friend KHÔNG kế thừa.",
            "Slide Program 9.5 lưu ý cực quan trọng: operator* là hàm thành viên nên p * 2 hợp lệ nhưng 2 * p LỖI biên dịch! Muốn 3 + q hoạt động phải viết friend operator+ (hàm tự do)."
          ]
        },
        {
          heading: "Thành phần static & Đa hình virtual (Slide tr. 51–55 + mở rộng đề thi)",
          bullets: [
            "Biến static trong class dùng chung cho mọi đối tượng (phải định nghĩa ngoài class: int C::count = 0;). Hàm static không có con trỏ this → chỉ truy cập được thành viên static.",
            "Hàm virtual cho phép liên kết động (dynamic binding) qua con trỏ/tham chiếu lớp cha; tránh object slicing (truyền theo giá trị). Hàm ảo có vptr làm tăng sizeof thêm 8 byte (căn lề 8).",
            "Cẩn thận: che tên (name hiding) ở lớp con, gọi hàm ảo trong constructor chỉ gọi bản của lớp đang tạo, và giá trị mặc định của tham số hàm ảo được gắn tĩnh lúc biên dịch!"
          ]
        }
      ]
    }
  ]
};

window.ET2031_QUESTIONS = window.ET2031_QUESTIONS || [];

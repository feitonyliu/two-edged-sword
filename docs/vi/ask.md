<!-- source: ask.md 3b954779c694 -->

# Hỏi

Hỏi trả lời các câu hỏi về bất cứ thứ gì bạn đang xem: một phân đoạn, một từ, kết quả tìm kiếm, một mục nhật ký hoặc một cuốn sách. Nó trả lời dựa trên chính các sách chú giải, từ điển nguyên ngữ và từ điển của bạn, và nêu tên nguồn. Nó trả lời theo cách hiểu Ngũ Tuần về đức tin Cơ Đốc lịch sử, và trình bày các quan điểm khác một cách công bằng.

- Các cuộc trò chuyện được lưu trên máy tính của bạn: tìm chúng dưới **Gần đây** trên bất kỳ khung Hỏi nào. Mở một cuộc trò chuyện sẽ đưa bạn về nơi nó bắt đầu.
- **Thêm vào nhật ký**, dưới một câu trả lời, lưu câu trả lời đó thành một mục nhật ký mới.
- Sau mỗi câu trả lời, ô câu hỏi gợi ý một câu hỏi tiếp theo bằng chữ xám; → hoặc Tab để điền câu đó vào. Tắt tính năng này trong Cài đặt › Trợ lý AI › **Gợi ý câu hỏi tiếp theo**.
- Hỏi cũng biết hướng dẫn này, nên bạn có thể hỏi cách làm một việc trong ứng dụng ("làm sao để ẩn các chỗ đánh dấu?").

<!-- github -->
**Mục lục:** [Claude Code, Codex, Antigravity hoặc Copilot](#claude-code-codex-antigravity-or-copilot) · [Câu trả lời từ thư viện của bạn](#answers-from-your-library) · [Những gì được gửi đi](#what-is-sent)
<!-- /github -->

## Claude Code, Codex, Antigravity hoặc Copilot

Hỏi chạy một công cụ AI mà bạn đã cài và đăng nhập trên máy tính này, nên nó dùng chính tài khoản của bạn:

- **Claude Code**: Claude Opus, Sonnet và Haiku, mỗi loại là phiên bản mới nhất (một bản Sonnet mới sẽ xuất hiện mà không cần cập nhật ứng dụng).
- **Codex**: các mô hình mà tài khoản Codex của bạn cung cấp.
- **Antigravity**: các mô hình mà tài khoản Google của bạn cung cấp, như Gemini.
- **GitHub Copilot**: bất kỳ mô hình nào gói dịch vụ của bạn cho phép.

Chọn một mô hình từ menu trên bất kỳ khung Hỏi nào; mô hình đó sẽ thành mặc định. Cài đặt › Trợ lý AI cho biết những công cụ nào đã được tìm thấy.

**Nếu chưa cài công cụ nào, Hỏi sẽ bị ẩn.** Hãy cài một công cụ và đăng nhập<!-- mac --> (chạy Codex hoặc Antigravity một lần trong Terminal)<!-- /mac -->, rồi mở Cài đặt, và Hỏi sẽ xuất hiện.

<!-- windows -->
Trên Windows, hãy cài mỗi công cụ trong tài khoản Windows mà bạn dùng ứng dụng: một công cụ và phần đăng nhập của nó thuộc về một tài khoản.

| Công cụ | Cài bằng |
|---|---|
| Claude Code | `irm https://claude.ai/install.ps1 \| iex` trong PowerShell |
| Antigravity | `irm https://antigravity.google/cli/install.ps1 \| iex` trong PowerShell |
| Codex | `npm install -g @openai/codex` |
| GitHub Copilot | `npm install -g @github/copilot` |

Sau đó đăng nhập: `claude`, `agy`, `codex login` hoặc `copilot` (gõ `/login`). Một cửa sổ terminal đã mở trước khi cài có thể không tìm thấy công cụ: hãy đăng xuất khỏi Windows rồi đăng nhập lại.
<!-- /windows -->

## Câu trả lời từ thư viện của bạn

Với một câu hỏi về một phân đoạn, ứng dụng đưa cho trợ lý các tài liệu trong thư viện của bạn về phân đoạn đó: sách chú giải, phân đoạn trong mỗi bản Kinh Thánh, các mục từ điển nguyên ngữ, từ điển, khác biệt so với bản KJV, và các sách tham khảo có trích dẫn những câu đó.

- Trợ lý tự quyết định nó cần gì. Một câu hỏi nhanh được trả lời ngay; "các nhà giải kinh hiểu khác nhau thế nào?" khiến nó đọc và so sánh các sách chú giải.
- Nó được yêu cầu nêu nguồn cho mỗi ý, và nói rõ khi thư viện của bạn không có gì.
- **Bao gồm nhật ký của tôi** (Cài đặt › Trợ lý AI, ban đầu tắt) thêm các mục nhật ký của bạn về phân đoạn đó.
- Tắt **Tìm trong thư viện của tôi** (Cài đặt › Trợ lý AI) để chỉ đưa cho nó văn bản của phân đoạn.

Sách và bài suy nguyện cũng hoạt động theo cùng cách: trợ lý có thể tìm trong toàn bộ cuốn sách.

## Những gì được gửi đi

Câu hỏi đầu tiên được gửi kèm thứ bạn đang xem, như phân đoạn hoặc mục nhật ký đang mở. Sau đó, chỉ những gì trợ lý chọn đọc mới được gửi đi.

- **Văn bản được cấp phép**: tắt tùy chọn này trong Cài đặt › Trợ lý AI thì văn bản của các mô-đun có bản quyền sẽ không được gửi đi. Một bản Kinh Thánh có bản quyền được thay bằng một bản thuộc phạm vi công cộng, và các sách chú giải, từ điển và sách có bản quyền sẽ bị bỏ ra.
- Mỗi công cụ AI chỉ được phép đọc và tìm kiếm. Không công cụ nào có thể thay đổi tệp.
- Mỗi công cụ giữ lịch sử câu hỏi của riêng nó, giống như khi bạn tự dùng nó.

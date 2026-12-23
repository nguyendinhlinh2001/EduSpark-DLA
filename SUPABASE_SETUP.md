# Kết nối tài khoản EduSpark

Ứng dụng là static site; đăng nhập và đồng bộ tiến độ dùng Supabase Auth + bảng `student_progress`.

1. Tạo một project tại [supabase.com](https://supabase.com/), rồi vào **SQL Editor** và chạy nội dung `supabase/schema.sql`.
2. Trong **Authentication → URL Configuration**, đặt **Site URL** là `https://nguyendinhlinh2001.github.io/EduSpark-DLA/`.
3. Vào repository GitHub → **Settings → Secrets and variables → Actions → New repository secret**. Thêm:
   - `SUPABASE_URL`: Project URL trong **Project Settings → API**.
   - `SUPABASE_ANON_KEY`: publishable/anon key của project. Không dùng `service_role` hay secret key.
4. Vào **Actions → Deploy EduSpark to GitHub Pages → Run workflow** để phát hành cấu hình. Không ghi các key vào file được commit.

Chính sách Row Level Security trong SQL chỉ cho phép người dùng đã đăng nhập đọc hoặc ghi dòng tiến độ gắn với chính `auth.uid()` của họ. Sau khi deploy, mở **Đăng nhập → Tạo tài khoản mới**. Nếu bật xác nhận email trong Supabase, hãy xác nhận email trước khi đăng nhập.

## Phạm vi lộ trình

`curriculum.js` cung cấp lộ trình chủ đề theo lớp 1–12 và nhóm môn theo cấp học, tham khảo khung Chương trình Giáo dục phổ thông Việt Nam. Đây là khung chủ đề học tập; nội dung, thứ tự bài và môn lựa chọn có thể khác theo bộ sách và tổ hợp của trường, nhất là lớp 10–12.

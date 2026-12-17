# minwunnn

Kho slide động, mô phỏng và video kiến thức Dược của Minh Quân.
Site tĩnh dựng bằng Astro, chạy trên Cloudflare Pages, đăng bài bằng Pages CMS.

## Đưa site lên mạng (làm 1 lần)

1. **GitHub**: tạo tài khoản ở github.com (nếu chưa có), bấm **New repository**, đặt tên `minwunnn`, chọn Public, bấm Create.
2. Trong repo mới, bấm **uploading an existing file**, kéo **toàn bộ nội dung** thư mục này vào (cả thư mục `src`, `public` và các file `.pages.yml`, `.gitignore`, `.node-version`), rồi bấm **Commit changes**.
   - Trên Mac, file bắt đầu bằng dấu chấm bị ẩn: nhấn `Cmd + Shift + .` trong Finder để hiện.
3. **Cloudflare**: tạo tài khoản ở dash.cloudflare.com, vào **Workers & Pages → Create → Pages → Connect to Git**, chọn repo `minwunnn`.
4. Cài đặt build:
   - Project name: `minwunnn` (nếu đã có người dùng, thêm số, ví dụ `minwunnn-duoc`)
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Bấm **Save and Deploy**. Khoảng 1–2 phút sau site chạy ở `https://minwunnn.pages.dev`.

Nếu tên project khác `minwunnn`, sửa dòng `site:` trong `astro.config.mjs` cho khớp.

## Đăng bài (khoảng 2–3 phút)

1. Vào app.pagescms.org, đăng nhập bằng GitHub, chọn repo `minwunnn` (lần đầu: cho phép Pages CMS truy cập repo).
2. Xem mã kế tiếp ở `minwunnn.pages.dev/ma-moi`.
3. **Bài đăng → Add an entry**: điền tiêu đề, mã số, tag, tóm tắt. Bài có slide thì tải file HTML lên ô "File slide".
4. Bấm **Save**. Cloudflare tự build lại, khoảng 1–2 phút sau bài lên site.
5. Ghi mã số vào khung cuối video, caption và bình luận ghim: "Gõ minwunnn.pages.dev/12".

## Quy ước

- Mỗi bài có một **mã số riêng**, không dùng lại. Muốn gỡ bài thì bật **Bản nháp (hidden)**, đừng xóa file. Nếu trùng mã, build sẽ báo lỗi và site giữ bản cũ.
- Slide: **một file HTML tự chứa** (CSS, JS, hình đều nằm trong file), lưu ở `public/slides/`.
- Dự án web nhiều file: đặt cả thư mục vào `public/lab/<ten-du-an>/`, tạo bài loại "Dự án web", ô slide điền `/lab/<ten-du-an>/`.
- Sửa lỗi nội dung: sửa bài, điền **Ngày sửa gần nhất**.

## Đường dẫn

| Đường dẫn | Trang |
|---|---|
| `/` | Trang chủ: ô mã số, bài nổi bật, mới nhất |
| `/library` | Kho bài: tìm kiếm, lọc theo tag (`?tag=`) và loại (`?loai=`) |
| `/library/<slug>` | Trang bài |
| `/<mã>` | Chuyển tới bài có mã đó |
| `/gioi-thieu` | Giới thiệu |
| `/ma-moi` | Mã kế tiếp (trang riêng, không có link) |
| `/slides/<file>.html` | File slide gốc |
| `/lab/<du-an>/` | Dự án web |

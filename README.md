# TamCon 3D Icons

[Thư viện icon](https://hancontam.qd.je/) · Tài liệu: [VI](https://hancontam.qd.je/docs/) / [EN](https://hancontam.qd.je/docs/en/) / [中文](https://hancontam.qd.je/docs/zh/) · [npm](https://www.npmjs.com/package/tamcon-3d-icons)

Showcase có 60 tên icon, mỗi tên có đủ hai phong cách Clay và Soft Pastel. Cả hai đều có nền trong suốt.

Gói npm 0.1.0 vẫn chứa 48 bản Clay có nền và 24 bản Soft Pastel. Tải Clay trong suốt hoặc các biến thể còn lại trực tiếp từ showcase.

## Cài đặt

```sh
npm install tamcon-3d-icons
```

```jsx
import { Icon } from 'tamcon-3d-icons/react';

<Icon name="water-bottle" variant="soft-pastel" size={48} />
```

Với JavaScript hoặc TypeScript, import `iconUrl` từ `tamcon-3d-icons`. Chỉ cần vài icon? Import từng file từ `tamcon-3d-icons/assets/<variant>/<icon>.webp`. Xem [tài liệu](https://hancontam.qd.je/docs/) cho API và ví dụ.

## Chạy showcase

Từ gốc repo, chạy `python -m http.server 4173` và mở `http://localhost:4173`. Đây là website tĩnh, dùng chung CSS cho thư viện và docs, không cần WebGL hay dựng dự án.

- `icons/`: PNG Clay gốc, giữ nguyên URL cũ.
- `assets/clay-transparent/`: PNG Clay 1600 × 1600 nền trong suốt.
- `assets/clay/`, `assets/soft-pastel/`: WebP 384 × 384 nền trong suốt, đã cân phần hình trong cùng khung để hai kiểu hiển thị đồng đều hơn. Bản trước khi cân cỡ nằm trong [lịch sử repo](https://github.com/hancontam/3d-icon-lib/tree/63b81fbf18c84bf9d385161a0c6228241e0fe2db/assets).
- `docs/`: hướng dẫn sử dụng package.
- `site.css`: màu, chữ, nút và trạng thái tương tác dùng chung.
- `scripts/manifest.mjs`: tạo danh sách icon từ ảnh thực tế.

Sau khi thêm ảnh, chạy `node scripts/manifest.mjs` và commit manifest cùng ảnh. Kiểm tra bằng `node scripts/manifest.mjs --check`.

## Giấy phép

Mã: [MIT](licenses/MIT.txt). Hình icon: [CC BY 4.0](licenses/CC-BY-4.0.txt).
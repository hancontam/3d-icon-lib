# TamCon 3D Icons

[Thư viện icon](https://hancontam.qd.je/) · Tài liệu: [VI](https://hancontam.qd.je/docs/) / [EN](https://hancontam.qd.je/docs/en/) / [中文](https://hancontam.qd.je/docs/zh/) · [npm](https://www.npmjs.com/package/tamcon-3d-icons)

Showcase có 60 tên icon, với 48 bản Clay và 60 bản Soft Pastel.

Gói npm hiện tại (0.1.0) có 48 bản Clay và 24 bản Soft Pastel. Với các biến thể Soft Pastel mới, tải WebP trực tiếp từ thư viện.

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
- `assets/clay/`, `assets/soft-pastel/`: WebP hiển thị và tải trên showcase.
- `docs/`: hướng dẫn sử dụng package.
- `site.css`: màu, chữ, nút và trạng thái tương tác dùng chung.
- `scripts/manifest.mjs`: tạo danh sách icon từ ảnh thực tế.

Sau khi thêm ảnh, chạy `node scripts/manifest.mjs` và commit manifest cùng ảnh. Kiểm tra bằng `node scripts/manifest.mjs --check`.

## Giấy phép

Mã: [MIT](licenses/MIT.txt). Hình icon: [CC BY 4.0](licenses/CC-BY-4.0.txt).
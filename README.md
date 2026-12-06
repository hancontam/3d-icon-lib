# TamCon 3D Icons

[Thư viện icon](https://hancontam.qd.je/) · [Tài liệu](https://hancontam.qd.je/docs/) · [npm](https://www.npmjs.com/package/tamcon-3d-icons)

Icon 3D cho web: 60 tên, 72 ảnh gồm Clay (48) và Soft Pastel (24). Những icon chung giữ cùng tên để đổi phong cách trong code.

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

Mã: [MIT](LICENSE-CODE). Hình icon: [CC BY 4.0](LICENSE-ICONS). Ghi công **TamCon 3D Icons** và nêu nếu đã chỉnh sửa ảnh.
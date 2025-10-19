# React Data Table — Technical Test

**Mục tiêu:** Xây dựng một **table hỗ trợ lazy loading (infinite scroll)** từ dataset công khai.

---

## 🔗 Dataset

- URL: [https://microsoftedge.github.io/Demos/json-dummy-data/5MB.json](https://microsoftedge.github.io/Demos/json-dummy-data/5MB.json)
- Dataset ~5MB, JSON array, dùng để hiển thị dữ liệu trong table.

---

## ✨ Tính năng

1. **Hiển thị dữ liệu:**

   - Fetch toàn bộ dataset 5MB rồi hiển thị.
   - Mặc định hiển thị **100 dòng đầu**.

2. **Infinite scroll (Lazy loading):**

   - Khi scroll xuống cuối table, tự động append thêm +100 dòng.
   - Tiếp tục load đến hết dataset.

3. **Giao diện (UI) với MUI:**

   - Table MUI với **header sticky**.
   - **Zebra rows** (màu xen kẽ).
   - Tooltip cho cột `bio`.
   - Skeleton placeholder khi dữ liệu đang load (giữ layout cố định, tránh nhảy layout).

4. **State Management với Recoil:**

   - `allRowsState`: Toàn bộ dữ liệu fetch & normalize.
   - `visibleCountState`: Số dòng đang render.
   - `pageSizeState`: Kích thước mỗi lần append.
   - `selectors` để tính `visibleRows` và `hasMore`.

5. **Axios Instance + Interceptors:**

   - Quản lý fetch API, handle lỗi và hiển thị thông báo.

6. **Data Normalization:**

   - `fetchAndNormalize()` thêm các trường: `idx`, `state`, `createdDate`.

7. **Technical:**
   - React 18 + TypeScript
   - MUI (Material UI)
   - Recoil
   - Axios
   - IntersectionObserver (sentinel) cho infinite-scroll
   - Vite

---

---

## 🚀 Quick Start

### 1. Yêu cầu

- Node.js >= 18
- npm / yarn / pnpm

### 2. Cài đặt dependencies

```bash
# npm
npm install

# yarn
yarn

# pnpm
pnpm install

```

### 3. Chạy dự án

```bash
npm run dev
```

- Mở trình duyệt tại: http://localhost:3000

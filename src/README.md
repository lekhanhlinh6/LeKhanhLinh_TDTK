# Hệ thống Quản lý Tồn kho

## Mô tả
Ứng dụng web quản lý tồn kho được xây dựng bằng React + TypeScript + Tailwind CSS. Giao diện hiện đại, responsive và dễ sử dụng.

## Tính năng chính
- 📊 Dashboard thống kê tổng quan
- 📦 Quản lý danh sách sản phẩm 
- 🔍 Tìm kiếm sản phẩm
- ⚠️ Cảnh báo hàng sắp hết/hết hàng
- 📱 Giao diện responsive

## Cách chạy ứng dụng

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Chạy ứng dụng
```bash
npm run dev
```

### 3. Mở trình duyệt
Truy cập `http://localhost:5173` để xem ứng dụng

## Cấu trúc project
```
src/
├── App.tsx              # Component chính
├── main.tsx             # Entry point
├── components/          # Các component UI
│   ├── StatsCard.tsx    # Component thống kê
│   ├── InventoryTable.tsx # Bảng sản phẩm
│   └── ui/              # UI components (shadcn/ui)
└── styles/
    └── globals.css      # CSS toàn cục
```

## Công nghệ sử dụng
- ⚛️ React 18
- 🔷 TypeScript
- 🎨 Tailwind CSS
- 🚀 Vite
- 🎯 Lucide React (Icons)

## Tác giả
Sinh viên: [Tên sinh viên]
Lớp: [Mã lớp]
MSSV: [Mã số sinh viên]
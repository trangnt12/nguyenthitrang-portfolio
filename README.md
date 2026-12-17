# Nguyen Thi Trang – Business Analyst Portfolio

Next.js (App Router) · TypeScript · Tailwind CSS · Lucide. Song ngữ VI / EN.

## Chạy dự án

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

## Chỉnh sửa

- Nội dung VI/EN: `src/data/content.ts`
- Ảnh chân dung: chép vào `public/`, rồi đặt `profile.portrait` (ví dụ `"/portrait.jpg"`)
- Màu sắc: khối `@theme` trong `src/app/globals.css`
- Khi deploy: đặt biến môi trường `NEXT_PUBLIC_SITE_URL` để ảnh Open Graph dùng đúng tên miền

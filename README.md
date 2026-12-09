# Hungry Bowl เรื่องที่ 4 (React)

repo ต้นแบบสำหรับเรื่องที่ 4 วิชา ว30259 เป็นร้าน Hungry Bowl ฉบับ React ที่สร้างด้วย Vite และ Tailwind CSS เปิดมามีการ์ดเมนู 8 ใบพร้อมปุ่มหัวใจ

## ในนี้มีอะไร
- `src/App.jsx` หน้าร้านทั้งหน้า มีแถบหัวร้านและรายการเมนูทั้งหมด
- `src/MenuCard.jsx` การ์ดเมนู 1 ใบ รับข้อมูลผ่าน props และนับหัวใจด้วย state
- `src/menu.js` ข้อมูลเมนู 8 จาน ชุดเดียวกับ menu.json ของเรื่องที่ 3
- `src/index.css` เรียก Tailwind และกำหนดสี brand ของร้าน
- `src/main.jsx` จุดเริ่มของแอป ไม่ต้องแก้
- `public/images/` ภาพการ์ตูนเมนูและโลโก้
- `vite.config.js` ไฟล์ตั้งค่าของ Vite ไม่ต้องแก้

## เริ่มใช้งาน
1. กดปุ่ม **Use this template** แล้วเลือก **Create a new repository** ตั้งชื่อ `hungry-bowl-react`
2. ใน repo ใหม่ กดปุ่ม **Code** เลือกแท็บ **Codespaces** แล้วกด **Create codespace on main**
3. พิมพ์ใน Terminal

```bash
npm install
npm run dev
```

4. กด **Open in Browser** ที่พอร์ต 5173
5. ลองแก้ราคาใน `src/menu.js` แล้วบันทึก หน้าเว็บจะเปลี่ยนเองโดยไม่ต้องรีเฟรช

## โฟลเดอร์ playground
ในด่าน 1 เราจะลองสร้างโปรเจกต์ React เปล่าด้วยคำสั่ง `npm create vite@latest playground -- --template react` โฟลเดอร์ playground ถูกใส่ไว้ใน .gitignore แล้ว จึงไม่ถูกส่งขึ้น GitHub

## ภารกิจที่เหลือ
ปุ่มสุ่มเมนู วันนี้กินอะไรดี เป็นงานที่เราจะสั่งให้ AI ทำ แล้วตรวจรับงานเองในด่าน 5

## ขึ้น Vercel
Import repo นี้ใน Vercel แล้วกด Deploy ได้เลย ระบบรู้เองว่าเป็น Vite

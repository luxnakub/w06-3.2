# w06 : API ระบบใบลานักศึกษา

ออกแบบ API สำหรับบริการภายในมหาวิทยาลัย (มหาวิทยาลัยราชภัฏรำไพพรรณี) โดยใช้แบบฟอร์ม **ใบลาของนักศึกษา**
พัฒนาด้วย Next.js (App Router) + TypeScript และฐานข้อมูล MySQL (XAMPP)

## API

| Method | URL | หน้าที่ | Status เมื่อสำเร็จ |
| --- | --- | --- | --- |
| POST | `/api/leave-requests` | บันทึกใบลาใหม่ (ส่ง JSON Body) | 201 Created |
| GET | `/api/leave-requests` | แสดงใบลาทั้งหมด | 200 OK |
| GET | `/api/leave-requests/{id}` | แสดงใบลาตาม id | 200 OK (ไม่พบ 404) |

ทุกเส้นตอบกลับเป็น JSON รูปแบบ `{ "success": boolean, "message": string, "data"?: ..., "errors"?: string[] }`

ตัวอย่าง JSON Body ของ `POST /api/leave-requests`

```json
{
  "student_id": "6714421001",
  "student_name": "สมชาย ใจดี",
  "faculty": "คณะวิทยาศาสตร์และเทคโนโลยี",
  "major": "เทคโนโลยีสารสนเทศ",
  "year_level": 3,
  "leave_type": "ลาป่วย",
  "course_code": "9024999",
  "course_name": "การพัฒนาเว็บแอปพลิเคชัน",
  "teacher_name": "อ.สมศักดิ์ รักเรียน",
  "reason": "มีไข้สูง แพทย์ให้พักรักษาตัว 2 วัน",
  "start_date": "2026-12-22",
  "end_date": "2026-12-23",
  "contact_phone": "0812345678"
}
```

## วิธีติดตั้งและรัน

1. เปิด XAMPP Control Panel แล้วกด **Start** ที่ MySQL
2. นำเข้าตาราง: เปิด phpMyAdmin สร้าง/เลือกฐานข้อมูล `ws_db` แล้ว import ไฟล์ `database/leave_requests.sql`
3. ติดตั้งแพ็กเกจ: `npm install`
4. เปิดเซิร์ฟเวอร์: `npm run dev` แล้วเข้า http://localhost:3000
   (หน้าแรกมีส่วน "ทดลองเรียก API" สำหรับส่ง request และดู JSON Output)

บน Windows ดับเบิลคลิก `run-w06.cmd` เพื่อทำข้อ 2-4 อัตโนมัติได้

ทดสอบด้วย Thunder Client: import ไฟล์ `w06.postman_collection.json` (เมนู Collections → Import) จะได้ request ครบทั้ง 3 เส้น

ค่าการเชื่อมต่อฐานข้อมูลอยู่ใน `next.config.ts` (host 127.0.0.1, user root, รหัสผ่านว่าง, database ws_db)

## โครงสร้างไฟล์หลัก

```
database/leave_requests.sql               คำสั่งสร้างตาราง
src/app/api/leave-requests/route.ts       POST บันทึก / GET ทั้งหมด
src/app/api/leave-requests/[id]/route.ts  GET ตาม id
src/app/lib/db.ts                         เชื่อมต่อ MySQL (connection pool)
src/app/lib/validate-leave-request.ts     ตรวจข้อมูล JSON Body
src/types/leave-request.ts                Type ของข้อมูล
src/app/page.tsx, src/components/         หน้าเว็บและส่วนทดลองเรียก API
```

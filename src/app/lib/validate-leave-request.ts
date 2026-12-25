import { LEAVE_TYPES, LeaveRequestInput } from '@/types/leave-request';

// ช่องข้อความและความยาวสูงสุด (ตรงกับขนาดคอลัมน์ในตาราง leave_requests)
const TEXT_FIELDS: { field: keyof LeaveRequestInput; max: number }[] = [
  { field: 'student_id', max: 10 },
  { field: 'student_name', max: 150 },
  { field: 'faculty', max: 100 },
  { field: 'major', max: 100 },
  { field: 'course_code', max: 10 },
  { field: 'course_name', max: 150 },
  { field: 'teacher_name', max: 150 },
  { field: 'reason', max: 1000 },
  { field: 'contact_phone', max: 10 },
];

// วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD และมีอยู่จริง (เช่น 2026-02-31 ไม่ผ่าน)
function isRealDate(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v) && d.getUTCFullYear() >= 2000;
}

// ตรวจข้อมูลจาก JSON Body : คืนรายการข้อผิดพลาด (อาร์เรย์ว่าง = ผ่าน)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function validateLeaveRequest(body: any): string[] {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return ['ต้องส่งข้อมูลเป็น JSON object'];
  const errors: string[] = [];

  // 1) ช่องข้อความ : ต้องเป็นข้อความ ไม่ว่าง และไม่ยาวเกินขนาดคอลัมน์
  for (const { field, max } of TEXT_FIELDS) {
    const v = body[field];
    if (v === undefined || v === null || (typeof v === 'string' && v.trim() === '')) {
      errors.push(`กรุณากรอก ${field}`);
    } else if (typeof v !== 'string') {
      errors.push(`${field} ต้องเป็นข้อความ`);
    } else if (v.trim().length > max) {
      errors.push(`${field} ยาวได้ไม่เกิน ${max} ตัวอักษร`);
    }
  }
  for (const field of ['year_level', 'leave_type', 'start_date', 'end_date'] as const) {
    const v = body[field];
    if (v === undefined || v === null || String(v).trim() === '') errors.push(`กรุณากรอก ${field}`);
  }
  if (errors.length) return errors;

  // 2) รูปแบบของแต่ละช่อง
  if (!/^\d{10}$/.test(body.student_id.trim())) errors.push('student_id ต้องเป็นตัวเลข 10 หลัก');
  const year = typeof body.year_level === 'number' || typeof body.year_level === 'string' ? Number(body.year_level) : NaN;
  if (!Number.isInteger(year) || year < 1 || year > 8) errors.push('year_level ต้องเป็นจำนวนเต็ม 1-8');
  if (!LEAVE_TYPES.includes(body.leave_type)) errors.push(`leave_type ต้องเป็น ${LEAVE_TYPES.join(', ')}`);
  if (!isRealDate(body.start_date)) errors.push('start_date ต้องเป็นวันที่ที่มีอยู่จริง รูปแบบ YYYY-MM-DD');
  if (!isRealDate(body.end_date)) errors.push('end_date ต้องเป็นวันที่ที่มีอยู่จริง รูปแบบ YYYY-MM-DD');
  if (isRealDate(body.start_date) && isRealDate(body.end_date) && body.end_date < body.start_date)
    errors.push('end_date ต้องไม่ก่อน start_date');
  if (!/^0\d{9}$/.test(body.contact_phone.trim())) errors.push('contact_phone ต้องเป็นเบอร์ 10 หลัก ขึ้นต้นด้วย 0');

  return errors;
}

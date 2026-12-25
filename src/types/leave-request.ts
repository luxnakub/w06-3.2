// โครงสร้างข้อมูลของแบบฟอร์มใบลานักศึกษา (ตาราง leave_requests)

export const LEAVE_TYPES = ['ลาป่วย', 'ลากิจ', 'อื่นๆ'] as const;
export type LeaveType = (typeof LEAVE_TYPES)[number];
export type LeaveStatus = 'รอพิจารณา' | 'อนุมัติ' | 'ไม่อนุมัติ';

// ข้อมูลที่ผู้ใช้ส่งมาใน JSON Body ตอนบันทึกใบลา
export interface LeaveRequestInput {
  student_id: string;
  student_name: string;
  faculty: string;
  major: string;
  year_level: number;
  leave_type: LeaveType;
  course_code: string;
  course_name: string;
  teacher_name: string;
  reason: string;
  start_date: string; // YYYY-MM-DD
  end_date: string; // YYYY-MM-DD
  contact_phone: string;
}

// ข้อมูล 1 แถวในตาราง (มีฟิลด์ที่ฐานข้อมูลสร้างให้เพิ่ม)
export interface LeaveRequest extends LeaveRequestInput {
  id: number;
  status: LeaveStatus;
  created_at: string;
  updated_at: string;
}

// รูปแบบ JSON ที่ API ตอบกลับทุกเส้น
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  errors?: string[];
}

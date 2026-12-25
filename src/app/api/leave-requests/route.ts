// /api/leave-requests
//   POST : บันทึกใบลาใหม่
//   GET  : แสดงใบลาทั้งหมด
import { NextRequest, NextResponse } from 'next/server';
import { executeInsert, executeQuery } from '@/app/lib/db';
import { validateLeaveRequest } from '@/app/lib/validate-leave-request';
import { ApiResponse, LeaveRequest } from '@/types/leave-request';

export async function GET() {
  try {
    const rows = await executeQuery<LeaveRequest>(
      'SELECT * FROM `leave_requests` ORDER BY `id` DESC'
    );
    return NextResponse.json<ApiResponse<LeaveRequest[]>>({
      success: true,
      message: `พบใบลาทั้งหมด ${rows.length} รายการ`,
      data: rows,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: 'ไม่สามารถดึงข้อมูลได้' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: 'รูปแบบ JSON ไม่ถูกต้อง' },
      { status: 400 }
    );
  }

  const errors = validateLeaveRequest(body);
  if (errors.length > 0) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: 'ข้อมูลไม่ครบหรือไม่ถูกต้อง', errors },
      { status: 400 }
    );
  }

  try {
    const id = await executeInsert(
      'INSERT INTO `leave_requests` (student_id, student_name, faculty, major, year_level, ' +
        'leave_type, course_code, course_name, teacher_name, reason, start_date, end_date, contact_phone) ' +
        'VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        String(body.student_id).trim(),
        String(body.student_name).trim(),
        String(body.faculty).trim(),
        String(body.major).trim(),
        Number(body.year_level),
        body.leave_type,
        String(body.course_code).trim(),
        String(body.course_name).trim(),
        String(body.teacher_name).trim(),
        String(body.reason).trim(),
        body.start_date,
        body.end_date,
        String(body.contact_phone).trim(),
      ]
    );
    const [created] = await executeQuery<LeaveRequest>(
      'SELECT * FROM `leave_requests` WHERE `id` = ?',
      [id]
    );
    return NextResponse.json<ApiResponse<LeaveRequest>>(
      { success: true, message: 'บันทึกใบลาเรียบร้อย', data: created },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: 'ไม่สามารถบันทึกข้อมูลได้' },
      { status: 500 }
    );
  }
}

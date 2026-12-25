// /api/leave-requests/{id}
//   GET : แสดงใบลาตาม id ที่ระบุ
import { NextRequest, NextResponse } from 'next/server';
import { executeQuery } from '@/app/lib/db';
import { ApiResponse, LeaveRequest } from '@/types/leave-request';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: 'id ต้องเป็นตัวเลข' },
      { status: 400 }
    );
  }

  try {
    const rows = await executeQuery<LeaveRequest>(
      'SELECT * FROM `leave_requests` WHERE `id` = ?',
      [Number(id)]
    );
    if (rows.length === 0) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, message: `ไม่พบใบลา id ${id}` },
        { status: 404 }
      );
    }
    return NextResponse.json<ApiResponse<LeaveRequest>>({
      success: true,
      message: 'พบข้อมูลใบลา',
      data: rows[0],
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, message: 'ไม่สามารถดึงข้อมูลได้' },
      { status: 500 }
    );
  }
}

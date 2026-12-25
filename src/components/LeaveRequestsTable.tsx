"use client";
// สรุปจำนวนและตารางใบลาทั้งหมด (ดึงจาก GET /api/leave-requests)
import { useCallback, useEffect, useState } from 'react';
import type { LeaveRequest } from '@/types/leave-request';

const typeStyle: Record<string, string> = {
  'ลาป่วย': 'bg-rose-50 text-rose-700 ring-rose-200',
  'ลากิจ': 'bg-amber-50 text-amber-700 ring-amber-200',
  'อื่นๆ': 'bg-slate-100 text-slate-600 ring-slate-200',
};
const statusStyle: Record<string, string> = {
  'รอพิจารณา': 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  'อนุมัติ': 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  'ไม่อนุมัติ': 'bg-rose-50 text-rose-700 ring-rose-200',
};

const thaiDate = (d: string) =>
  new Date(`${d}T00:00:00`).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });

function Pill({ text, style }: { text: string; style?: string }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${style ?? ''}`}>{text}</span>
  );
}

export function LeaveRequestsTable() {
  const [rows, setRows] = useState<LeaveRequest[] | null>(null);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/leave-requests', { cache: 'no-store' });
      const json = await res.json();
      setRows(json.data ?? []);
      setError(!res.ok);
    } catch {
      setError(true);
    }
  }, []);

  useEffect(() => {
    const first = setTimeout(load, 0); // โหลดครั้งแรกหลัง render
    window.addEventListener('leave-requests:changed', load);
    return () => {
      clearTimeout(first);
      window.removeEventListener('leave-requests:changed', load);
    };
  }, [load]);

  const count = (fn: (r: LeaveRequest) => boolean) => (rows ?? []).filter(fn).length;
  const stats = [
    { label: 'ใบลาทั้งหมด', value: rows?.length ?? 0, tone: 'text-slate-900' },
    { label: 'ลาป่วย', value: count((r) => r.leave_type === 'ลาป่วย'), tone: 'text-rose-600' },
    { label: 'ลากิจ', value: count((r) => r.leave_type === 'ลากิจ'), tone: 'text-amber-600' },
    { label: 'รอพิจารณา', value: count((r) => r.status === 'รอพิจารณา'), tone: 'text-indigo-600' },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{s.label}</p>
            <p className={`mt-1 text-3xl font-bold ${s.tone}`}>{rows ? s.value : '–'}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h3 className="font-semibold text-slate-900">ใบลาในระบบ</h3>
            <p className="text-xs text-slate-500">ข้อมูลจาก GET /api/leave-requests</p>
          </div>
          <button onClick={load} className="rounded-lg px-3 py-1.5 text-sm font-medium text-indigo-600 ring-1 ring-indigo-200 hover:bg-indigo-50">
            รีเฟรช
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                {['id', 'รหัสนักศึกษา', 'ชื่อ-นามสกุล', 'ประเภท', 'วิชา', 'วันที่ลา', 'สถานะ'].map((h) => (
                  <th key={h} className="px-5 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(rows ?? []).map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3 font-mono text-slate-400">#{r.id}</td>
                  <td className="px-5 py-3 font-mono">{r.student_id}</td>
                  <td className="px-5 py-3">
                    <p className="font-medium text-slate-900">{r.student_name}</p>
                    <p className="text-xs text-slate-500">{r.major} ปี {r.year_level}</p>
                  </td>
                  <td className="px-5 py-3"><Pill text={r.leave_type} style={typeStyle[r.leave_type]} /></td>
                  <td className="px-5 py-3">
                    <p className="font-mono text-xs text-slate-500">{r.course_code}</p>
                    <p>{r.course_name}</p>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600">
                    {r.start_date === r.end_date ? thaiDate(r.start_date) : `${thaiDate(r.start_date)} – ${thaiDate(r.end_date)}`}
                  </td>
                  <td className="px-5 py-3"><Pill text={r.status} style={statusStyle[r.status]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows && rows.length === 0 && (
            <p className="p-8 text-center text-sm text-slate-500">ยังไม่มีใบลา ลองบันทึกจากส่วน &ldquo;ทดลองเรียก API&rdquo;</p>
          )}
          {error && <p className="p-8 text-center text-sm text-rose-600">ดึงข้อมูลไม่สำเร็จ ตรวจว่าเปิด MySQL ใน XAMPP และเซิร์ฟเวอร์ยังทำงานอยู่</p>}
        </div>
      </div>
    </div>
  );
}

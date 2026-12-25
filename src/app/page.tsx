import { ApiPlayground } from '@/components/ApiPlayground';
import { methodStyle } from '@/components/method-style';
import { LeaveRequestsTable } from '@/components/LeaveRequestsTable';

const endpoints = [
  {
    method: 'POST' as const,
    url: '/api/leave-requests',
    title: 'บันทึกใบลา',
    desc: 'รับข้อมูลแบบฟอร์มเป็น JSON Body ตรวจความถูกต้อง แล้วบันทึกลงตาราง',
    status: '201 Created',
  },
  {
    method: 'GET' as const,
    url: '/api/leave-requests',
    title: 'แสดงใบลาทั้งหมด',
    desc: 'คืนใบลาทุกใบในตาราง เรียงจากใบที่บันทึกล่าสุด',
    status: '200 OK',
  },
  {
    method: 'GET' as const,
    url: '/api/leave-requests/{id}',
    title: 'แสดงใบลาตาม id',
    desc: 'คืนใบลาเพียงใบเดียวตาม id ใน URL ถ้าไม่พบจะตอบ 404',
    status: '200 OK',
  },
];

function SectionTitle({ no, title, desc }: { no: string; title: string; desc: string }) {
  return (
    <div className="mb-5 flex items-center gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 font-mono text-sm font-semibold text-white shadow-sm shadow-indigo-600/30">
        {no}
      </span>
      <div>
        <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500">{desc}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="flex-1">
      {/* ส่วนหัว */}
      <header className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-6 py-14">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/20">w06 · RESTful API</span>
            <span className="rounded-full bg-white/10 px-3 py-1 ring-1 ring-white/20">Next.js + MySQL</span>
          </div>
          <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">ระบบใบลานักศึกษา</h1>
          <p className="mt-3 max-w-2xl text-lg text-indigo-100/90">
            API สำหรับบริการภายในมหาวิทยาลัย: บันทึกแบบฟอร์มใบลา (ลาป่วย ลากิจ อื่นๆ)
            และเรียกดูใบลาทั้งหมดหรือตาม id
          </p>
          <div className="mt-6 inline-flex items-center gap-3 rounded-xl bg-black/30 px-4 py-2.5 font-mono text-sm ring-1 ring-white/15">
            <span className="text-indigo-300">Base URL</span>
            <span>http://localhost:3000/api</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-14 px-6 py-12">
        {/* รายการ API */}
        <section>
          <SectionTitle no="01" title="API ทั้งหมด" desc="3 เส้น รับและตอบกลับเป็น JSON ในรูปแบบ { success, message, data }" />
          <div className="grid gap-4 md:grid-cols-3">
            {endpoints.map((e) => (
              <div key={e.method + e.url} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className={`rounded-md px-2 py-0.5 font-mono text-xs font-semibold ring-1 ${methodStyle[e.method]}`}>
                    {e.method}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{e.status}</span>
                </div>
                <h3 className="mt-3 font-semibold text-slate-900">{e.title}</h3>
                <code className="mt-1 font-mono text-sm text-indigo-600">{e.url}</code>
                <p className="mt-3 text-sm text-slate-500">{e.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ทดลองเรียก API */}
        <section>
          <SectionTitle no="02" title="ทดลองเรียก API" desc="เลือกเส้น API แล้วกด Send เพื่อดู status และ JSON Output จริงจากฐานข้อมูล" />
          <ApiPlayground />
        </section>

        {/* ข้อมูลในระบบ */}
        <section>
          <SectionTitle no="03" title="ข้อมูลใบลาในฐานข้อมูล" desc="ตาราง leave_requests ในฐานข้อมูล ws_db (อัปเดตทันทีเมื่อบันทึกใบลาใหม่)" />
          <LeaveRequestsTable />
        </section>
      </div>

      <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        w06 · ออกแบบ API สำหรับบริการภายในมหาวิทยาลัย · Next.js App Router + MySQL (XAMPP)
      </footer>
    </main>
  );
}

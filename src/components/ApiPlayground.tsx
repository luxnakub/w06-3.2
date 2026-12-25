"use client";
// หน้าทดลองเรียก API : เลือกเส้น API, กรอก JSON Body หรือ id แล้วกดส่ง
import { useState } from 'react';
import { JsonView } from './JsonView';
import { methodStyle } from './method-style';

type EndpointKey = 'create' | 'list' | 'detail';

const ENDPOINTS: Record<EndpointKey, { method: 'GET' | 'POST'; label: string; path: string }> = {
  create: { method: 'POST', label: 'บันทึกใบลา', path: '/api/leave-requests' },
  list: { method: 'GET', label: 'ใบลาทั้งหมด', path: '/api/leave-requests' },
  detail: { method: 'GET', label: 'ใบลาตาม id', path: '/api/leave-requests/{id}' },
};

const SAMPLE_BODY = {
  student_id: '6714421003',
  student_name: 'วิชัย มีสุข',
  faculty: 'คณะวิทยาศาสตร์และเทคโนโลยี',
  major: 'เทคโนโลยีสารสนเทศ',
  year_level: 3,
  leave_type: 'ลากิจ',
  course_code: '9024999',
  course_name: 'การพัฒนาเว็บแอปพลิเคชัน',
  teacher_name: 'อ.สมศักดิ์ รักเรียน',
  reason: 'ติดต่อราชการเรื่องเอกสารกู้ยืมเพื่อการศึกษา',
  start_date: '2026-12-28',
  end_date: '2026-12-28',
  contact_phone: '0861112233',
};

type Result = { status: number; ms: number; body: unknown } | null;


function statusStyle(status: number) {
  if (status >= 500) return 'bg-rose-500/15 text-rose-300 ring-rose-400/30';
  if (status >= 400) return 'bg-amber-500/15 text-amber-300 ring-amber-400/30';
  return 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30';
}

const STATUS_TEXT: Record<number, string> = {
  200: 'OK', 201: 'Created', 400: 'Bad Request', 404: 'Not Found', 500: 'Internal Server Error',
};

export function ApiPlayground() {
  const [active, setActive] = useState<EndpointKey>('create');
  const [body, setBody] = useState(JSON.stringify(SAMPLE_BODY, null, 2));
  const [id, setId] = useState('1');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result>(null);

  const ep = ENDPOINTS[active];
  const url = active === 'detail' ? `/api/leave-requests/${id || '{id}'}` : ep.path;

  async function send() {
    setLoading(true);
    const started = performance.now();
    try {
      const res = await fetch(url, {
        method: ep.method,
        headers: ep.method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
        body: ep.method === 'POST' ? body : undefined,
        cache: 'no-store',
      });
      const json = await res.json();
      setResult({ status: res.status, ms: Math.round(performance.now() - started), body: json });
      if (ep.method === 'POST' && res.ok) window.dispatchEvent(new Event('leave-requests:changed'));
    } catch (error) {
      setResult({ status: 0, ms: Math.round(performance.now() - started), body: { error: String(error) } });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* แท็บเลือกเส้น API */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
        {(Object.keys(ENDPOINTS) as EndpointKey[]).map((key) => {
          const e = ENDPOINTS[key];
          const on = key === active;
          return (
            <button
              key={key}
              onClick={() => { setActive(key); setResult(null); }}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                on ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold ring-1 ${methodStyle[e.method]}`}>
                {e.method}
              </span>
              {e.label}
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2">
        {/* ฝั่ง Request */}
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:border-b-0 lg:border-r">
          <div>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">Request</p>
            <div className="flex items-stretch overflow-hidden rounded-lg ring-1 ring-slate-200">
              <span className={`flex items-center px-3 font-mono text-sm font-semibold ${methodStyle[ep.method]}`}>
                {ep.method}
              </span>
              <code className="flex flex-1 items-center bg-slate-50 px-3 py-2.5 font-mono text-sm text-slate-700">
                http://localhost:3000{url}
              </code>
              <button
                onClick={send}
                disabled={loading}
                className="bg-indigo-600 px-5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
              >
                {loading ? 'กำลังส่ง…' : 'Send'}
              </button>
            </div>
          </div>

          {active === 'create' && (
            <div className="flex flex-1 flex-col">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">JSON Body</p>
                <button
                  onClick={() => setBody(JSON.stringify(SAMPLE_BODY, null, 2))}
                  className="text-xs font-medium text-indigo-600 hover:underline"
                >
                  ใช้ข้อมูลตัวอย่าง
                </button>
              </div>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                spellCheck={false}
                className="min-h-80 flex-1 resize-y rounded-lg bg-slate-900 p-4 font-mono text-[13px] leading-relaxed text-slate-100 outline-none ring-indigo-400 focus:ring-2"
              />
            </div>
          )}

          {active === 'detail' && (
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">Path parameter</p>
              <label className="flex items-center gap-3 text-sm text-slate-600">
                <span className="font-mono">id</span>
                <input
                  value={id}
                  onChange={(e) => setId(e.target.value.trim())}
                  className="w-32 rounded-lg px-3 py-2 font-mono ring-1 ring-slate-200 outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </label>
            </div>
          )}

          {active === 'list' && (
            <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
              เส้นนี้ไม่ต้องส่ง JSON Body กด <b>Send</b> เพื่อดึงใบลาทั้งหมด (เรียงจากใบล่าสุด)
            </p>
          )}
        </div>

        {/* ฝั่ง Response */}
        <div className="flex min-h-96 flex-col bg-slate-950">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Response</p>
            {result && (
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className={`rounded-full px-2.5 py-1 font-semibold ring-1 ${statusStyle(result.status)}`}>
                  {result.status} {STATUS_TEXT[result.status] ?? ''}
                </span>
                <span className="text-slate-400">{result.ms} ms</span>
              </div>
            )}
          </div>
          {result ? (
            <div className="max-h-[560px] flex-1 overflow-auto">
              <JsonView value={result.body} />
            </div>
          ) : (
            <div className="flex flex-1 items-center justify-center p-8 text-center text-sm text-slate-500">
              กด <span className="mx-1 font-semibold text-slate-300">Send</span> เพื่อดูผลลัพธ์ JSON จาก API
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

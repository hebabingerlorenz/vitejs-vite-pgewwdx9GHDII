import { useEffect, useState } from 'react';

/* ================= TYPES ================= */
type Session = {
  id: string;
  day: 1 | 2;
  time: string;
  title: string;
  room: string;
  slotId?: string;
  type: 'fixed' | 'selectable';
  linkedGroup?: string;
};

/* ================= HELPERS ================= */
const getIcon = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes('coffee')) return '☕';
  if (t.includes('lunch')) return '🥪';
  if (t.includes('dinner')) return '🍽️';
  return null;
};

const getDuration = (time: string) => {
  const [start, end] = time.split('–').map(t => t.trim());
  const toMin = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  return toMin(end) - toMin(start);
};

/* ================= SESSIONS ================= */
const sessions: Session[] = [
  // DAY 1 - FIXED
  {
    id: 'd1-reg',
    day: 1,
    time: '13:00–13:30',
    title: 'Registration',
    room: 'Mosaic Hall',
    type: 'fixed',
  },
  {
    id: 'd1-open',
    day: 1,
    time: '13:30–14:30',
    title: 'Opening & Keynote',
    room: 'Big Lecture Hall',
    type: 'fixed',
  },

  // DAY 1 - SLOT 1 (14:30-16:00)
  {
    id: 'd1-w1',
    day: 1,
    time: '14:30–16:00',
    title: 'One Health & Climate Change',
    room: 'F1.08',
    slotId: 'd1s1',
    type: 'selectable',
  },
  {
    id: 'd1-w2',
    day: 1,
    time: '14:30–16:00',
    title: 'Beyond Tourism: Ethical Student Mobility for Global Health',
    room: 'D1.34',
    slotId: 'd1s1',
    type: 'selectable',
  },
  {
    id: 'd1-w3',
    day: 1,
    time: '14:30–16:00',
    title: 'Demographic Transitions and Global Health Perspectives',
    room: 'D0.24',
    slotId: 'd1s1',
    type: 'selectable',
  },
  {
    id: 'd1-w4',
    day: 1,
    time: '14:30–16:00',
    title: 'The Next Pandemic: A Multisector Simulation',
    room: 'D0.18',
    slotId: 'd1s1',
    type: 'selectable',
  },
  {
    id: 'd1-w5',
    day: 1,
    time: '14:30–16:00',
    title: 'How Industrial Engineering Can Shape Sustainable Futures',
    room: 'D0.12',
    slotId: 'd1s1',
    type: 'selectable',
  },
  {
    id: 'd1-w6a',
    day: 1,
    time: '14:30–16:00',
    title: '1/2 Towards Sustainable Global Health: Inter-disciplinary Perspectives and Collaborative Initiatives in EUGLOH',
    room: 'D0.30',
    slotId: 'd1s1',
    type: 'selectable',
    linkedGroup: 'eugloh',
  },
  {
    id: 'd1-t1',
    day: 1,
    time: '14:30–16:00',
    title: 'Talks: Technology-Driven Screening for Frailty, Contagion 2.0: When AI Joins the Fight, How AI-based Risk Negotiations are Transforming One Health',
    room: 'F1.02',
    slotId: 'd1s1',
    type: 'selectable',
  },

  // DAY 1 - BREAK
  {
    id: 'd1-break',
    day: 1,
    time: '16:00–16:30',
    title: 'Coffee Break',
    room: 'Mosaic Hall',
    type: 'fixed',
  },

  // DAY 1 - SLOT 2 (16:30-18:00)
  {
    id: 'd1-w7',
    day: 1,
    time: '16:30–18:00',
    title: 'EU Funding for Global Health',
    room: 'F1.08',
    slotId: 'd1s2',
    type: 'selectable',
  },
  {
    id: 'd1-w6b',
    day: 1,
    time: '16:30–18:00',
    title: '2/2 Towards Sustainable Global Health: Inter-disciplinary Perspectives and Collaborative Initiatives in EUGLOH',
    room: 'D0.30',
    slotId: 'd1s2',
    type: 'selectable',
    linkedGroup: 'eugloh',
  },
  {
    id: 'd1-w8',
    day: 1,
    time: '16:30–18:00',
    title: 'Surveilling the Environment, Safeguarding Health',
    room: 'D0.12',
    slotId: 'd1s2',
    type: 'selectable',
  },
  {
    id: 'd1-w9',
    day: 1,
    time: '16:30–18:00',
    title: 'Participatory Methods in Global Health',
    room: 'D0.24',
    slotId: 'd1s2',
    type: 'selectable',
  },
  {
    id: 'd1-w10',
    day: 1,
    time: '16:30–18:00',
    title: 'Health-related Climate Communication from Different Perspectives',
    room: 'D1.34',
    slotId: 'd1s2',
    type: 'selectable',
  },
  {
    id: 'd1-w11',
    day: 1,
    time: '16:30–18:00',
    title: 'Mission (Global) Health: Connected Funding Opportunities in the EU and Germany',
    room: 'D1.08',
    slotId: 'd1s2',
    type: 'selectable',
  },
  {
    id: 'd1-t2',
    day: 1,
    time: '16:30–18:00',
    title: 'Talks: Environmental Exposures and Mental Health, Depression during COVID-19 pandemic, Mental Health, Social and Academic Outcomes of Technology Facilitated Violence Among Female College Students, Pathways Through Which Violence Against Mothers and Children Effect Mental Health of Children in Adolescence, Young People\'s Perspective into Social Work and Global Health Research',
    room: 'F1.02',
    slotId: 'd1s2',
    type: 'selectable',
  },

  // DAY 1 - EVENING
  {
    id: 'd1-rally',
    day: 1,
    time: '18:00–20:30',
    title: 'Rally and dinner: Please download "Actionbound" if you want to participate: https://en.actionbound.com/download/',
    room: 'In the city and bodhi',
    type: 'fixed',
  },

  // DAY 2 - FIXED
  {
    id: 'd2-reg',
    day: 2,
    time: '08:30–09:00',
    title: 'Registration',
    room: 'Mosaic Hall',
    type: 'fixed',
  },
  {
    id: 'd2-key',
    day: 2,
    time: '09:00–09:30',
    title: 'Keynote',
    room: 'Big Lecture Hall',
    type: 'fixed',
  },

  // DAY 2 - SLOT 1 (09:30-11:00)
  {
    id: 'd2-w1',
    day: 2,
    time: '09:30–11:00',
    title: 'Intercultural Health Communication',
    room: 'D0.12',
    slotId: 'd2s1',
    type: 'selectable',
  },
  {
    id: 'd2-w2',
    day: 2,
    time: '09:30–11:00',
    title: 'Little Lives, Big Climate Challenges',
    room: 'D0.18',
    slotId: 'd2s1',
    type: 'selectable',
  },
  {
    id: 'd2-w3',
    day: 2,
    time: '09:30–11:00',
    title: 'Bridge the Gap between Research and Public Understanding',
    room: 'D0.24',
    slotId: 'd2s1',
    type: 'selectable',
  },
  {
    id: 'd2-w4',
    day: 2,
    time: '09:30–11:00',
    title: 'WELCOME - Supporting Families of Newborns With Increased Care Needs After Hospital Discharge Through Telemedicine',
    room: 'D0.30',
    slotId: 'd2s1',
    type: 'selectable',
  },
  {
    id: 'd2-w5',
    day: 2,
    time: '09:30–11:00',
    title: 'Build a Thriving Community: The Sustainable Health Crisis Challenge',
    room: 'D0.34',
    slotId: 'd2s1',
    type: 'selectable',
  },
  {
    id: 'd2-w6',
    day: 2,
    time: '09:30–11:00',
    title: 'Sustainable Development for Health Professions Education - A Trilateral Alliance for Medical Education',
    room: 'F1.08',
    slotId: 'd2s1',
    type: 'selectable',
  },
  {
    id: 'd2-t1',
    day: 2,
    time: '09:30–11:00',
    title: 'Talks: Education in Human Rights, PMPH Munich, Consuming less, but better, from waste to value, from lab to health systems',
    room: 'F1.02',
    slotId: 'd2s1',
    type: 'selectable',
  },

  // DAY 2 - BREAKS & FIXED
  {
    id: 'd2-cbreak1',
    day: 2,
    time: '11:00–11:30',
    title: 'Coffee Break',
    room: 'Mosaic Hall',
    type: 'fixed',
  },
  {
    id: 'd2-panel',
    day: 2,
    time: '11:30–12:30',
    title: 'Panel Discussion',
    room: 'F1.02',
    type: 'fixed',
  },
  {
    id: 'd2-lunch',
    day: 2,
    time: '12:30–14:00',
    title: 'Lunch',
    room: 'Mosaic Hall',
    type: 'fixed',
  },
  {
    id: 'd2-phd1',
    day: 2,
    time: '14:00–15:30',
    title: 'PhD Global Health Symposium',
    room: 'F1.02',
    type: 'fixed',
  },
  {
    id: 'd2-cbreak2',
    day: 2,
    time: '15:30–16:30',
    title: 'Coffee Break',
    room: 'Mosaic Hall',
    type: 'fixed',
  },
  {
    id: 'd2-phd2',
    day: 2,
    time: '16:30–18:00',
    title: 'PhD Global Health Symposium',
    room: 'F1.02',
    type: 'fixed',
  },
];

/* ================= COMPONENT ================= */
export default function ConferencePlanner() {
  const [selected, setSelected] = useState<Session[]>([]);
  const [openSlots, setOpenSlots] = useState<Record<number, boolean>>({ 1: true, 2: true });

  useEffect(() => {
    setSelected(sessions.filter(s => s.type === 'fixed'));
  }, []);

  const toggle = (session: Session) => {
    if (session.type === 'fixed') return;

    setSelected(prev => {
      const active = prev.some(s => s.id === session.id);

      // LINKED GROUP
      if (session.linkedGroup) {
        const group = sessions.filter(s => s.linkedGroup === session.linkedGroup);
        if (active) {
          return prev.filter(s => s.linkedGroup !== session.linkedGroup);
        }
        const cleared = prev.filter(p => !group.some(g => g.slotId === p.slotId));
        return [...cleared, ...group];
      }

      // NORMAL
      const cleared = prev.filter(p => p.slotId !== session.slotId);
      return active ? cleared : [...cleared, session];
    });
  };

  /* ================= SLOT CHECK ================= */
  const allSlots = Array.from(
    new Map(
      sessions.filter(s => s.slotId).map(s => [s.slotId, { day: s.day, time: s.time }])
    ).entries()
  );

  const missingSlots = allSlots.filter(
    ([slotId]) => !selected.some(s => s.slotId === slotId)
  );

  /* ================= UI ================= */
  return (
    <div className="min-h-screen bg-gray-100 p-4 text-gray-900 space-y-6">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #print-area, #print-area * { visibility: visible; }
          #print-area { position: absolute; inset: 0; padding: 24px; }
          .page-break { page-break-before: always; }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* HEADER */}
      <div className="bg-white rounded shadow p-6 no-print">
        <h1 className="text-2xl font-bold text-green-700 mb-2">Conference Programme Planner</h1>
        <p className="text-gray-600">Select your sessions for March 19-20, 2026</p>
      </div>

      {/* WARNING */}
      {missingSlots.length > 0 && (
        <div className="bg-yellow-100 border border-yellow-400 p-4 rounded no-print">
          <div className="flex items-start gap-2">
            <span className="text-xl">⚠️</span>
            <div>
              <strong>Missing selection for:</strong>
              <ul className="list-disc ml-5 mt-1">
                {missingSlots.map(([id, s]) => (
                  <li key={id}>{s.day === 1 ? 'Thursday' : 'Friday'} · {s.time}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ACCORDION PROGRAM */}
      {[1, 2].map(day => (
        <div key={day} className="bg-white rounded shadow no-print">
          <button
            onClick={() => setOpenSlots(p => ({ ...p, [day]: !p[day] }))}
            className="w-full text-left bg-green-700 text-white px-6 py-4 font-bold text-lg flex justify-between items-center hover:bg-green-800 transition-colors"
          >
            <span>{day === 1 ? 'Thursday, 19 March 2026' : 'Friday, 20 March 2026'}</span>
            <span className="text-2xl">{openSlots[day] ? '−' : '+'}</span>
          </button>

          {openSlots[day] && (
            <div className="p-6 space-y-6">
              {Array.from(new Set(sessions.filter(s => s.day === day).map(s => s.time))).map(time => (
                <div key={time}>
                  {/* TIME HEADER */}
                  <div className="text-center text-gray-700 font-semibold my-4">
                    ——— {time} ———
                  </div>

                  {sessions.filter(s => s.day === day && s.time === time).map(s => {
                    const active = selected.some(x => x.id === s.id);
                    const blocked = s.slotId && selected.some(x => x.slotId === s.slotId && x.id !== s.id);

                    return (
                      <div
                        key={s.id}
                        onClick={() => !blocked && toggle(s)}
                        className={`border rounded p-3 mb-2 transition-all ${
                          s.type === 'fixed'
                            ? 'bg-gray-50 cursor-default border-gray-300'
                            : active
                            ? 'bg-green-50 border-green-600 shadow-sm cursor-pointer'
                            : blocked
                            ? 'opacity-40 cursor-not-allowed'
                            : 'hover:border-green-400 hover:shadow cursor-pointer'
                        }`}
                      >
                        <div className="font-semibold flex gap-2 items-start">
                          {getIcon(s.title) && <span className="text-lg">{getIcon(s.title)}</span>}
                          <span>{s.title}</span>
                        </div>
                        <div className="text-sm text-gray-600 mt-1">📍 {s.room}</div>
                        {s.linkedGroup && (
                          <div className="text-xs text-green-700 mt-1">🔗 Two-part workshop</div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* ================= PDF ================= */}
      <div id="print-area" className="hidden print:block">
        <h1 className="text-2xl font-bold text-green-700 mb-6 text-center">My Conference Programme</h1>
        
        {[1, 2].map(day => (
          <div key={day} className={day === 2 ? 'page-break' : ''}>
            <h2 className="text-xl font-bold mb-4 border-b-2 border-green-700 pb-2">
              {day === 1 ? 'Thursday, 19 March 2026' : 'Friday, 20 March 2026'}
            </h2>

            {selected
              .filter(s => s.day === day)
              .sort((a, b) => a.time.localeCompare(b.time))
              .map(s => (
                <div
                  key={s.id}
                  className="border rounded p-3 mb-3"
                  style={{ minHeight: `${Math.max(60, getDuration(s.time) * 0.8)}px` }}
                >
                  <div className="font-bold text-green-700">{s.time}</div>
                  <div className="font-semibold flex gap-2 mt-1">
                    {getIcon(s.title)}
                    {s.title}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">📍 {s.room}</div>
                </div>
              ))}

            {missingSlots
              .filter(([, s]) => s.day === day)
              .map(([id, s]) => (
                <div key={id} className="border-2 border-red-400 bg-red-50 text-red-700 p-3 mt-2 rounded">
                  ⚠️ No session selected for {s.time}
                </div>
              ))}
          </div>
        ))}
      </div>

      {/* DOWNLOAD */}
      <button
        onClick={() => window.print()}
        className="w-full bg-green-700 text-white py-3 rounded font-semibold no-print hover:bg-green-800 transition-colors shadow-lg"
      >
        📄 Download Personal Programme (PDF)
      </button>
    </div>
  );
}
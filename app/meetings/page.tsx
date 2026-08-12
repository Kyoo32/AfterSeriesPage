import { getMeetings, type Meeting } from "../../src/lib/notion";

const isComplete = (meeting: Meeting) => ["완료", "completed", "done"].includes(meeting.status.toLowerCase());
const dateParts = (date: string | null) => {
  if (!date) return { month: "TBD", day: "—", weekday: "일정 미정" };
  const value = new Date(`${date}T00:00:00`);
  return { month: new Intl.DateTimeFormat("en", { month: "short" }).format(value).toUpperCase(), day: new Intl.DateTimeFormat("ko-KR", { day: "numeric" }).format(value), weekday: new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", weekday: "short" }).format(value) };
};

function Card({ meeting }: { meeting: Meeting }) {
  const date = dateParts(meeting.date);
  return <a className="meeting-card" href={meeting.notionUrl} target="_blank" rel="noreferrer"><div className="meeting-date"><span>{date.month}</span><strong>{date.day}</strong></div><div className="meeting-content"><div className="meeting-meta"><span>{date.weekday}</span><span className={isComplete(meeting) ? "meeting-status done" : "meeting-status"}>{meeting.status}</span></div><h2>{meeting.title}<span aria-hidden="true">↗</span></h2>{meeting.types.length > 0 && <p>{meeting.types.map((type) => <b key={type}>{type}</b>)}</p>}</div></a>;
}

export default async function MeetingsPage() {
  const meetings = await getMeetings();
  const upcoming = meetings.filter((meeting) => !isComplete(meeting)).sort((a, b) => (a.date || "9999-12-31").localeCompare(b.date || "9999-12-31"));
  const finished = meetings.filter(isComplete).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  return <main className="meetings-page page-shell"><header className="meetings-header"><p className="eyebrow">Community calendar</p><h1>Meetings</h1><p>가끔 함께 모여 질문을 나누고, 작업의 다음 장면을 이야기합니다.</p></header><section className="meetings-section"><div className="meetings-section-head"><h2>예정된 일정</h2><span>{upcoming.length}</span></div>{upcoming.length ? <div className="meeting-grid">{upcoming.map((meeting) => <Card key={meeting.id} meeting={meeting} />)}</div> : <p className="empty-meetings">현재 예정된 일정이 없습니다.</p>}</section><section className="meetings-section completed-meetings"><div className="meetings-section-head"><h2>완료된 일정</h2><span>{finished.length}</span></div>{finished.length ? <div className="meeting-grid">{finished.map((meeting) => <Card key={meeting.id} meeting={meeting} />)}</div> : <p className="empty-meetings">아직 기록된 완료 일정이 없습니다.</p>}</section></main>;
}

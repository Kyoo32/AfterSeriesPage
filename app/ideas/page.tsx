import { getPublicIdeas, STATUS_ORDER } from "../../src/lib/notion";

const STATUS_INFO: Record<string, { description: string; tone: string }> = {
  "참여자 모집": { description: "연구와 프로젝트를 함께할 동료를 기다리고 있어요.", tone: "recruiting" },
  "아이디어": { description: "구상 단계에 있거나 구체화를 준비 중인 제안입니다.", tone: "idea" },
  "프로젝트 진행 중": { description: "팀이 구성되어 실험과 개발을 이어가고 있습니다.", tone: "progress" },
  "완료": { description: "완성된 스터디와 프로젝트의 기록입니다.", tone: "complete" },
  "보류": { description: "잠시 멈춰 둔 아이디어입니다.", tone: "hold" },
};

export default async function IdeasPage() {
  const ideas = await getPublicIdeas();
  return <main className="ideas-page page-shell">
    <header className="ideas-header"><p className="eyebrow">Idea database <span>•</span> Public only</p><h1>Ideas &amp; Projects</h1><p>After Series 커뮤니티의 시계열 연구, 프로젝트, 개발 아이디어 모음입니다. 각 상태별로 진행 현황을 확인할 수 있습니다.</p></header>
    <div className="idea-board">
      {ideas.length === 0 && <p className="empty-ideas">현재 공개된 아이디어가 없습니다. Notion에서 <strong>Public</strong> 값을 켠 항목이 이곳에 표시됩니다.</p>}
      {STATUS_ORDER.map((status) => {
        const entries = ideas.filter((idea) => idea.status === status);
        if (!entries.length) return null;
        const info = STATUS_INFO[status];
        return <section className={`board-lane ${info.tone} ${status === "보류" ? "on-hold" : ""}`} key={status}>
          <header className="lane-header"><div><h2>{status}</h2><span>{entries.length}</span></div><p>{info.description}</p></header>
          <div className="lane-cards">{entries.map((idea) => <article className="idea-card" key={idea.id}>
            <div><h3><a href={idea.notionUrl} target="_blank" rel="noreferrer">{idea.title}<span aria-hidden="true">↗</span></a></h3><p className="summary">{idea.summary}</p>{idea.status === "참여자 모집" && <p className="recruit-note">함께 참여할 동료를 찾고 있습니다.</p>}</div>
            <dl>
              {idea.proposer && <div><dt>제안자</dt><dd>{idea.proposer.name}</dd></div>}
              {idea.interestedMembers.length > 0 && <div><dt>Interested</dt><dd>{idea.interestedMembers.map((member) => member.name).join(", ")}</dd></div>}
              {idea.neededCapabilities.length > 0 && <div><dt>Looking for</dt><dd>{idea.neededCapabilities.join(" · ")}</dd></div>}
            </dl>
          </article>)}</div>
        </section>;
      })}
    </div>
  </main>;
}

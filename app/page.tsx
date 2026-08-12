import Link from "next/link";

const NOTION_WELCOME_URL = "https://app.notion.com/p/After-Series-3b04218a459b803aa35df0d75fab1732?source=copy_link";

export default function Home() {
  return (
    <main className="home-simple page-shell">
      <section className="home-intro">
        <div className="home-identity">
          <img src="/as.png" alt="After Series" />
          <div><p className="eyebrow"><i /> Time Series Research Group</p><h1>After Series</h1></div>
        </div>
        <p className="home-tagline">After the class, beyond the series.</p>
        <p className="home-description">석사 과정에서 시계열 연구를 함께 시작한 사람들이 수업 이후에도 아이디어를 공유하고, 자율적으로 연구와 프로젝트를 이어가기 위한 작은 커뮤니티입니다.</p>
      </section>
      <section className="notion-link-section" aria-labelledby="notion-title">
        <div>
          <p className="section-label">Welcome note</p>
          <h2 id="notion-title">우리의 소개와<br />함께 이어갈 질문들.</h2>
          <p>After Series의 운영 방식과 작은 연구 커뮤니티로서의 생각을 노션에서 읽어보세요.</p>
          <a className="notion-link" href={NOTION_WELCOME_URL} target="_blank" rel="noreferrer">Welcome page 열기 <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <section className="home-directory" aria-label="Community directory">
        <div className="directory-intro"><p className="section-label">Explore</p><h2>지금 이어지는<br />이야기들.</h2><p>공개된 아이디어와 다가오는 모임을 한곳에서 확인해보세요.</p></div>
        <div className="directory-links"><Link href="/ideas"><span>01</span><div><strong>Ideas &amp; Projects</strong><p>연구와 프로젝트 아이디어</p></div><i aria-hidden="true">→</i></Link><Link href="/meetings"><span>02</span><div><strong>Meetings</strong><p>예정된 모임과 지난 기록</p></div><i aria-hidden="true">→</i></Link></div>
        <p className="refresh-note">Ideas와 Meetings는 매일 오전 9:10(한국 시간)에 Notion의 최신 내용으로 업데이트됩니다.</p>
      </section>
    </main>
  );
}

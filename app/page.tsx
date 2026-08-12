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
    </main>
  );
}

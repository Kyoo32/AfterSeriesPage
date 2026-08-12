export type RichText = { text: string; bold?: boolean; italic?: boolean; href?: string | null };
export type WelcomeBlock = { id: string; type: "heading_1" | "heading_2" | "heading_3" | "paragraph" | "bulleted_list_item" | "numbered_list_item" | "quote" | "callout" | "divider"; text: RichText[] };
export type IdeaStatus = "아이디어" | "참여자 모집" | "프로젝트 진행 중" | "완료" | "보류";
export type MemberSummary = { name: string };
export type Idea = { id: string; title: string; summary: string; status: IdeaStatus; proposer: MemberSummary | null; interestedMembers: MemberSummary[]; neededCapabilities: string[]; notionUrl: string };
export type Meeting = { id: string; title: string; date: string | null; endDate: string | null; status: string; types: string[]; notionUrl: string };
export const STATUS_ORDER: IdeaStatus[] = ["아이디어", "참여자 모집", "프로젝트 진행 중", "완료", "보류"];

const NOTION_API = "https://api.notion.com/v1";
const notionHeaders = () => ({ Authorization: `Bearer ${process.env.NOTION_TOKEN}`, "Notion-Version": "2026-03-11", "Content-Type": "application/json" });
const text = (items: any[] = []) => items.map((item) => item.plain_text ?? "").join("");
const richText = (items: any[] = []): RichText[] => items.map((item) => ({ text: item.plain_text ?? "", bold: item.annotations?.bold, italic: item.annotations?.italic, href: item.href }));
const title = (property: any) => text(property?.title || property?.rich_text);

const mockWelcome: WelcomeBlock[] = [
  { id: "w1", type: "heading_1", text: [{ text: "After the class." }] },
  { id: "w2", type: "paragraph", text: [{ text: "After Series는 시계열을 함께 공부한 사람들이 수업 이후에도 질문을 이어가기 위해 만든 작은 연구 커뮤니티입니다." }] },
  { id: "w3", type: "paragraph", text: [{ text: "정답을 빠르게 찾기보다, 흥미로운 문제를 오래 바라보고 서로의 관점을 나누는 일을 소중히 여깁니다." }] },
  { id: "w4", type: "callout", text: [{ text: "Ideas become projects when a few people decide to stay with a question." }] },
  { id: "w5", type: "heading_2", text: [{ text: "What we do" }] },
  { id: "w6", type: "bulleted_list_item", text: [{ text: "아이디어를 기록하고 함께 발전시킵니다." }] },
  { id: "w7", type: "bulleted_list_item", text: [{ text: "연구, 개발, 논문, 사업화의 작은 프로젝트를 시작합니다." }] },
  { id: "w8", type: "bulleted_list_item", text: [{ text: "진행의 흔적과 좋은 자료를 서로 공유합니다." }] },
];
const mockIdeas: Idea[] = [
  { id: "1", title: "지역 상권의 계절성, 더 정직하게 읽기", summary: "공공 데이터를 활용해 지역 상권의 반복과 이례적 변화를 해석하는 작은 리서치.", status: "아이디어", proposer: { name: "J. Kim" }, interestedMembers: [], neededCapabilities: ["데이터분석", "통계"], notionUrl: "https://www.notion.so" },
  { id: "2", title: "Forecasting with small stories", summary: "정량 예측에 현장의 짧은 기록을 더할 때 무엇이 달라지는지 탐색합니다.", status: "참여자 모집", proposer: { name: "H. Lee" }, interestedMembers: [{ name: "S. Park" }], neededCapabilities: ["논문·연구", "AI·ML", "디자인"], notionUrl: "https://www.notion.so" },
  { id: "3", title: "시간의 결을 보여주는 지도", summary: "시간에 따라 달라지는 도시 데이터를 느린 인터랙션으로 시각화하는 실험.", status: "프로젝트 진행 중", proposer: { name: "M. Choi" }, interestedMembers: [{ name: "D. Han" }, { name: "Y. Seo" }], neededCapabilities: ["개발", "데이터분석"], notionUrl: "https://www.notion.so" },
  { id: "4", title: "시계열 스터디 노트 아카이브", summary: "수업 뒤에 남은 질문과 읽을거리를 엮은 공유형 연구 노트.", status: "완료", proposer: { name: "After Series" }, interestedMembers: [], neededCapabilities: ["발표·교육"], notionUrl: "https://www.notion.so" },
];

async function notionFetch(path: string, init?: RequestInit) {
  const cache = process.env.NODE_ENV === "development" ? "no-store" : "force-cache";
  const response = await fetch(`${NOTION_API}${path}`, { ...init, headers: { ...notionHeaders(), ...init?.headers }, cache });
  if (!response.ok) throw new Error(`Notion request failed: ${response.status}`);
  return response.json();
}

export function mapWelcomeBlock(block: any): WelcomeBlock | null {
  const type = block.type as WelcomeBlock["type"];
  if (!["heading_1", "heading_2", "heading_3", "paragraph", "bulleted_list_item", "numbered_list_item", "quote", "callout", "divider"].includes(type)) return null;
  return { id: block.id, type, text: type === "divider" ? [] : richText(block[type]?.rich_text) };
}

async function memberName(pageId: string): Promise<MemberSummary | null> {
  try {
    const page = await notionFetch(`/pages/${pageId}`);
    const nameProperty = page.properties?.Name;
    const name = title(nameProperty);
    return name ? { name } : null;
  } catch { return null; }
}

async function mapIdea(page: any): Promise<Idea | null> {
  const properties = page.properties || {};
  const status = properties.Status?.status?.name as IdeaStatus;
  if (!properties.Public?.checkbox || !STATUS_ORDER.includes(status)) return null;
  const proposerId = properties.제안자?.relation?.[0]?.id;
  const memberIds = (properties["Interested Members"]?.relation || []).map((item: any) => item.id);
  const [proposer, ...interested] = await Promise.all([proposerId ? memberName(proposerId) : Promise.resolve(null), ...memberIds.map(memberName)]);
  return {
    id: page.id,
    title: title(properties.Title),
    summary: title(properties.summary),
    status,
    proposer,
    interestedMembers: interested.filter((member): member is MemberSummary => member !== null),
    neededCapabilities: (properties["Needed Capabilities"]?.multi_select || []).map((item: any) => item.name),
    notionUrl: page.url || `https://www.notion.so/${page.id.replaceAll("-", "")}`,
  };
}

async function ideaDataSourceId() {
  if (process.env.NOTION_IDEA_DATA_SOURCE_ID) return process.env.NOTION_IDEA_DATA_SOURCE_ID;
  if (!process.env.NOTION_IDEA_DATABASE_ID) return null;
  const database = await notionFetch(`/databases/${process.env.NOTION_IDEA_DATABASE_ID}`);
  return database.data_sources?.[0]?.id ?? null;
}

export async function getWelcomeContent() {
  if (!process.env.NOTION_TOKEN || !process.env.NOTION_WELCOME_PAGE_ID) return mockWelcome;
  try {
    const payload = await notionFetch(`/blocks/${process.env.NOTION_WELCOME_PAGE_ID}/children?page_size=100`);
    return (payload.results || []).map(mapWelcomeBlock).filter(Boolean) as WelcomeBlock[];
  } catch { return mockWelcome; }
}

export async function getPublicIdeas() {
  const hasNotionConfig = Boolean(process.env.NOTION_TOKEN && (process.env.NOTION_IDEA_DATA_SOURCE_ID || process.env.NOTION_IDEA_DATABASE_ID));
  if (!hasNotionConfig) return mockIdeas;
  try {
    const dataSourceId = await ideaDataSourceId();
    if (!dataSourceId) throw new Error("No Idea Data Source ID");
    const payload = await notionFetch(`/data_sources/${dataSourceId}/query`, { method: "POST", body: JSON.stringify({ page_size: 100, filter: { property: "Public", checkbox: { equals: true } } }) });
    return (await Promise.all((payload.results || []).map(mapIdea))).filter((idea): idea is Idea => idea !== null);
  } catch { return []; }
}

async function meetingDataSourceId() {
  if (process.env.NOTION_MEETING_DATA_SOURCE_ID) return process.env.NOTION_MEETING_DATA_SOURCE_ID;
  if (!process.env.NOTION_MEETING_DATABASE_ID) return null;
  const database = await notionFetch(`/databases/${process.env.NOTION_MEETING_DATABASE_ID}`);
  return database.data_sources?.[0]?.id ?? null;
}

export async function getMeetings(): Promise<Meeting[]> {
  if (!process.env.NOTION_TOKEN || (!process.env.NOTION_MEETING_DATABASE_ID && !process.env.NOTION_MEETING_DATA_SOURCE_ID)) return [];
  try {
    const sourceId = await meetingDataSourceId();
    if (!sourceId) return [];
    const payload = await notionFetch(`/data_sources/${sourceId}/query`, { method: "POST", body: JSON.stringify({ page_size: 100 }) });
    return (payload.results || []).map((page: any) => {
      const properties = page.properties || {}; const date = properties.Date?.date;
      return { id: page.id, title: title(properties.Name), date: date?.start ?? null, endDate: date?.end ?? null, status: properties.Status?.status?.name ?? "예정", types: (properties.Type?.multi_select || []).map((item: any) => item.name), notionUrl: page.url || `https://www.notion.so/${page.id.replaceAll("-", "")}` };
    });
  } catch { return []; }
}

import type { WelcomeBlock } from "../lib/notion";

function Text({ items }: { items: WelcomeBlock["text"] }) {
  return <>{items.map((item, index) => {
    let node: React.ReactNode = item.href ? <a href={item.href}>{item.text}</a> : item.text;
    if (item.bold) node = <strong>{node}</strong>;
    if (item.italic) node = <em>{node}</em>;
    return <span key={index}>{node}</span>;
  })}</>;
}

export function WelcomeContent({ blocks }: { blocks: WelcomeBlock[] }) {
  return <article className="welcome-content">
    {blocks.map((block) => {
      const text = <Text items={block.text} />;
      switch (block.type) {
        case "heading_1": return <h1 key={block.id}>{text}</h1>;
        case "heading_2": return <h2 key={block.id}>{text}</h2>;
        case "heading_3": return <h3 key={block.id}>{text}</h3>;
        case "bulleted_list_item": return <ul key={block.id}><li>{text}</li></ul>;
        case "numbered_list_item": return <ol key={block.id}><li>{text}</li></ol>;
        case "quote": return <blockquote key={block.id}>{text}</blockquote>;
        case "callout": return <aside className="callout" key={block.id}>{text}</aside>;
        case "divider": return <hr key={block.id} />;
        default: return <p key={block.id}>{text}</p>;
      }
    })}
  </article>;
}

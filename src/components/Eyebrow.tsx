import { chapters } from "@/content/chapters";

export function Eyebrow({ id }: { id: (typeof chapters)[number]["id"] }) {
  const { number, name } = chapters.find((chapter) => chapter.id === id)!;
  return <p className="eyebrow label"><span>{number}</span>{name}</p>;
}

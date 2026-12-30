import { notFound } from "next/navigation";
import ReaderApp from "@/components/dungeoncore/ReaderApp";
import { CH } from "@/lib/story-data";
import { pad } from "@/lib/dungeoncore/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return CH.map(chapter => ({ id: pad(chapter.n) }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const chapter = CH[Number(id) - 1];
  if (chapter) return { title: chapter.title + " · Dungeoncore Necromancer" };
}

export default async function ChapterPage({ params }: Props) {
  const { id } = await params;
  const index = CH.findIndex(c => pad(c.n) === id);
  if (index < 0) notFound();
  return <ReaderApp initialChapter={index} />;
}

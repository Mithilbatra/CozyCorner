import type { Metadata } from "next";
import { PlayScreen } from "@/components/play/PlayScreen";
import { findGame, GAMES } from "@/games/registry";

type Props = { params: Promise<{ game: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => GAMES.map(({ slug }) => ({ game: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: findGame((await params).game)?.name };
}

export default async function PlayPage({ params }: Props) {
  return <PlayScreen slug={(await params).game} />;
}

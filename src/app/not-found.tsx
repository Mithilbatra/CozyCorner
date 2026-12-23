import Link from "next/link";
import { Pip } from "@/components/art/Pip";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-4 text-center">
      <div>
        <Pip mood="lost" className="mx-auto w-40" />
        <h1 className="mt-6 text-4xl">That box isn’t on our shelf</h1>
        <p className="mt-3 text-lg text-soft">Pip looked twice, even behind the plant.</p>
        <Link href="/" className="key mt-6">Back to the game room</Link>
      </div>
    </main>
  );
}

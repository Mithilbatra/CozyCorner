import { Header } from "@/components/room/Header";

export default function RoomLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <footer className="mt-20 border-t-2 border-line px-4 py-8 text-center text-soft">
        Made for kitchen tables, rainy Sundays and one more round. Everything stays on this device.
      </footer>
    </>
  );
}

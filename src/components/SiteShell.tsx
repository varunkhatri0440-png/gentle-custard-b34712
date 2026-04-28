import { Cursor, Loader, OrbsBackground, ScrollProgress, useReveal } from "./Cinematic";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  useReveal();
  return (
    <>
      <Cursor />
      <Loader />
      <ScrollProgress />
      <OrbsBackground />
      <Nav />
      <main className="relative">{children}</main>
      <Footer />
    </>
  );
}

import Scene from "@/components/Scene";
import Interface from "@/components/Interface";

export default function Home() {
  return (
    <main className="relative w-full h-full flex flex-col">
      <div className="absolute inset-0 z-0">
        <Scene />
      </div>
      <div className="absolute inset-0 z-10 pointer-events-none">
        <Interface />
      </div>
    </main>
  );
}

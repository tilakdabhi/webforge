import { StageGrid } from "@/components/stage-grid";
import { Button } from "@/components/ui/button";
import { stages } from "@/lib/stages";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-12 px-6 py-20">
      <section className="flex flex-col gap-6">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          One project. <span className="text-primary">Every stage.</span>
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Research, design, build, test, secure and hand over a website from a single repo.
        </p>
        <div className="flex gap-3">
          <Button asChild size="lg">
            <a href="http://localhost:4321">Read the docs</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="http://localhost:3030">Open the handover deck</a>
          </Button>
        </div>
      </section>
      <StageGrid stages={stages} />
    </main>
  );
}

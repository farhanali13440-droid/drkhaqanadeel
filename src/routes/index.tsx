import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Dr. Khaqan Adeel | Consultant Orthopaedic Surgeon" },
      {
        name: "description",
        content:
          "Official website of Dr. Khaqan Adeel, Consultant Orthopaedic Surgeon at Precision Orthopaedic, Gujrat.",
      },
    ],
  }),
});

// The complete professional homepage will be implemented in the next approved step.
function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6 py-16 text-center">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
          Precision Orthopaedic · Gujrat
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Dr. Khaqan Adeel
        </h1>
        <p className="text-lg text-muted-foreground">
          Consultant Orthopaedic Surgeon
        </p>
        <p className="text-muted-foreground">
          Our new website is being prepared. Visit the WhatsApp Community for
          orthopaedic health information and clinic updates.
        </p>
        <a
          href="/whatsapp-community"
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Visit WhatsApp Community
        </a>
      </div>
    </main>
  );
}

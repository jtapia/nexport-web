import { HOME } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-extrabold tracking-tight gradient-text mb-4">404</h1>
        <p className="text-lg text-muted mb-8">
          This page doesn&apos;t exist. Maybe you were looking for NexPort?
        </p>
        <a
          href={HOME}
          className="inline-block gradient-bg text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-shadow"
        >
          Back to Home
        </a>
      </div>
    </main>
  );
}

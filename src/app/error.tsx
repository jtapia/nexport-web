"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-extrabold tracking-tight gradient-text mb-4">Oops</h1>
        <p className="text-lg text-muted mb-8">
          Something went wrong. Please try again.
        </p>
        <button
          onClick={reset}
          className="inline-block gradient-bg text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-accent/25 hover:shadow-accent/40 transition-shadow"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}

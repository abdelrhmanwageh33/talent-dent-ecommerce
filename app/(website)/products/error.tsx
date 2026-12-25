"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="flex min-h-[400px] flex-col items-center justify-center gap-4 p-6 text-center">
      <h2 className="text-2xl font-semibold">
        Something went wrong!
      </h2>

      <p className="text-gray-500">
        We couldn't load the products.
      </p>

      <button
        onClick={() => reset()}
        className="rounded-md bg-black px-5 py-2 text-white"
      >
        Try again
      </button>
    </section>
  );
}
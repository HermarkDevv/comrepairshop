"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {

    console.error(error)
    Sentry.captureException(error);
  }, [error])

  return (
    <html>
      <body>
        <div className="p-6 text-center">
          <h2 className="text-xl font-bold">Something went wrong!</h2>
          <button
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
            onClick={() => reset()}
          >
            Try again
          </button>
        </div>
        {/* <NextError statusCode={0} /> */}
      </body>
    </html>
  );
}
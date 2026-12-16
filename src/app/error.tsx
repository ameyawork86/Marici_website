"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="not-found">
      <div className="container not-found__copy">
        <h1>Something didn’t load.</h1>
        <p className="lead">
          Please try loading this page again. You can also reach us at <a href="mailto:info@marici.io">info@marici.io</a>.
        </p>
        <Button onClick={reset} icon="none">
          Try again
        </Button>
      </div>
    </section>
  );
}

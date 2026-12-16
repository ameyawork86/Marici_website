"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="section error-section">
      <div className="container">
        <h1>Something didn’t load.</h1>
        <p>
          Please try loading this page again. You can also reach us at{" "}
          <a href="mailto:info@marici.io">info@marici.io</a>.
        </p>
        <button className="button" onClick={reset}>
          Try again
        </button>
      </div>
    </section>
  );
}

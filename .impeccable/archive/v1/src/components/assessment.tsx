"use client";
import { useRef, useState } from "react";
import { Arrow } from "@helios/ui";
import Link from "next/link";
const questions = [
  {
    title: "How does code reach production?",
    answers: [
      "Mostly manual steps",
      "Some automated build and test steps",
      "A repeatable, automated delivery pipeline",
    ],
    recommendation:
      "Start with a repeatable build, test and deployment pipeline.",
  },
  {
    title: "How do you find a production problem?",
    answers: [
      "A customer usually tells us",
      "We have logs and some alerts",
      "We use agreed alerts, dashboards and ownership",
    ],
    recommendation:
      "Agree who responds to production problems and what signals they need.",
  },
  {
    title: "What happens when a release goes wrong?",
    answers: [
      "We work out a fix at the time",
      "We have a documented recovery process",
      "We regularly test rollback or recovery",
    ],
    recommendation: "Document and practise recovery from a failed release.",
  },
  {
    title: "How is infrastructure managed?",
    answers: [
      "Changes are mostly made by hand",
      "Some configuration is version-controlled",
      "Infrastructure changes are reviewed and versioned",
    ],
    recommendation: "Version infrastructure changes and make them reviewable.",
  },
  {
    title: "How does the team share delivery knowledge?",
    answers: [
      "It depends on a few people",
      "We have documentation but it varies",
      "We use shared runbooks and clear handovers",
    ],
    recommendation:
      "Create concise runbooks and clear handover responsibilities.",
  },
];
export function Assessment() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  const question = useRef<HTMLFieldSetElement>(null);
  function goToQuestion(next: number) {
    setStep(next);
    requestAnimationFrame(() => question.current?.focus());
  }
  const score = answers.reduce((sum, value) => sum + value, 0);
  if (done)
    return (
      <div className="assessment-result" ref={result} tabIndex={-1}>
        <h2>
          {score < 4
            ? "Build a dependable foundation."
            : score < 8
              ? "Connect the pieces of delivery."
              : "Make improvement a habit."}
        </h2>
        <p>
          This is a starting point based on your answers, rather than a
          technical audit. A conversation with your engineers will reveal the
          context behind it.
        </p>
        <h3>Areas to explore</h3>
        <ul className="check-list">
          {questions
            .filter((_, i) => answers[i] < 2)
            .map((q) => (
              <li key={q.title}>{q.recommendation}</li>
            ))}
          {score === 10 && (
            <li>
              Review recovery drills, access controls and the reliability of
              your handovers as your system grows.
            </li>
          )}
        </ul>
        <div className="hero-actions">
          <Link
            className="button"
            href="/connect-with-us?intent=expert&topic=devops"
          >
            Discuss your delivery workflow
            <Arrow />
          </Link>
          <button
            className="text-link"
            onClick={() => {
              setDone(false);
              setStep(0);
              setAnswers([]);
              requestAnimationFrame(() => question.current?.focus());
            }}
          >
            Start again
          </button>
        </div>
      </div>
    );
  return (
    <div className="assessment-form">
      <div className="assessment-progress">
        <span>
          Question {step + 1} of {questions.length}
        </span>
        <progress
          max={questions.length}
          value={step + 1}
          aria-label="Assessment progress"
        />
      </div>
      <fieldset ref={question} tabIndex={-1}>
        <legend>{questions[step].title}</legend>
        {questions[step].answers.map((answer, index) => (
          <label
            className={`assessment-answer${answers[step] === index ? " selected" : ""}`}
            key={answer}
          >
            <input
              name={`question-${step}`}
              type="radio"
              checked={answers[step] === index}
              onChange={() =>
                setAnswers((previous) => {
                  const next = [...previous];
                  next[step] = index;
                  return next;
                })
              }
            />
            <span>{answer}</span>
          </label>
        ))}
      </fieldset>
      <div className="assessment-controls">
        <button
          className="button button-secondary"
          disabled={step === 0}
          onClick={() => goToQuestion(step - 1)}
        >
          Back
        </button>
        <button
          className="button"
          disabled={answers[step] === undefined}
          onClick={() => {
            if (step < questions.length - 1) goToQuestion(step + 1);
            else {
              setDone(true);
              requestAnimationFrame(() => result.current?.focus());
            }
          }}
        >
          {step < questions.length - 1
            ? "Next question"
            : "See your starting point"}
          <Arrow />
        </button>
      </div>
      <p className="small muted">
        No email needed. Your answers stay in this browser session.
      </p>
    </div>
  );
}

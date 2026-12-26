const STEPS = [
  {
    title: "Describe the problem",
    body: "Enter the ZIP code and what you are seeing, such as cracks, sticking doors, or drainage.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="10" y="8" width="28" height="34" rx="3" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M16 18h16M16 24h16M16 30h10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Share how to reach you",
    body: "Add your name, phone, and email, and accept the contact consent. The request is free.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 40s-12-8.4-12-18a12 12 0 1 1 24 0c0 9.6-12 18-12 18z" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="24" cy="22" r="4" fill="none" stroke="currentColor" strokeWidth="2.4" />
      </svg>
    ),
  },
  {
    title: "Local pros may contact you",
    body: "Partner contractors who serve that area may call, text, or email about the request.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M14 12h8l3 8-4 3a18 18 0 0 0 8 8l3-4 8 3v8c0 2-2 4-4 4C20 42 6 28 6 16c0-2 2-4 4-4z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "You decide",
    body: "Compare written quotes and hire someone only if you choose. Requesting quotes does not obligate you.",
    icon: (
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M17 24.5l5 5 10-11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
] as const;

export function HowItWorksStrip() {
  return (
    <section className="section process-section" aria-labelledby="how-it-works-heading">
      <div className="wrap">
        <p className="kicker">How it works</p>
        <h2 id="how-it-works-heading">Four steps to local foundation quotes</h2>
        <ol className="process-strip">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="process-icon">{step.icon}</span>
              <span className="process-step">Step {index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

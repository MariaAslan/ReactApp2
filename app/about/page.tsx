import Link from "next/link";

export default function AboutPage() {
  return (
    <main id="main-content" className="container page">
      <header className="page-heading">
        <p className="eyebrow">ABOUT ME</p>
        <h1>A developer with a testing mindset.</h1>
        <p className="intro">
          I’m Maria Aslan, a Mobile Web Development with AI student
          at triOS College in Ontario, Canada.
        </p>
      </header>

      <div className="grid">
        <section className="card" aria-labelledby="background-heading">
          <h2 id="background-heading">My background</h2>
          <p>
            My background in QA automation testing has taught me to pay
            attention to details, investigate unexpected behaviour and
            think about different ways people might use an application.
          </p>
          <p>
            Through my studies, I’m developing skills in frontend
            development, PHP, databases and building applications
            that connect these parts together.
          </p>
        </section>

        <section className="card" aria-labelledby="goals-heading">
          <h2 id="goals-heading">My goals</h2>
          <ul className="detail-list">
            <li>Build accessible and responsive web applications.</li>
            <li>Strengthen my React, Next.js and TypeScript skills.</li>
            <li>Write clear code and test important user journeys.</li>
            <li>Grow through feedback and teamwork.</li>
          </ul>
        </section>
      </div>

      <section
        className="card section"
        aria-labelledby="approach-heading"
      >
        <p className="eyebrow">HOW I LEARN</p>
        <h2 id="approach-heading">Build, test and improve.</h2>
        <p>
          I learn by creating small features, testing them, investigating
          errors and making improvements. I use documentation and AI
          tools for support, then review and test the results to improve
          my understanding.
        </p>

        <div className="actions">
          <Link className="button" href="/contact">
            Get in touch →
          </Link>
        </div>
      </section>
    </main>
  );
}
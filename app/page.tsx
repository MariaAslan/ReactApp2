import Link from "next/link";

// Static content stays in a Server Component; no browser state is needed.
export default function HomePage() {
  const skills = [
    "HTML & CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Angular",
    "PHP & MySQL",
    "Software Testing",
    "Git & GitHub",
  ];

  return (
    <main id="main-content" className="container page">
      <section className="hero" aria-labelledby="home-heading">
        <p className="eyebrow">DEVELOPER PORTFOLIO</p>
        <h1 id="home-heading">
          Learning to build.
          <br />
          <span>Testing to improve.</span>
        </h1>

        <p className="intro">
          Hi, I’m Maria. I’m studying Mobile Web Development with AI
          at triOS College and have a background in QA automation
          testing. I enjoy building useful applications and checking
          that they work reliably.
        </p>

        {/* Link supports navigation between Next.js routes. */}
        <div className="actions">
          <Link className="button" href="/projects">
            Explore my projects →
          </Link>
          <Link className="button button-secondary" href="/about">
            About me
          </Link>
        </div>
      </section>

      <section className="card" aria-labelledby="skills-heading">
        <p className="eyebrow">MY TOOLKIT</p>
        <h2 id="skills-heading">Skills I’m developing</h2>
        <p>
          Combining development and testing through college projects
          and continued practice.
        </p>

        {/* Each skill has a unique name, which provides a stable key. */}
        <ul className="tags">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="featured-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">HANDS-ON LEARNING</p>
            <h2 id="featured-heading">Featured projects</h2>
          </div>
          <Link className="text-link" href="/projects">
            View all projects →
          </Link>
        </div>

        <div className="grid">
          <article className="card">
            <span className="project-number">01 / FAMILY PLANNER</span>
            <h3>LittleSteps</h3>
            <p>
              A family activity planner connecting an Angular frontend
              to a PHP API and MySQL database.
            </p>
          </article>

          <article className="card">
            <span className="project-number">02 / MOVIE COLLECTION</span>
            <h3>Movie Manager</h3>
            <p>
              A PHP and MySQL application with authentication and
              features for adding, editing and deleting movies.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
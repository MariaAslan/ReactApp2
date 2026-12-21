// Keep project information in one collection for consistent project cards.
const projects = [
  {
    title: "LittleSteps Activity Planner",
    category: "Family planning application",
    description:
      "An ongoing family activity planner with authenticated accounts, child management, and activity creation and deletion.",
    technologies: ["Angular", "TypeScript", "PHP", "MySQL"],
    learning:
      "Connecting forms to an API, validating input, checking record ownership and handling errors.",
    repository:
      "https://github.com/MariaAslan/LittleSteps-Activity-Planner",
    frontend: "https://github.com/MariaAslan/littlesteps-angular",
  },
  {
    title: "Movie Manager",
    category: "Movie collection application",
    description:
      "A web application for managing movies, including registration and login, movie details, posters, and add, edit and delete features.",
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
    learning:
      "Working with database records, session authentication, form validation and functional testing.",
    repository: "https://github.com/MariaAslan/MovieManager",
    frontend: null,
  },
];

export default function ProjectsPage() {
  return (
    <main id="main-content" className="container page">
      <header className="page-heading">
        <p className="eyebrow">MY WORK</p>
        <h1>Projects built through practice.</h1>
        <p className="intro">
          These college projects help me turn what I learn into working
          applications. The links below open their source code on GitHub.
        </p>
      </header>

      <div className="grid">
        {projects.map((project) => (
          <article key={project.title} className="card project-card">
            <p className="eyebrow">{project.category}</p>
            <h2>{project.title}</h2>
            <p>{project.description}</p>

            <ul className="tags" aria-label="Technologies used">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>

            <div className="learning-note">
              <h3>What I practised</h3>
              <p>{project.learning}</p>
            </div>

            {/* External repository links use normal anchor elements. */}
            <div className="actions">
              <a
                className="text-link"
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source code ↗
              </a>

              {project.frontend && (
                <a
                  className="text-link"
                  href={project.frontend}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Angular frontend ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
// Contact information is displayed without a form or email backend.
export default function ContactPage() {
  return (
    <main id="main-content" className="container page">
      <header className="page-heading">
        <p className="eyebrow">CONTACT</p>
        <h1>Let’s connect.</h1>
        <p className="intro">
          I’m interested in learning opportunities, collaboration and
          feedback on my development projects.
        </p>
      </header>

      <section className="card contact-card" aria-labelledby="contact-heading">
        <h2 id="contact-heading">Find me online</h2>

        <dl className="contact-details">
          <div>
            <dt>Name</dt>
            <dd>Maria Aslan</dd>
          </div>

          <div>
            <dt>Location</dt>
            <dd>Ontario, Canada</dd>
          </div>

          <div>
            <dt>GitHub</dt>
            <dd>
              <a
                className="text-link"
                href="https://github.com/MariaAslan"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/MariaAslan ↗
              </a>
            </dd>
          </div>

          <div>
            <dt>Focus</dt>
            <dd>Web development and software testing</dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
import Icon from '../Icon';

function About() {
  return (
    <main className="page-wrap">
      <section className="about-hero">
        <div className="about-intro">
          <p className="eyebrow"><Icon name="graduation" size={16} /> About our college</p>
          <h1>Helping every student find their way forward.</h1>
          <p>
            Phonex College is a welcoming learning community where curiosity is
            encouraged, individual strengths are valued and every student is
            supported to reach their potential.
          </p>
          <p>
            We bring students, families and educators together through engaging
            teaching, practical programs and a campus culture built on respect.
          </p>
        </div>
        <div className="about-portrait">
          <img
            className="about-image"
            src="/images/about-campus.jpg"
            alt="Students taking part in a classroom lesson"
          />
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">What guides us</p>
          <h2>Our purpose, in practice</h2>
          <p>We make learning meaningful by creating a place where people feel seen, challenged and ready to contribute.</p>
        </div>
        <div className="values-grid">
          <article className="value-card">
            <span className="icon-tile"><Icon name="sparkle" /></span>
            <h3>Our vision</h3>
            <p>A confident, connected community where every learner can build a bright future.</p>
          </article>
          <article className="value-card">
            <span className="icon-tile"><Icon name="book" /></span>
            <h3>Our mission</h3>
            <p>To deliver thoughtful education and practical skills that prepare students for life beyond the classroom.</p>
          </article>
          <article className="value-card">
            <span className="icon-tile"><Icon name="shield" /></span>
            <h3>Our values</h3>
            <p>We lead with respect, integrity and a shared commitment to helping one another succeed.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default About;
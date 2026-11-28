import { Link } from 'react-router-dom';
import Icon from '../Icon';

function Home() {
  return (
    <main className="page-wrap">
      <section className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><Icon name="sparkle" size={16} /> Welcome to Phonex College</p>
          <h1>Every learner has a story. <span>Let’s help yours grow.</span></h1>
          <p>
            One connected campus for students, families and educators. Find your
            courses, stay on top of important dates and make the most of every
            opportunity.
          </p>
          <div className="hero-actions">
            <Link className="button-link" to="/student">Explore student life <Icon name="arrow" size={18} /></Link>
            <Link className="button-link secondary" to="/about">Discover Phonex</Link>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img
            className="hero-image"
            src="/images/students-learning.jpg"
            alt="Students collaborating around a table while they study"
          />
          <div className="image-badge">
            <strong>A community that cares</strong>
            <span>Learning, support and opportunity—together.</span>
          </div>
        </div>
      </section>

      <section className="stats-row" aria-label="College highlights">
        <div className="stat-card"><strong>20+</strong><span>Career-focused programs</span></div>
        <div className="stat-card"><strong>1:15</strong><span>Educator to learner support</span></div>
        <div className="stat-card"><strong>One</strong><span>Connected campus community</span></div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">A better way to stay connected</p>
          <h2>Everything you need for the school journey</h2>
          <p>Clear information and helpful tools keep the whole school community moving forward.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="icon-tile"><Icon name="users" /></span>
            <h3>Student community</h3>
            <p>Get to know our learners and find the support, activities and people that help you thrive.</p>
          </article>
          <article className="feature-card">
            <span className="icon-tile"><Icon name="book" /></span>
            <h3>Learning pathways</h3>
            <p>Explore practical, inspiring courses built to help you develop skills for the future.</p>
          </article>
          <article className="feature-card">
            <span className="icon-tile"><Icon name="calendar" /></span>
            <h3>Campus updates</h3>
            <p>Stay informed about school life, key dates and the resources available to your family.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
export default Home;
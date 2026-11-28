import Icon from '../Icon';

function Courses(){
    return(
        <main className="page-wrap">
            <section className="section-heading">
                <p className="eyebrow"><Icon name="book" size={16} /> Explore learning</p>
                <h2>Courses that open doors</h2>
                <p>Build practical skills with supportive educators and learning that connects to the world around you.</p>
            </section>
            <section className="courses-grid">
                <article className="course-card">
                    <span className="icon-tile"><Icon name="sparkle" /></span>
                    <h3>Web Development</h3>
                    <p>Learn HTML, CSS, JavaScript and modern React while creating useful projects for the web.</p>
                </article>
                <article className="course-card">
                    <span className="icon-tile"><Icon name="book" /></span>
                    <h3>Software Engineering</h3>
                    <p>Explore programming foundations, software design and the teamwork behind reliable applications.</p>
                </article>
                <article className="course-card">
                    <span className="icon-tile"><Icon name="users" /></span>
                    <h3>Digital Skills</h3>
                    <p>Strengthen your confidence with essential digital tools, creative problem-solving and collaboration.</p>
                </article>
            </section>
        </main>
    )
}
export default Courses;
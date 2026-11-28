import { useState, useEffect } from 'react';

import { getStudents } from '../../../services/api';

function Students() {

const [students, setStudents] = useState([]);

const [loading, setLoading] = useState(true);

const [error, setError] = useState("");

useEffect(() => {

getStudents()

 .then(data => {

setStudents(data);

 })

 .catch(error => {

setError(error.message);

 })

 .finally(() => {

setLoading(false);

 });

 }, []);

return (

<main className="page-wrap">
  <section className="student-banner">
    <img
      className="student-banner-image"
      src="/images/contact-campus.jpg"
      alt="Graduates celebrating their achievements together"
    />
    <div className="student-banner-copy">
      <h1>Our student community</h1>
      <p>Meet the people learning, creating and making a difference at Phonex.</p>
    </div>
  </section>

  <section className="section-block" aria-live="polite">
    {loading && <p className="empty-state">Loading student directory…</p>}
    {error && <p className="empty-state" role="alert">We couldn’t load the student directory: {error}</p>}
    {!loading && !error && students.length === 0 && (
      <p className="empty-state">Student profiles will appear here when available.</p>
    )}
    {!loading && !error && students.length > 0 && (
      <div className="student-grid">
        {students.map((student, index) => {
          const photos = ['students-learning.jpg', 'about-campus.jpg', 'contact-campus.jpg'];
          return (
            <article className="student-card" key={student.id}>
              <div className="student-photo-wrap">
                <img
                  className="student-photo"
                  src={`/images/${photos[index % photos.length]}`}
                  alt={`Phonex College student community`}
                />
              </div>
              <div className="student-card-content">
                <h3>{student.name}</h3>
                <p>Email: {student.email}</p>
                <p>Course: {student.course}</p>
              </div>
            </article>
          );
        })}
      </div>
    )}
  </section>
</main>

 );

}

export default Students;
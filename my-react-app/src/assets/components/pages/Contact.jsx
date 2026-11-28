import { useState } from 'react';
import { sendContactMessage } from '../../../services/api';
import Icon from '../Icon';

const initialFormData = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

function getFieldError(name, value) {
  const trimmedValue = value.trim();

  if (!trimmedValue) {
    return 'This field is required.';
  }

  if (name === 'name' && trimmedValue.length < 2) {
    return 'Please enter at least 2 characters.';
  }

  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
    return 'Please enter a valid email address.';
  }

  if (name === 'subject' && trimmedValue.length < 3) {
    return 'Please enter at least 3 characters.';
  }

  if (name === 'message' && trimmedValue.length < 15) {
    return 'Please enter at least 15 characters.';
  }

  return '';
}

function Contact() {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
    setStatus('');

    if (errors[name]) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        [name]: getFieldError(name, value)
      }));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = Object.fromEntries(
      Object.entries(formData).map(([name, value]) => [name, getFieldError(name, value)])
    );
    setErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setStatus('');
      return;
    }

    setLoading(true);
    setStatus('');

    try {
      const cleanFormData = Object.fromEntries(
        Object.entries(formData).map(([name, value]) => [name, value.trim()])
      );
      const result = await sendContactMessage(cleanFormData);
      setStatus(result.message || 'Thanks for getting in touch. Our team will respond soon.');
      setFormData(initialFormData);
      setErrors({});
    } catch (error) {
      setStatus(`Unable to send your message. ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-wrap">
      <section className="contact-layout">
        <div className="contact-intro">
          <p className="eyebrow"><Icon name="mail" size={16} /> We’re here to help</p>
          <h1>Let’s talk about your next step.</h1>
          <p>
            Questions about enrollment, courses or campus life? Send our team a
            message and we’ll help you find the right information.
          </p>
          <div className="contact-image-frame">
            <img
              className="contact-image"
              src="/images/contact-campus.jpg"
              alt="Graduates celebrating together at their college ceremony"
            />
          </div>
          <div className="contact-details">
            <div className="contact-detail-card">
              <span className="icon-tile"><Icon name="mail" /></span>
              <div><strong>Email our team</strong><span>hello@phonexcollege.edu</span></div>
            </div>
            <div className="contact-detail-card">
              <span className="icon-tile"><Icon name="clock" /></span>
              <div><strong>Office hours</strong><span>Monday–Friday, 8:00 am–5:00 pm</span></div>
            </div>
            <div className="contact-detail-card">
              <span className="icon-tile"><Icon name="pin" /></span>
              <div><strong>Visit the campus</strong><span>Kirinyaga County, Kenya</span></div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h2>Send us a message</h2>
          <p>Complete the form and our team will be in touch.</p>

          <div className="form-field">
            <label htmlFor="contact-name">Full name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
            />
            {errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
            />
            {errors.email && <span className="field-error" id="contact-email-error">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">What can we help with?</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Enrollment, courses, campus life..."
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            />
            {errors.subject && <span className="field-error" id="contact-subject-error">{errors.subject}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us a little more..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
            />
            {errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}
          </div>

          <button className="submit-button" type="submit" disabled={loading}>
            {loading ? 'Sending message…' : 'Send message'} {!loading && <Icon name="arrow" size={18} />}
          </button>
          {status && (
            <p className="form-status" role={status.startsWith('Unable') ? 'alert' : 'status'}>
              {status}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Contact;

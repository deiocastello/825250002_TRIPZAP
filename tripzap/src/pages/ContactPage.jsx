import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';

const empty = { name: '', email: '', subject: '', message: '' };

const rules = {
  name: (v) => (v.trim() ? '' : 'Nama wajib diisi.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Masukkan email yang valid.'),
  subject: (v) => (v.trim() ? '' : 'Subjek wajib diisi.'),
  message: (v) => (v.trim().length >= 10 ? '' : 'Pesan minimal 10 karakter.'),
};

export default function ContactPage() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = {};
    Object.keys(rules).forEach((k) => (found[k] = rules[k](values[k])));
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;
    setValues(empty);
    setSent(true);
  };

  const cls = (n) => `form-control ct-input ${errors[n] ? 'is-invalid' : ''}`;

  return (
    <>
      <PageHeader title="Contact" crumbs={[{ label: 'Contact' }]} />

      <section className="section">
        <div className="container">
          <Reveal>
            <SectionTitle script="Contact" title="Send Your Message" />
          </Reveal>

          <div className="row g-5 align-items-center">
            <Reveal anim="fadeInLeft" className="col-lg-6">
              <h3 className="ct-heading">Contact form</h3>

              {sent && (
                <div className="alert alert-success" role="alert">
                  Pesan Anda berhasil dikirim. Terima kasih!
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input name="name" type="text" className={cls('name')} placeholder="Name"
                           value={values.name} onChange={handleChange} />
                    <div className="invalid-feedback">{errors.name}</div>
                  </div>
                  <div className="col-md-6">
                    <input name="email" type="email" className={cls('email')} placeholder="Email"
                           value={values.email} onChange={handleChange} />
                    <div className="invalid-feedback">{errors.email}</div>
                  </div>
                  <div className="col-12">
                    <input name="subject" type="text" className={cls('subject')} placeholder="Subject"
                           value={values.subject} onChange={handleChange} />
                    <div className="invalid-feedback">{errors.subject}</div>
                  </div>
                  <div className="col-12">
                    <textarea name="message" rows="3" className={cls('message')} placeholder="Message"
                              value={values.message} onChange={handleChange} />
                    <div className="invalid-feedback">{errors.message}</div>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="ct-submit">Submit Message</button>
                  </div>
                </div>
              </form>
            </Reveal>

            <Reveal anim="fadeInRight" className="col-lg-6">
              <div className="ct-map">
                <iframe
                  src="https://maps.google.com/maps?q=London%20Eye&t=&z=10&ie=UTF8&iwloc=&output=embed"
                  width="100%" height="100%" style={{ border: 0 }} loading="lazy"
                  allowFullScreen title="London Eye"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

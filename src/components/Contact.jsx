import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [status, setStatus] = useState('');
  const handleSubmit = async (e) => { e.preventDefault(); setStatus('Sending...'); const data = Object.fromEntries(new FormData(e.target).entries()); try { const res = await fetch('https://formsubmit.co/ajax/estimates@eetotalcontracting.ca', { method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body: JSON.stringify({...data, _subject:'Website quote request — E&E Total Contracting'}) }); if(res.ok){ setStatus('Thank you — your request was sent. We will reply shortly.'); e.target.reset(); } else { setStatus('Something went wrong. Please call (289) 600-7660.'); } } catch { setStatus('Something went wrong. Please call (289) 600-7660.'); } };
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-header fade-in">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Request a Free Cleaning Quote</h2>
          <p className="section-description">
            Ready for a spotless facility? Contact us today for a free consultation and customized janitorial cleaning quote.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info fade-in-left">
            <div className="contact-card">
              <div className="contact-card-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <div>
                <h3>Call Us</h3>
                <a href="tel:2896007660">(289) 600-7660</a>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div>
                <h3>Service Area</h3>
                <p>Whitby, ON — serving Durham Region & the GTA</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="contact-card-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </div>
              <div>
                <h3>E-mail</h3>
                <a href="mailto:contact@eetotalcontracting.ca">contact@eetotalcontracting.ca</a>
              </div>
            </div>

            <a href="tel:2896007660" className="btn btn-primary btn-lg contact-cta">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Contact Us for a Free Quote
            </a>
          </div>

          <div className="contact-map fade-in-right">
            <iframe
              src="https://www.google.com/maps?q=Whitby,+Ontario&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: 'var(--radius-md)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="E&E Total Contracting Location"
            />
          </div>
        </div>
        <form className="quote-form" onSubmit={handleSubmit}>
          <h3>Request a Quote</h3>
          <input name="name" placeholder="Your name" required />
          <input name="company" placeholder="Company / condominium corporation" />
          <input name="city" placeholder="Building city" required />
          <select name="service" required defaultValue=""><option value="" disabled>Service needed</option><option>Condo janitorial cleaning</option><option>Superintendent vacation coverage</option><option>Sick-day / emergency cover</option><option>Commercial cleaning</option><option>Other</option></select>
          <input name="frequency_or_dates" placeholder="Frequency or coverage dates" />
          <input name="start_timing" placeholder="When would you like to start?" />
          <input name="contact" placeholder="Phone or email" required />
          <textarea name="details" placeholder="Anything else we should know?" rows="3"></textarea>
          <button type="submit" className="btn btn-primary btn-lg">Send Quote Request</button>
          {status && <p className="quote-form-status">{status}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;

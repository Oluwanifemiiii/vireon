import { useState } from 'react';
import ScrollReveal from './ScrollReveal';

const INQUIRY_TYPES = [
  'General Inquiry',
  'Investment & Financing',
  'Offtake & Commercial',
  'EPC & Technical Partnership',
  'Government & Regulatory',
  'Media & Press',
  'Supplier Registration',
];

const ACCESS_KEY = '609b0c5c-6897-418a-a234-e9aa59959a3e';

const EMPTY_FORM = { name: '', company: '', email: '', phone: '', inquiryType: '', message: '' };

export default function ContactSection() {
  const [form, setForm]     = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const update = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const payload = {
        access_key: ACCESS_KEY,
        subject:    `Vireon Energy Inquiry — ${form.inquiryType || 'General'}`,
        from_name:  form.name,
        name:       form.name,
        company:    form.company,
        email:      form.email,
        phone:      form.phone || 'Not provided',
        inquiry_type: form.inquiryType || 'Not specified',
        message:    form.message,
      };

      const res  = await fetch('https://api.web3forms.com/submit', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body:    JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        setStatus('success');
        setForm(EMPTY_FORM);
        setTimeout(() => setStatus('idle'), 6000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 6000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  const isLoading = status === 'loading';
  const isSuccess = status === 'success';
  const isError   = status === 'error';

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <ScrollReveal>
          <div className="section-label">Contact</div>
          <h2 className="section-headline" style={{ marginBottom: 8 }}>Get In Touch</h2>
          <p className="section-body" style={{ marginBottom: 48 }}>
            Whether you're an investor, offtake partner, government agency, EPC contractor,
            or supplier — we'd love to hear from you.
          </p>
        </ScrollReveal>

        <div className="contact-grid">
          <ScrollReveal delay={100}>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name <span className="req">*</span></label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your full name"
                    required
                    value={form.name}
                    onChange={update('name')}
                    disabled={isLoading}
                  />
                </div>
                <div className="form-group">
                  <label>Company / Organisation <span className="req">*</span></label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Company name"
                    required
                    value={form.company}
                    onChange={update('company')}
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address <span className="req">*</span></label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="you@company.com"
                    required
                    value={form.email}
                    onChange={update('email')}
                    disabled={isLoading}
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+234 ..."
                    value={form.phone}
                    onChange={update('phone')}
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Inquiry Type</label>
                <select
                  className="form-input"
                  value={form.inquiryType}
                  onChange={update('inquiryType')}
                  disabled={isLoading}
                >
                  <option value="" disabled>Select an inquiry type</option>
                  {INQUIRY_TYPES.map((t, i) => <option key={i} value={t}>{t}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>Message / Details</label>
                <textarea
                  className="form-input"
                  placeholder="Tell us about your inquiry..."
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                className={`form-submit${isSuccess ? ' sent' : ''}${isError ? ' error' : ''}`}
                disabled={isLoading}
              >
                {isLoading && (
                  <span className="form-spinner" aria-hidden="true" />
                )}
                {isLoading  ? 'Sending…'
                : isSuccess ? '✓ Inquiry Sent'
                : isError   ? 'Failed — Try Again'
                :              'Send Inquiry'}
              </button>

              {isError && (
                <p className="form-error-msg">
                  Something went wrong. Please try again, or email us directly at{' '}
                  <a href="mailto:info@vireonenergyltd.com">info@vireonenergyltd.com</a>.
                </p>
              )}
            </form>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="contact-info">
              <h3>Vireon Energy Limited</h3>

              <div className="contact-detail">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 11a3 3 0 100-6 3 3 0 000 6z" />
                  <path d="M10 18s-6-4.5-6-10a6 6 0 1112 0c0 5.5-6 10-6 10z" />
                </svg>
                <div style={{ flex: 1 }}>
                  <div className="cd-label">Our Offices</div>
                  <div className="office-row">
                    <div>
                      <div className="office-city">Lagos</div>
                      <div className="office-country">Nigeria</div>
                    </div>
                    <span className="office-role">Operations</span>
                  </div>
                  <div className="office-row">
                    <div>
                      <div className="office-city">London</div>
                      <div className="office-country">United Kingdom</div>
                    </div>
                    <span className="office-role">Marketing</span>
                  </div>
                  <div className="office-row">
                    <div>
                      <div className="office-city">Luxembourg</div>
                      <div className="office-country">Grand Duchy</div>
                    </div>
                    <span className="office-role">Headquarters</span>
                  </div>
                </div>
              </div>

              <div className="contact-detail">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="16" height="12" rx="2" />
                  <path d="M2 6l8 5 8-5" />
                </svg>
                <div>
                  <div className="cd-label">Email</div>
                  <div className="cd-value">info@vireonenergyltd.com</div>
                </div>
              </div>

              <div className="contact-detail">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 4.5h3l2 4.5-2.5 1.5a11 11 0 005 5L12 13l4.5 2v3A1.5 1.5 0 0115 19.5 14.5 14.5 0 011.5 6 1.5 1.5 0 013 4.5z" />
                </svg>
                <div style={{ flex: 1 }}>
                  <div className="cd-label">Phone</div>
                  <div className="phone-row">
                    <span className="phone-country">Nigeria</span>
                    <a href="tel:+2348063520717" className="phone-num">+234 806 352 0717</a>
                  </div>
                  <div className="phone-row">
                    <span className="phone-country">London</span>
                    <a href="tel:+447804559887" className="phone-num">+44 7804 559887</a>
                  </div>
                  <div className="phone-row">
                    <span className="phone-country">Luxembourg</span>
                    <a href="tel:+352621512245" className="phone-num">+352 621 512 245</a>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <a href="#" className="social-link" aria-label="LinkedIn">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M4.5 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM3 8h3v9H3V8zm5.5 0H11v1.2c.5-.8 1.6-1.4 3-1.4 2.8 0 3.5 1.8 3.5 4.2V17h-3v-4.5c0-1.1-.4-1.8-1.4-1.8-1.1 0-1.6.8-1.6 1.8V17H8.5V8z" />
                  </svg>
                </a>
                <a href="#" className="social-link" aria-label="Twitter / X">
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path d="M11.3 8.8L16.8 2.5h-1.3l-4.8 5.5L6.8 2.5H2l5.8 8.4L2 17.5h1.3l5.1-5.8 4.1 5.8H18L11.3 8.8zm-1.8 2.1l-.6-.8L4 3.5h2l3.8 5.3.6.8 4.9 6.9h-2l-4-5.6z" />
                  </svg>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

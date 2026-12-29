import './ThemedWhyChooseUs.css';

const ThemedWhyChooseUs = () => {
  const features = [
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      title: 'Backup Cover Included',
      desc: 'Every contract includes named backup cover. If your cleaner is sick or on vacation, we send cover — your building never misses a clean.',
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      title: 'Insured & WSIB Covered',
      desc: '$2,000,000 commercial general liability insurance and active WSIB coverage, with clearance certificates available for your board or management company.',
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="m9 12 2 2 4-4"/>
        </svg>
      ),
      title: 'Owner-Led, Manager-Friendly',
      desc: 'You deal directly with the owner. Clear reporting, fast response, and one end-of-day update — peace of mind without being flooded with detail.',
    },
  ];

  return (
    <section id="why-us" className="themed-why-choose-us">
      <div className="container">
        <div className="themed-why-header fade-in">
          <span className="section-subtitle">Why Choose Us</span>
          <h2 className="section-title">Why Trust Us With Your Facility</h2>
          <p className="section-description">
            Property managers choose E&E for reliable condo cleaning, superintendent coverage with backup included, and straightforward communication.
          </p>
        </div>
        <div className="themed-why-grid">
          {features.map((f, i) => (
            <div key={i} className="themed-why-card fade-in" style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="themed-why-card-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThemedWhyChooseUs;

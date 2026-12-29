import { useState } from 'react';
import { createPortal } from 'react-dom';
import janitorialImg from '../../assets/images/janitorial.jpg';
import janitorialBeforeImg from '../../assets/images/gallery/hallway-before.jpg';
import powerwashImg1 from '../../assets/images/powerwash1.jpg';
import powerwashImg2 from '../../assets/images/powerwash2.jpg';
import powerwashImg3 from '../../assets/images/powerwash3.jpg';
import renovationImg from '../../assets/images/renovation.jpg';
import renovationBeforeImg from '../../assets/images/gallery/bathroom-before.jpg';
import bathroomImg from '../../assets/images/bathroom.jpg';
import './ThemedServices.css';

const ImageGallery = ({ images, alt, className, expandable, children }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleImageClick = (e) => {
    if (expandable) {
      e.stopPropagation();
      setLightboxOpen(true);
    }
  };

  const closeLightbox = () => setLightboxOpen(false);

  const goTo = (dir, e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + dir + images.length) % images.length);
  };

  return (
    <>
      <div className={`${className}${expandable ? ' expandable-image' : ''}`}>
        <img src={images[currentIndex]} alt={`${alt} ${currentIndex + 1}`} onClick={handleImageClick} />
        {images.length > 1 && (
          <div className="gallery-nav">
            <button className="gallery-btn" onClick={(e) => goTo(-1, e)} aria-label="Previous">&#8249;</button>
            <span className="gallery-dots">
              {images.map((_, i) => (
                <span key={i} className={`gallery-dot${i === currentIndex ? ' active' : ''}`} onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }} />
              ))}
            </span>
            <button className="gallery-btn" onClick={(e) => goTo(1, e)} aria-label="Next">&#8250;</button>
          </div>
        )}
        {children}
      </div>

      {expandable && lightboxOpen && createPortal(
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <img src={images[currentIndex]} alt={`${alt} ${currentIndex + 1}`} className="lightbox-img" />
            {images.length > 1 && (
              <div className="lightbox-toggle">
                <button className="gallery-btn" onClick={() => goTo(-1)}>&#8249;</button>
                <span className="gallery-dots">
                  {images.map((_, i) => (
                    <span key={i} className={`gallery-dot${i === currentIndex ? ' active' : ''}`} onClick={() => setCurrentIndex(i)} />
                  ))}
                </span>
                <button className="gallery-btn" onClick={() => goTo(1)}>&#8250;</button>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

const BeforeAfterImage = ({ beforeImage, afterImage, alt, className, expandable, children }) => {
  const [showBefore, setShowBefore] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const currentSrc = showBefore ? (beforeImage || afterImage) : afterImage;
  const currentAlt = beforeImage ? `${alt} — ${showBefore ? 'Before' : 'After'}` : alt;

  const handleImageClick = (e) => {
    if (expandable) {
      e.stopPropagation();
      setLightboxOpen(true);
    }
  };

  const closeLightbox = () => setLightboxOpen(false);

  return (
    <>
      <div className={`${className}${expandable ? ' expandable-image' : ''}`}>
        <img src={currentSrc} alt={currentAlt} onClick={handleImageClick} />
        {beforeImage && (
          <div className="before-after-toggle">
            <button
              className={`ba-btn ${!showBefore ? 'ba-btn-active' : ''}`}
              onClick={(e) => { e.stopPropagation(); setShowBefore(false); }}
            >After</button>
            <button
              className={`ba-btn ${showBefore ? 'ba-btn-active' : ''}`}
              onClick={(e) => { e.stopPropagation(); setShowBefore(true); }}
            >Before</button>
          </div>
        )}
        {children}
      </div>

      {expandable && lightboxOpen && createPortal(
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox} aria-label="Close">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <img src={currentSrc} alt={currentAlt} className="lightbox-img" />
            {beforeImage && (
              <div className="lightbox-toggle">
                <button
                  className={`ba-btn ${!showBefore ? 'ba-btn-active' : ''}`}
                  onClick={() => setShowBefore(false)}
                >After</button>
                <button
                  className={`ba-btn ${showBefore ? 'ba-btn-active' : ''}`}
                  onClick={() => setShowBefore(true)}
                >Before</button>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

const ThemedServices = () => {
  const primaryService = {
    image: janitorialImg,
    beforeImage: janitorialBeforeImg,
    title: 'Condo Janitorial & Superintendent Coverage',
    subtitle: 'Recurring Cleaning and Vacation Coverage for Condominiums',
    desc: 'Our core service — scheduled common-area cleaning for condominium and commercial properties, plus superintendent vacation and sick-day coverage. Backup cover is included, so a sick day never means a dirty building.',
    features: [
      'Condo Common-Area Cleaning',
      'Superintendent Vacation Coverage',
      'Sick-Day & Emergency Cover',
      'Floor Care & Buffing', 'Restroom Deep Cleaning',
      'Scheduled Cleaning Programs',
      
    ],
  };

  const secondaryServices = [
    {
      images: [powerwashImg1, powerwashImg2, powerwashImg3],
      title: 'Power Washing',
      desc: 'Restore your property\'s exterior with commercial-grade power washing — driveways, walkways, building facades, and more.',
      features: ['Driveway & Walkway Cleaning', 'Building Exterior Washing', 'Deck & Patio Restoration'],
    },
    {
      image: bathroomImg,
      beforeImage: renovationBeforeImg,
      title: 'Renovation',
      desc: 'Quality renovation services for residential and commercial clients, from kitchen remodels to basement finishing.',
      features: ['Kitchen Remodeling', 'Bathroom Upgrades', 'Basement Finishing'],
    },
  ];

  return (
    <section id="services" className="themed-services">
      <div className="container">
        <div className="themed-services-header fade-in">
          <span className="section-subtitle">Our Services</span>
          <h2 className="section-title">Our Cleaning &amp; Maintenance Services</h2>
          <p className="section-description">
            Condo janitorial cleaning and superintendent coverage are our specialty. We also offer power washing and renovation services to keep your property in top shape.
          </p>
        </div>

        {/* Primary: Janitorial — large featured card */}
        <div className="themed-primary-service fade-in">
          <BeforeAfterImage
            beforeImage={primaryService.beforeImage}
            afterImage={primaryService.image}
            alt={primaryService.title}
            className="themed-primary-image"
          >
            <div className="themed-primary-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              Our Specialty
            </div>
          </BeforeAfterImage>
          <div className="themed-primary-content">
            <h3>{primaryService.subtitle}</h3>
            <p>{primaryService.desc}</p>
            <ul className="themed-primary-features">
              {primaryService.features.map((f, j) => (
                <li key={j}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Secondary: Power Washing & Renovation — smaller cards */}
        <div className="themed-secondary-label fade-in">
          <span>Also Available</span>
        </div>
        <div className="themed-secondary-grid">
          {secondaryServices.map((s, i) => (
            <div key={i} className="themed-secondary-card fade-in" style={{ transitionDelay: `${i * 0.2}s` }}>
              {s.images ? (
                <ImageGallery
                  images={s.images}
                  alt={s.title}
                  className="themed-secondary-image"
                  expandable
                >
                  <div className="themed-secondary-overlay">
                    <span className="themed-secondary-badge">{s.title}</span>
                  </div>
                </ImageGallery>
              ) : (
                <BeforeAfterImage
                  beforeImage={s.beforeImage}
                  afterImage={s.image}
                  alt={s.title}
                  className="themed-secondary-image"
                  expandable
                >
                  <div className="themed-secondary-overlay">
                    <span className="themed-secondary-badge">{s.title}</span>
                  </div>
                </BeforeAfterImage>
              )}
              <div className="themed-secondary-content">
                <p>{s.desc}</p>
                <ul className="themed-secondary-features">
                  {s.features.map((f, j) => (
                    <li key={j}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThemedServices;

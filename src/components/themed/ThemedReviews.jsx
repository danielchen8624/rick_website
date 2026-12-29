import { useState } from 'react';
import './ThemedReviews.css';

const INITIAL_REVIEWS = [
  {
    name: 'Dean McCabe, RCM, ACCI, OLCM',
    company: 'President / Founder, Amicus Community Administration',
    text: 'I have known Ricardo Teixeira for over 15 years, and our relationship has lasted that long due to his commitment to the work in front of him, his passion for full service and the professional way that he represents himself and those that he is working for. E&E Total Contracting has performed cleaning services, janitorial support and superintendent relief as well as general contracting services for condominium properties. I do not hesitate to recommend their services to other organizations seeking to partner with reliable service contractors.',
    date: 'December 9, 2026',
  },
  {
    name: 'Sarah Maguire',
    company: 'Stronghold Management Group',
    text: 'I would like to provide a reference of experience working with Ricardo from E&E Total Contracting and his team. Ricardo from E&E Total Contracting and his team are extremely responsive, efficient and reliable. They have provided various services to our condominium clients including superintendent coverage, cleaning services, and general contracting services. I highly recommend their services to any organization looking for a reliable and professional contracting partner.',
    date: 'March 25, 2026',
  },
  {
    name: 'Debbie Anderson, RCM, B.A. (Hons)',
    company: 'Condominium Manager',
    text: 'My Superintendent was away for 7 weeks over the Christmas holidays. I had the pleasure of coverage being provided by Edwin Lara of E&E Total Contracting Ltd. He was excellent! His employer, Ricardo Teixeira, ensured we were always taken care of and available if we needed extra help. I would highly recommend E&E Total Contracting for any cleaning, superintendent or general contracting needs.',
    date: 'April 28, 2026',
  },
];

const ThemedReviews = () => {
  const [reviews] = useState(INITIAL_REVIEWS);

  return (
    <section id="reviews" className="themed-reviews">
      <div className="container">
        <div className="themed-reviews-header fade-in">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-description">
            Read what our satisfied clients have to say about working with E&E Total Contracting Ltd.
          </p>
        </div>

        <div className="themed-reviews-grid">
          {reviews.map((review, i) => (
            <div key={i} className="themed-review-card fade-in" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="review-quote-icon">&ldquo;</div>
              <p className="review-text">{review.text}</p>
              <div className="review-signature">
                <div className="review-author">{review.name}</div>
                {review.company && <div className="review-company">{review.company}</div>}
                <div className="review-date">{review.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThemedReviews;

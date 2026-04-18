import React, { useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { translations } from '../translations/translations';
import './CustomerReviews.css';

const CustomerReviews = () => {
  const { language } = useLanguage();
  const t = translations[language].customerReviews;
  
  const [reviews] = useState([
    {
      id: 1,
      name: 'Kevin Galarcio',
      country: 'Colombia',
      rating: 5,
      date: '2025-11-16',
      text: 'Very professional, with the best energy and attitude throughout. An excellent experience!',
      textEs: '¡Muy profesional, la mejor energía y actitud en todo. Excelente experiencia!'
    },
    {
      id: 2,
      name: 'Julian Oti',
      country: 'Argentina',
      rating: 5,
      date: '2025-12-13',
      text: 'The conservation team is amazing. I was very nervous because it was my first time diving, but they were so patient and made me feel safe the whole time. If you are thinking about diving and learning about lionfish control in the Colombian Caribbean, go with them.',
      textEs: 'El equipo de conservación es increíble. Iba súper nervioso porque era mi primera vez buceando, pero fueron muy pacientes y me hicieron sentir seguro en todo momento. Increíble ver todo lo que hay debajo. Si estás pensando en bucear y aprender sobre el control del pez león en el Caribe colombiano, ve con ellos.'
    },
    {
      id: 3,
      name: 'Emma Laurent',
      country: 'USA',
      rating: 5,
      date: '2025-10-21',
      text: 'I had an unforgettable experience. The instructors taught us a lot about the reef, were attentive the whole time, and showed us all kinds of marine life, even nudibranchs. Highly recommended for anyone who cares about the ocean.',
      textEs: 'Tuve una experiencia inolvidable. Los instructores nos enseñaron muchísimo sobre el arrecife, estuvieron atentos todo el tiempo y nos mostraron todo tipo de vida marina, incluso nudibranquios. Súper recomendable para quienes se preocupan por el océano.'
    }
  ]);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <span key={index} className={index < rating ? 'star filled' : 'star'}>
        ★
      </span>
    ));
  };

  return (
    <section className="customer-reviews section" id="reviews">
      <div className="container">
        <h2 className="section-title">{t.title}</h2>
        <p className="section-subtitle">{t.subtitle}</p>
        
        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="review-author">
                  <div className="author-avatar">
                    {review.name.charAt(0)}
                  </div>
                  <div className="author-info">
                    <h3 className="author-name">{review.name}</h3>
                    <p className="author-country">{review.country}</p>
                  </div>
                </div>
                <div className="review-rating">
                  {renderStars(review.rating)}
                </div>
              </div>
              <p className="review-text">
                {language === 'en' ? review.text : review.textEs}
              </p>
              <p className="review-date">
                {new Date(review.date).toLocaleDateString(language === 'en' ? 'en-US' : 'es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          ))}
        </div>

        <div className="leave-review-cta">
          <h3>{t.ctaTitle}</h3>
          <p>{t.ctaText}</p>
          <a href="#contact" className="review-btn">
            {t.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
};

export default CustomerReviews;

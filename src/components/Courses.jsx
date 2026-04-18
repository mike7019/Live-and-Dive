import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/useLanguage';
import { translations } from '../translations/translations';
import './Courses.css';

const Courses = () => {
  const [flippedCards, setFlippedCards] = useState({});
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = translations[language].courses;
  const baseUrl = import.meta.env.BASE_URL;

  const courses = [
    {
      id: 1,
      title: t.discovery.title,
      image: `${baseUrl}images-courses/discover-scuba-diving.jpeg`,
      shortDescription: t.discovery.shortDescription,
      description: t.discovery.description,
      detailedDescription: t.discovery.detailedDescription,
      flipButtonText: t.discovery.flipButtonText,
      slug: 'discovery'
    },
    {
      id: 2,
      title: t.openWater.title,
      image: `${baseUrl}images-courses/FOTO PARA OPEN WATER.jpg`,
      shortDescription: t.openWater.shortDescription,
      description: t.openWater.description,
      detailedDescription: t.openWater.detailedDescription,
      flipButtonText: t.openWater.flipButtonText,
      slug: 'open-water'
    },
    {
      id: 3,
      title: t.advancedOpenWater.title,
      image: `${baseUrl}images-courses/FOTO PARA AVANZADO.jpg`,
      shortDescription: t.advancedOpenWater.shortDescription,
      description: t.advancedOpenWater.description,
      detailedDescription: t.advancedOpenWater.detailedDescription,
      flipButtonText: t.advancedOpenWater.flipButtonText,
      slug: 'advanced'
    },
    {
      id: 4,
      title: t.funDive.title,
      image: `${baseUrl}images-courses/FOTO PARA FUNDIVE.jpeg`,
      shortDescription: t.funDive.shortDescription,
      description: t.funDive.description,
      detailedDescription: t.funDive.detailedDescription,
      flipButtonText: t.funDive.flipButtonText,
      slug: 'fun-dive'
    },
    {
      id: 5,
      title: t.rescueDiver.title,
      image: `${baseUrl}images-courses/rescue diver.jpeg`,
      shortDescription: t.rescueDiver.shortDescription,
      description: t.rescueDiver.description,
      detailedDescription: t.rescueDiver.detailedDescription,
      flipButtonText: t.rescueDiver.flipButtonText,
      slug: 'rescue'
    },
    {
      id: 6,
      title: t.refresherCourse.title,
      image: `${baseUrl}images-courses/reef-cave-diver.jpg`,
      shortDescription: t.refresherCourse.shortDescription,
      description: t.refresherCourse.description,
      detailedDescription: t.refresherCourse.detailedDescription,
      flipButtonText: t.refresherCourse.flipButtonText,
      slug: 'refresher'
    }
  ];

  const toggleFlip = (id) => {
    setFlippedCards(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleMoreInfo = (e, slug) => {
    e.stopPropagation();
    navigate(`/course/${slug}`);
  };

  return (
    <section className="courses section" id="courses" aria-labelledby="courses-title">
      <div className="container">
        <div className="courses-header">
          <h2 className="section-title" id="courses-title">
            {t.title}
          </h2>
          <p className="courses-subtitle">{t.subtitle}</p>
        </div>

        <div className="courses-grid">
          {courses.map((course) => (
            <div 
              key={course.id} 
              className={`course-card-container ${flippedCards[course.id] ? 'flipped' : ''}`}
              onClick={() => toggleFlip(course.id)}
            >
              <div className="course-card-inner">
                {/* Front of card */}
                <div className="course-card-front">
                  <div className={`course-image ${course.slug === 'rescue' ? 'rescue-course' : ''}`}>
                    <img src={course.image} alt={course.title} />
                  </div>
                  <div className="course-content">
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-brief">{course.shortDescription}</p>
                    <button className="flip-hint-btn">
                      {course.flipButtonText}
                    </button>
                  </div>
                </div>

                {/* Back of card */}
                <div className="course-card-back">
                  <div className="course-back-content">
                    <h3 className="course-title">{course.title}</h3>
                    <p className="course-brief">{course.description}</p>
                    <button 
                      className="course-info-btn"
                      onClick={(e) => handleMoreInfo(e, course.slug)}
                    >
                      <span>{language === 'en' ? 'More Information' : 'Más Información'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {t.environment && (
          <div className="environment-module" id="environment">
            <h3 className="environment-title">{t.environment.title}</h3>
            <p className="environment-description">{t.environment.description}</p>
            {t.environment.bullets && (
              <ul className="environment-list">
                {t.environment.bullets.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            )}
            <div className="environment-actions">
              <button
                type="button"
                className="environment-more-info"
                onClick={() => navigate('/course/environment')}
              >
                {t.environment.moreInfo}
              </button>
              <a
                href={`https://wa.me/5219842772929?text=${encodeURIComponent(
                  language === 'en'
                    ? 'Hi! I would like more information about your ocean conservation and lionfish control dives.'
                    : '¡Hola! Me gustaría recibir más información sobre los buceos de conservación marina y cacería responsable de pez león.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="environment-cta"
              >
                {t.environment.cta}
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Courses;

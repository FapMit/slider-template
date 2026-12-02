import { useState } from 'react';
import './App.css';

const slides = [
  {
    id: 1,
    category: 'Development',
    title: 'React Development',
    description: 'Building modern and responsive web applications using React, JavaScript and TypeScript.',
  },
  {
    id: 2,
    category: 'Development',
    title: 'Frontend Development',
    description: 'Creating interactive interfaces with modern frontend technologies and thoughtful architecture.',
  },
  {
    id: 3,
    category: 'Development',
    title: 'SCSS Only Slider',
    description: 'This tutorial will teach you how to create a responsive slider with smooth transitions and CSS animations.',
  },
  {
    id: 4,
    category: 'Design',
    title: 'UI / UX Design',
    description: 'Designing convenient, beautiful and intuitive interfaces for digital products.',
  },
  {
    id: 5,
    category: 'Technology',
    title: 'Modern Technologies',
    description: 'Exploring new technologies, tools and approaches to frontend development.',
  },
];

function App() {
  const [activeSlide, setActiveSlide] = useState(0);

  const getSlidePosition = (index) => {
    if (index === activeSlide) return 'active';
    if (index === activeSlide - 1) return 'prev';
    if (index === activeSlide + 1) return 'next';
    return 'hidden';
  };

  const handleNextSlide = () => {
    setActiveSlide((current) =>
      Math.min(current + 1, slides.length - 1)
    );
  };

  const handlePrevSlide = () => {
    setActiveSlide((current) =>
      Math.max(current - 1, 0)
    );
  };

  return (

      <div className="slider__holder">
        {slides.map((slide, index) => {
          const position = getSlidePosition(index);

          const progress = ((activeSlide + 1) / slides.length) * 100;

          return (
            <article
              key={slide.id}
              className={`slider__item slider__item--${position} card`}
              aria-hidden={position === 'hidden'}
            >
              <div className="slider__item-content">
                {/* <p className="heading-3 heading-3--light">
                  {slide.category}
                </p>

                <p className="heading-3">
                  {slide.title}
                </p>

                <p className="slider__item-text serif">
                  {slide.description}
                </p> */}

                <button
                  className="slider__button heading-3"
                  type="button"
                  onClick={handleNextSlide}
                  tabIndex={position === 'hidden' ? -1 : 0}
                >
                  Следующий слайд
                  <span className="slider__button-arrow">→</span>
                </button>
              </div>
              <button
                className="slider__back-button"
                type="button"
                onClick={handlePrevSlide}
                aria-label="Предыдущий слайд"
              >
                ←
              </button>
              <div
                className="slider__progress"
                style={{
                  background: `conic-gradient(
                    #fff 0% ${progress}%,
                    #666 ${progress}% 100%
                  )`,
                }}
              />
            </article>
          );
        })}
      </div>
  );
}

export default App;
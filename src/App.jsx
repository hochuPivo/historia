import { useEffect, useRef, useState } from 'react';

const SITE_NAME = 'HISTORIA';
const SITE_SUBTITLE = 'Бутик-отель в центре города';
const PHONE = '+7 (000) 000-00-00';
const ADDRESS = 'г. Москва, ул. *****, д. ***';
const EMAIL = 'example@email.ru';

function StarIcon() {
  return (
    <svg className="stars__icon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 1.67L12.57 6.88L18.33 7.72L14.16 11.78L15.15 17.51L10 14.8L4.85 17.51L5.84 11.78L1.67 7.72L7.43 6.88L10 1.67Z" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const burgerRef = useRef(null);
  const mapRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuOpen &&
        navRef.current &&
        burgerRef.current &&
        !navRef.current.contains(event.target) &&
        !burgerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [menuOpen]);

  useEffect(() => {
    const container = mapRef.current;
    if (!container || container.querySelector('script')) return;
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.charset = 'utf-8';
    script.async = true;
    script.src =
      'https://api-maps.yandex.ru/services/constructor/1.0/js/?um=constructor%3A5bfff9d44780c8065de5570dff238a8b954d34a7cd5e12fb9b694b41aaa70a53&width=100%25&height=100%25&lang=ru_RU&scroll=true';
    container.appendChild(script);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="header">
        <div className="container header__container">
          <button
            ref={burgerRef}
            className={`header__burger ${menuOpen ? 'header__burger--active' : ''}`}
            id="burgerBtn"
            aria-label="Открыть меню"
            aria-expanded={menuOpen ? 'true' : 'false'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="header__burger-line"></span>
            <span className="header__burger-line"></span>
            <span className="header__burger-line"></span>
          </button>
          <nav
            ref={navRef}
            className={`header__nav ${menuOpen ? 'header__nav--active' : ''}`}
            id="mainNav"
            aria-label="Главная навигация"
          >
            <ul className="header__menu">
              <li className="header__item">
                <a href="#home" className="header__link" onClick={closeMenu}>
                  Главная
                </a>
              </li>
              <li className="header__item">
                <a href="#about" className="header__link" onClick={closeMenu}>
                  О нас
                </a>
              </li>
              <li className="header__item">
                <a href="#rooms" className="header__link" onClick={closeMenu}>
                  Номера
                </a>
              </li>
              <li className="header__item">
                <a href="#contacts" className="header__link" onClick={closeMenu}>
                  Контакты
                </a>
              </li>
            </ul>
            <span className="header__phone header__phone--menu">{PHONE}</span>
          </nav>
          <div className="header__actions">
            <span className="header__phone">{PHONE}</span>
            <a href="#rooms" className="btn btn--outline">
              Забронировать номер
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero__container">
            <div className="hero__body">
              <div className="hero__content">
                <div className="hero__top">
                  <div className="stars" aria-label="5 звезд">
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                    <StarIcon />
                  </div>
                  <div className="hero__title-group">
                    <h1 className="hero__title" data-text={SITE_NAME}>
                      {SITE_NAME}
                    </h1>
                    <p className="hero__subtitle">{SITE_SUBTITLE}</p>
                  </div>
                </div>
                <div className="hero__bottom">
                  <p className="hero__desc">
                    Место, в котором хочется остаться. Современный отель с безупречным сервисом,
                    спа-центром и рестораном, где всё продумано для вашего комфорта. Утончённость,
                    покой и характер, который не подделать.
                  </p>
                  <a href="#rooms" className="btn btn--solid btn--hero hero__btn">
                    Забронировать номер
                  </a>
                </div>
              </div>
              <div className="hero__gallery">
                <div className="hero__gallery-item media-box">
                  <img
                    src="./images/hero-1.jpg"
                    alt={`${SITE_NAME} 1`}
                    className="hero__gallery-image"
                  />
                </div>
                <div className="hero__gallery-item media-box">
                  <img
                    src="./images/hero-2.jpg"
                    alt={`${SITE_NAME} 2`}
                    className="hero__gallery-image"
                  />
                </div>
                <div className="hero__gallery-item media-box">
                  <img
                    src="./images/hero-3.jpg"
                    alt={`${SITE_NAME} 3`}
                    className="hero__gallery-image"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="container">
            <div className="about__header">
              <span className="about__label">О {SITE_NAME}</span>
              <div className="about__main">
                <h2 className="about__title">МЕСТО, В КОТОРОМ ХОЧЕТСЯ ОСТАТЬСЯ</h2>
                <div className="about__columns">
                  <p className="about__text">
                    HISTORIA начинается с простой идеи: отель должен дарить не просто ночлег, а
                    ощущение, что вам рады. Современные номера, ресторан и спа-центр, чтобы вам не
                    нужно было ни о чём думать. Всё остальное мы берём на себя.
                  </p>
                  <p className="about__text">
                    Здесь ценят тишину и внимание к деталям. Мягкий свет, натуральные материалы,
                    продуманное пространство и сервис, который появляется ровно тогда, когда нужен,
                    и не мешает, когда не нужен.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="about__banner media-box">
            <img
              src="./images/about-banner.jpg"
              alt={`Атмосфера отеля ${SITE_NAME}`}
              className="about__image"
            />
          </div>
        </section>

        <section className="rooms" id="rooms">
          <div className="container rooms__container">
            <div className="rooms__header">
              <h2 className="rooms__title">НОМЕРА {SITE_NAME}</h2>
              <a href="#contacts" className="btn btn--outline btn--all-rooms rooms__btn">
                Все номера
              </a>
            </div>
            <div className="rooms__grid">
              <article className="room-card">
                <div className="room-card__img-box media-box">
                  <img
                    src="./images/room-junior-suite.jpg"
                    alt="Номер Junior Suite"
                    className="room-card__image room-card__image--flipped"
                  />
                </div>
                <div className="room-card__info">
                  <div className="room-card__meta">
                    <span className="room-card__specs">32 м² | до 3 гостей</span>
                    <h3 className="room-card__name">Junior Suite</h3>
                  </div>
                  <a href="#contacts" className="btn btn--solid btn--room room-card__btn">
                    Подробнее
                  </a>
                </div>
              </article>
              <article className="room-card">
                <div className="room-card__img-box media-box">
                  <img
                    src="./images/room-classic-suite.jpg"
                    alt="Номер Classic Suite"
                    className="room-card__image"
                  />
                </div>
                <div className="room-card__info">
                  <div className="room-card__meta">
                    <span className="room-card__specs">47 м² | до 3 гостей</span>
                    <h3 className="room-card__name">Classic Suite</h3>
                  </div>
                  <a href="#contacts" className="btn btn--solid btn--room room-card__btn">
                    Подробнее
                  </a>
                </div>
              </article>
              <article className="room-card">
                <div className="room-card__img-box media-box">
                  <img
                    src="./images/room-presidential-suite.jpg"
                    alt="Номер Presidential Suite"
                    className="room-card__image"
                  />
                </div>
                <div className="room-card__info">
                  <div className="room-card__meta">
                    <span className="room-card__specs">70 м² | до 3 гостей</span>
                    <h3 className="room-card__name">Presidential Suite</h3>
                  </div>
                  <a href="#contacts" className="btn btn--solid btn--room room-card__btn">
                    Подробнее
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contacts" id="contacts">
          <div className="container contacts__container">
            <div className="contacts__header">
              <h2 className="contacts__title">КОНТАКТЫ</h2>
            </div>
            <div className="contacts__body">
              <div className="contacts__map" id="contactsMap" ref={mapRef}></div>
              <div className="contacts__card">
                <div className="contacts__card-logo">{SITE_NAME}</div>
                <div className="contacts__details">
                  <div className="contacts__item">
                    <span className="contacts__label">Адрес</span>
                    <span className="contacts__value">{ADDRESS}</span>
                  </div>
                  <div className="contacts__item">
                    <span className="contacts__label">Круглосуточный телефон</span>
                    <span className="contacts__value">{PHONE}</span>
                  </div>
                  <div className="contacts__item">
                    <span className="contacts__label">Электронная почта</span>
                    <span className="contacts__value">{EMAIL}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__container">
          <hr className="footer__divider" />
          <div className="footer__bottom">
            <div className="footer__brand">
              <a href="#home" className="footer__logo">
                {SITE_NAME}
              </a>
              <span className="footer__copy">
                © {new Date().getFullYear()} {SITE_NAME}. Все права защищены.
              </span>
            </div>
            <ul className="footer__menu">
              <li className="footer__item">
                <a href="#home" className="footer__link">
                  Главная
                </a>
              </li>
              <li className="footer__item">
                <a href="#about" className="footer__link">
                  О нас
                </a>
              </li>
              <li className="footer__item">
                <a href="#rooms" className="footer__link">
                  Номера
                </a>
              </li>
              <li className="footer__item">
                <a href="#contacts" className="footer__link">
                  Контакты
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

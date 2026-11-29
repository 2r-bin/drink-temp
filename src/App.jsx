import React, { useEffect, useState } from 'react';
import './style.css';

import freshGreenImage from './fresh-green.jpg';
import blueRedImage from './blue-red.jpg';
import rubyImage from './ruby.jpg';
import redFizzImage from './red-fizz.jpg';

const drinks = [
  {
    id: 'fresh-green',
    number: '01',
    name: 'Fresh Green',
    category: 'FRESH · HERBAL · CITRUS',
    image: freshGreenImage,
    description: {
      en: 'A fresh composition of green apple, spinach and ginger, with bright acidity, citrus aroma and a naturally textured body.',
      fa: 'ترکیبی تازه از سیب سبز، اسفناج و زنجبیل؛ با تعادل طعمی روشن، عطر مرکباتی و بافتی طبیعی.'
    },
    story: { en: '', fa: '' },
    profile: [],
    architecture: '',
    ingredients: [],
    preparation: '',
    sensory: '',
    presentation: '',
    gallery: []
  },
  {
    id: 'blue-red',
    number: '02',
    name: 'Blue Red',
    category: 'FRUITY · LAYERED · CREAMY',
    image: blueRedImage,
    description: {
      en: 'A layered composition of red-fruit notes and coconut, with a distinctive color contrast.',
      fa: 'ترکیبی لایه‌ای با طعم میوه‌های قرمز و نارگیل، همراه با رنگ و ظاهر متفاوت.'
    },
    story: { en: '', fa: '' },
    profile: [],
    architecture: '',
    ingredients: [],
    preparation: '',
    sensory: '',
    presentation: '',
    gallery: []
  },
  {
    id: 'ruby',
    number: '03',
    name: 'Ruby',
    category: 'FRUITY · FRESH',
    image: rubyImage,
    description: { en: '', fa: '' },
    story: { en: '', fa: '' },
    profile: [],
    architecture: '',
    ingredients: [],
    preparation: '',
    sensory: '',
    presentation: '',
    gallery: []
  },
  {
    id: 'red-fizz',
    number: '04',
    name: 'Red Fizz',
    category: 'FRUITY · SPARKLING',
    image: redFizzImage,
    description: { en: '', fa: '' },
    story: { en: '', fa: '' },
    profile: [],
    architecture: '',
    ingredients: [],
    preparation: '',
    sensory: '',
    presentation: '',
    gallery: []
  }
];

const content = {
  en: {
    chooseLanguage: 'Choose your language',
    english: 'English',
    persian: 'فارسی',
    collection: 'The Collection',
    coldBar: 'Cold Bar',
    about: 'About',
    heroTitle: 'Cold Bar Lab',
    heroSubtitle: 'A personal archive of liquid experiments.',
    aboutTitle: 'About the Lab',
    aboutText: 'Cold Bar Lab is a personal space for exploring flavor, texture, ingredients and the ideas behind cold drinks. Each creation is an opportunity to experiment, observe and discover.',
    worldTitle: 'The World of Cold Bar',
    worldText: 'A growing collection of thoughts, techniques and discoveries about the craft of cold drinks.',
    archiveTitle: 'The Drink Archive',
    archiveSubtitle: 'A collection of ideas, experiments and flavors.',
    explore: 'Explore drink',
    back: 'Back to collection',
    story: 'The Story',
    profile: 'Drink Profile',
    architecture: 'Flavor Architecture',
    ingredients: 'Ingredients',
    preparation: 'Preparation',
    sensory: 'Sensory Notes',
    presentation: 'Presentation',
    notesTitle: 'The World of Cold Bar',
    notesIntro: 'Thoughts, observations and explorations from the world of cold drinks.',
    readMore: 'Read more',
    close: 'Close',
    footerText: 'A personal archive of liquid experiments.',
    instagram: 'Instagram',
    telegram: 'Telegram',
    email: 'Email',
    home: 'Home',
    noNotes: 'New notes will be added here.'
  },
  fa: {
    chooseLanguage: 'زبان خود را انتخاب کنید',
    english: 'English',
    persian: 'فارسی',
    collection: 'مجموعه نوشیدنی‌ها',
    coldBar: 'دنیای کلدبار',
    about: 'درباره',
    heroTitle: 'Cold Bar Lab',
    heroSubtitle: 'آرشیوی شخصی از تجربه‌های نوشیدنی.',
    aboutTitle: 'درباره آزمایشگاه',
    aboutText: 'Cold Bar Lab فضایی شخصی برای کشف طعم، بافت، مواد اولیه و ایده‌های پشت نوشیدنی‌های سرد است. هر ترکیب فرصتی برای تجربه کردن، مشاهده و کشف چیزهای تازه است.',
    worldTitle: 'دنیای کلدبار',
    worldText: 'مجموعه‌ای در حال رشد از یادداشت‌ها، تکنیک‌ها و کشف‌های مربوط به دنیای نوشیدنی‌های سرد.',
    archiveTitle: 'آرشیو نوشیدنی‌ها',
    archiveSubtitle: 'مجموعه‌ای از ایده‌ها، تجربه‌ها و طعم‌ها.',
    explore: 'مشاهده نوشیدنی',
    back: 'بازگشت به مجموعه',
    story: 'داستان نوشیدنی',
    profile: 'شناسنامه طعمی',
    architecture: 'معماری طعم',
    ingredients: 'مواد اولیه',
    preparation: 'روش تهیه',
    sensory: 'ویژگی‌های حسی',
    presentation: 'نحوه سرو',
    notesTitle: 'دنیای کلدبار',
    notesIntro: 'یادداشت‌ها، مشاهده‌ها و جست‌وجوهایی از دنیای نوشیدنی‌های سرد.',
    readMore: 'ادامه مطلب',
    close: 'بستن',
    footerText: 'آرشیوی شخصی از تجربه‌های نوشیدنی.',
    instagram: 'اینستاگرام',
    telegram: 'تلگرام',
    email: 'ایمیل',
    home: 'خانه',
    noNotes: 'یادداشت‌های جدید در این بخش قرار خواهند گرفت.'
  }
};

// یادداشت‌ها را بعداً می‌توانی به این آرایه اضافه کنی.
const notes = [];

function getInitialLanguage() {
  try {
    return localStorage.getItem('coldbar-language');
  } catch (error) {
    return null;
  }
}

function App() {
  const [language, setLanguage] = useState(getInitialLanguage());
  const [page, setPage] = useState('home');
  const [selectedDrink, setSelectedDrink] = useState(null);
  const [openNote, setOpenNote] = useState(null);

  const t = content[language || 'en'];
  const isPersian = language === 'fa';

  useEffect(() => {
    if (!language) return;

    document.documentElement.lang = language;
    document.documentElement.dir = isPersian ? 'rtl' : 'ltr';

    try {
      localStorage.setItem('coldbar-language', language);
    } catch (error) {
      // The site still works if local storage is unavailable.
    }
  }, [language, isPersian]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page, selectedDrink]);

  function changeLanguage(nextLanguage) {
    setLanguage(nextLanguage);
  }

  function goHome() {
    setPage('home');
    setSelectedDrink(null);
    setOpenNote(null);
  }

  function openDrink(drink) {
    setSelectedDrink(drink);
    setPage('drink');
  }

  function openWorld() {
    setSelectedDrink(null);
    setPage('world');
  }

  function openHomeSection(section) {
    setPage('home');
    setSelectedDrink(null);

    setTimeout(() => {
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }

  if (!language) {
    return (
      <div className="language-screen">
        <div className="language-panel">
          <div className="language-mark">CBL</div>
          <p className="eyebrow">COLD BAR LAB</p>
          <h1>{content.en.chooseLanguage}</h1>

          <div className="language-options">
            <button onClick={() => changeLanguage('en')}>
              English
            </button>
            <button onClick={() => changeLanguage('fa')}>
              فارسی
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={isPersian ? 'site persian-site' : 'site english-site'}>

      <header className="site-header">
        <button className="brand" onClick={goHome}>
          <span className="brand-symbol">CBL</span>
          <span className="brand-name">Cold Bar Lab</span>
        </button>

        <nav className="main-nav">
          <button onClick={() => openHomeSection('collection')}>
            {t.collection}
          </button>
          <button onClick={openWorld}>
            {t.coldBar}
          </button>
          <button onClick={() => openHomeSection('about')}>
            {t.about}
          </button>
        </nav>

        <button
          className="language-switch"
          onClick={() => changeLanguage(isPersian ? 'en' : 'fa')}
          aria-label="Change language"
        >
          {isPersian ? 'EN' : 'FA'}
        </button>
      </header>

      {page === 'home' && (
        <main>
          <section className="hero" id="home">
            <div className="hero-content">
              <p className="eyebrow">A SPACE FOR DISCOVERY</p>
              <h1>{t.heroTitle}</h1>
              <p>{t.heroSubtitle}</p>
              <button
                className="primary-button"
                onClick={() => openHomeSection('collection')}
              >
                {t.collection}
              </button>
            </div>
          </section>

          <section className="about-section section-wrap" id="about">
            <div className="section-heading">
              <p className="eyebrow">01 / THE LAB</p>
              <h2>{t.aboutTitle}</h2>
            </div>

            <div className="about-content">
              <p>{t.aboutText}</p>
              <div className="about-world">
                <h3>{t.worldTitle}</h3>
                <p>{t.worldText}</p>
                <button className="text-button" onClick={openWorld}>
                  {t.readMore} →
                </button>
              </div>
            </div>
          </section>

          <section className="collection-section section-wrap" id="collection">
            <div className="section-heading">
              <p className="eyebrow">02 / THE ARCHIVE</p>
              <h2>{t.archiveTitle}</h2>
              <p>{t.archiveSubtitle}</p>
            </div>

            <div className="drink-list">
              {drinks.map((drink) => (
                <article className="drink-card" key={drink.id}>
                  <button
                    className="drink-image-button"
                    onClick={() => openDrink(drink)}
                    aria-label={drink.name}
                  >
                    <img src={drink.image} alt={drink.name} />
                  </button>

                  <div className="drink-card-content">
                    <span className="drink-number">{drink.number}</span>
                    <p className="drink-category">{drink.category}</p>
                    <h3>{drink.name}</h3>
                    <p className="drink-description">
                      {drink.description[language] ||
                        (isPersian
                          ? 'جزئیات این نوشیدنی به‌زودی تکمیل می‌شود.'
                          : 'Details of this drink will be added soon.')}
                    </p>
                    <button
                      className="text-button"
                      onClick={() => openDrink(drink)}
                    >
                      {t.explore} →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      )}

      {page === 'drink' && selectedDrink && (
        <main className="detail-page section-wrap">
          <button className="back-button" onClick={goHome}>
            ← {t.back}
          </button>

          <section className="drink-detail-hero">
            <div className="detail-image">
              <img
                src={selectedDrink.image}
                alt={selectedDrink.name}
              />
            </div>

            <div className="detail-intro">
              <p className="eyebrow">
                {selectedDrink.number} / {selectedDrink.category}
              </p>
              <h1>{selectedDrink.name}</h1>
              <p>
                {selectedDrink.description[language] ||
                  (isPersian
                    ? 'توضیحات این نوشیدنی بعداً اضافه خواهد شد.'
                    : 'Description will be added later.')}
              </p>
            </div>
          </section>

          <div className="detail-sections">
            <DetailSection title={t.story} content={selectedDrink.story[language]} language={language} />
            <DetailSection title={t.profile} content={selectedDrink.profile} language={language} />
            <DetailSection title={t.architecture} content={selectedDrink.architecture} language={language} />
            <DetailSection title={t.ingredients} content={selectedDrink.ingredients} language={language} />
            <DetailSection title={t.preparation} content={selectedDrink.preparation} language={language} />
            <DetailSection title={t.sensory} content={selectedDrink.sensory} language={language} />
            <DetailSection title={t.presentation} content={selectedDrink.presentation} language={language} />
          </div>

          {selectedDrink.gallery.length > 0 && (
            <div className="detail-gallery">
              {selectedDrink.gallery.slice(0, 2).map((image, index) => (
                <img key={index} src={image} alt={selectedDrink.name} />
              ))}
            </div>
          )}
        </main>
      )}

      {page === 'world' && (
        <main className="world-page section-wrap">
          <button className="back-button" onClick={goHome}>
            ← {t.home}
          </button>

          <div className="section-heading world-heading">
            <p className="eyebrow">03 / NOTES & DISCOVERIES</p>
            <h1>{t.notesTitle}</h1>
            <p>{t.notesIntro}</p>
          </div>

          {notes.length === 0 ? (
            <p className="empty-notes">{t.noNotes}</p>
          ) : (
            <div className="notes-list">
              {notes.map((note) => (
                <article className="note-item" key={note.id}>
                  <button
                    className="note-toggle"
                    onClick={() => setOpenNote(openNote === note.id ? null : note.id)}
                  >
                    <span>
                      <small>{note.category}</small>
                      <strong>{note.title[language]}</strong>
                      <span>{note.preview[language]}</span>
                    </span>
                    <span>{openNote === note.id ? '−' : '+'}</span>
                  </button>

                  {openNote === note.id && (
                    <div className="note-body">
                      {note.body[language]}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </main>
      )}

      <footer className="site-footer">
        <div>
          <h3>Cold Bar Lab</h3>
          <p>{t.footerText}</p>
        </div>

        <div className="footer-links">
          <a href="#" onClick={(event) => event.preventDefault()}>{t.instagram}</a>
          <a href="#" onClick={(event) => event.preventDefault()}>{t.telegram}</a>
          <a href="#" onClick={(event) => event.preventDefault()}>{t.email}</a>
        </div>
      </footer>
    </div>
  );
}

function DetailSection({ title, content, language }) {
  const isPersian = language === 'fa';

  let hasContent = false;

  if (Array.isArray(content)) {
    hasContent = content.length > 0;
  } else {
    hasContent = Boolean(content && content.trim());
  }

  return (
    <section className="detail-section">
      <h2>{title}</h2>

      {!hasContent ? (
        <p className="placeholder-text">
          {isPersian
            ? 'این بخش بعداً تکمیل خواهد شد.'
            : 'This section will be completed later.'}
        </p>
      ) : (
        Array.isArray(content) ? (
          <ul>
            {content.map((item, index) => (
              <li key={index}>{item[language] || item}</li>
            ))}
          </ul>
        ) : (
          <p>{content}</p>
        )
      )}
    </section>
  );
}

export default App;
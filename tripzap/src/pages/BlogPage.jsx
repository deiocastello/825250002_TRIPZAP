import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import News from '../components/home/News.jsx';
import { posts } from '../data/pages.js';

// urutan kartu mengikuti referensi, sisanya mengikuti urutan data
const first = ['top-gorgeous-yachts', 'bahamas-charter-tax', 'superyacht-charter-fleet'];
const ordered = [
  ...first.map((s) => posts.find((p) => p.slug === s)).filter(Boolean),
  ...posts.filter((p) => !first.includes(p.slug)),
];

// jumlah kartu yang terlihat sekaligus: 3 (desktop), 2 (tablet), 1 (ponsel)
function useVisibleCount() {
  const get = () => (window.innerWidth >= 992 ? 3 : window.innerWidth >= 576 ? 2 : 1);
  const [count, setCount] = useState(get);
  useEffect(() => {
    const onResize = () => setCount(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
}

// Blog -> Blog Grid: slider kartu (3 terlihat, bergeser ke samping otomatis) + "Blogs & News"
export default function BlogPage() {
  const visible = useVisibleCount();
  const maxIndex = Math.max(0, ordered.length - visible); // posisi geser terjauh
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // kalau layar berubah, jangan sampai melewati batas
  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [index, maxIndex]);

  // geser otomatis tiap 3,5 detik, berhenti saat kursor di atas slider
  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const timer = setInterval(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), 3500);
    return () => clearInterval(timer);
  }, [paused, maxIndex]);

  return (
    <>
      <PageHeader title="Our Blog" crumbs={[{ label: 'Our Blog' }]} />

      <section className="section blog-sec">
        <div className="container">
          <Reveal>
            <div
              className="bs-wrap"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="bs-viewport">
                <div className="bs-track" style={{ transform: `translateX(-${index * (100 / visible)}%)` }}>
                  {ordered.map((p) => (
                    <div className="bs-slide" key={p.slug} style={{ flexBasis: `${100 / visible}%` }}>
                      <article className="bg-card">
                        <div className="bg-img" style={{ backgroundImage: `url(/img/${p.img})` }} />
                        <div className="bg-body">
                          <span className="bg-author"><i className="fa-regular fa-user" /> {p.author}</span>
                          <h5>{p.title}</h5>
                          <a href="#" className="bg-more" onClick={(e) => e.preventDefault()}>
                            Read More <i className="fa-solid fa-arrow-right-long" />
                          </a>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bs-dots">
                {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={i === index ? 'active' : ''}
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <News />
    </>
  );
}

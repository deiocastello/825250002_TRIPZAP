import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import { yachts, SPECS } from '../data/pages.js';

const anims = ['fadeInLeft', 'fadeInUp', 'fadeInRight'];

export default function YachtsPage() {
  return (
    <>
      <PageHeader title="Our Yachts" crumbs={[{ label: 'Our Yachts' }]} />

      <section className="py-6 yachts-sec">
        <div className="container">
          <div className="yl-panel">
            <div className="row g-3">
              {yachts.map((y, i) => (
                <Reveal key={y.id} anim={anims[i % 3]} className="col-md-6 col-lg-4">
                  <div className="yl-card">
                    <span className="pic" style={{ backgroundImage: `url(/img/${y.img})` }}>
                      <img className="yl-star" src="/img/ster-icon.png" alt="" width="14" height="14" />
                    </span>
                    <span className="box">
                      <span className="meta">
                        <span className="loc">{y.loc}</span>
                        <span className="rate">4.5/5</span>
                      </span>
                      <b className="name">{y.name}</b>
                      <span className="specs">{SPECS}</span>
                      <span className="yl-price">${y.price} / week</span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

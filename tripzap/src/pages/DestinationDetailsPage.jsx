import PageHeader from '../components/PageHeader.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionTitle from '../components/SectionTitle.jsx';
import { listing, SPECS } from '../data/pages.js';

const anims = ['fadeInLeft', 'fadeInRight'];

export default function DestinationDetailsPage() {
  return (
    <>
      <PageHeader title="Destinations Details" crumbs={[{ label: 'Destinations Details' }]} />

      <section className="section bg-blue-soft">
        <div className="container">
          <Reveal>
            <SectionTitle script="Book Today" title="Yacht & Boats For All Seasons" />
          </Reveal>

          <div className="row gy-4">
            {listing.map((item, i) => (
              <Reveal key={item.name} anim={anims[i % 2]} delay={Math.floor(i / 2) * 120} className="col-lg-6">
                <div className="ls-card">
                  <div className="ls-img" style={{ backgroundImage: `url(/img/${item.img})` }} />
                  <div className="ls-body">
                    <div className="ls-top">
                      <span className="loc">{item.loc}</span>
                      <span className="rate">
                        <img src="/img/ster-icon.png" alt="" width="14" height="14" /> 4.5/5
                      </span>
                    </div>
                    <h5>{item.name}</h5>
                    <p>{SPECS}</p>
                    <strong className="ls-price">${item.price} / week</strong>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

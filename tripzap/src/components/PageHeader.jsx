import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';

export default function PageHeader({ title, crumbs = [] }) {
  return (
    <section className="page-header text-white text-center">
      <div className="container position-relative">
        <Reveal as="h1" anim="fadeInDown" className="serif">{title}</Reveal>
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center mb-0">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            {crumbs.map((c, i) => (
              c.to
                ? <li className="breadcrumb-item" key={i}><Link to={c.to}>{c.label}</Link></li>
                : <li className="breadcrumb-item active" aria-current="page" key={i}>{c.label}</li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

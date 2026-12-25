import { useState } from 'react';
import SectionHead from './SectionHead.jsx';
import ProductPreview from './ProductPreview.jsx';
import ContactModal from './ContactModal.jsx';
import useReveal from '../hooks/useReveal.js';
import { products } from '../data/content.js';

function ProductAction({ product, onContact }) {
  const { label, href } = product.action;
  const className = `btn ${product.featured ? 'btn-primary' : 'btn-ghost'}`;
  const arrow = <span className="arr" aria-hidden="true">→</span>;

  return href ? (
    <a className={className} href={href}>{label} {arrow}</a>
  ) : (
    <button
      className={className}
      type="button"
      aria-label={`${label}: ${product.name}`}
      onClick={() => onContact(product)}
    >
      {label} {arrow}
    </button>
  );
}

function ProductTop({ name, kind, badge, soon }) {
  return (
    <div className="product-top">
      <div className="product-name">{name}<small>{kind}</small></div>
      <span className={`product-badge${soon ? ' soon' : ''}`}>{badge}</span>
    </div>
  );
}

function FeaturedProduct({ product, onContact }) {
  return (
    <article className="product featured" id={product.id} data-reveal>
      <div>
        <ProductTop {...product} />
        <h3>{product.title}</h3>
        <p className="product-audience">{product.audience}</p>
        <p className="product-text">{product.text}</p>
        <dl className="product-features">
          {product.features.map(([name, detail]) => (
            <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
        <div className="product-cta">
          <ProductAction product={product} onContact={onContact} />
          <p>{product.note}</p>
        </div>
      </div>
      <ProductPreview id={product.id} />
    </article>
  );
}

function ProductCard({ product, onContact }) {
  return (
    <article className="product" id={product.id} data-reveal>
      <ProductTop {...product} />
      <h3>{product.title}</h3>
      <p className="product-text">{product.text}</p>
      <ul className="product-list">
        {product.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <ProductAction product={product} onContact={onContact} />
    </article>
  );
}

export default function Products() {
  const [contactProduct, setContactProduct] = useState(null);
  const listRef = useReveal();

  return (
    <section className="block" id="products" aria-labelledby="products-title">
      <div className="wrap">
        <SectionHead eyebrow="Our products" title="We build our own products, too." id="products-title">
          Software we design, run and improve ourselves, for shops, restaurants, field teams and families.
        </SectionHead>
        <div className="products" ref={listRef}>
          {products.map((p) => {
            const Card = p.featured ? FeaturedProduct : ProductCard;
            return <Card key={p.id} product={p} onContact={setContactProduct} />;
          })}
        </div>
      </div>
      {contactProduct && (
        <ContactModal
          product={contactProduct.name}
          form={contactProduct.action.form}
          onClose={() => setContactProduct(null)}
        />
      )}
    </section>
  );
}

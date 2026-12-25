// Small illustrative phone screens for the featured products.
const icons = {
  bag: 'M5 8h14l-1 12H6L5 8Zm4 0a3 3 0 0 1 6 0',
  shirt: 'm8 4-5 3 2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0Z',
  cup: 'M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Zm11 1h1a2.500 2.500 0 0 1 0 5h-1M9 3v3M12 3v3',
  bowl: 'M3 11h18a9 9 0 0 1-18 0Zm5 9h8M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4',
  cake: 'M4 20h16v-8H4v8Zm0-4h16M8 12V8M12 12V8M16 12V8',
};

const Icon = ({ name }) => <svg viewBox="0 0 24 24"><path d={icons[name]} /></svg>;

function StorePreview() {
  return (
    <div className="pv" aria-hidden="true">
      <div className="pv-head">Your Shop <span>العربية</span></div>
      <div className="pv-pills"><span>All</span><span>New in</span><span>Offers</span></div>
      <div className="pv-grid">
        <div className="pv-item"><Icon name="shirt" /><b>Linen shirt</b><em>$24</em></div>
        <div className="pv-item"><Icon name="bag" /><b>Tote bag</b><em>$15</em></div>
      </div>
      <div className="pv-bar"><span>Cash on delivery</span><span>$39</span></div>
    </div>
  );
}

function MenuPreview() {
  return (
    <div className="pv" aria-hidden="true">
      <div className="pv-head">Your Café <span>العربية</span></div>
      <div className="pv-pills"><span>Popular</span><span>Drinks</span><span>Sweets</span></div>
      <div className="pv-row"><Icon name="bowl" /><div><b>Lentil soup</b><em>Vegan</em></div><span>$5</span></div>
      <div className="pv-row"><Icon name="cup" /><div><b>Cappuccino</b><em>Contains milk</em></div><span>$3</span></div>
      <div className="pv-row out"><Icon name="cake" /><div><b>Orange cake</b><em>Sold out</em></div><span>$4</span></div>
    </div>
  );
}

const previews = { frontstore: StorePreview, qrmenu: MenuPreview };

export default function ProductPreview({ id }) {
  const Preview = previews[id];
  return <Preview />;
}

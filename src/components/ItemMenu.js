import * as React from 'react';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CartPanel } from './CartCard';
import { CategoryFilterList } from './CategoryFilterList';
import MainMenuCard from './MainMenuCard';
import { useApp } from '../context/AppContext';

export default function ItemMenu() {
  const { menuList, menuLoading, cart } = useApp();
  const [params, setParams] = useSearchParams();
  const active = params.get('category') || 'All';

  const categories = useMemo(
    () => [...new Set(menuList.map((m) => m.type).filter(Boolean))],
    [menuList]
  );

  const counts = useMemo(() => {
    const c = { All: menuList.length };
    menuList.forEach((m) => {
      c[m.type] = (c[m.type] || 0) + 1;
    });
    return c;
  }, [menuList]);

  // "All" shows every category as its own section; otherwise a single section.
  const sections = useMemo(() => {
    const list = active === 'All' ? categories : categories.filter((c) => c === active);
    return list.map((type) => ({ type, items: menuList.filter((m) => m.type === type) }));
  }, [active, categories, menuList]);

  const setCategory = (c) => {
    if (c === 'All') setParams({});
    else setParams({ category: c });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="page container menu-page">
      <div className="page-head">
        <div>
          <h1 className="page-title">Our menu</h1>
          <p className="muted">Freshly prepared every day · {menuList.length} items</p>
        </div>
      </div>

      <div className="menu-filters">
        <CategoryFilterList categories={categories} active={active} onChange={setCategory} counts={counts} />
      </div>

      <div className="menu-layout">
        <div className="menu-list">
          {menuLoading &&
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="menu-item skeleton-card" aria-hidden="true">
                <div className="menu-item-info">
                  <div className="skeleton line w40" />
                  <div className="skeleton line w30" />
                  <div className="skeleton line w70" />
                </div>
                <div className="menu-item-media skeleton" />
              </div>
            ))}

          {sections.map((s) => (
            <section key={s.type} className="menu-section">
              <h2 className="menu-section-title">
                {s.type} <span className="muted">({s.items.length})</span>
              </h2>
              <div className="menu-section-list">
                {s.items.map((item) => (
                  <MainMenuCard key={item.id ?? item.name} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <aside className="menu-cart" aria-label="Cart">
          <div className="surface-card pad sticky-card">
            <h2 className="card-title">
              Your cart {cart.count > 0 && <span className="muted">({cart.count})</span>}
            </h2>
            <CartPanel compact />
          </div>
        </aside>
      </div>
    </div>
  );
}

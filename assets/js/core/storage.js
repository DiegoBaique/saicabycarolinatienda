/**
 * Utilidades de estado persistente (carrito, favoritos, pedidos) y rutas relativas.
 */
(function (global) {
  'use strict';

  const CART_KEY = 'saica_cart';
  const FAVS_KEY = 'saica_favorites';
  const ORDERS_KEY = 'saica_orders';

  const DEFAULT_CART = [
    {
      id: 'vestido-midi-aurora-rosa',
      name: 'Vestido Midi Aurora Rosa',
      price: 189900,
      qty: 1,
      size: 'M',
      color: 'Rosa Empolvado',
      img: 'assets/images/categories/cat-vestidos.jpg',
    },
    {
      id: 'conjunto-encaje-carolina',
      name: 'Conjunto Encaje Carolina',
      price: 115000,
      qty: 1,
      size: 'S',
      color: 'Rosa Rubor',
      img: 'assets/images/categories/cat-lenceria.jpg',
    },
  ];

  function getBasePath() {
    const raw = document.documentElement.getAttribute('data-base') || '.';
    return raw.replace(/\/+$/, '');
  }

  function resolvePath(relPath) {
    if (!relPath) return '';
    if (/^(https?:|data:|#|mailto:|tel:)/i.test(relPath)) return relPath;
    const base = getBasePath();
    const clean = relPath.replace(/^\/+/, '');
    return base === '.' ? clean : `${base}/${clean}`;
  }

  function formatCOP(amount) {
    return '$' + Number(amount || 0).toLocaleString('es-CO') + ' COP';
  }

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return fallback;
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  const cart = {
    get() {
      const stored = safeRead(CART_KEY, null);
      if (stored === null) {
        safeWrite(CART_KEY, DEFAULT_CART);
        return DEFAULT_CART.map((item) => Object.assign({}, item));
      }
      return Array.isArray(stored) ? stored : [];
    },
    save(items) {
      safeWrite(CART_KEY, items);
      global.dispatchEvent(new CustomEvent('saica:cart-updated', { detail: items }));
    },
    add(newItem) {
      const items = this.get();
      const size = newItem.size || 'M';
      const color = newItem.color || '';
      const existing = items.find(
        (i) => i.name === newItem.name && (i.size || 'M') === size && (i.color || '') === color
      );
      if (existing) {
        existing.qty += newItem.qty || 1;
      } else {
        items.push({
          id: newItem.id || '',
          name: newItem.name,
          price: Number(newItem.price) || 0,
          qty: newItem.qty || 1,
          size: size,
          color: color,
          img: newItem.img || '',
        });
      }
      this.save(items);
      return items;
    },
    updateQty(index, delta) {
      const items = this.get();
      if (!items[index]) return items;
      items[index].qty += delta;
      if (items[index].qty <= 0) {
        items.splice(index, 1);
      }
      this.save(items);
      return items;
    },
    getCount() {
      return this.get().reduce((acc, item) => acc + (Number(item.qty) || 0), 0);
    },
    getSubtotal() {
      return this.get().reduce((acc, item) => acc + (Number(item.price) || 0) * (Number(item.qty) || 0), 0);
    },
    clear() {
      this.save([]);
    },
  };

  const favorites = {
    get() {
      const stored = safeRead(FAVS_KEY, []);
      return Array.isArray(stored) ? stored : [];
    },
    has(id) {
      return this.get().includes(id);
    },
    toggle(id) {
      const list = this.get();
      const idx = list.indexOf(id);
      const added = idx === -1;
      if (added) list.push(id);
      else list.splice(idx, 1);
      safeWrite(FAVS_KEY, list);
      global.dispatchEvent(new CustomEvent('saica:favs-updated', { detail: list }));
      return added;
    },
  };

  const orders = {
    save(order) {
      const map = safeRead(ORDERS_KEY, {});
      map[order.code] = order;
      safeWrite(ORDERS_KEY, map);
    },
    find(code) {
      const normalized = String(code || '').trim().toUpperCase();
      const custom = safeRead(ORDERS_KEY, {});
      if (custom[normalized]) return custom[normalized];
      const demos = (global.SAICA_DATA && global.SAICA_DATA.demoOrders) || {};
      return demos[normalized] || null;
    },
  };

  global.SAICA_STORE = {
    getBasePath,
    resolvePath,
    formatCOP,
    cart,
    favorites,
    orders,
  };
})(window);

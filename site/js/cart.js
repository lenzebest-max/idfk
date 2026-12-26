import { store, emit } from './core.js';
// The cart lives on this device. Prices in it are what the buyer saw; the server compares them at checkout.
export const items = () => { try { return JSON.parse(store.get('cart') ?? '[]'); } catch { return []; } }; const save = l => { store.set('cart', l.length ? JSON.stringify(l) : null); emit('counts'); };
export const put = (p, qty) => { const l = items(), i = l.find(x => x.id === p.id); if (i) { i.qty = Math.min(p.stock, i.qty + qty); i.price = p.price; } else l.push({ id: p.id, title: p.title, icon: p.icon, n: p.n, seller: p.company?.name ?? p.seller, price: p.price, stock: p.stock, qty: Math.min(p.stock, qty) }); save(l); };
export const set = (id, v) => save(items().map(x => x.id === id ? { ...x, ...v } : x).filter(x => x.qty > 0)); export const clear = () => { save([]); store.set('cartkey', null); }; export const total = l => l.reduce((n, x) => n + x.price * x.qty, 0);

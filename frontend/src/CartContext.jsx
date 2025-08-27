import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
	const [items, setItems] = useState(() => {
		try {
			const raw = localStorage.getItem('cart:v1');
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	});

	useEffect(() => {
		localStorage.setItem('cart:v1', JSON.stringify(items));
	}, [items]);

	const addItem = (product, qty = 1) => {
		setItems((prev) => {
			const idx = prev.findIndex((p) => p.id === product.id);
			if (idx >= 0) {
				const copy = [...prev];
				copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
				return copy;
			}
			return [...prev, { ...product, qty }];
		});
	};

	const removeItem = (id) => setItems((prev) => prev.filter((p) => p.id !== id));
	const clear = () => setItems([]);
	const setQty = (id, qty) => setItems((prev) => prev.map((p) => (p.id === id ? { ...p, qty } : p)));

	const totalCents = useMemo(() => items.reduce((s, p) => s + p.price_cents * p.qty, 0), [items]);

	const value = useMemo(() => ({ items, addItem, removeItem, clear, setQty, totalCents }), [items, totalCents]);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
	const ctx = useContext(CartContext);
	if (!ctx) throw new Error('useCart must be used within CartProvider');
	return ctx;
}

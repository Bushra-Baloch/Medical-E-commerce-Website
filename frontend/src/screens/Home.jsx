import { useEffect, useState } from 'react';
import { getProducts, getCategories } from '../api';
import { Link, useNavigate } from 'react-router-dom';

export default function Home() {
	const [products, setProducts] = useState([]);
	const [categories, setCategories] = useState([]);
	const [q, setQ] = useState('');
	const [category, setCategory] = useState('');
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const load = async () => {
		setLoading(true);
		setError('');
		try {
			const [cats, prods] = await Promise.all([
				getCategories(),
				getProducts(1).then((d) => (Array.isArray(d) ? d : d.results || [])),
			]);
			setCategories(cats);
			setProducts(prods);
		} catch (e) {
			setError(e.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const onSearch = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			const data = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'}/products/?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}`)
				.then((r) => r.json());
			setProducts(Array.isArray(data) ? data : data.results || []);
		} catch (e) {
			setError(e.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gray-50">
			<header className="border-b bg-white">
				<div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
					<div className="flex items-center gap-2">
						<div className="size-9 rounded bg-brand" />
						<span className="text-xl font-semibold">MediMart</span>
					</div>
					<form onSubmit={onSearch} className="flex-1 mx-6 hidden md:flex">
						<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search medical supplies..." className="w-full rounded-l-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand" />
						<select value={category} onChange={(e) => setCategory(e.target.value)} className="border-t border-b border-r border-gray-300 px-3 py-2">
							<option value="">All categories</option>
							{categories.map((c) => (
								<option key={c.id} value={c.slug}>{c.name}</option>
							))}
						</select>
						<button className="rounded-r-md bg-brand px-4 py-2 text-white hover:bg-brand-dark">Search</button>
					</form>
					<button onClick={() => navigate('/cart')} className="rounded-md bg-brand px-4 py-2 text-white hover:bg-brand-dark">Cart</button>
				</div>
			</header>

			<main className="mx-auto max-w-7xl px-4 py-10">
				<div className="mb-4 flex items-center justify-between">
					<h2 className="text-xl font-semibold">Products</h2>
				</div>
				{loading && <div>Loading products…</div>}
				{error && <div className="text-red-600">Failed to load: {error}</div>}
				{!loading && !error && (
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
						{products.map((p) => (
							<Link to={`/product/${p.slug}`} key={p.id} className="group rounded-xl border bg-white p-4 shadow-sm hover:shadow-md transition">
								{p.image ? (
									<img src={p.image} alt={p.name} style={{width:'100%', aspectRatio:'4/3', objectFit:'cover', borderRadius:10, background:'#f1f5f9'}} />
								) : (
									<div className="aspect-[4/3] w-full rounded-lg bg-gray-100" />
								)}
								<div className="mt-3">
									<h3 className="font-medium">{p.name}</h3>
									<p className="text-sm text-gray-500">{p.category?.name || 'Uncategorized'}</p>
									<div className="mt-2 flex items-center justify-between">
										<span className="text-brand font-semibold">${(p.price_cents / 100).toFixed(2)}</span>
										<span className="rounded-md border px-3 py-1.5 text-sm">View</span>
									</div>
								</div>
							</Link>
						))}
					</div>
				)}
			</main>

			<footer className="mt-16 border-t bg-white">
				<div className="mx-auto max-w-7xl px-4 py-6 text-sm text-gray-500">
					© {new Date().getFullYear()} MediMart. All rights reserved.
				</div>
			</footer>
		</div>
	);
}

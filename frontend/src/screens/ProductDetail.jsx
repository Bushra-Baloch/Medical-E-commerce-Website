import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';

export default function ProductDetail() {
	const { slug } = useParams();
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');
	const { addItem } = useCart();

	useEffect(() => {
		setLoading(true);
		fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:8000/api'}/products/${slug}/`)
			.then((r) => r.json())
			.then((d) => setProduct(d))
			.catch((e) => setError(e.message))
			.finally(() => setLoading(false));
	}, [slug]);

	return (
		<div className="min-h-screen bg-gray-50">
			<header className="border-b bg-white">
				<div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
					<Link to="/" className="flex items-center gap-2">
						<div className="size-9 rounded bg-brand" />
						<span className="text-xl font-semibold">MediMart</span>
					</Link>
					<Link to="/cart" className="rounded-md bg-brand px-4 py-2 text-white hover:bg-brand-dark">Cart</Link>
				</div>
			</header>

			<main className="mx-auto max-w-5xl px-4 py-10">
				{loading && <div>Loading…</div>}
				{error && <div className="text-red-600">Failed to load: {error}</div>}
				{!loading && product && (
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						{product.image ? (
							<img src={product.image} alt={product.name} style={{width:'100%', aspectRatio:'4/3', objectFit:'cover', borderRadius:12, background:'#f1f5f9'}} />
						) : (
							<div className="aspect-[4/3] w-full rounded-xl bg-gray-100" />
						)}
						<div>
							<h1 className="text-2xl font-bold">{product.name}</h1>
							<p className="mt-2 text-gray-600">{product.description}</p>
							<div className="mt-4 text-2xl text-brand font-semibold">${(product.price_cents / 100).toFixed(2)}</div>
							<button onClick={() => addItem(product, 1)} className="mt-6 rounded-md bg-brand px-6 py-3 text-white hover:bg-brand-dark">Add to cart</button>
						</div>
					</div>
				)}
			</main>
		</div>
	);
}

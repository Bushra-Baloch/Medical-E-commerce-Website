import { Link } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';

export default function Cart() {
	const { items, totalCents, setQty, removeItem, clear } = useCart();
	return (
		<div className="min-h-screen bg-gray-50">
			<header className="border-b bg-white">
				<div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
					<Link to="/" className="flex items-center gap-2">
						<div className="size-9 rounded bg-brand" />
						<span className="text-xl font-semibold">MediMart</span>
					</Link>
					<Link to="/checkout" className="rounded-md bg-brand px-4 py-2 text-white hover:bg-brand-dark">Checkout</Link>
				</div>
			</header>

			<main className="mx-auto max-w-5xl px-4 py-10">
				<h1 className="text-2xl font-bold mb-6">Your Cart</h1>
				{items.length === 0 ? (
					<div>Cart is empty.</div>
				) : (
					<div className="space-y-4">
						{items.map((p) => (
							<div key={p.id} className="rounded-xl border bg-white p-4 flex items-center justify-between">
								<div>
									<div className="font-medium">{p.name}</div>
									<div className="text-sm text-gray-500">${(p.price_cents / 100).toFixed(2)} each</div>
								</div>
								<div className="flex items-center gap-2">
									<input type="number" min={1} value={p.qty} onChange={(e) => setQty(p.id, Number(e.target.value))} className="w-16 rounded border px-2 py-1" />
									<button onClick={() => removeItem(p.id)} className="rounded-md border px-3 py-1.5 text-sm">Remove</button>
								</div>
							</div>
						))}
						<div className="flex items-center justify-between border-t pt-4">
							<button onClick={clear} className="rounded-md border px-3 py-1.5">Clear cart</button>
							<div className="text-xl font-semibold">Total: ${ (totalCents / 100).toFixed(2) }</div>
						</div>
					</div>
				)}
			</main>
		</div>
	);
}


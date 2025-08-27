import { Link } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';

export default function Checkout() {
	const { items, totalCents, clear } = useCart();

	const onSubmit = (e) => {
		e.preventDefault();
		alert('Order placed! (demo)');
		clear();
	};

	return (
		<div className="min-h-screen bg-gray-50">
			<header className="border-b bg-white">
				<div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
					<Link to="/" className="flex items-center gap-2">
						<div className="size-9 rounded bg-brand" />
						<span className="text-xl font-semibold">MediMart</span>
					</Link>
					<Link to="/cart" className="rounded-md bg-brand px-4 py-2 text-white hover:bg-brand-dark">Back to cart</Link>
				</div>
			</header>

			<main className="mx-auto max-w-3xl px-4 py-10">
				<h1 className="text-2xl font-bold mb-6">Checkout</h1>
				<form onSubmit={onSubmit} className="space-y-4">
					<div>
						<label className="block text-sm text-gray-600">Full name</label>
						<input required className="w-full rounded border px-3 py-2" />
					</div>
					<div>
						<label className="block text-sm text-gray-600">Email</label>
						<input required type="email" className="w-full rounded border px-3 py-2" />
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label className="block text-sm text-gray-600">Address</label>
							<input required className="w-full rounded border px-3 py-2" />
						</div>
						<div>
							<label className="block text-sm text-gray-600">City</label>
							<input required className="w-full rounded border px-3 py-2" />
						</div>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<div>
							<label className="block text-sm text-gray-600">Card number</label>
							<input required className="w-full rounded border px-3 py-2" />
						</div>
						<div>
							<label className="block text-sm text-gray-600">Expiry</label>
							<input required placeholder="MM/YY" className="w-full rounded border px-3 py-2" />
						</div>
						<div>
							<label className="block text-sm text-gray-600">CVC</label>
							<input required className="w-full rounded border px-3 py-2" />
						</div>
					</div>
					<div className="flex items-center justify-between border-t pt-4">
						<div className="text-xl font-semibold">Total: ${ (totalCents / 100).toFixed(2) }</div>
						<button className="rounded-md bg-brand px-6 py-3 text-white hover:bg-brand-dark">Place order</button>
					</div>
				</form>
			</main>
		</div>
	);
}


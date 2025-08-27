import { createBrowserRouter } from 'react-router-dom';
import Home from './screens/Home.jsx';
import ProductDetail from './screens/ProductDetail.jsx';
import Cart from './screens/Cart.jsx';
import Checkout from './screens/Checkout.jsx';

export const router = createBrowserRouter([
	{ path: '/', element: <Home /> },
	{ path: '/product/:slug', element: <ProductDetail /> },
	{ path: '/cart', element: <Cart /> },
	{ path: '/checkout', element: <Checkout /> },
]);

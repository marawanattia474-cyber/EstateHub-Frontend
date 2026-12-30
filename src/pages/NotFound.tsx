import { Link } from 'react-router-dom';
export default function NotFound() { return <main className="container not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>Looks like this address has moved.</h1><p>The page you're looking for may no longer be here.</p><Link to="/" className="button button-gold">Back to home</Link></main>; }

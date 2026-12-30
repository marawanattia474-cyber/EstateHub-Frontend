import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Instagram, Linkedin, Facebook } from 'lucide-react';
export default function Footer() { return <footer className="footer"><div className="container"><div className="footer-main">
  <div className="footer-brand"><Link to="/" className="brand"><span className="brand-mark"><Building2 size={20}/></span><span>estate<span className="gold">hub.</span></span></Link><p>Thoughtful spaces. Better living.<br/>Discover a place that feels like yours.</p></div>
  <div><h4>Explore</h4><Link to="/properties">All properties</Link><Link to="/favorites">Saved homes</Link><Link to="/about">Our story</Link></div>
  <div><h4>Get in touch</h4><a href="mailto:hello@estatehub.example">hello@estatehub.example <ArrowUpRight size={13}/></a><span>Cairo, Egypt</span><span>Sun – Thu, 9 AM – 6 PM</span></div>
  <div><h4>Follow along</h4><div className="socials"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram/></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin/></a><a href="https://www.facebook.com/" aria-label="Facebook"><Facebook/></a></div></div>
</div><div className="footer-bottom"><span>© {new Date().getFullYear()} EstateHub. Demo project.</span><span>Made for better home searching.</span></div></div></footer>; }

import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { SiteMotion } from './motion/SiteMotion';

// Preserve the old homepage links for quotes, equipment, and service.
const equipmentSections = new Set([
  '#equipment', '#compare', '#service', '#our-story', '#durability', '#quote-form', '#service-form',
]);
const { pathname, search, hash } = window.location;
if (pathname === '/' && (equipmentSections.has(hash) || new URLSearchParams(search).has('equipment'))) {
  window.history.replaceState(window.history.state, '', '/equipment' + search + hash);
}

createRoot(document.getElementById('root')!).render(<SiteMotion><App /></SiteMotion>);

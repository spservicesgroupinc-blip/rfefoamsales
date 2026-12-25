import {createRoot} from 'react-dom/client';
import { SHORE_POWER_STARTER_RIG } from './data/equipment';
import App from './App.tsx';
import './index.css';
import { SiteMotion } from './motion/SiteMotion';

// Preserve the old homepage links for quotes, equipment, and service.
const equipmentSections = new Set([
  '#equipment', '#compare', '#service', '#quote-form', '#service-form',
]);
// Keep old starter quotes and package bookmarks on the project interview path.
const aliases: Record<string, string> = {
  '#launch-partner': '/launch-partner',
  '#partner-application': '/launch-partner#partner-application',
  '#packages': '/launch-partner',
  '#our-story': '/our-story',
  '#helping-owners': '/our-story',
  '#durability': '/equipment#service',
  '#partner-faq': '/#how-it-works',
  '#starter-questions': '/#how-it-works',
  '#shore-power-rig': '/#shore-power-rig',
  '#how-it-works': '/#how-it-works',
};
// These sections used to live on the equipment page.
const storyHashes = new Set(['#our-story', '#helping-owners', '#durability']);
function resolveLegacyLocation() {
  const { pathname, search, hash } = window.location;
  const route = pathname.replace(/\/$/, '');
  const params = new URLSearchParams(search);
  const landing = route === '' || route === '/launch-partner';
  if ((landing || route === '/equipment') && params.get('equipment') === SHORE_POWER_STARTER_RIG.id) {
    params.delete('equipment');
    return '/launch-partner' + (params.size ? '?' + params.toString() : '');
  }
  if ((landing || (route === '/equipment' && storyHashes.has(hash))) && aliases[hash]) {
    const [target, section] = aliases[hash].split('#');
    return target + search + (section ? '#' + section : '');
  }
  if (route === '' && (equipmentSections.has(hash) || params.has('equipment'))) {
    return '/equipment' + search + hash;
  }
  return null;
}

const destination = resolveLegacyLocation();
if (destination) window.history.replaceState(window.history.state, '', destination);
// A bookmark that only changes the fragment doesn't remount the app.
window.addEventListener('hashchange', () => {
  const next = resolveLegacyLocation();
  if (next && new URL(next, window.location.origin).href !== window.location.href) window.location.replace(next);
});

createRoot(document.getElementById('root')!).render(<SiteMotion><App /></SiteMotion>);

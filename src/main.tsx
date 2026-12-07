import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { SiteMotion } from './motion/SiteMotion';

createRoot(document.getElementById('root')!).render(<SiteMotion><App /></SiteMotion>);

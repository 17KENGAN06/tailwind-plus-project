import './style.css';
import { Header } from './components/header.js';
import { Hero } from './components/hero.js';
import { Features } from './components/features.js';
import { Pricing } from './components/pricing.js';
import { Contact } from './components/contact.js';
import { Footer } from './components/footer.js';

document.querySelector('#app').innerHTML = `
 ${Header()}
 ${Hero()}
 ${Features()}
 ${Pricing()}
 ${Contact()}
 ${Footer()}
`;

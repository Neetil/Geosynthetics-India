import { createElement } from 'react';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import OurAim from './pages/OurAim';
import VisionMission from './pages/VisionMission';
import GoverningBody from './pages/GoverningBody';
import Journals from './pages/Journals';
import Publications from './pages/Publications';
import BenefitsFee from './pages/BenefitsFee';
import ExistingMembers from './pages/ExistingMembers';
import ForthcomingEvents from './pages/ForthcomingEvents';
import PastEvents from './pages/PastEvents';
import Gallery from './pages/Gallery';
import ContactUs from './pages/ContactUs';

const routes = [
  { path: '/', element: createElement(Home) },
  { path: '/about-us', element: createElement(AboutUs) },
  { path: '/our-aim', element: createElement(OurAim) },
  { path: '/vision-mission', element: createElement(VisionMission) },
  { path: '/governing-body', element: createElement(GoverningBody) },
  { path: '/journals', element: createElement(Journals) },
  { path: '/publications', element: createElement(Publications) },
  { path: '/benefits-fee', element: createElement(BenefitsFee) },
  { path: '/existing-members', element: createElement(ExistingMembers) },
  { path: '/forthcoming-events', element: createElement(ForthcomingEvents) },
  { path: '/past-events', element: createElement(PastEvents) },
  { path: '/gallery', element: createElement(Gallery) },
  { path: '/contact-us', element: createElement(ContactUs) },
];

export default routes;

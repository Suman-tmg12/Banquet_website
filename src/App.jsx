import { useState } from 'react';
import { ModalProvider } from './context/ModalContext';
import AnnouncementBar from './components/layout/AnnouncementBar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ContactBar from './components/layout/ContactBar';
import Hero from './components/sections/Hero';
import Venues from './components/sections/Venues';
import Estimator from './components/sections/Estimator';
import DateChecker from './components/sections/DateChecker';
import Catering from './components/sections/Catering';
import Gallery from './components/sections/Gallery';
import { clampGuests, getVenueById } from './utils/pricing';

export default function App() {
  const [guests, setGuests] = useState(350);
  const [venueId, setVenueId] = useState('grand');

  // Picking a venue in the estimator keeps guests within its min/max.
  function handleVenueChange(id) {
    const venue = getVenueById(id);
    setVenueId(id);
    setGuests((current) => clampGuests(current, venue));
  }

  // "Estimate Event in This Hall" on a venue card.
  function handleVenueEstimate(venue) {
    setVenueId(venue.id);
    setGuests(venue.suggestedGuests);
    document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <ModalProvider>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <Venues onEstimateVenue={handleVenueEstimate} />
        <Estimator
          guests={guests}
          onGuestsChange={setGuests}
          venueId={venueId}
          onVenueChange={handleVenueChange}
        />
        <DateChecker />
        <Catering />
        <Gallery />
      </main>
      <Footer />
      <ContactBar />
    </ModalProvider>
  );
}
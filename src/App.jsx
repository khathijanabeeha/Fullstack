import CallToAction from "./Components/CallToAction.jsx";
import EventDetails from "./Components/EventDetails.jsx";
import Footer from "./Components/Footer.jsx";
import Header from "./Components/Header.jsx";
import Schedule from "./Components/Schedule.jsx";   
import Speaker from "./Components/Speaker.jsx";

import React from 'react';

export default function App() {
  return (
    <div>
      <Header />
      <EventDetails />
      <Schedule />
      <Speaker />
      <CallToAction />
      <Footer />
    </div>
  )
}

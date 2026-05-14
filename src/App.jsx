import React from 'react';
import Landing from './components/Landing.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import BioData from './components/BioData.jsx';
import FaceHub from './components/FaceHub.jsx';
import Timeline from './components/Timeline.jsx';
import SkillsConstellation from './components/SkillsConstellation.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';

function App() {
  return (
    <>
      <CustomCursor />
      {/* Scrollable Content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Landing />
        <BioData />
        <FaceHub />
        <Timeline />
        <SkillsConstellation />
        <Certifications />
        <Contact />

      </div>
    </>
  );
}

export default App;

import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import VideoSection from './components/VideoSection';
import SoftSkills from './components/SoftSkills';
import DocumentList from './components/DocumentList';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
      {/* Fixed Contact Buttons */}
      <Sidebar />

      {/* Header / Profile Section */}
      <Header />

      {/* Video Presentation */}
      <VideoSection />

      {/* Skills Section */}
      <SoftSkills />

      {/* PDF Documents Grid */}
      <DocumentList />

      {/* Footer */}
      <Footer />
    </main>
  );
};

export default App;
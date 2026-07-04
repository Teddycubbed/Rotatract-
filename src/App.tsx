import React, { useState } from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { ClubProvider } from './context/ClubContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Members } from './pages/Members';
import { Projects } from './pages/Projects';
import { Events } from './pages/Events';
import { Gallery } from './pages/Gallery';
import { Achievements } from './pages/Achievements';
import { Contact } from './pages/Contact';
import { Admin } from './pages/Admin';
import { About } from './pages/About';

const SEO_DATA: Record<string, { title: string; description: string }> = {
  home: {
    title: "Rotaract Club of Nanganallur Elite | Service & Development",
    description: "Welcome to the official portal of the Rotaract Club of Nanganallur Elite (RID 3234). Empowering youth, building future leaders, and driving grassroots community development across Chennai."
  },
  about: {
    title: "About Us | Rotaract Club of Nanganallur Elite",
    description: "Learn about our charter, sponsoring Rotary club, board of directors, goals, official hotlines, and location address."
  },
  members: {
    title: "Our Elite Members & Board | Rotaract Club of Nanganallur Elite",
    description: "Meet the leadership team and dedicated members of the Rotaract Club of Nanganallur Elite, leading community service, professional growth, and fellowship."
  },
  projects: {
    title: "Service Projects & Initiatives | Rotaract Club of Nanganallur Elite",
    description: "Explore the community, vocational, and international projects executed by the Rotaract Club of Nanganallur Elite, including health camps, employment cells, and environmental drives."
  },
  events: {
    title: "Club Events & Campaigns | Rotaract Club of Nanganallur Elite",
    description: "Stay updated with the upcoming general body meetings, workshops, service campaigns, and cultural events organized by our elite Rotaract club."
  },
  gallery: {
    title: "Photo Gallery | Rotaract Club of Nanganallur Elite",
    description: "View visual highlights and photo collections of our service projects, member fellowships, and major celebrations."
  },
  achievements: {
    title: "Awards & Milestones | Rotaract Club of Nanganallur Elite",
    description: "Browse the accolades, district citations, and community awards earned by the Rotaract Club of Nanganallur Elite and our exceptional members."
  },
  contact: {
    title: "Connect With Us | Rotaract Club of Nanganallur Elite",
    description: "Have questions, want to join, or interested in collaborating? Contact the Rotaract Club of Nanganallur Elite here. We'd love to hear from you."
  },
  admin: {
    title: "Admin Portal | Rotaract Club of Nanganallur Elite",
    description: "Secure admin control dashboard for managing members, publishing new events, uploading gallery images, and reviewing contact messages."
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  const currentSEO = SEO_DATA[activeTab] || SEO_DATA.home;

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} />;
      case 'about':
        return <About />;
      case 'members':
        return <Members />;
      case 'projects':
        return <Projects />;
      case 'events':
        return <Events />;
      case 'gallery':
        return <Gallery />;
      case 'achievements':
        return <Achievements />;
      case 'contact':
        return <Contact />;
      case 'admin':
        return <Admin />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <HelmetProvider>
      <ClubProvider>
        <Helmet>
          <title>{currentSEO.title}</title>
          <meta name="description" content={currentSEO.description} />
          <meta property="og:title" content={currentSEO.title} />
          <meta property="og:description" content={currentSEO.description} />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={currentSEO.title} />
          <meta name="twitter:description" content={currentSEO.description} />
        </Helmet>
        <div className="min-h-screen bg-[#001B3A] text-gray-100 flex flex-col justify-between selection:bg-[#D4AF37]/30 selection:text-[#D4AF37]">
          <div>
            {/* Global Header */}
            <Header activeTab={activeTab} setActiveTab={setActiveTab} />

            {/* Core Route Transition Content */}
            <main className="animate-fade-in">
              {renderContent()}
            </main>
          </div>

          {/* Global Footer */}
          <Footer setActiveTab={setActiveTab} />
        </div>
      </ClubProvider>
    </HelmetProvider>
  );
}

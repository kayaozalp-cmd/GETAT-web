
import React, { useState } from 'react';
import Layout from './Layout.tsx';
import Home from './Home.tsx';
import Videos from './Videos.tsx';
import Infographics from './Infographics.tsx';
import Practices from './Practices.tsx';
import { ViewState } from './types.ts';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home': return <Home onNavigate={setCurrentView} />;
      case 'videos': return <Videos />;
      case 'infographics': return <Infographics />;
      case 'practices': return <Practices />;
      default: return <Home onNavigate={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

export default App;

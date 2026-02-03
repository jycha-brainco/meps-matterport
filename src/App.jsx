import React, { useState, useEffect } from 'react';
import AdminDashboard from './components/AdminDashboard';
import ClientViewer from './components/ClientViewer';
import { CONFIG } from './config';

function App() {
  const [modelId, setModelId] = useState(() => {
    // State initializer for initial load
    const params = new URLSearchParams(window.location.search);
    return params.get('m');
  });

  useEffect(() => {
    // Handle browser back/forward buttons
    const handlePopState = () => {
      const currentParams = new URLSearchParams(window.location.search);
      setModelId(currentParams.get('m'));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToModel = (id) => {
    const url = new URL(window.location);
    if (id) {
      url.searchParams.set('m', id);
    } else {
      url.searchParams.delete('m');
    }
    window.history.pushState({}, '', url);
    setModelId(id);
  };

  // If m parameter exists, show Client Viewer, else show Admin Dashboard
  if (modelId) {
    return <ClientViewer modelId={modelId} onBack={() => navigateToModel(null)} />;
  }

  return <AdminDashboard onPreview={navigateToModel} />;
}

export default App;
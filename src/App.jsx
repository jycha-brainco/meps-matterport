import React, { useState, useEffect } from 'react';
import AdminDashboard from './components/AdminDashboard';
import ClientViewer from './components/ClientViewer';

function App() {
  const [modelId, setModelId] = useState(null);

  useEffect(() => {
    // Initial load
    const params = new URLSearchParams(window.location.search);
    const m = params.get('m');
    setModelId(m);

    // Handle browser back/forward buttons
    const handlePopState = () => {
      const currentParams = new URLSearchParams(window.location.search);
      setModelId(currentParams.get('m'));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handlePreview = (id) => {
    const url = new URL(window.location);
    url.searchParams.set('m', id);
    window.history.pushState({}, '', url);
    setModelId(id);
  };

  // If m parameter exists, show Client Viewer, else show Admin Dashboard
  if (modelId) {
    return <ClientViewer modelId={modelId} />;
  }

  return <AdminDashboard onPreview={handlePreview} />;
}

export default App;
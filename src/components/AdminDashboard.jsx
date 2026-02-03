import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Copy, Eye, Share2, CheckCircle2, LayoutDashboard, Search, MapPin } from 'lucide-react';
import { CONFIG } from '../config';

const AdminDashboard = ({ onPreview }) => {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem(CONFIG.STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse projects from localStorage", e);
        return [];
      }
    }
    return [];
  });
  
  const [projectName, setProjectName] = useState('');
  const [matterportUrl, setMatterportUrl] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Sync state to localStorage when projects change
  useEffect(() => {
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const extractModelId = (input) => {
    if (!input) return '';
    try {
      // If it's a full URL
      if (input.includes('http')) {
        const urlObj = new URL(input);
        const m = urlObj.searchParams.get('m');
        if (m) return m;
      }
      // Try regex for ?m=ID or &m=ID
      const match = input.match(/[?&]m=([a-zA-Z0-9_-]+)/);
      if (match) return match[1];
      
      // Otherwise assume the input itself might be the ID
      return input.trim();
    } catch {
      return input.trim();
    }
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    const modelId = extractModelId(matterportUrl);
    if (!modelId || !projectName) {
      alert('Please enter a project name and a valid Matterport link or ID.');
      return;
    }

    const newProject = {
      id: Date.now().toString(),
      name: projectName,
      modelId: modelId,
      createdAt: new Date().toISOString()
    };

    setProjects([newProject, ...projects]);
    setProjectName('');
    setMatterportUrl('');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  const copyToClipboard = (modelId) => {
    const link = `${window.location.origin}${window.location.pathname}?m=${modelId}`;
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(() => {
        setCopiedId(modelId);
        setTimeout(() => setCopiedId(null), 2000);
      }).catch(err => {
        console.error('Failed to copy: ', err);
        fallbackCopyToClipboard(link, modelId);
      });
    } else {
      fallbackCopyToClipboard(link, modelId);
    }
  };

  const fallbackCopyToClipboard = (text, modelId) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      setCopiedId(modelId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      window.prompt("Copy to clipboard: Ctrl+C, Enter", text);
    }
    document.body.removeChild(textArea);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight text-slate-800">Matterport Manager</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">{CONFIG.COMPANY_NAME}</p>
            </div>
          </div>
          <img 
            src={CONFIG.LOGO_URL} 
            alt={CONFIG.COMPANY_NAME} 
            className="h-7 md:h-8"
          />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Add Project Form */}
        <section className="mb-12">
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Plus size={14} className="text-indigo-500" /> Register New Project
            </h2>
            <form onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div className="md:col-span-4">
                <label className="block text-[11px] font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">Project Name</label>
                <input
                  type="text"
                  placeholder="e.g. Modern Office Suite"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all bg-slate-50/50 text-sm font-medium"
                />
              </div>
              <div className="md:col-span-6">
                <label className="block text-[11px] font-bold text-slate-500 mb-2 ml-1 uppercase tracking-wider">Matterport Link or ID</label>
                <input
                  type="text"
                  placeholder="https://my.matterport.com/show/?m=..."
                  value={matterportUrl}
                  onChange={(e) => setMatterportUrl(e.target.value)}
                  className="w-full px-5 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all bg-slate-50/50 text-sm font-medium"
                />
              </div>
              <div className="md:col-span-2 flex items-end">
                <button
                  type="submit"
                  className="w-full h-[48px] bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-300 hover:shadow-indigo-200 active:scale-95 text-sm"
                >
                  <Plus size={18} /> Add Project
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Project List */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Project List 
              <span className="bg-indigo-50 text-indigo-600 text-xs font-black px-3 py-1 rounded-full border border-indigo-100">{projects.length}</span>
            </h2>
          </div>

          {projects.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] py-24 flex flex-col items-center justify-center text-slate-400">
              <div className="w-20 h-20 rounded-3xl bg-slate-50 flex items-center justify-center mb-6">
                <Search size={36} className="text-slate-200" />
              </div>
              <p className="font-bold text-lg text-slate-500">No projects yet.</p>
              <p className="text-sm font-medium text-slate-400 mt-1">Add your first Matterport model to get started.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div key={project.id} className="group bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:border-indigo-100 transition-all duration-500">
                  <div className="p-7">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors duration-500">
                        <MapPin size={24} />
                      </div>
                      <button 
                        onClick={() => handleDelete(project.id)}
                        className="text-slate-200 hover:text-red-500 p-2 transition-colors duration-300"
                        title="Delete Project"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    
                    <h3 className="font-black text-slate-900 text-xl mb-2 truncate tracking-tight">{project.name}</h3>
                    <div className="flex items-center gap-2 mb-8">
                      <code className="bg-slate-50 px-2 py-1 rounded-lg border border-slate-100 text-[10px] font-bold text-slate-400 tracking-wider">ID: {project.modelId}</code>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <button
                        onClick={() => onPreview(project.modelId)}
                        className="flex items-center justify-center gap-2 py-3.5 px-4 bg-indigo-600 text-white rounded-[1.25rem] text-sm font-black hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95"
                      >
                        <Eye size={18} /> Preview
                      </button>
                      <button
                        onClick={() => copyToClipboard(project.modelId)}
                        className="flex items-center justify-center gap-2 py-3.5 px-4 bg-slate-100 text-slate-700 rounded-[1.25rem] text-sm font-black hover:bg-slate-200 transition-all active:scale-95"
                      >
                        {copiedId === project.modelId ? (
                          <><CheckCircle2 size={18} className="text-green-600" /> Copied</>
                        ) : (
                          <><Share2 size={18} /> Copy Link</>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-16 text-center">
        <p className="text-slate-400 text-[11px] font-bold uppercase tracking-[0.3em] mb-4">
          &copy; {new Date().getFullYear()} {CONFIG.COMPANY_NAME}
        </p>
        <p className="text-slate-300 text-[10px] font-medium max-w-xs mx-auto leading-relaxed">
          Official Partner 3D Space Service. <br />
          All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default AdminDashboard;

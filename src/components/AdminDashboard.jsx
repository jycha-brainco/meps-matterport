import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Copy, Eye, ExternalLink, Share2, Search, CheckCircle2, LayoutDashboard } from 'lucide-react';

const AdminDashboard = ({ onPreview }) => {
  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState('');
  const [matterportUrl, setMatterportUrl] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('meps_projects');
    if (saved) {
      setProjects(JSON.parse(saved));
    }
  }, []);

  const saveProjects = (newProjects) => {
    setProjects(newProjects);
    localStorage.setItem('meps_projects', JSON.stringify(newProjects));
  };

  const extractModelId = (url) => {
    try {
      const urlObj = new URL(url);
      const m = urlObj.searchParams.get('m');
      if (m) return m;
      // Handle cases where URL might be just the ID or different format
      const match = url.match(/[?&]m=([a-zA-Z0-9]+)/);
      return match ? match[1] : url.trim();
    } catch (e) {
      const match = url.match(/[?&]m=([a-zA-Z0-9]+)/);
      return match ? match[1] : url.trim();
    }
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    const modelId = extractModelId(matterportUrl);
    if (!modelId || !projectName) {
      alert('올바른 프로젝트 이름과 Matterport 링크를 입력해주세요.');
      return;
    }

    const newProject = {
      id: Date.now().toString(),
      name: projectName,
      modelId: modelId,
      createdAt: new Date().toISOString()
    };

    saveProjects([newProject, ...projects]);
    setProjectName('');
    setMatterportUrl('');
  };

  const handleDelete = (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      saveProjects(projects.filter(p => p.id !== id));
    }
  };

  const copyToClipboard = (modelId, type) => {
    const link = `${window.location.origin}${window.location.pathname}?m=${modelId}`;
    const textToCopy = type === 'link' ? link : modelId;
    
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedId(`${type}-${modelId}`);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <LayoutDashboard size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight">Matterport Manager</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">MEPS International</p>
            </div>
          </div>
          <img 
            src="https://cdn.imweb.me/thumbnail/20230607/1ccd84af5a767.png" 
            alt="MEPS Logo" 
            className="h-8 opacity-80"
          />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Add Project Form */}
        <section className="mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <Plus size={16} /> New Project
            </h2>
            <form onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4">
                <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-1">Project Name</label>
                <input
                  type="text"
                  placeholder="e.g. Gangnam Luxury Suite"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
                />
              </div>
              <div className="md:col-span-6">
                <label className="block text-xs font-bold text-slate-500 mb-1.5 ml-1">Matterport Share Link</label>
                <input
                  type="text"
                  placeholder="https://my.matterport.com/show/?m=..."
                  value={matterportUrl}
                  onChange={(e) => setMatterportUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50"
                />
              </div>
              <div className="md:col-span-2 flex items-end">
                <button
                  type="submit"
                  className="w-full h-[46px] bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200"
                >
                  <Plus size={20} /> Add
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Project List */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              All Projects <span className="bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded-full">{projects.length}</span>
            </h2>
          </div>

          {projects.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl py-20 flex flex-col items-center justify-center text-slate-400">
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
                <Search size={32} />
              </div>
              <p className="font-medium">No projects found. Add your first Matterport model above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project.id} className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 hover:border-blue-200 transition-all duration-300">
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                        <MapPin size={20} />
                      </div>
                      <button 
                        onClick={() => handleDelete(project.id)}
                        className="text-slate-300 hover:text-red-500 p-1 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    
                    <h3 className="font-bold text-slate-900 text-lg mb-1 truncate">{project.name}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-6">
                      <code className="bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">{project.modelId}</code>
                      <button 
                        onClick={() => copyToClipboard(project.modelId, 'id')}
                        className="hover:text-slate-600 p-0.5"
                      >
                        {copiedId === `id-${project.modelId}` ? <CheckCircle2 size={14} className="text-green-500" /> : <Copy size={14} />}
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => onPreview(project.modelId)}
                        className="flex items-center justify-center gap-2 py-2.5 px-4 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 active:scale-95"
                      >
                        <Eye size={16} /> Preview
                      </button>
                      <button
                        onClick={() => copyToClipboard(project.modelId, 'link')}
                        className="flex items-center justify-center gap-2 py-2.5 px-4 bg-slate-100 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-200 transition-all active:scale-95"
                      >
                        {copiedId === `link-${project.modelId}` ? (
                          <><CheckCircle2 size={16} className="text-green-600" /> Copied</>
                        ) : (
                          <><Share2 size={16} /> Share</>
                        )}
                      </button>
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between group-hover:bg-blue-50/30 transition-colors">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Original Link</span>
                    <a 
                      href={`https://my.matterport.com/show/?m=${project.modelId}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-blue-600 transition-colors"
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="max-w-6xl mx-auto px-4 py-12 text-center text-slate-400 text-xs font-medium border-t border-slate-100 mt-20">
        &copy; {new Date().getFullYear()} MEPS International. Matterport 3D Custom Viewer & Manager.
      </footer>
    </div>
  );
};

export default AdminDashboard;

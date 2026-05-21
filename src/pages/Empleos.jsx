import { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Briefcase, Bookmark, Clock, CheckCircle2 } from 'lucide-react';

const Empleos = () => {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [savedJobs, setSavedJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [activeFilters, setActiveFilters] = useState([]);

  useEffect(() => {
    const loadedJobs = JSON.parse(localStorage.getItem('jobs')) || [];
    const loadedSaved = JSON.parse(localStorage.getItem('savedJobs')) || [];
    const loadedApplied = JSON.parse(localStorage.getItem('appliedJobs')) || [];
    setJobs(loadedJobs);
    setSavedJobs(loadedSaved);
    setAppliedJobs(loadedApplied);
  }, []);

  const handleSaveJob = (id) => {
    let updated;
    if (savedJobs.includes(id)) {
      updated = savedJobs.filter(jId => jId !== id);
    } else {
      updated = [...savedJobs, id];
    }
    setSavedJobs(updated);
    localStorage.setItem('savedJobs', JSON.stringify(updated));
  };

  const handleApply = (id) => {
    if (!appliedJobs.includes(id)) {
      const updated = [...appliedJobs, id];
      setAppliedJobs(updated);
      localStorage.setItem('appliedJobs', JSON.stringify(updated));
      alert('¡Tu solicitud ha sido enviada con éxito!');
    }
  };

  const toggleFilter = (filter) => {
    if (activeFilters.includes(filter)) {
      setActiveFilters(activeFilters.filter(f => f !== filter));
    } else {
      setActiveFilters([...activeFilters, filter]);
    }
  };

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-6 py-4 border-b border-gray-200 sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <h2 className="text-xl font-bold text-gray-800">Empleos</h2>
      </header>

      {/* Search and Filters */}
      <div className="p-6 border-b border-gray-200">
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-20 py-3 border border-gray-200 rounded-full bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
            placeholder="Buscar empleos, empresas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute inset-y-0 right-1 flex items-center">
            <button className="bg-brand-500 hover:bg-brand-600 text-white font-medium py-1.5 px-4 rounded-full text-sm transition-colors">
              Buscar
            </button>
          </div>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
          {['Filtros', 'Ubicación', 'Tipo'].map(filter => (
            <button 
              key={filter}
              onClick={() => toggleFilter(filter)}
              className={`flex items-center space-x-2 px-4 py-2 border rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                activeFilters.includes(filter) 
                  ? 'border-brand-500 bg-brand-50 text-brand-600' 
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {filter === 'Filtros' && <Filter className="w-4 h-4" />}
              {filter === 'Ubicación' && <MapPin className="w-4 h-4" />}
              {filter === 'Tipo' && <Briefcase className="w-4 h-4" />}
              <span>{filter}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Jobs List */}
      <div className="flex-1 p-6 space-y-4">
        {filteredJobs.map((job) => {
          const isSaved = savedJobs.includes(job.id);
          const isApplied = appliedJobs.includes(job.id);

          return (
            <div key={job.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-400 to-brand-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-inner">
                    {job.company.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg leading-tight">{job.title}</h3>
                    <p className="text-gray-500 text-sm">{job.company}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleSaveJob(job.id)}
                  className={`transition-colors ${isSaved ? 'text-brand-500' : 'text-gray-400 hover:text-brand-500'}`}
                >
                  <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Briefcase className="w-4 h-4" />
                  <span>{job.type}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{job.time}</span>
                </div>
              </div>

              {job.salary !== 'No especificado' && (
                <p className="font-bold text-gray-800 mb-3">{job.salary}</p>
              )}

              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {job.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {job.tags.map((tag, idx) => (
                  <span key={idx} className="bg-gray-50 text-gray-600 text-xs px-3 py-1 rounded-full font-medium border border-gray-100">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex space-x-3">
                <button 
                  onClick={() => handleApply(job.id)}
                  disabled={isApplied}
                  className={`flex-1 flex items-center justify-center space-x-2 font-medium py-2.5 rounded-xl transition-all shadow-sm ${
                    isApplied 
                      ? 'bg-green-50 text-green-600 border border-green-200' 
                      : 'bg-brand-500 hover:bg-brand-600 text-white border border-transparent'
                  }`}
                >
                  {isApplied && <CheckCircle2 className="w-5 h-5" />}
                  <span>{isApplied ? 'Aplicado' : 'Aplicar Ahora'}</span>
                </button>
                <button className="flex-1 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 font-medium py-2.5 rounded-xl transition-colors">
                  Ver Detalles
                </button>
              </div>
            </div>
          );
        })}
        {filteredJobs.length === 0 && (
          <div className="text-center text-gray-500 py-10">
            No se encontraron empleos que coincidan con tu búsqueda.
          </div>
        )}
      </div>
    </div>
  );
};

export default Empleos;

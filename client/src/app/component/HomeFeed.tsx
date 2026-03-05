import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, Plus, ChevronDown, TrendingUp, Zap, LogOut, User as UserIcon 
} from 'lucide-react';

// Interface sesuai dengan Task Schema di Backend
interface ITask {
  _id: string;
  title: string;
  description: string;
  location: string;
  budget: number;
  status: string;
  requesterName: string;
  createdAt: string;
}

export function HomeFeed() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string>('Semua Lokasi');
  const [showLocationMenu, setShowLocationMenu] = useState(false);

  // Daftar lokasi di area Kukusan Beji
  const locations = ['Gang H. Amat', 'Kukusan Teknik', 'Kukusan Kelurahan', 'Jalan Palakali'];

  useEffect(() => {
    // Mengecek status login dari localStorage
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);

    const fetchTasks = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/tasks');
        const json = await response.json();
        if (json.success) {
          setTasks(json.data);
        }
      } catch (error) {
        console.error('Gagal mengambil data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/login');
  };

  const filteredTasks = selectedLocation === 'Semua Lokasi' 
    ? tasks 
    : tasks.filter(task => task.location === selectedLocation);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    
    if (diffMins < 1) return `Baru saja`;
    if (diffMins < 60) return `${diffMins} menit lalu`;
    if (diffHours < 24) return `${diffHours} jam lalu`;
    return `${Math.floor(diffHours / 24)} hari lalu`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30 pb-24">
      {/* Top Profile Bar */}
      <div className="sticky top-0 z-20 backdrop-blur-xl bg-white/80 border-b border-gray-100 shadow-sm">
        <div className="px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-tr from-[#FF8C00] to-[#FF6B00] rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/20">
              <UserIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Warga Beji</p>
              <p className="text-sm font-bold text-gray-700">
                {isLoggedIn ? 'Online' : 'Tamu'}
              </p>
            </div>
          </div>
          
          {isLoggedIn ? (
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-black hover:bg-red-100 transition-all active:scale-95"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          ) : (
            <button 
              onClick={() => navigate('/login')}
              className="px-5 py-2 bg-[#FF8C00] text-white rounded-xl text-xs font-black shadow-md shadow-orange-500/20 active:scale-95"
            >
              Masuk
            </button>
          )}
        </div>

        {/* Brand & Stats Header */}
        <div className="px-5 py-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent">
                Kukusan-Go
              </h1>
              <p className="text-xs text-gray-500 mt-0.5 font-medium">Komunitas gotong-royong digital</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full text-white text-xs font-bold shadow-md">
              <TrendingUp className="w-3.5 h-3.5" />
              {loading ? '...' : filteredTasks.length} Tugas
            </div>
          </div>
          
          {/* Location Selector */}
          <div className="relative">
            <button
              onClick={() => setShowLocationMenu(!showLocationMenu)}
              className="flex items-center gap-3 px-5 py-3.5 bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-2xl w-full shadow-sm border border-gray-200/50 hover:shadow-md transition-all active:scale-[0.99]"
            >
              <div className="p-2 bg-white rounded-xl shadow-sm">
                <MapPin className="w-4 h-4 text-[#FF8C00]" />
              </div>
              <span className="flex-1 text-left text-sm font-bold text-gray-700">{selectedLocation}</span>
              <ChevronDown className={`w-4 h-4 text-gray-600 transition-transform ${showLocationMenu ? 'rotate-180' : ''}`} />
            </button>

            {showLocationMenu && (
              <div className="absolute top-full mt-2 w-full bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-200/50 overflow-hidden z-30">
                <button
                  onClick={() => {
                    setSelectedLocation('Semua Lokasi');
                    setShowLocationMenu(false);
                  }}
                  className="w-full px-5 py-4 text-left hover:bg-orange-50 text-sm font-bold text-gray-700 transition-all"
                >
                  Semua Lokasi
                </button>
                {locations.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      setSelectedLocation(loc);
                      setShowLocationMenu(false);
                    }}
                    className="w-full px-5 py-4 text-left hover:bg-orange-50 text-sm font-bold text-gray-700 transition-all"
                  >
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Task Cards Section */}
      <div className="px-5 pt-6 space-y-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF8C00] mb-2"></div>
            <p className="text-sm font-medium">Mencari tugas di Beji...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium text-sm">Belum ada tugas di lokasi ini.</p>
          </div>
        ) : (
          filteredTasks.map((task, index) => (
            <div
              key={task._id}
              onClick={() => navigate(`/task/${task._id}`)}
              className="group relative bg-white rounded-3xl p-5 shadow-lg hover:shadow-2xl border border-gray-100 cursor-pointer transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF8C00] via-[#FF6B00] to-[#FF8C00] rounded-t-3xl"></div>
              
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg flex-1 pr-2 text-gray-800 group-hover:text-[#FF8C00] transition-colors line-clamp-2">
                  {task.title}
                </h3>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 rounded-full">
                  <Zap className="w-3 h-3 text-gray-500" />
                  <span className="text-xs text-gray-600 font-semibold whitespace-nowrap">
                    {getTimeAgo(task.createdAt)}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-orange-50 to-orange-100/50 rounded-xl border border-orange-200/50">
                  <MapPin className="w-3.5 h-3.5 text-[#FF8C00]" />
                  <span className="text-xs font-bold text-[#FF8C00]">{task.location}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div>
                  <p className="text-xs text-gray-500 font-medium mb-0.5">Upah</p>
                  <div className="text-2xl font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent">
                    {formatCurrency(task.budget)}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/task/${task._id}`);
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white rounded-2xl font-bold text-sm shadow-lg shadow-orange-500/30 active:scale-95 transition-all"
                >
                  Ambil
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => navigate('/create')}
        className="fixed bottom-8 right-6 w-16 h-16 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] rounded-2xl shadow-2xl shadow-orange-500/40 flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group z-30"
        aria-label="Buat tugas baru"
      >
        <Plus className="w-7 h-7 text-white group-hover:rotate-90 transition-transform duration-300" />
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] animate-ping opacity-20"></div>
      </button>
    </div>
  );
}
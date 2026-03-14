import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, Plus, ChevronDown, TrendingUp, Zap, LogOut, User as UserIcon, Star, Loader2 
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ITask {
  _id: string;
  title: string;
  description: string;
  location: string;
  budget: number;
  status: string;
  requesterName: string;
  user: string; // ID Pembuat Tugas
  createdAt: string;
  review?: {
    rating: number;
    comment: string;
  };
}

export function HomeFeed() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState<string>('Tamu');
  const [currentUserId, setCurrentUserId] = useState<string | null>(null); // State ID Nayet
  const [selectedLocation, setSelectedLocation] = useState<string>('Semua Lokasi');
  const [showLocationMenu, setShowLocationMenu] = useState(false);

  const locations = ['Gang H. Amat', 'Kukusan Teknik', 'Kukusan Kelurahan', 'Jalan Palakali'];

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedName = localStorage.getItem('userName');
    const storedId = localStorage.getItem('userId');
    
    setIsLoggedIn(!!token);
    if (token && storedName) {
      setUserName(storedName);
      setCurrentUserId(storedId); // Simpan ID untuk validasi
    }

    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/tasks');
      const json = await response.json();
      if (json.success) {
        setTasks(json.data);
      }
    } catch (error) {
      toast.error('Gagal mengambil data dari server');
    } finally {
      setLoading(false);
    }
  };

  const handleTakeTask = async (e: React.MouseEvent, taskId: string) => {
    e.stopPropagation(); 
    const token = localStorage.getItem('token');
    
    if (!token) {
      toast.error('Login dulu untuk ambil tugas ya!');
      navigate('/login');
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'taken' })
      });

      const json = await res.json();
      if (json.success) {
        toast.success('Tugas berhasil diambil! 🛵');
        navigate('/profile');
      } else {
        toast.error(json.error || 'Gagal mengambil tugas');
      }
    } catch (err) {
      toast.error('Koneksi server bermasalah');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUserName('Tamu');
    navigate('/login');
  };

  const filteredTasks = selectedLocation === 'Semua Lokasi' 
    ? tasks 
    : tasks.filter(task => task.location === selectedLocation);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
    }).format(amount);
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return `Baru saja`;
    if (diffMins < 60) return `${diffMins} mnt lalu`;
    return `${Math.floor(diffMins / 60)} jam lalu`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-orange-50/50 pb-28 text-gray-800">
      <div className="sticky top-0 z-20 backdrop-blur-xl bg-white/90 border-b border-gray-100/80 shadow-sm">
        <div className="px-5 py-4 flex items-center justify-between">
          <div 
            onClick={() => isLoggedIn && navigate('/profile')}
            className={`flex items-center gap-3 ${isLoggedIn ? 'cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all duration-200' : ''}`}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#FF8C00] to-[#FF6B00] rounded-2xl flex items-center justify-center shadow-md shadow-orange-500/25 ring-2 ring-white">
              <UserIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Profil Saya</p>
              <p className="text-sm font-bold text-gray-800">{isLoggedIn ? userName : 'Tamu'}</p>
            </div>
          </div>
          
          {isLoggedIn ? (
            <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2.5 bg-red-50/80 text-red-600 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors duration-200 active:scale-95">
              <LogOut className="w-3.5 h-3.5" /> Keluar
            </button>
          ) : (
            <button onClick={() => navigate('/login')} className="px-5 py-2.5 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white rounded-xl text-xs font-bold shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-200 active:scale-95">
              Masuk
            </button>
          )}
        </div>

        <div className="px-5 pb-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent tracking-tight">Kukusan-Go</h1>
              <p className="text-xs text-gray-500 mt-0.5 font-medium">Bantu warga Kukusan hari ini</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/90 rounded-full text-xs font-bold text-gray-700 border border-gray-100 shadow-sm">
              <TrendingUp className="w-3.5 h-3.5 text-[#FF8C00]" /> {filteredTasks.length}
            </span>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setShowLocationMenu(!showLocationMenu)} 
              className="flex items-center gap-3 px-4 py-3.5 bg-white rounded-2xl w-full shadow-sm border border-gray-100 hover:border-orange-200/60 hover:shadow-md transition-all duration-200"
            >
              <MapPin className="w-4 h-4 text-[#FF8C00] shrink-0" />
              <span className="flex-1 text-left text-sm font-semibold text-gray-700">{selectedLocation}</span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${showLocationMenu ? 'rotate-180' : ''}`} />
            </button>

            {showLocationMenu && (
              <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-30">
                <button onClick={() => { setSelectedLocation('Semua Lokasi'); setShowLocationMenu(false); }} className="w-full px-4 py-3.5 text-left text-sm font-medium hover:bg-orange-50/80 transition-colors first:rounded-t-2xl">Semua Lokasi</button>
                {locations.map((loc) => (
                  <button key={loc} onClick={() => { setSelectedLocation(loc); setShowLocationMenu(false); }} className="w-full px-4 py-3.5 text-left text-sm font-medium hover:bg-orange-50/80 transition-colors last:rounded-b-2xl">{loc}</button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 pt-6 space-y-4">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-10 h-10 text-[#FF8C00] animate-spin" />
            <p className="text-sm text-gray-500 font-medium">Memuat tugas...</p>
          </div>
        ) : filteredTasks.map((task) => (
          <div
            key={task._id}
            onClick={() => navigate(`/task/${task._id}`)}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100/80 hover:shadow-md hover:border-orange-100/80 active:scale-[0.99] transition-all duration-200 cursor-pointer"
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-black text-gray-800 text-lg leading-tight flex-1 pr-4">{task.title}</h3>
              <span className="text-[10px] font-black text-gray-400 uppercase flex items-center gap-1">
                <Zap className="w-3 h-3" /> {getTimeAgo(task.createdAt)}
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-orange-50 rounded-full mb-4">
              <MapPin className="w-3 h-3 text-[#FF8C00]" />
              <span className="text-[10px] font-black text-[#FF8C00] uppercase tracking-tighter">{task.location}</span>
            </div>

            {task.status === 'completed' && task.review && (
              <div className="mb-4 p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < task.review!.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                  ))}
                  <span className="text-[10px] font-black text-emerald-700 ml-1 uppercase">Selesai</span>
                </div>
                <p className="text-[11px] text-emerald-800 font-medium italic line-clamp-1">"{task.review.comment}"</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
              <div>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Upah</p>
                <div className="text-xl font-black text-[#FF8C00]">{formatCurrency(task.budget)}</div>
              </div>
              
              {/* LOGIKA TOMBOL AMBIL DENGAN PROTEKSI TUGAS SENDIRI */}
              {task.status === 'open' ? (
                <>
                  {task.user === currentUserId ? (
                    <span className="px-5 py-2.5 bg-gray-100 rounded-xl text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                      Tugas Milikmu
                    </span>
                  ) : (
                    <button 
                      onClick={(e) => handleTakeTask(e, task._id)}
                      className="px-6 py-2.5 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white rounded-xl font-bold text-sm shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-200 active:scale-95"
                    >
                      Ambil
                    </button>
                  )}
                </>
              ) : (
                <span className="px-5 py-2.5 bg-gray-100 rounded-xl text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  {task.status === 'completed' ? 'Selesai' : 'Diambil'}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={() => navigate('/create')} 
        className="fixed bottom-8 right-6 w-14 h-14 bg-gradient-to-br from-[#FF8C00] to-[#FF6B00] rounded-2xl shadow-lg shadow-orange-500/30 flex items-center justify-center hover:scale-105 hover:shadow-xl hover:shadow-orange-500/40 active:scale-95 transition-all duration-200 z-30"
        aria-label="Buat tugas baru"
      >
        <Plus className="w-7 h-7 text-white" />
      </button>
    </div>
  );
}
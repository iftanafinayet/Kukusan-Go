import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Box, CheckCircle2, Clock, MapPin, Zap, Loader2 } from 'lucide-react';

interface ITask {
  _id: string;
  title: string;
  location: string;
  budget: number;
  status: string;
  createdAt: string;
}

export function MyTasks() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'created' | 'taken'>('created');
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchMyTasks = async () => {
      try {
        // Endpoint ini mengasumsikan backend kamu bisa memfilter berdasarkan user ID dari token
        const response = await fetch(`http://localhost:5000/api/tasks/my-tasks?type=${activeTab}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const json = await response.json();
        if (json.success) {
          setTasks(json.data);
        }
      } catch (error) {
        console.error('Gagal mengambil data tugas saya:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyTasks();
  }, [activeTab, navigate]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-orange-50/50 pb-16">
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-white/90 border-b border-gray-100/80 shadow-sm">
        <div className="px-5 py-4 flex items-center gap-3">
          <button onClick={() => navigate('/')} className="p-2.5 hover:bg-gray-100 rounded-xl transition-colors active:scale-95">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent">
            Aktivitas Saya
          </h1>
        </div>

        <div className="flex px-5 pb-2 gap-1">
          <button 
            onClick={() => setActiveTab('created')}
            className={`flex-1 py-3 px-4 rounded-t-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
              activeTab === 'created' 
                ? 'bg-white text-[#FF8C00] shadow-sm border border-b-0 border-gray-100' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Tugas Dibuat
          </button>
          <button 
            onClick={() => setActiveTab('taken')}
            className={`flex-1 py-3 px-4 rounded-t-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
              activeTab === 'taken' 
                ? 'bg-white text-[#FF8C00] shadow-sm border border-b-0 border-gray-100' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            Tugas Diambil
          </button>
        </div>
      </div>

      <div className="px-5 pt-6 space-y-4 bg-white/50 mx-5 rounded-t-2xl -mt-px min-h-[60vh]">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-10 h-10 text-[#FF8C00] animate-spin" />
            <p className="text-sm text-gray-500 font-medium">Memuat...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-16 px-6 bg-white rounded-2xl border border-dashed border-gray-200">
            <Box className="w-14 h-14 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500 font-semibold text-sm">Belum ada riwayat tugas</p>
            <p className="text-gray-400 text-xs mt-1">{activeTab === 'created' ? 'Posting tugas baru untuk memulai' : 'Ambil tugas dari feed untuk muncul di sini'}</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div 
              key={task._id} 
              onClick={() => navigate(`/task/${task._id}`)}
              className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-orange-100/80 cursor-pointer active:scale-[0.99] transition-all duration-200"
            >
              <div className="flex justify-between items-start gap-3">
                <h3 className="font-bold text-gray-800 line-clamp-1 flex-1">{task.title}</h3>
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold shrink-0 ${
                  task.status === 'open' ? 'bg-emerald-50 text-emerald-600' : 
                  task.status === 'taken' ? 'bg-amber-50 text-amber-600' : 'bg-gray-100 text-gray-500'
                }`}>
                  {task.status === 'open' ? 'Tersedia' : task.status === 'taken' ? 'Berjalan' : 'Selesai'}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-gray-400">
                  <MapPin className="w-3 h-3" />
                  <span className="text-[11px] font-bold">{task.location}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-400">
                  <Clock className="w-3 h-3" />
                  <span className="text-[11px] font-bold">{new Date(task.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 mt-1 border-t border-gray-100">
                <div className="text-lg font-bold text-[#FF8C00]">
                  {formatCurrency(task.budget)}
                </div>
                <Zap className="w-4 h-4 text-orange-400" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
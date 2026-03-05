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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30 pb-12">
      {/* Header */}
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-white/80 border-b border-gray-100 shadow-sm">
        <div className="px-5 py-4 flex items-center gap-3">
          <button onClick={() => navigate('/')} className="p-2 hover:bg-gray-100 rounded-xl transition-all">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent">
            Aktivitas Saya
          </h1>
        </div>

        {/* Tab Switcher */}
        <div className="flex px-5 pb-2 gap-4">
          <button 
            onClick={() => setActiveTab('created')}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-wider border-b-4 transition-all ${
              activeTab === 'created' ? 'border-[#FF8C00] text-[#FF8C00]' : 'border-transparent text-gray-400'
            }`}
          >
            Tugas Dibuat
          </button>
          <button 
            onClick={() => setActiveTab('taken')}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-wider border-b-4 transition-all ${
              activeTab === 'taken' ? 'border-[#FF8C00] text-[#FF8C00]' : 'border-transparent text-gray-400'
            }`}
          >
            Tugas Diambil
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pt-6 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#FF8C00] animate-spin" />
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <Box className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-400 font-bold text-sm">Belum ada riwayat tugas.</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div 
              key={task._id} 
              onClick={() => navigate(`/task/${task._id}`)}
              className="bg-white p-5 rounded-3xl shadow-lg border border-gray-50 flex flex-col gap-3 active:scale-[0.98] transition-all"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-gray-800 line-clamp-1 flex-1 pr-2">{task.title}</h3>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                  task.status === 'open' ? 'bg-green-100 text-green-600' : 
                  task.status === 'taken' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                }`}>
                  {task.status}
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

              <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                <div className="text-lg font-black text-[#FF8C00]">
                  {formatCurrency(task.budget)}
                </div>
                <div className="p-2 bg-orange-50 rounded-xl">
                  <Zap className="w-4 h-4 text-[#FF8C00]" />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
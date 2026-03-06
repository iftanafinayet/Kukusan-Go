import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Package, History, ArrowLeft, Loader2, CheckCircle2, Clock } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ITask {
  _id: string;
  title: string;
  budget: number;
  status: string;
  location: string;
}

export function Profile() {
  const navigate = useNavigate();
  const [data, setData] = useState({ activeTasks: [], historyTasks: [] });
  const [loading, setLoading] = useState(true);
  
  // Mengambil nama dari localStorage yang disimpan saat login
  const userName = localStorage.getItem('userName') || 'Warga Kukusan';

  useEffect(() => {
    const fetchProfileData = async () => {
      const token = localStorage.getItem('token');
      
      // Jika tidak ada token, arahkan kembali ke login
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const res = await fetch('http://localhost:5000/api/tasks/my-performance', {
          headers: { 
            'Authorization': `Bearer ${token}`
          }
        });
        
        const json = await res.json();

        // Jika token tidak valid atau expired (401), paksa logout
        if (res.status === 401) {
          localStorage.clear();
          navigate('/login');
          toast.error('Sesi telah berakhir, silakan login kembali');
          return;
        }

        if (json.success) {
          setData(json.data);
        } else {
          toast.error(json.error || 'Gagal memuat data profil');
        }
      } catch (err) {
        toast.error('Gagal terhubung ke server. Pastikan backend menyala.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [navigate]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <Loader2 className="w-10 h-10 text-[#FF8C00] animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30 pb-24">
      {/* Header Profil */}
      <div className="p-8 pt-16 text-center">
        <div className="w-28 h-28 bg-gradient-to-tr from-[#FF8C00] to-[#FF6B00] rounded-[40px] mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-orange-200 border-4 border-white">
          <User className="w-14 h-14 text-white" />
        </div>
        <h1 className="text-3xl font-black text-gray-800 tracking-tight">{userName}</h1>
        <p className="text-orange-600 text-sm font-black uppercase tracking-[3px] mt-2">Kukusan Beji Resident 🛵</p>
      </div>

      <div className="px-6 space-y-8">
        {/* Section: Tugas Aktif */}
        <section>
          <div className="flex items-center gap-3 mb-5 ml-2">
            <div className="p-2 bg-orange-100 rounded-xl">
              <Clock className="w-5 h-5 text-[#FF8C00]" />
            </div>
            <h3 className="font-black text-gray-800 text-lg uppercase tracking-wider">Sedang Dikerjakan</h3>
          </div>
          
          {data.activeTasks.length === 0 ? (
            <div className="p-10 text-center bg-white/60 backdrop-blur-md rounded-[32px] border-2 border-dashed border-gray-200 text-gray-400">
              <Package className="w-8 h-8 mx-auto mb-3 opacity-20" />
              <p className="text-sm font-bold">Lagi santai? Belum ada tugas nih.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {data.activeTasks.map((task: ITask) => (
                <div 
                  key={task._id} 
                  onClick={() => navigate(`/task/${task._id}`)} 
                  className="bg-white p-6 rounded-[32px] shadow-xl shadow-orange-500/5 border border-gray-50 active:scale-[0.97] transition-all cursor-pointer group"
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-black text-gray-800 group-hover:text-[#FF8C00] transition-colors">{task.title}</h4>
                    <span className="bg-orange-50 text-[#FF8C00] px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">Aktif</span>
                  </div>
                  <p className="text-2xl font-black text-[#FF8C00] mt-2">Rp {task.budget.toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section: Riwayat */}
        <section>
          <div className="flex items-center gap-3 mb-5 ml-2">
            <div className="p-2 bg-emerald-100 rounded-xl">
              <History className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="font-black text-gray-800 text-lg uppercase tracking-wider">Riwayat Selesai</h3>
          </div>
          
          {data.historyTasks.length === 0 ? (
            <p className="text-center py-6 text-gray-400 text-sm font-medium italic">Belum ada riwayat tugas yang selesai.</p>
          ) : (
            <div className="space-y-4">
              {data.historyTasks.map((task: ITask) => (
                <div key={task._id} className="bg-emerald-50/40 p-6 rounded-[32px] border border-emerald-100 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm">{task.title}</h4>
                    <p className="text-[10px] text-emerald-600 font-black uppercase tracking-[2px] mt-1">Status: Selesai</p>
                  </div>
                  <div className="bg-emerald-500 p-2 rounded-full">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Tombol Logout */}
        <button 
          onClick={() => { localStorage.clear(); navigate('/login'); }}
          className="w-full py-5 text-red-500 font-black text-sm hover:bg-red-50 rounded-[24px] border-2 border-transparent hover:border-red-100 transition-all uppercase tracking-widest"
        >
          Logout dari Akun
        </button>
      </div>

      {/* Floating Back Button */}
      <button 
        onClick={() => navigate('/')}
        className="fixed bottom-8 left-8 p-5 bg-white shadow-2xl rounded-full border border-gray-100 active:scale-90 transition-all z-30 group"
      >
        <ArrowLeft className="w-6 h-6 text-gray-800 group-hover:-translate-x-1 transition-transform" />
      </button>
    </div>
  );
}
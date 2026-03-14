import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Package, History, ArrowLeft, Loader2, CheckCircle2, 
  Clock, Check, Plus, ClipboardList, LayoutDashboard 
} from 'lucide-react';
import { toast } from 'react-hot-toast';

interface ITask {
  _id: string;
  title: string;
  budget: number;
  status: string;
  location: string;
  requesterName?: string;
}

export function Profile() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'performer' | 'requester'>('performer');
  
  // State untuk menampung 3 kategori data
  const [data, setData] = useState({ 
    activeTasks: [],    // Tugas orang lain yang sedang kamu kerjakan
    historyTasks: [],   // Tugas orang lain yang sudah kamu selesaikan
    myCreatedTasks: []  // Tugas yang kamu posting sendiri untuk warga lain
  });

  const userName = localStorage.getItem('userName') || 'Warga Kukusan';

  const fetchProfileData = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    try {
      // 1. Ambil data performa (tugas yang diambil)
      const resPerf = await fetch('http://localhost:5000/api/tasks/my-performance', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const jsonPerf = await resPerf.json();

      // 2. Ambil data tugas yang dibuat sendiri
      const resCreated = await fetch('http://localhost:5000/api/tasks/my-tasks', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const jsonCreated = await resCreated.json();

      if (jsonPerf.success && jsonCreated.success) {
        setData({
          activeTasks: jsonPerf.data.activeTasks,
          historyTasks: jsonPerf.data.historyTasks,
          myCreatedTasks: jsonCreated.data
        });
      }
    } catch (err) {
      toast.error('Gagal memuat data Kukusan-Go');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  const handleFinishTask = async (e: React.MouseEvent, taskId: string) => {
    e.stopPropagation();
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'completed' })
      });
      if ((await res.json()).success) {
        toast.success('Tugas selesai! Saldo bertambah. 🛵');
        fetchProfileData();
      }
    } catch (err) {
      toast.error('Gagal menyelesaikan tugas');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <Loader2 className="w-10 h-10 text-[#FF8C00] animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-orange-50/50 pb-32 text-gray-800">
      <div className="p-8 pt-12 text-center">
        <div className="w-24 h-24 bg-gradient-to-br from-[#FF8C00] to-[#FF6B00] rounded-2xl mx-auto mb-5 flex items-center justify-center shadow-lg shadow-orange-500/25 ring-2 ring-white">
          <User className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-2xl font-black text-gray-800 tracking-tight">{userName}</h1>
        <p className="text-orange-600 text-xs font-bold uppercase tracking-wider mt-1">Kukusan Beji Resident</p>

        <button 
          onClick={() => navigate('/create')}
          className="mt-5 mx-auto flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white rounded-xl font-bold text-xs shadow-md shadow-orange-500/25 hover:shadow-lg hover:shadow-orange-500/30 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" /> Posting Tugas Baru
        </button>
      </div>

      <div className="px-5 mb-6 flex gap-2">
        <button 
          onClick={() => setActiveTab('performer')}
          className={`flex-1 py-3.5 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all duration-200 ${activeTab === 'performer' ? 'bg-gray-800 text-white shadow-md' : 'bg-white text-gray-400 border border-gray-100 hover:border-gray-200'}`}
        >
          Tugas Yang Diambil
        </button>
        <button 
          onClick={() => setActiveTab('requester')}
          className={`flex-1 py-3.5 rounded-xl font-bold text-[10px] uppercase tracking-wider transition-all duration-200 ${activeTab === 'requester' ? 'bg-gray-800 text-white shadow-md' : 'bg-white text-gray-400 border border-gray-100 hover:border-gray-200'}`}
        >
          Tugas Buatan Saya
        </button>
      </div>

      <div className="px-6 space-y-8">
        {activeTab === 'performer' ? (
          <>
            {/* Section: Sedang Dikerjakan (Role: Performer) */}
            <section>
              <div className="flex items-center gap-3 mb-5 ml-2">
                <div className="p-2 bg-orange-100 rounded-xl"><Clock className="w-5 h-5 text-[#FF8C00]" /></div>
                <h3 className="font-black text-gray-800 text-lg uppercase tracking-wider">Sedang Dikerjakan</h3>
              </div>
              {data.activeTasks.length === 0 ? (
                <div className="p-10 text-center bg-white/60 backdrop-blur-md rounded-[32px] border-2 border-dashed border-gray-200 text-gray-400">
                  <Package className="w-8 h-8 mx-auto mb-3 opacity-20" />
                  <p className="text-sm font-bold">Belum ada tugas yang kamu ambil.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {data.activeTasks.map((task: ITask) => (
                    <div key={task._id} onClick={() => navigate(`/task/${task._id}`)} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-orange-100/80 cursor-pointer active:scale-[0.99] transition-all duration-200">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-black text-gray-800">{task.title}</h4>
                          <p className="text-xl font-black text-[#FF8C00]">Rp {task.budget.toLocaleString()}</p>
                        </div>
                        <button onClick={(e) => handleFinishTask(e, task._id)} className="bg-emerald-500 text-white p-2.5 rounded-xl shadow-md hover:bg-emerald-600 active:scale-95 transition-all"><Check className="w-5 h-5" /></button>
                      </div>
                      <span className="bg-orange-50 text-[#FF8C00] px-3 py-1 rounded-full text-[10px] font-black uppercase">Aktif</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Section: Riwayat Selesai (Role: Performer) */}
            <section>
              <div className="flex items-center gap-3 mb-5 ml-2">
                <div className="p-2 bg-emerald-100 rounded-xl"><History className="w-5 h-5 text-emerald-600" /></div>
                <h3 className="font-black text-gray-800 text-lg uppercase tracking-wider">Riwayat Selesai</h3>
              </div>
              {data.historyTasks.length === 0 ? (
                <p className="text-center py-6 text-gray-400 text-sm font-medium italic">Belum ada riwayat tugas selesai.</p>
              ) : (
                <div className="space-y-4">
                  {data.historyTasks.map((task: ITask) => (
                    <div key={task._id} className="bg-emerald-50/60 p-5 rounded-2xl border border-emerald-100 flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-gray-800 text-sm">{task.title}</h4>
                        <p className="text-[10px] text-emerald-600 font-black uppercase tracking-[2px] mt-1">Status: Selesai</p>
                      </div>
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        ) : (
          /* Section: Tugas Buatan Saya (Role: Requester) */
          <section>
            <div className="flex items-center gap-3 mb-5 ml-2">
              <div className="p-2 bg-blue-100 rounded-xl"><ClipboardList className="w-5 h-5 text-blue-600" /></div>
              <h3 className="font-black text-gray-800 text-lg uppercase tracking-wider">Daftar Postingan</h3>
            </div>
            {data.myCreatedTasks.length === 0 ? (
              <div className="p-10 text-center bg-white/60 rounded-[32px] border-2 border-dashed border-gray-200 text-gray-400">
                <p className="text-sm font-bold text-gray-400">Kamu belum pernah posting tugas.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {data.myCreatedTasks.map((task: ITask) => (
                  <div key={task._id} onClick={() => navigate(`/task/${task._id}`)} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-orange-100/80 cursor-pointer flex justify-between items-center transition-all duration-200">
                    <div>
                      <h4 className="font-black text-gray-800 text-sm">{task.title}</h4>
                      <div className="flex gap-2 mt-2">
                        <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-md ${task.status === 'open' ? 'bg-blue-50 text-blue-600' : task.status === 'taken' ? 'bg-orange-50 text-orange-600' : 'bg-emerald-50 text-emerald-600'}`}>
                          {task.status}
                        </span>
                        <span className="text-[10px] font-bold text-gray-400 tracking-tighter">Rp {task.budget.toLocaleString()}</span>
                      </div>
                    </div>
                    <LayoutDashboard className="w-5 h-5 text-gray-300" />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Tombol Keluar */}
        <button 
          onClick={() => { localStorage.clear(); navigate('/login'); }}
          className="w-full py-4 text-red-600 font-bold text-sm hover:bg-red-50 rounded-2xl transition-colors mt-10"
        >
          Keluar dari Akun
        </button>
      </div>

      {/* Floating Back Button */}
      <button onClick={() => navigate('/')} className="fixed bottom-8 left-6 p-4 bg-white shadow-lg rounded-full border border-gray-100 hover:shadow-xl hover:border-gray-200 active:scale-95 transition-all z-30">
        <ArrowLeft className="w-5 h-5 text-gray-700" />
      </button>
    </div>
  );
}
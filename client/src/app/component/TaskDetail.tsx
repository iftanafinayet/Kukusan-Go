import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, User, Clock, CheckCircle, DollarSign, Info, Loader2, Image as ImageIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

interface ITask {
  _id: string;
  title: string;
  description: string;
  location: string;
  budget: number;
  status: string;
  requesterName: string;
  createdAt: string;
  imageUrl?: string;
}

export function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState<ITask | null>(null);
  const [loading, setLoading] = useState(true);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const fetchTaskDetail = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/tasks/${id}`);
        const json = await response.json();
        if (json.success) {
          setTask(json.data);
          // Jika status sudah taken, anggap sudah accepted secara UI
          if (json.data.status === 'taken') setAccepted(true);
        }
      } catch (error) {
        toast.error('Gagal memuat detail tugas');
      } finally {
        setLoading(false);
      }
    };
    fetchTaskDetail();
  }, [id]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDateTime = (dateString: string) => {
    return new Intl.DateTimeFormat('id-ID', {
      dateStyle: 'medium', timeStyle: 'short',
    }).format(new Date(dateString));
  };

  const handleAcceptTask = async () => {
    const token = localStorage.getItem('token');
    if (!token) { navigate('/login'); return; }

    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'taken' }),
      });

      const json = await response.json();
      if (json.success) {
        setAccepted(true);
        toast.success('Berhasil! Segera hubungi pemberi tugas.');
        setTimeout(() => navigate('/'), 2000);
      }
    } catch (error) {
      toast.error('Koneksi bermasalah');
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <Loader2 className="w-10 h-10 text-[#FF8C00] animate-spin" />
    </div>
  );

  if (!task) return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30 flex items-center justify-center">
      <div className="text-center px-6">
        <Info className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-600 mb-6 font-bold">Tugas tidak ditemukan</p>
        <button onClick={() => navigate('/')} className="px-8 py-3 bg-[#FF8C00] text-white rounded-2xl font-bold">Kembali</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30 pb-32">
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-white/80 border-b border-white/20 shadow-lg">
        <div className="px-5 py-4 flex items-center gap-3">
          <button onClick={() => navigate('/')} className="p-2.5 hover:bg-gray-100 rounded-2xl active:scale-95 transition-all">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent">Detail Tugas</h1>
        </div>
      </div>

      {/* RENDER FOTO SESUAI DESAIN KAMU */}
      {task.imageUrl ? (
        <div className="w-full h-72 bg-gray-200 overflow-hidden relative">
          <img src={task.imageUrl} alt={task.title} className="w-full h-full object-cover" />
          <div className="absolute bottom-4 left-4 px-4 py-2 bg-black/50 backdrop-blur-md rounded-xl text-white text-xs font-bold flex items-center gap-2">
            <ImageIcon className="w-3 h-3" /> Foto Lokasi/Barang
          </div>
        </div>
      ) : (
        <div className="relative w-full h-64 bg-gradient-to-br from-orange-400 to-orange-200 overflow-hidden flex items-center justify-center">
          <div className="text-center backdrop-blur-sm bg-white/30 px-8 py-6 rounded-3xl border border-white/50 shadow-2xl">
            <MapPin className="w-8 h-8 text-[#FF8C00] mx-auto mb-2" />
            <p className="font-black text-gray-800 text-lg">{task.location}</p>
          </div>
        </div>
      )}

      {/* SISA UI TETAP SAMA */}
      <div className="px-5 py-6 space-y-5">
        <div className="bg-white rounded-[32px] p-6 shadow-xl border border-gray-100">
          <h2 className="text-2xl font-black mb-4 text-gray-800 leading-tight">{task.title}</h2>
          <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-2xl border border-orange-100">
            <DollarSign className="w-6 h-6 text-[#FF8C00]" />
            <div>
              <p className="text-[10px] text-orange-600 font-black uppercase tracking-widest">Budget Upah</p>
              <div className="text-3xl font-black text-[#FF8C00]">{formatCurrency(task.budget)}</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[32px] p-6 shadow-xl border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-6 bg-[#FF8C00] rounded-full"></div>
            <h3 className="font-black text-gray-800">Deskripsi</h3>
          </div>
          <p className="text-gray-600 leading-relaxed font-medium">{task.description}</p>
        </div>

        <div className="bg-white rounded-[32px] p-6 shadow-xl border border-gray-100 space-y-4">
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <User className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase">Pemohon</p>
              <p className="font-bold text-gray-800">{task.requesterName}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <Clock className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-[10px] text-gray-400 font-black uppercase">Diposting Pada</p>
              <p className="font-bold text-gray-800">{formatDateTime(task.createdAt)}</p>
            </div>
          </div>
        </div>

        {accepted && (
          <div className="bg-emerald-50 rounded-[32px] p-6 border-2 border-emerald-500 shadow-xl animate-bounce">
            <div className="flex items-center gap-4">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
              <p className="font-black text-emerald-800 text-lg">Tugas Diterima! Cek "Tugas Saya"</p>
            </div>
          </div>
        )}
      </div>

      {!accepted && task.status === 'open' && (
        <div className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-white/80 border-t border-gray-100 px-5 py-5 pb-8">
          <button
            onClick={handleAcceptTask}
            className="w-full py-5 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white rounded-[24px] font-black text-lg shadow-xl shadow-orange-500/40 active:scale-95 transition-all"
          >
            Terima Tugas Sekarang
          </button>
        </div>
      )}
    </div>
  );
}
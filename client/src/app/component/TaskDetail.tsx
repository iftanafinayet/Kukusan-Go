import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, User, Clock, CheckCircle, DollarSign, Info, Loader2, Image as ImageIcon, Send, Star, AlertCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { toast } from 'react-hot-toast';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

interface ITask {
  _id: string;
  title: string;
  description: string;
  location: string;
  budget: number;
  status: string;
  requesterName: string;
  user: any; 
  createdAt: string;
  imageUrl?: string;
  review?: {
    rating: number;
    comment: string;
  };
}

interface IMessage {
  sender: string;
  text: string;
}

export function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState<ITask | null>(null);
  const [loading, setLoading] = useState(true);
  const [accepted, setAccepted] = useState(false);
  
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  // Ambil ID Nayet untuk pengecekan kepemilikan
  const currentUserId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchTaskDetail = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/tasks/${id}`);
        const json = await response.json();
        if (json.success) {
          setTask(json.data);
          // Jika status sudah diambil atau selesai, anggap sudah diterima
          if (json.data.status === 'taken' || json.data.status === 'completed') setAccepted(true);
          
          // Bergabung ke room tugas
          socket.emit('join_task', id);
        }
      } catch (error) {
        toast.error('Gagal memuat detail tugas');
      } finally {
        setLoading(false);
      }
    };
    fetchTaskDetail();

    // LOGIC BARU: Memuat pesan lama dari database saat pertama join
    socket.on('load_messages', (oldMessages: IMessage[]) => {
      setMessages(oldMessages);
    });

    // Listener pesan real-time tetap ada
    socket.on('receive_message', (data: IMessage) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => { 
      socket.off('load_messages'); // Bersihkan listener saat unmount
      socket.off('receive_message'); 
    };
  }, [id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMessage = {
      taskId: id,
      sender: localStorage.getItem('userName') || 'Warga',
      text: inputText
    };

    // Dikirim ke backend untuk disimpan di MongoDB
    socket.emit('send_message', newMessage);
    setInputText('');
  };

  const handleAcceptTask = async () => {
    // Keamanan tambahan: Cek isOwner sebelum fetch
    if (isOwner) {
      toast.error('Gak boleh ambil tugas sendiri ya, Nayet! 🛵');
      return;
    }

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
        setTask(json.data);
        toast.success('Berhasil! Koordinasi lewat chat di bawah.');
      } else {
        toast.error(json.error || 'Gagal mengambil tugas');
      }
    } catch (error) {
      toast.error('Koneksi bermasalah');
    }
  };

  const handleSubmitReview = async () => {
    const token = localStorage.getItem('token');
    if (!token) { toast.error('Sesi berakhir, silakan login kembali'); return; }
    
    setSubmittingReview(true);
    try {
      const response = await fetch(`http://localhost:5000/api/tasks/${id}/review`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          rating: Number(rating),
          comment: comment.trim() 
        }),
      });

      const json = await response.json();
      if (response.ok && json.success) {
        setTask(json.data);
        toast.success('Tugas selesai! Terima kasih ulasannya.');
      } else {
        toast.error(json.error || 'Gagal mengirim ulasan');
      }
    } catch (error) {
      toast.error('Gagal menyambung ke server');
    } finally {
      setSubmittingReview(false);
    }
  };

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

  // Variabel penentu apakah Nayet adalah pembuat tugas ini
  const isOwner = task.user?.toString() === currentUserId?.toString();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-orange-50/50 pb-32">
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-white/90 border-b border-gray-100/80 shadow-sm">
        <div className="px-5 py-4 flex items-center gap-3">
          <button onClick={() => navigate('/')} className="p-2.5 hover:bg-gray-100 rounded-2xl active:scale-95 transition-all">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent">Detail Tugas</h1>
        </div>
      </div>

      {/* Tampilan Header (Gambar atau Lokasi) */}
      {task.imageUrl ? (
        <div className="w-full h-72 bg-gray-200 overflow-hidden relative">
          <img src={task.imageUrl} alt={task.title} className="w-full h-full object-cover" />
          <div className="absolute bottom-4 left-4 px-4 py-2 bg-black/50 backdrop-blur-md rounded-xl text-white text-xs font-bold flex items-center gap-2">
            <ImageIcon className="w-3 h-3" /> Foto Lokasi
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

      <div className="px-5 py-6 space-y-5">
        {/* Info Utama */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-black text-gray-800 leading-tight flex-1">{task.title}</h2>
            {task.status === 'completed' && (
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ml-2 whitespace-nowrap">Selesai</span>
            )}
          </div>
          <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-2xl border border-orange-100">
            <DollarSign className="w-6 h-6 text-[#FF8C00]" />
            <div>
              <p className="text-[10px] text-orange-600 font-black uppercase tracking-widest">Budget Upah</p>
              <div className="text-3xl font-black text-[#FF8C00]">{formatCurrency(task.budget)}</div>
            </div>
          </div>
        </div>

        {/* Deskripsi */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-6 bg-[#FF8C00] rounded-full"></div>
            <h3 className="font-black text-gray-800">Deskripsi</h3>
          </div>
          <p className="text-gray-600 leading-relaxed font-medium">{task.description}</p>
        </div>

        {/* Chat Koordinasi (Muncul jika sudah diambil) */}
        {(accepted || isOwner) && (
          <div className="bg-white rounded-[32px] p-6 shadow-xl border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-6 bg-[#FF8C00] rounded-full"></div>
              <h3 className="font-black text-gray-800">Chat Koordinasi</h3>
            </div>
            <div className="h-64 overflow-y-auto mb-4 space-y-3 p-2 border-b border-gray-50 scrollbar-hide">
              {messages.length === 0 ? (
                <p className="text-center text-gray-400 text-sm py-10 italic">Belum ada percakapan...</p>
              ) : (
                messages.map((msg, idx) => (
                  <div key={idx} className={`flex flex-col ${msg.sender === localStorage.getItem('userName') ? 'items-end' : 'items-start'}`}>
                    <span className="text-[10px] font-black text-gray-400 uppercase mb-1">{msg.sender}</span>
                    <div className={`px-4 py-2 rounded-2xl max-w-[80%] text-sm font-medium ${msg.sender === localStorage.getItem('userName') ? 'bg-[#FF8C00] text-white rounded-tr-none shadow-md shadow-orange-200' : 'bg-gray-100 text-gray-800 rounded-tl-none'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))
              )}
              <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} placeholder="Tulis pesan..." className="flex-1 bg-gray-50 border-2 border-transparent rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-[#FF8C00] focus:outline-none transition-all"/>
              <button type="submit" className="p-3 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white rounded-xl hover:shadow-md active:scale-95 transition-all"><Send className="w-5 h-5" /></button>
            </form>
          </div>
        )}

        {/* Panel Review untuk Pemilik Tugas */}
        {task.status === 'taken' && isOwner && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border-2 border-emerald-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
              <h3 className="font-black text-gray-800">Selesaikan Tugas</h3>
            </div>
            <div className="flex gap-2 mb-5 justify-center bg-gray-50 py-4 rounded-2xl">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => setRating(star)} className="hover:scale-110 active:scale-95 transition-transform">
                  <Star className={`w-8 h-8 ${rating >= star ? 'fill-amber-400 text-amber-400' : 'text-gray-300 hover:text-gray-400'}`} />
                </button>
              ))}
            </div>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Beri ulasan singkat..." className="w-full bg-gray-50 border-none rounded-2xl p-4 text-sm mb-4 outline-none focus:ring-2 focus:ring-emerald-500 min-h-[100px]"/>
            <button onClick={handleSubmitReview} disabled={submittingReview} className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-black shadow-lg shadow-emerald-500/20 active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-2">
              {submittingReview ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Selesaikan & Kirim Ulasan'}
            </button>
          </div>
        )}

        {/* Tampilan Review Jika Sudah Selesai */}
        {task.status === 'completed' && task.review && (
          <div className="bg-emerald-50/80 rounded-2xl p-6 border border-emerald-100">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <h3 className="font-black text-emerald-800">Ulasan Selesai</h3>
            </div>
            <div className="flex gap-1 mb-2">
              {[...Array(task.review.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-gray-700 text-sm font-medium italic">"{task.review.comment}"</p>
          </div>
        )}

        {/* Info Pembuat & Waktu */}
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
      </div>

      {/* FOOTER ACTION: Kondisional berdasarkan kepemilikan */}
      {!accepted && task.status === 'open' && (
        <div className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-white/95 border-t border-gray-100 px-5 py-5 pb-8 z-30 max-w-lg mx-auto">
          {isOwner ? (
            <div className="w-full py-4 bg-gray-100 text-gray-500 rounded-2xl font-bold flex items-center justify-center gap-3 border border-gray-200">
              <AlertCircle className="w-5 h-5" />
              <span className="text-sm">Tugas Milikmu Sendiri</span>
            </div>
          ) : (
            <button
              onClick={handleAcceptTask}
              className="w-full py-4 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white rounded-2xl font-bold text-base shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 active:scale-[0.99] transition-all"
            >
              Terima Tugas Sekarang
            </button>
          )}
        </div>
      )}
    </div>
  );
}
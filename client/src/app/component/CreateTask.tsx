import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, CheckCircle, FileText, MapPin, 
  DollarSign, User, Loader2, ImagePlus, X 
} from 'lucide-react';
import { toast } from 'react-hot-toast';

export function CreateTask() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // State untuk Gambar
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const locations = ['Gang H. Amat', 'Kukusan Teknik', 'Kukusan Kelurahan', 'Jalan Palakali'];

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    budget: '',
  });

  // Handle Perubahan Gambar
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // Limit 2MB
        toast.error("Ukuran file terlalu besar (Maks 2MB)");
        return;
      }
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Menggunakan FormData karena ada pengiriman file biner
    const formDataToSend = new FormData();
    formDataToSend.append('title', formData.title);
    formDataToSend.append('description', formData.description);
    formDataToSend.append('location', formData.location);
    formDataToSend.append('budget', formData.budget);
    
    if (image) {
      formDataToSend.append('image', image);
    }

    try {
      const response = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: {
          // 'Content-Type' tidak perlu diatur manual jika menggunakan FormData
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Tugas berhasil diposting ke warga!');
        setSubmitted(true);
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        const msg = data.error || 'Gagal membuat tugas';
        setError(msg);
        toast.error(msg);
      }
    } catch (err) {
      setError('Terjadi kesalahan koneksi ke server');
      toast.error('Gagal terhubung ke backend');
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = 
    formData.title.trim() !== '' &&
    formData.description.trim() !== '' &&
    formData.location !== '' &&
    formData.budget !== '' &&
    parseInt(formData.budget) > 0 &&
    !loading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-orange-50/50 pb-32">
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-white/90 border-b border-gray-100/80 shadow-sm">
        <div className="px-5 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="p-2.5 hover:bg-gray-100 rounded-2xl transition-colors active:scale-95"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-lg font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent">
            Buat Tugas Baru
          </h1>
        </div>
      </div>

      <div className="px-5 py-6">
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Input Foto Tugas */}
            <div className="mb-4">
              <label className="flex items-center gap-2 text-sm font-black text-gray-700 mb-3">
                <ImagePlus className="w-4 h-4 text-[#FF8C00]" />
                Foto Pendukung (Opsional)
              </label>
              
              {!preview ? (
                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-200 rounded-2xl cursor-pointer hover:border-orange-300 hover:bg-orange-50/50 transition-all bg-white">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <ImagePlus className="w-10 h-10 text-gray-300 mb-2" />
                    <p className="text-xs text-gray-500 font-medium">TAP UNTUK UNGGAH FOTO (OPSIONAL)</p>
                  </div>
                  <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                </label>
              ) : (
                <div className="relative w-full h-52 rounded-3xl overflow-hidden shadow-xl group">
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                  <button 
                    type="button"
                    onClick={() => { setImage(null); setPreview(null); }}
                    className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-xl shadow-lg active:scale-90 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Title Input */}
            <div>
              <label htmlFor="title" className="flex items-center gap-2 text-sm font-black text-gray-700 mb-3">
                <FileText className="w-4 h-4 text-[#FF8C00]" />
                Judul Tugas *
              </label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Contoh: Angkat Galon Lantai 3"
                className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#FF8C00] transition-all font-medium shadow-sm"
                required
              />
            </div>

            {/* Description Textarea */}
            <div>
              <label htmlFor="description" className="flex items-center gap-2 text-sm font-black text-gray-700 mb-3">
                <FileText className="w-4 h-4 text-[#FF8C00]" />
                Deskripsi Lengkap *
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Jelaskan detail tugas..."
                rows={4}
                className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#FF8C00] focus:ring-2 focus:ring-orange-500/20 transition-all resize-none font-medium"
                required
              />
            </div>

            {/* Location Select */}
            <div>
              <label htmlFor="location" className="flex items-center gap-2 text-sm font-black text-gray-700 mb-3">
                <MapPin className="w-4 h-4 text-[#FF8C00]" />
                Lokasi *
              </label>
              <select
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-5 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#FF8C00] transition-all font-bold text-gray-700 shadow-sm appearance-none"
                required
              >
                <option value="">Pilih lokasi...</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Budget Input */}
            <div>
              <label htmlFor="budget" className="flex items-center gap-2 text-sm font-black text-gray-700 mb-3">
                <DollarSign className="w-4 h-4 text-[#FF8C00]" />
                Budget (IDR) *
              </label>
              <div className="relative">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-black text-lg">Rp</div>
                <input
                  type="number"
                  id="budget"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  placeholder="0"
                  className="w-full pl-16 pr-5 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#FF8C00] focus:ring-2 focus:ring-orange-500/20 transition-all font-semibold text-lg"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={!isFormValid}
                className={`w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                  isFormValid
                    ? 'bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 active:scale-[0.99]'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Post ke Feed"}
              </button>
            </div>
          </form>
        ) : (
          <div className="pt-12 text-center">
            <div className="bg-white rounded-[40px] p-10 shadow-2xl border border-orange-100 flex flex-col items-center">
              <div className="w-24 h-24 mb-6 bg-green-50 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h2 className="text-2xl font-black text-gray-800 mb-2">Tugas Berhasil!</h2>
              <p className="text-gray-500 font-medium">Mengarahkan kembali ke beranda...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User, Loader2, ArrowLeft, GraduationCap, Home } from 'lucide-react';

export function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'mahasiswa'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.token);
        navigate('/');
      } else {
        setError(data.error || 'Gagal mendaftar. Silakan cek data kembali.');
      }
    } catch (err) {
      setError('Gagal terhubung ke server backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50/30 flex flex-col px-6 py-8">
      <button 
        onClick={() => navigate('/login')}
        className="mb-6 p-3 w-fit bg-white rounded-2xl shadow-sm border border-gray-100 active:scale-95 transition-all"
      >
        <ArrowLeft className="w-5 h-5 text-gray-600" />
      </button>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent">
          Gabung Kukusan-Go
        </h1>
        <p className="text-gray-500 font-medium mt-1 text-sm">Mulai bantu sesama warga Beji</p>
      </div>

      <div className="bg-white/80 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl shadow-orange-500/10 border border-white/50 mb-10">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold rounded-r-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Role Selector */}
          <div className="grid grid-cols-2 gap-3 mb-2">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: 'mahasiswa' })}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                formData.role === 'mahasiswa' 
                ? 'border-[#FF8C00] bg-orange-50' 
                : 'border-gray-100 bg-gray-50 opacity-60'
              }`}
            >
              <GraduationCap className={formData.role === 'mahasiswa' ? 'text-[#FF8C00]' : 'text-gray-400'} />
              <span className={`text-[10px] font-black uppercase tracking-wider ${formData.role === 'mahasiswa' ? 'text-[#FF8C00]' : 'text-gray-400'}`}>Mahasiswa</span>
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, role: 'warga' })}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                formData.role === 'warga' 
                ? 'border-[#FF8C00] bg-orange-50' 
                : 'border-gray-100 bg-gray-50 opacity-60'
              }`}
            >
              <Home className={formData.role === 'warga' ? 'text-[#FF8C00]' : 'text-gray-400'} />
              <span className={`text-[10px] font-black uppercase tracking-wider ${formData.role === 'warga' ? 'text-[#FF8C00]' : 'text-gray-400'}`}>Warga</span>
            </button>
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 mb-2 uppercase tracking-[1px]">
              <User className="w-3 h-3 text-[#FF8C00]" />
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-[#FF8C00] focus:outline-none transition-all font-medium text-sm"
              placeholder="Masukkan nama anda"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 mb-2 uppercase tracking-[1px]">
              <Mail className="w-3 h-3 text-[#FF8C00]" />
              Email
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-[#FF8C00] focus:outline-none transition-all font-medium text-sm"
              placeholder="nama@email.com"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 mb-2 uppercase tracking-[1px]">
              <Lock className="w-3 h-3 text-[#FF8C00]" />
              Password (Min 6 Karakter)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-5 py-3.5 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-[#FF8C00] focus:outline-none transition-all font-medium text-sm"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white rounded-2xl font-black text-md shadow-xl shadow-orange-500/30 active:scale-95 transition-all flex items-center justify-center gap-3 mt-4"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <UserPlus className="w-5 h-5" />
                Daftar Sekarang
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 font-medium">
            Sudah punya akun?{' '}
            <Link to="/login" className="text-[#FF8C00] font-black hover:underline">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
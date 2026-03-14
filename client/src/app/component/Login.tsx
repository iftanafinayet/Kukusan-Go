import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, Loader2, ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';

export function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        // Simpan data ke localStorage
        localStorage.setItem('token', data.token);
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('userId', data.user.id);

        toast.success('Selamat Datang di Kukusan-Go! 🚀');
        navigate('/');
      } else {
        const errorMsg = data.error || 'Email atau password salah';
        setError(errorMsg);
        toast.error(errorMsg);
      }
    } catch (err) {
      // Penutup catch untuk menangani error koneksi
      const connectionError = 'Gagal terhubung ke server. Pastikan backend menyala.';
      setError(connectionError);
      toast.error(connectionError);
    } finally {
      // Penutup finally untuk mematikan state loading
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50/80 via-white to-orange-50/50 flex flex-col px-6 py-10">
      <button 
        onClick={() => navigate('/')}
        className="mb-6 p-3 w-fit bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 transition-all active:scale-95"
      >
        <ArrowLeft className="w-5 h-5 text-gray-600" />
      </button>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-black bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] bg-clip-text text-transparent tracking-tight">
          Kukusan-Go
        </h1>
        <p className="text-gray-500 font-medium mt-2 text-sm">Masuk untuk membantu warga Beji</p>
      </div>

      <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-8 shadow-xl shadow-orange-500/5 border border-gray-100/80">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold rounded-r-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-xs font-black text-gray-700 mb-3 uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5 text-[#FF8C00]" />
              Email Mahasiswa / Warga
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-[#FF8C00] focus:ring-2 focus:ring-orange-500/20 focus:outline-none transition-all font-medium"
              placeholder="nama@email.com"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-xs font-black text-gray-700 mb-3 uppercase tracking-wider">
              <Lock className="w-3.5 h-3.5 text-[#FF8C00]" />
              Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-5 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:bg-white focus:border-[#FF8C00] focus:ring-2 focus:ring-orange-500/20 focus:outline-none transition-all font-medium"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 bg-gradient-to-r from-[#FF8C00] to-[#FF6B00] text-white rounded-2xl font-bold text-lg shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
          >
            {loading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                Masuk Sekarang
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 font-medium">
            Belum punya akun?{' '}
            <Link to="/register" className="text-[#FF8C00] font-black hover:underline">
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>

      <p className="mt-auto text-center text-[10px] text-gray-400 font-bold uppercase tracking-[2px]">
        Built for CCIT FTUI Community
      </p>
    </div>
  );
}
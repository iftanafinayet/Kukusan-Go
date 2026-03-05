import { AppRoutes } from './routes';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Konfigurasi Toaster dengan tema Kukusan-Go */}
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#333',
            borderRadius: '16px',
            fontWeight: 'bold',
            border: '1px solid #FF8C00',
          },
        }}
      />
      <main className="container mx-auto px-4 py-6">
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;
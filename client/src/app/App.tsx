import { AppRoutes } from './routes';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="min-h-screen antialiased">
      <Toaster 
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#1f2937',
            borderRadius: '16px',
            fontWeight: 600,
            border: '1px solid rgba(255, 140, 0, 0.2)',
            boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)',
          },
        }}
      />
      <main className="max-w-lg mx-auto min-h-screen">
        <AppRoutes />
      </main>
    </div>
  );
}

export default App;
import { AppRoutes } from './app/routes'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Navbar /> */}
      <main className="container mx-auto px-4 py-6">
        <AppRoutes />
      </main>
    </div>
  )
}

export default App
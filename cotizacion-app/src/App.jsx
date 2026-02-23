import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomeScreen from './components/HomeScreen';
import HistoryScreen from './components/HistoryScreen';
import ProductsScreen from './components/ProductsScreen';
import SettingsScreen from './components/SettingsScreen';
import './App.css';

function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen max-w-md mx-auto">
        {/* Main Content */}
        <main className="flex-grow overflow-y-auto pb-16">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/history" element={<HistoryScreen />} />
            <Route path="/products" element={<ProductsScreen />} />
            <Route path="/settings" element={<SettingsScreen />} />
          </Routes>
        </main>

        {/* Navigation Bar */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-3 px-6 flex justify-around items-center z-10 max-w-md mx-auto">
          <Link to="/" className="flex flex-col items-center text-blue-600">
            <span className="text-xl">🏠</span>
            <span className="text-xs mt-1">Home</span>
          </Link>
          <Link to="/history" className="flex flex-col items-center text-gray-500">
            <span className="text-xl">📋</span>
            <span className="text-xs mt-1">Historial</span>
          </Link>
          <Link to="/products" className="flex flex-col items-center text-gray-500">
            <span className="text-xl">📦</span>
            <span className="text-xs mt-1">Productos</span>
          </Link>
          <Link to="/settings" className="flex flex-col items-center text-gray-500">
            <span className="text-xl">⚙️</span>
            <span className="text-xs mt-1">Config</span>
          </Link>
        </nav>
      </div>
    </Router>
  );
}

export default App;

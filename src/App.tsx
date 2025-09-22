// src/App.tsx

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Seus componentes de layout global
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

// A página que acabamos de criar
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

function App() {
  return (
    <Router>
      <div className="text-white">
        <Navbar />
        <main>
          <Routes>
            {/* Rota para a página inicial */}
            <Route path="/" element={<HomePage />} />
            <Route path="/produtos" element={<ProductsPage />}/>
            <Route path="/produtos/:productId" element={<ProductDetailPage />}/>
            
            {/* Futuramente, a rota para a loja virá aqui */}
            {/* <Route path="/loja" element={<AllProductsPage />} /> */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

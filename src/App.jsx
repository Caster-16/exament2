import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Sport from "./pages/Sport";
import Outdoor from "./pages/Outdoor";
import "./styles/theme.css";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider> 
      <Router>
        <div className="app">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sport" element={<Sport />} />
              <Route path="/outdoor" element={<Outdoor />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;

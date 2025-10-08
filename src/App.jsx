import React, { useState } from "react";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ClientsPage from "./pages/ClientsPage";
import InvoicesPage from "./pages/InvoicesPage";

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const addToCart = () => setCartCount((c) => c + 1);

  const handleNavClick = (p) => {
    setPage(p);
    setMenuOpen(false);
  };

  const renderPage = () => {
    if (page === "clients") return <ClientsPage />;
    if (page === "invoices") return <InvoicesPage />;
    if (page === "products")
      return <ProductsPage addToCart={addToCart} />;
    return (
      <HomePage
        addToCart={addToCart}
        onViewAll={() => handleNavClick("products")}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-blue-800 text-white px-6 py-4 flex items-center justify-between shadow-md relative">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white">
            <img src="/logo.png" alt="Logo" className="object-cover h-full w-full" />
          </div>
          <h1 className="text-xl font-bold">Ferretería BBB</h1>
        </div>

        {/* Botones centrados */}
        <nav className="hidden md:flex gap-4 absolute left-1/2 transform -translate-x-1/2">
          <button
            onClick={() => handleNavClick("home")}
            className={`px-4 py-2 rounded ${page === "home" ? "bg-blue-700" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            Inicio
          </button>
          <button
            onClick={() => handleNavClick("products")}
            className={`px-4 py-2 rounded ${page === "products" ? "bg-blue-700" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            Productos
          </button>
          <button
            onClick={() => handleNavClick("clients")}
            className={`px-4 py-2 rounded ${page === "clients" ? "bg-blue-700" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            Clientes
          </button>
          <button
            onClick={() => handleNavClick("invoices")}
            className={`px-4 py-2 rounded ${page === "invoices" ? "bg-blue-700" : "bg-blue-600 hover:bg-blue-700"}`}
          >
            Facturas
          </button>
        </nav>

        {/* Carrito + menú móvil */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <img src="/cart.png" alt="Carrito" className="h-6 w-6" />
            <span className="font-semibold">{cartCount}</span>
          </div>

          <button
            className="md:hidden flex flex-col gap-1 ml-4"
            onClick={() => setMenuOpen((s) => !s)}
          >
            <span className={`w-6 h-0.5 bg-white rounded transition ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`w-6 h-0.5 bg-white rounded transition ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`w-6 h-0.5 bg-white rounded transition ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </button>
        </div>
      </header>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="md:hidden bg-blue-700 text-white flex flex-col gap-2 px-6 py-4">
          <button
            className={`text-left px-4 py-2 ${page === "home" ? "bg-blue-600" : "hover:bg-blue-600"}`}
            onClick={() => handleNavClick("home")}
          >
            Inicio
          </button>
          <button
            className={`text-left px-4 py-2 ${page === "products" ? "bg-blue-600" : "hover:bg-blue-600"}`}
            onClick={() => handleNavClick("products")}
          >
            Productos
          </button>
          <button
            className={`text-left px-4 py-2 ${page === "clients" ? "bg-blue-600" : "hover:bg-blue-600"}`}
            onClick={() => handleNavClick("clients")}
          >
            Clientes
          </button>
          <button
            className={`text-left px-4 py-2 ${page === "invoices" ? "bg-blue-600" : "hover:bg-blue-600"}`}
            onClick={() => handleNavClick("invoices")}
          >
            Facturas
          </button>
        </div>
      )}

      {/* Contenido principal */}
      <main className="flex-grow p-6 max-w-6xl mx-auto">{renderPage()}</main>

      {/* Footer */}
      <footer className="bg-blue-800 text-white text-center py-4">
        © {new Date().getFullYear()} Ferretería BBB — Todos los derechos reservados
      </footer>
    </div>
  );
}

import { Link } from 'react-router-dom';
import logo from '../images/logo-tornillo-grande.png'

export default function Header() {
  return (
    <header className="bg-ferreteria-primary text-white shadow-lg">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-white rounded-full p-1">
            <img src={logo} alt="Logo El Tornillo Feliz" className="h-10 w-10 object-contain" />
          </div>
          <p className="text-1xl md:text-2xl font-bold text-blue-800 mb-2">
            EL TORNILLO FELIZ
          </p>
        </Link>
      </nav>
    </header>
  );
}

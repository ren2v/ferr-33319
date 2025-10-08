import { Link } from 'react-router-dom';

export default function ActionButton({
  text = "Button",
  onClick = () => {},
  type = "button",
  to = null,
  color = "primary",
  icon = null,
  disabled = false
}) {
  const colorClasses = {
    primary: "bg-ferreteria-primary hover:bg-blue-700 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-800",
    danger: "bg-red-500 hover:bg-red-700 text-white",
    success: "bg-green-500 hover:bg-green-700 text-white",
    accent: "bg-ferreteria-accent hover:bg-yellow-600 text-white"
  };

  const baseClasses = "flex items-center justify-center gap-2 font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50";

  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${colorClasses[color]}`}>
        {icon && <span className="text-lg">{icon}</span>}
        {text}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${baseClasses} ${colorClasses[color]}`}>
      {icon && <span className="text-lg">{icon}</span>}
      {text}
    </button>
  );
}

export default function ClientsPage() {
  const clients = [
    { id: 1, name: "Juan Pérez", email: "juan@correo.com", phone: "987654321", type: "Mayorista" },
    { id: 2, name: "Ana López", email: "ana@correo.com", phone: "912345678", type: "Minorista" },
    { id: 3, name: "Carlos Gómez", email: "carlos@correo.com", phone: "998877665", type: "Mayorista" },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">Clientes</h2>
      <table className="min-w-full border border-gray-300">
        <thead className="bg-blue-100">
          <tr>
            <th className="border px-4 py-2">Nombre</th>
            <th className="border px-4 py-2">Correo</th>
            <th className="border px-4 py-2">Teléfono</th>
            <th className="border px-4 py-2">Tipo</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id} className="hover:bg-blue-50">
              <td className="border px-4 py-2">{client.name}</td>
              <td className="border px-4 py-2">{client.email}</td>
              <td className="border px-4 py-2">{client.phone}</td>
              <td className="border px-4 py-2">{client.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

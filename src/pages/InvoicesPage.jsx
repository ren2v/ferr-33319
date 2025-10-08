export default function InvoicesPage() {
  const invoices = [
    { id: 1, client: "Juan Pérez", amount: 120000, status: "Pagada", date: "2025-09-30" },
    { id: 2, client: "Ana López", amount: 45000, status: "Pendiente", date: "2025-10-05" },
    { id: 3, client: "Carlos Gómez", amount: 98000, status: "Pagada", date: "2025-09-28" },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">Facturas</h2>
      <table className="min-w-full border border-gray-300">
        <thead className="bg-blue-100">
          <tr>
            <th className="border px-4 py-2">N°</th>
            <th className="border px-4 py-2">Cliente</th>
            <th className="border px-4 py-2">Monto</th>
            <th className="border px-4 py-2">Estado</th>
            <th className="border px-4 py-2">Fecha</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.id} className="hover:bg-blue-50">
              <td className="border px-4 py-2 text-center">{inv.id}</td>
              <td className="border px-4 py-2">{inv.client}</td>
              <td className="border px-4 py-2">${inv.amount.toLocaleString()}</td>
              <td
                className={`border px-4 py-2 font-semibold ${
                  inv.status === "Pagada" ? "text-green-600" : "text-yellow-600"
                }`}
              >
                {inv.status}
              </td>
              <td className="border px-4 py-2 text-gray-600">{inv.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

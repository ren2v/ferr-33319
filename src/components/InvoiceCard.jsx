export default function InvoiceCard({ invoice }) {
  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800">Factura #{invoice.id}</h3>
            <p className="text-gray-500">{new Date(invoice.date).toLocaleDateString()}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${invoice.status === 'Pagado' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
            {invoice.status}
          </span>
        </div>
        <div className="border-t border-b border-gray-200 py-4 my-4">
          <h4 className="font-semibold text-gray-700 mb-2">Productos:</h4>
          <ul className="space-y-2">
            {invoice.items.map((item, index) => (
              <li key={index} className="flex justify-between">
                <span>Producto ID: {item.productId}</span>
                <span className="font-medium">{item.quantity} x ${item.price.toFixed(2)} = ${(item.quantity * item.price).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">Cliente ID: {invoice.clientId}</p>
          <p className="text-lg font-bold text-ferreteria-primary">Total: ${invoice.total.toFixed(2)}</p>
        </div>
        <div className="mt-6 flex space-x-3">
          <button className="flex-1 bg-ferreteria-primary text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">Ver Detalle</button>
          <button className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">Imprimir</button>
        </div>
      </div>
    </article>
  );
}

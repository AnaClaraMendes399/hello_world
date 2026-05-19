import Link from "next/link";

export default function Contato() {
  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700 text-center">
          <h1 className="text-3xl font-bold text-blue-500 mb-6">
            Esta é a página de contato!
          </h1>
          
          <div className="bg-gray-700 rounded-lg p-6 mb-8">
            <p className="text-gray-200 text-lg">
              📞 Telefone: <span className="text-blue-400">(11) 99999-9999</span>
            </p>
          </div>
          
          <Link 
            href={"/"} 
            className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            ← Voltar para Página Inicial
          </Link>
        </div>
      </div>
    </div>
  );
}
import Link from "next/link";

export default function Sobre() {
  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
          <h1 className="text-3xl font-bold text-white mb-4">Sobre</h1>
          <p className="text-gray-300 text-lg mb-6 ">
            Esta é a página de Sobre!
          </p>
          <p className="text-gray-400 mb-8">
            Meu primeiro projeto React Next
          </p>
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
export default function Cartao({ 
    titulo = "Título do Cartão", 
    descricao = "Este é o conteúdo do cartão. Ele pode conter texto, imagens ou outros elementos."
}) {
    return (
        <div className="border rounded-lg shadow-md p-6 bg-white max-w-sm mx-auto">
            <h1 className="text-xl font-bold mb-2">{titulo}</h1>
            <p className="text-gray-600 mb-4">{descricao}</p>
            
            <div className="flex gap-2">
                <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                    Ação
                </button>
                <button className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600">
                    Cancelar
                </button>
                <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
                    Excluir
                </button>
            </div>
        </div>
    );
}
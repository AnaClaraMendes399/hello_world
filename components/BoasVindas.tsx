interface BoasVindasProps{
    nome?: string;
}

export default function BoasVindas(props:BoasVindasProps) {
    return (
        <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-700">
            <p className="text-gray-200">
                Bem vindo a minha página, {props.nome || "visitante"}!
            </p>
        </div>
    );
}
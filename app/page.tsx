import BoasVindas from "@/components/BoasVindas"; 
import Titulo from "@/components/Titulo"; 
import Cartao from "@/components/Cartao";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <BoasVindas />
        <Titulo titulo="Página Inicial" subtitulo="Confira todas as funcionalidades"/>
        <div className="mt-8">
          <Cartao />
        </div>
      </div>
    </div>
  );
}
interface TituloProps{
    titulo: string;
    subtitulo: string;
}


export default function Titulo(props:TituloProps) {
    return (
        <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-white">{props.titulo}</h1>
            <h4 className="text-gray-400 mt-2">{props.subtitulo}</h4>
        </div>
      
    );
}
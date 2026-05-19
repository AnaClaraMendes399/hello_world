import Link from "next/link";

export default function Home() {
  const nome= "Ana Clara"
  const mensagem = "Bom Dia!"
  return (
    <div className="flex flex-col h-screen justify-center items-center">
        <h1 className="text-red-800 text-3xl">Bem vindo ao curso de React com Next.js</h1>
        <p>{mensagem}, {nome}!</p>
        <Link href={"/"}>Página Inicial</Link>
    </div>
  );
}
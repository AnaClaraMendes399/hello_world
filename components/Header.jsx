import Link from "next/link";

export default function Header() {
    return (
        <header className="w-full h-16 bg-gray-800 border-b border-gray-700 px-6 flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-500">Meu Site</h1>
            <nav className="flex space-x-6">
                <Link href={'/'} className="text-sm font-medium text-gray-300 hover:text-blue-500">Home</Link>
                <Link href={'/sobre'} className="text-sm font-medium text-gray-300 hover:text-blue-500">Sobre</Link>
                <Link href={'/contato'} className="text-sm font-medium text-gray-300 hover:text-blue-500">Contato</Link>
            </nav>
        </header>
    );
}
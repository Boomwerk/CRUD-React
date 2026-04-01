import {react} from 'react-dom';

export default function Navbar() {

    return (
        <nav className="w-full h-16 bg-zinc-100 dark:bg-zinc-900 flex items-center justify-between px-4">

            <div className="text-xl font-bold text-gray-800 dark:text-gray-200">Administrateur</div>

            <div className="space-x-4">
                <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">Accueil</a>
                <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">À propos</a>
                <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200">Contact</a>
            </div>

        </nav>
    )
}
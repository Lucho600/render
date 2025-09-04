import logo from './assets/logo.png'
import uts from './assets/uts.jpg'
import './App.css'

function Header() {
    return (
        <>
            <header className='bg-gray-100 w-full flex justify-between items-center shadow-xl px-6 py-4'>
                <img className="w-[200px]" src={logo} alt="Logo"/>

                <nav className='flex justify-center gap-6 items-center flex-1'>
                    <a className="hover:bg-green-500 hover:text-white px-6 py-2 rounded-[10px] transition-colors duration-200"
                       href=''>Inicio</a>
                    <a className="hover:bg-green-500 hover:text-white px-6 py-2 rounded-[10px] transition-colors duration-200"
                       href=''>Estudiantes</a>
                    <a className="hover:bg-green-500 hover:text-white px-6 py-2 rounded-[10px] transition-colors duration-200"
                       href=''>Docentes</a>
                    <a className="hover:bg-green-500 hover:text-white px-6 py-2 rounded-[10px] transition-colors duration-200"
                       href=''>Nosotros</a>
                    <a className="hover:bg-green-500 hover:text-white px-6 py-2 rounded-[10px] transition-colors duration-200"
                       href=''>Investigación</a>
                </nav>

                <button
                    className='bg-green-300 hover:bg-green-400 px-6 py-2 rounded-full transition-colors duration-200 whitespace-nowrap'>
                    Soy uteista
                </button>
            </header>
        </>
    )
}

function Banner() {
    return (
        <>
            <main className='flex justify-center gap-20 items-center '>
                <section>
                    <h1 className='text-[40px] w-[400px] font-bold text-justify mt-10'>Bienvenidos a la mejor
                        universidad</h1>
                    <p className='text-center text-2x1 mt-5'>
                        Unidades Tecnologicas de Santander
                    </p>
                    <button className='rounded-md bg-green-300 hover:bg-green-400 px-5 py-1 h-8 my-11'>Revista</button>
                </section>
                <img className='w-[400px]' src={uts} alt=""/>
            </main>
        </>

    )
}

function App() {
    return (
        <>
            <Header/>
            <Banner/>
        </>
    )
}

export default App

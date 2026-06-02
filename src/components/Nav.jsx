import { navLinks } from '../constants';

const Nav = () => {
  return (
    <header className="padding-x py-6 fixed top-0 left-0 right-0 z-20 bg-white/95 backdrop-blur-xl shadow-sm">
        <nav className='flex justify-between items-center max-container'>
            <a href="#home" className='font-palanquin text-2xl font-bold text-slate-900'>
                Fabricio
            </a>
            <ul className='hidden lg:flex items-center gap-10'>
                {navLinks.map((item) => (
                    <li key={item.label}>
                        <a href={item.href} className='font-montserrat leading-normal text-base text-slate-600 hover:text-slate-900'>
                            {item.label}
                        </a>
                    </li>
                ))}
            </ul>
            <a href="#contact" className='font-montserrat text-sm bg-slate-900 text-white px-5 py-3 rounded-full'>
                Contato
            </a>
        </nav>
    </header>
  )
}

export default Nav
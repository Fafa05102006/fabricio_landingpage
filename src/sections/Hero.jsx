const Hero = () => {
  return (
    <section
      id="home"
      className="w-full flex flex-col xl:flex-row justify-between items-center min-h-screen max-container gap-12 py-28"
    >
      <div className="xl:w-1/2 flex flex-col justify-center items-start gap-8">
        <p className="text-coral-red uppercase tracking-[0.3em] font-semibold text-sm">
          Perfil Profissional
        </p>
        <h1 className="font-palanquin text-6xl sm:text-7xl font-bold leading-tight">
          Fabrício Camargo
        </h1>
        <p className="font-montserrat text-slate-gray text-lg leading-8 max-w-xl">
          Olá, sou Fabrício. Tenho 19 anos, estudo Economia e sou certificado CEA. Minha paixão é finanças, investimentos e tecnologia com Python.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a href="#experience" className="inline-flex items-center justify-center bg-black text-white px-8 py-4 rounded-full font-semibold">
            Ver minha experiência
          </a>
          <a href="#contact" className="inline-flex items-center justify-center border border-slate-900 text-slate-900 px-8 py-4 rounded-full font-semibold">
            Entrar em contato
          </a>
        </div>
        <div className="grid grid-cols-3 gap-4 w-full mt-10">
          <div className="bg-white border border-slate-200 p-6 rounded-[32px] shadow-sm">
            <p className="text-3xl font-palanquin font-bold">FC</p>
            <p className="mt-3 text-slate-gray text-sm">Identidade visual</p>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-[32px] shadow-sm">
            <p className="text-3xl font-palanquin font-bold">Economia</p>
            <p className="mt-3 text-slate-gray text-sm">Formação e finanças</p>
          </div>
          <div className="bg-white border border-slate-200 p-6 rounded-[32px] shadow-sm">
            <p className="text-3xl font-palanquin font-bold">Marca</p>
            <p className="mt-3 text-slate-gray text-sm">Presença digital</p>
          </div>
        </div>
      </div>
      <div className="xl:w-1/2 flex justify-center w-full">
        <div className="relative w-full max-w-md rounded-[48px] overflow-hidden border border-slate-200 bg-slate-100 shadow-[0_40px_120px_rgba(15,23,42,0.08)]">
          <div className="h-96 bg-gradient-to-br from-slate-900 via-slate-700 to-slate-900 flex items-center justify-center">
            <span className="text-[5rem] font-bold text-white">FC</span>
          </div>
          <div className="p-8 bg-white">
            <p className="text-sm uppercase tracking-[0.35em] text-coral-red">Perfil</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900">Fabrício Camargo</h2>
            <p className="mt-4 text-slate-gray leading-7">Profissional orientado a resultados com foco em comunicação, estratégia e impacto digital. Use este espaço para destacar sua área de atuação e principais habilidades.</p>
            <p className="mt-4 text-slate-gray leading-7">Profissional orientado a resultados com foco em finanças, educação financeira e tecnologia aplicada ao mercado.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center rounded-full bg-slate-900 text-white px-4 py-2 text-xs font-semibold">Python</span>
              <span className="inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600">Economia</span>
              <span className="inline-flex items-center rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600">Curiosidade</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero;
const Footer = () => {
  return (
    <footer className="max-container text-white">
      <div className="flex flex-col lg:flex-row justify-between gap-10 py-16 border-b border-white/10">
        <div className="max-w-md">
          <h2 className="text-4xl font-palanquin font-bold">Fabrício Camargo</h2>
          <p className="mt-5 text-slate-300 leading-7">
            Landing page pessoal com foco em economia, finanças, tecnologia e certificação CEA.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-slate-200">Estudante de Economia, 19 anos, apaixonado por investimentos, programação e análise de dados.</p>
          <p className="text-slate-400">Desenvolvido em React + Tailwind para destacar suas habilidades.</p>
        </div>
      </div>
      <div className="mt-8 flex flex-col sm:flex-row justify-between gap-4 text-slate-400 text-sm">
        <p>© 2026 Fabricio. Todos os direitos reservados.</p>
        <p>Atualize esta página com seus próprios projetos e estudos.</p>
      </div>
    </footer>
  )
}

export default Footer
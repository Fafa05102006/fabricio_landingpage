const Experience = () => {
  return (
    <section id="experience" className="max-container py-20">
      <div className="text-center mb-16">
        <p className="text-coral-red uppercase tracking-[0.3em] font-semibold text-sm">Experiência</p>
        <h2 className="mt-4 font-palanquin text-5xl font-bold">Principais áreas de atuação</h2>
      </div>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="bg-white border border-slate-200 rounded-[40px] p-8 shadow-sm">
          <h3 className="text-2xl font-semibold text-slate-900">Economia</h3>
          <p className="mt-4 text-slate-gray leading-7">Estudos em economia com foco em comportamento de mercado, política e análise de investimentos.</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-[40px] p-8 shadow-sm">
          <h3 className="text-2xl font-semibold text-slate-900">Python</h3>
          <p className="mt-4 text-slate-gray leading-7">Uso Python para automatizar análises financeiras, trabalhar com dados e construir protótipos de soluções.</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-[40px] p-8 shadow-sm">
          <h3 className="text-2xl font-semibold text-slate-900">Curiosidade</h3>
          <p className="mt-4 text-slate-gray leading-7">Sempre buscando novos temas, estratégias e ferramentas para crescer em finanças e tecnologia.</p>
        </div>
      </div>
    </section>
  )
}

export default Experience;

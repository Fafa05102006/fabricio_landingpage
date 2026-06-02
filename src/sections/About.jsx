const About = () => {
  return (
    <section id="about" className="max-container py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-coral-red uppercase tracking-[0.3em] font-semibold text-sm mb-4">Sobre mim</p>
          <h2 className="font-palanquin text-5xl font-bold leading-tight">Sou Fabrício, estudante de Economia e certificado CEA.</h2>
          <p className="mt-8 text-slate-gray text-lg leading-8 max-w-xl">
            Tenho 19 anos e gosto de explorar dados, construir soluções e entender como a economia se conecta com tecnologia. Uso Python para transformar ideias e análises financeiras em projetos reais.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm">
              <p className="text-base text-slate-500">Comunicação</p>
              <p className="mt-3 text-2xl font-palanquin font-bold">Clareza</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm">
              <p className="text-base text-slate-500">Estratégia</p>
              <p className="mt-3 text-2xl font-palanquin font-bold">Impacto</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm">
              <p className="text-base text-slate-500">Presença Digital</p>
              <p className="mt-3 text-2xl font-palanquin font-bold">Consistência</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm">
              <p className="text-base text-slate-500">Networking</p>
              <p className="mt-3 text-2xl font-palanquin font-bold">Conexões</p>
            </div>
          </div>
        </div>
        <div className="bg-slate-900 rounded-[48px] p-10 text-white shadow-[0_40px_120px_rgba(15,23,42,0.15)]">
          <p className="text-sm uppercase tracking-[0.3em] text-coral-red">Destaques</p>
          <h3 className="mt-5 text-3xl font-semibold">Perfil profissional</h3>
          <ul className="mt-8 space-y-4 text-slate-200 leading-7">
            <li>• Estudo Economia com atenção a finanças, mercados e análise de dados.</li>
            <li>• Programo em Python para automatizar e explorar ideias.
            </li>
            <li>• Faço projetos que conectam conceitos econômicos a soluções digitais.</li>
            <li>• Busco aprendizado contínuo e desafios com impacto real.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About;

const Contact = () => {
  return (
    <section id="contact" className="max-container py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-coral-red uppercase tracking-[0.3em] font-semibold text-sm mb-4">Contato</p>
          <h2 className="font-palanquin text-5xl font-bold leading-tight">Vamos conversar</h2>
          <p className="mt-8 text-slate-gray text-lg leading-8 max-w-xl">
            Me envie uma mensagem para conversar sobre economia, investimentos, Python ou qualquer ideia que queira transformar em projeto.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <button type="submit" form="contact-form" className="inline-flex items-center justify-center bg-black text-white px-8 py-4 rounded-full font-semibold">
              Enviar mensagem
            </button>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-[40px] shadow-sm p-8">
          <form id="contact-form" className="grid gap-5">
            <input type="text" placeholder="Seu nome" className="w-full border border-slate-200 rounded-3xl px-5 py-4 outline-none text-slate-900" />
            <input type="email" placeholder="Seu e-mail" className="w-full border border-slate-200 rounded-3xl px-5 py-4 outline-none text-slate-900" />
            <textarea rows="5" placeholder="Mensagem" className="w-full border border-slate-200 rounded-3xl px-5 py-4 outline-none text-slate-900 resize-none"></textarea>
            <button type="submit" className="w-full bg-slate-900 text-white rounded-full py-4 text-base font-semibold">Enviar mensagem</button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact;

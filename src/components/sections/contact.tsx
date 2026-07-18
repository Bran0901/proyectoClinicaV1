import Reveal from '@/components/ui/reveal';

export default function Contact() {
  const infoCards = [
    { icon: '📍', label: 'Ubicación', value: 'Morelia, Michoacán' },
    { icon: '✉️', label: 'Correo', value: 'contacto@clinicadrjuanperez.mx' },
    { icon: '☎️', label: 'Teléfono', value: '+52 455 103 5982' },
  ];

  return (
    <section id="contacto" className="scroll-mt-30 pt-10 py-24 px-6 bg-green-100 w-full">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        
        {/* Columna 1: Información de la Clínica */}
        <Reveal from="left" className="space-y-8 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Agenda tu Consulta</h2>
          <p className="text-slate-600 text-justify">
            Estamos ubicados estratégicamente para atender tu salud. 
            No dudes en visitarnos o contactarnos a través de nuestros canales oficiales.
          </p>
          
          <div className="space-y-4">
            {infoCards.map((card, i) => (
              <Reveal from="up" delay={i * 120} key={card.label}>
                <div className="p-4 bg-white rounded-2xl border border-slate-200 hover:border-teal-300 active:border-teal-300 hover:-translate-y-0.5 active:-translate-y-0.5 transition-all duration-300 shadow-sm">
                  <h4 className="text-slate-900 font-semibold">{card.icon} {card.label}</h4>
                  <p className="text-slate-600 text-sm">{card.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Columna 2: Mapa */}
        <Reveal from="right" delay={150} className="h-[280px] sm:h-[340px] md:h-[400px] w-full bg-slate-100 rounded-3xl border border-slate-200 flex items-center justify-center text-slate-500 overflow-hidden relative">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4202.444155115872!2d-101.19144103563522!3d19.705481613090353!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842d0e71a95bc4ed%3A0xaf13bc43e8e69af7!2sCatedral%20de%20Morelia!5e0!3m2!1ses-419!2smx!4v1783748663019!5m2!1ses-419!2smx" className="w-full h-full" />
        </Reveal>

      </div>
    </section>
  );
}

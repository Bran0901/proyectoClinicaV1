import Image from 'next/image';
import Reveal from '@/components/ui/reveal';

export default function Features() {
  const features = [
    {
      title: "Cirugía General",
      description: "Procedimientos quirúrgicos con tecnología de vanguardia y los más altos estándares de seguridad.",
      image: "/images/clinica1.jpg"
    },
    {
      title: "Diagnóstico Especializado",
      description: "Evaluación clínica precisa para determinar el mejor plan de tratamiento para cada paciente.",
      image: "/images/dc3.jpg"
    },
    {
      title: "Seguimiento Postoperatorio",
      description: "Acompañamiento cercano durante tu recuperación, garantizando resultados óptimos.",
      image: "/images/consultorio.jpg"
    }
  ];

  return (
    <section id="nosotros" className="scroll-mt-30 pt-10 py-24 px-6 bg-green-100 w-full">
      
      <div className="max-w-6xl mx-auto">
        {/* Título de la sección */}
        <Reveal from="up" className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Servicios</h2>
          <p className="text-slate-600">Atención médica enfocada en tu bienestar.</p>
        </Reveal>

        {/* Grid de tarjetas */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <Reveal from="up" delay={index * 150} key={index}>
              <div 
                className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-teal-200 active:border-teal-200 transition-all duration-300 group hover:-translate-y-2 active:-translate-y-2 hover:shadow-2xl active:shadow-2xl hover:shadow-slate-200/70 active:shadow-slate-200/70"
              >
                {/* Imagen de la tarjeta */}
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill 
                    className="object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-500" 
                  />
                </div>
                
                {/* Contenido de la tarjeta */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2 text-center">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed text-center">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

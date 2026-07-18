import Image from 'next/image';
import Reveal from '@/components/ui/reveal';

export default function About() {
  return (
    <section id="servicios" className="scroll-mt-30 pt-10 py-24 px-6 bg-emerald-50 w-full">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* LADO IZQUIERDO: Imágenes con doble evento (hover/active) */}
        <div className="flex justify-center items-center gap-3 sm:gap-8 py-10">
  
          {/* Imagen 1 */}
          <Reveal from="up" delay={0} className="bg-white p-1.5 sm:p-2 rounded-lg border border-slate-200 hover:-rotate-6 active:-rotate-6 transition-transform duration-500 shadow-xl shadow-slate-200/60">
            <div className="relative h-28 w-20 sm:h-40 sm:w-28 md:h-48 md:w-40 overflow-hidden rounded-md">
              <Image src="/images/clinica3.jpg" alt="Instalaciones de la clínica" fill className="object-cover grayscale hover:grayscale-0 active:grayscale-0 transition-all duration-500" />
            </div>
          </Reveal>

          {/* Imagen 2 (Rotación central) */}
          <Reveal from="up" delay={150} className="bg-white p-1.5 sm:p-2 rounded-lg border border-slate-200 hover:rotate-6 active:rotate-6 transition-transform duration-500 shadow-xl shadow-slate-200/60">
            <div className="relative h-28 w-20 sm:h-40 sm:w-28 md:h-48 md:w-40 overflow-hidden rounded-md">
              <Image src="/images/clinica4.jpg" alt="Dr. Juan Pérez en consulta" fill className="object-cover grayscale hover:grayscale-0 active:grayscale-0 transition-all duration-500" />
            </div>
          </Reveal>

          {/* Imagen 3 */}
          <Reveal from="up" delay={300} className="bg-white p-1.5 sm:p-2 rounded-lg border border-slate-200 hover:-rotate-6 active:-rotate-6 transition-transform duration-500 shadow-xl shadow-slate-200/60">
            <div className="relative h-28 w-20 sm:h-40 sm:w-28 md:h-48 md:w-40 overflow-hidden rounded-md">
              <Image src="/images/clinica5.jpg" alt="Consultorio médico" fill className="object-cover grayscale hover:grayscale-0 active:grayscale-0 transition-all duration-500" />
            </div>
          </Reveal>

        </div>

        {/* LADO DERECHO: Texto */}
        <Reveal from="right" delay={100} className="text-center md:text-left">
          <h2 className="text-3xl font-bold mb-6 text-slate-900">Sobre el Doctor</h2>
          <p className="text-slate-600 leading-relaxed mb-4 text-justify">
            El Dr. Juan Pérez es cirujano con formación en tecnología médica de punta, 
            enfocado en ofrecer diagnósticos precisos y procedimientos seguros. Su 
            prioridad es la confianza y el bienestar de cada paciente.
          </p>
          <p className="text-slate-600 leading-relaxed text-justify">
            La clínica se mantiene en constante actualización clínica para ofrecer 
            atención cercana, humana y con los más altos estándares de calidad.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

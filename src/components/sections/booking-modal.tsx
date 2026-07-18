"use client";
import { useState, useEffect, type FormEvent } from 'react';
import { WHATSAPP_NUMBER } from '@/lib/contact';

type BookingModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SERVICIOS = [
  "Cirugía General",
  "Diagnóstico Especializado",
  "Seguimiento Postoperatorio",
  "Otro / No estoy seguro",
];

const TIPOS_CONSULTA = ["Primera vez", "Seguimiento"] as const;
const OPCIONES_SEGURO = ["Sí", "No"] as const;

// Fecha de hoy en formato YYYY-MM-DD, para no permitir elegir fechas pasadas
function hoyISO() {
  const d = new Date();
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().split('T')[0];
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [nombre, setNombre] = useState('');
  const [apellidoPaterno, setApellidoPaterno] = useState('');
  const [apellidoMaterno, setApellidoMaterno] = useState('');
  const [lada, setLada] = useState('52');
  const [celular, setCelular] = useState('');
  const [correo, setCorreo] = useState('');
  const [edad, setEdad] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [tipoConsulta, setTipoConsulta] = useState<typeof TIPOS_CONSULTA[number]>(TIPOS_CONSULTA[0]);
  const [seguro, setSeguro] = useState<typeof OPCIONES_SEGURO[number]>(OPCIONES_SEGURO[1]);
  const [servicio, setServicio] = useState(SERVICIOS[0]);
  const [mensaje, setMensaje] = useState('');

  // Cierra con la tecla Escape y bloquea el scroll del fondo mientras está abierto
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const resetForm = () => {
    setNombre('');
    setApellidoPaterno('');
    setApellidoMaterno('');
    setLada('52');
    setCelular('');
    setCorreo('');
    setEdad('');
    setFecha('');
    setHora('');
    setTipoConsulta(TIPOS_CONSULTA[0]);
    setSeguro(OPCIONES_SEGURO[1]);
    setServicio(SERVICIOS[0]);
    setMensaje('');
  };

  // Convierte "2026-08-03" a "3 de agosto de 2026" para que el mensaje se lea natural
  const formatearFecha = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    const fechaLocal = new Date(y, m - 1, d);
    return fechaLocal.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nombreCompleto = `${nombre} ${apellidoPaterno} ${apellidoMaterno}`.trim();

    const partes = [
      `👋 ¡Hola! Quisiera agendar una cita.`,
      ``,
      `👤 *Nombre:* ${nombreCompleto}`,
      `📞 *Teléfono:* +${lada} ${celular}`,
      `📧 *Correo:* ${correo}`,
      `🎂 *Edad:* ${edad}`,
      `🩺 *Tipo de consulta:* ${tipoConsulta}`,
      `🏥 *Servicio de interés:* ${servicio}`,
      `📅 *Fecha preferida:* ${formatearFecha(fecha)}`,
      `🕐 *Hora preferida:* ${hora}`,
      `🛡️ *Cuenta con seguro médico:* ${seguro}`,
      `📝 *Motivo de consulta:* ${mensaje}`,
      ``,
      `¡Quedo al pendiente! 🙌`,
    ];

    const texto = encodeURIComponent(partes.join('\n'));
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;

    window.open(url, '_blank', 'noopener,noreferrer');
    resetForm();
    onClose();
  };

  return (
    <div
      // Fondo/backdrop — clic afuera cierra el modal
      onClick={onClose}
      aria-hidden={!isOpen}
      className={`
        fixed inset-0 z-[70] flex items-center justify-center p-4
        bg-slate-900/60 backdrop-blur-sm
        transition-opacity duration-300 ease-out
        ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
      `}
    >
      {/* Tarjeta del formulario — detiene el clic para no cerrar al interactuar adentro */}
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Formulario para agendar cita"
        className={`
          relative w-full max-w-md max-h-[90vh] overflow-y-auto
          bg-white rounded-3xl shadow-2xl shadow-black/20 border border-slate-200
          p-6 sm:p-8
          transition-all duration-300 ease-out
          ${isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}
        `}
      >
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar formulario"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 active:bg-slate-100 active:text-slate-700 transition-all duration-200"
        >
          ✕
        </button>

        <div className="mb-6 pr-8">
          <h3 className="text-2xl font-bold text-slate-900">Agendar Cita</h3>
          <p className="text-sm text-slate-500 mt-1">
            Completa todos tus datos y te contactaremos por WhatsApp para confirmar.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="nombre" className="block text-sm font-medium text-slate-700 mb-1.5">
              Nombre(s)
            </label>
            <input
              id="nombre"
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej. María"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
            />
          </div>

          {/* Apellido Paterno + Materno en pareja */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="apPaterno" className="block text-sm font-medium text-slate-700 mb-1.5">
                Apellido Paterno
              </label>
              <input
                id="apPaterno"
                type="text"
                required
                value={apellidoPaterno}
                onChange={(e) => setApellidoPaterno(e.target.value)}
                placeholder="González"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="apMaterno" className="block text-sm font-medium text-slate-700 mb-1.5">
                Apellido Materno
              </label>
              <input
                id="apMaterno"
                type="text"
                required
                value={apellidoMaterno}
                onChange={(e) => setApellidoMaterno(e.target.value)}
                placeholder="Ramírez"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
              />
            </div>
          </div>

          {/* Lada + Celular (10 dígitos exactos) en pareja */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label htmlFor="lada" className="block text-sm font-medium text-slate-700 mb-1.5">
                Lada
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm select-none">+</span>
                <input
                  id="lada"
                  type="text"
                  required
                  inputMode="numeric"
                  pattern="[0-9]{1,3}"
                  maxLength={3}
                  value={lada}
                  onChange={(e) => setLada(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  placeholder="52"
                  className="w-full pl-7 pr-3 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
                />
              </div>
            </div>
            <div className="col-span-2">
              <label htmlFor="celular" className="block text-sm font-medium text-slate-700 mb-1.5">
                Celular (10 dígitos)
              </label>
              <input
                id="celular"
                type="tel"
                required
                inputMode="numeric"
                pattern="[0-9]{10}"
                title="Ingresa exactamente 10 dígitos"
                maxLength={10}
                value={celular}
                onChange={(e) => setCelular(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="4431234567"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
              />
            </div>
          </div>

          {/* Correo + Edad en pareja */}
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label htmlFor="correo" className="block text-sm font-medium text-slate-700 mb-1.5">
                Correo electrónico
              </label>
              <input
                id="correo"
                type="email"
                required
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="maria@correo.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="edad" className="block text-sm font-medium text-slate-700 mb-1.5">
                Edad
              </label>
              <input
                id="edad"
                type="number"
                required
                min={0}
                max={120}
                value={edad}
                onChange={(e) => setEdad(e.target.value)}
                placeholder="35"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
              />
            </div>
          </div>

          {/* Tipo de consulta: selector tipo pastilla, más ágil que un select */}
          <div>
            <span className="block text-sm font-medium text-slate-700 mb-1.5">Tipo de consulta</span>
            <div className="grid grid-cols-2 gap-2">
              {TIPOS_CONSULTA.map((tipo) => (
                <button
                  key={tipo}
                  type="button"
                  onClick={() => setTipoConsulta(tipo)}
                  className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${
                    tipoConsulta === tipo
                      ? 'bg-teal-600 border-teal-600 text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-teal-300 active:border-teal-300'
                  }`}
                >
                  {tipo}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="servicio" className="block text-sm font-medium text-slate-700 mb-1.5">
              Servicio de interés
            </label>
            <select
              id="servicio"
              value={servicio}
              onChange={(e) => setServicio(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all bg-white"
            >
              {SERVICIOS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Fecha + Hora preferida en pareja */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="fecha" className="block text-sm font-medium text-slate-700 mb-1.5">
                Fecha preferida
              </label>
              <input
                id="fecha"
                type="date"
                required
                min={hoyISO()}
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="hora" className="block text-sm font-medium text-slate-700 mb-1.5">
                Hora preferida
              </label>
              <input
                id="hora"
                type="time"
                required
                value={hora}
                onChange={(e) => setHora(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all"
              />
            </div>
          </div>

          {/* Seguro médico: selector tipo pastilla */}
          <div>
            <span className="block text-sm font-medium text-slate-700 mb-1.5">¿Cuentas con seguro médico?</span>
            <div className="grid grid-cols-2 gap-2">
              {OPCIONES_SEGURO.map((op) => (
                <button
                  key={op}
                  type="button"
                  onClick={() => setSeguro(op)}
                  className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${
                    seguro === op
                      ? 'bg-teal-600 border-teal-600 text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-teal-300 active:border-teal-300'
                  }`}
                >
                  {op}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="mensaje" className="block text-sm font-medium text-slate-700 mb-1.5">
              Motivo de consulta
            </label>
            <textarea
              id="mensaje"
              rows={3}
              required
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Cuéntanos brevemente qué síntomas o necesidad tienes..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            className="relative w-full mt-2 px-8 py-3.5 bg-teal-600 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:bg-teal-700 hover:scale-[1.02] active:scale-95 group"
          >
            <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full group-active:translate-x-full transition-transform duration-700 ease-in-out bg-gradient-to-r from-transparent via-white/25 to-transparent"></span>
            <span className="relative z-10 flex items-center justify-center gap-2">
              📲 Enviar por WhatsApp
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, MousePointer2, Landmark } from 'lucide-react';

const App = () => {
    // Parámetros constantes
    const L = 10;
    const SCALE = 45;
    const OFFSET_X = 80;
    const OFFSET_Y = 520;

    // Estado
    const [x, setX] = useState(6);
    const [dxdt, setDxdt] = useState(1.0);
    const [isDragging, setIsDragging] = useState(false);

    // Cálculos (con protección cuando y -> 0)
    const yRaw = Math.sqrt(L ** 2 - x ** 2);
    const y = Number.isFinite(yRaw) && yRaw > 1e-6 ? yRaw : 1e-6;
    const dydt = -(x / y) * dxdt;

    const containerRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!isDragging || !containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left - OFFSET_X;
        let newX = mouseX / SCALE;

        if (newX < 0.5) newX = 0.5;
        if (newX > L - 0.5) newX = L - 0.5;

        setX(newX);
    };

    useEffect(() => {
        const handleUp = () => setIsDragging(false);
        const handleLeave = () => setIsDragging(false);

        window.addEventListener('mouseup', handleUp);
        window.addEventListener('mouseleave', handleLeave);

        return () => {
            window.removeEventListener('mouseup', handleUp);
            window.removeEventListener('mouseleave', handleLeave);
        };
    }, []);

    const mathFont = { fontFamily: "'Times New Roman', Times, serif", fontStyle: 'italic' };

    return (
        // ✅ CAMBIO: w-screen para ocupar TODO el ancho real
        <div className="flex flex-col lg:flex-row w-screen h-screen bg-gray-50 text-slate-800 overflow-hidden font-sans">

            {/* ✅ CAMBIO: en lg, izquierda ocupa exactamente 50% */}
            <div className="w-full lg:w-1/2 flex flex-col p-4 overflow-hidden">
                <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 flex-1 flex flex-col relative overflow-hidden">
                    <div className="mb-4 flex justify-between items-start">
                        <div>
                            <h1 className="text-2xl font-bold flex items-center gap-2 text-slate-900 leading-tight">
                                <Landmark className="text-indigo-600 shrink-0" />
                                Laboratorio de Diferenciales por Alexander Narváez (Narva)
                            </h1>
                            <p className="text-slate-500 text-sm">Visualización interactiva de razones de cambio relacionadas.</p>
                        </div>
                        <div className="bg-indigo-50 px-3 py-1 rounded-full text-indigo-700 text-xs font-bold uppercase tracking-wider border border-indigo-100 hidden sm:block">
                            Escalera en movimiento
                        </div>
                    </div>

                    {/* ✅ CAMBIO: quité max-w-3xl y mx-auto para que la escena use todo el ancho */}
                    <div
                        ref={containerRef}
                        className="flex-1 relative w-full select-none bg-slate-50/50 rounded-xl border border-dashed border-slate-200 overflow-hidden"
                        onMouseMove={handleMouseMove}
                        style={{ minHeight: '70vh' }}
                    >
                        {/* PARED */}
                        <div
                            className="absolute bg-slate-200 border-r-4 border-slate-400"
                            style={{ left: `0px`, top: '0px', width: `${OFFSET_X}px`, height: `${OFFSET_Y}px` }}
                        >
                            <div className="h-full w-full flex items-center justify-center font-bold text-slate-400 pointer-events-none text-center">
                                <span className="rotate-90 text-4xl tracking-[1.5rem] opacity-20">PARED</span>
                            </div>
                        </div>

                        {/* SUELO */}
                        <div
                            className="absolute bg-slate-300 border-t-4 border-slate-400"
                            style={{ left: `0px`, top: `${OFFSET_Y}px`, width: '100%', height: '120px' }}
                        >
                            <div className="w-full h-full flex items-start justify-center font-bold text-slate-400 pointer-events-none pt-14">
                                <span className="text-4xl tracking-[2rem] opacity-20">SUELO</span>
                            </div>
                        </div>

                        {/* Etiqueta Y */}
                        <div
                            className="absolute transition-all duration-75 bg-blue-600 text-white px-3 py-1 rounded-md shadow-lg z-20"
                            style={{ left: `${OFFSET_X - 75}px`, top: `${OFFSET_Y - (y * SCALE) / 2 - 15}px` }}
                        >
                            <span style={mathFont} className="text-lg">y = {y.toFixed(2)}</span>
                        </div>

                        {/* Etiqueta X */}
                        <div
                            className="absolute transition-all duration-75 bg-orange-600 text-white px-3 py-1 rounded-md shadow-lg z-20"
                            style={{ left: `${OFFSET_X + (x * SCALE) / 2 - 35}px`, top: `${OFFSET_Y + 12}px` }}
                        >
                            <span style={mathFont} className="text-lg">x = {x.toFixed(2)}</span>
                        </div>

                        {/* dy/dt */}
                        <div
                            className="absolute transition-all duration-75 z-20"
                            style={{ left: `${OFFSET_X + 15}px`, top: `${OFFSET_Y - (y * SCALE) - 35}px` }}
                        >
                            <div className="flex flex-col items-center bg-white border-2 border-rose-500 p-2 rounded-lg shadow-xl">
                                <span style={mathFont} className="text-[10px] font-bold text-rose-600">dy/dt (V. caída)</span>
                                <span className="text-lg font-black text-rose-700">{dydt.toFixed(3)} m/s</span>
                            </div>
                        </div>

                        {/* SVG */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                            <defs>
                                <marker id="arrow-red" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#e11d48" />
                                </marker>
                                <marker id="arrow-green" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#16a34a" />
                                </marker>
                            </defs>

                            <line
                                x1={OFFSET_X} y1={OFFSET_Y - y * SCALE}
                                x2={OFFSET_X + x * SCALE} y2={OFFSET_Y}
                                stroke="#3730a3" strokeWidth="12" strokeLinecap="round"
                            />

                            {[...Array(10)].map((_, i) => {
                                const ratio = (i + 1) / 11;
                                const px1 = OFFSET_X;
                                const py1 = OFFSET_Y - y * SCALE;
                                const px2 = OFFSET_X + x * SCALE;
                                const py2 = OFFSET_Y;
                                const stepX = px1 + (px2 - px1) * ratio;
                                const stepY = py1 + (py2 - py1) * ratio;
                                const angle = Math.atan2(py2 - py1, px2 - px1);
                                return (
                                    <line
                                        key={i}
                                        x1={stepX - Math.sin(angle) * 10}
                                        y1={stepY + Math.cos(angle) * 10}
                                        x2={stepX + Math.sin(angle) * 10}
                                        y2={stepY - Math.cos(angle) * 10}
                                        stroke="#818cf8"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                    />
                                );
                            })}

                            <line
                                x1={OFFSET_X - 10} y1={OFFSET_Y - y * SCALE}
                                x2={OFFSET_X - 10} y2={OFFSET_Y - y * SCALE + 50}
                                stroke="#e11d48" strokeWidth="4" markerEnd="url(#arrow-red)"
                            />
                            <line
                                x1={OFFSET_X + x * SCALE} y1={OFFSET_Y + 10}
                                x2={OFFSET_X + x * SCALE + 50} y2={OFFSET_Y + 10}
                                stroke="#16a34a" strokeWidth="4" markerEnd="url(#arrow-green)"
                            />
                        </svg>

                        {/* Manija */}
                        <div
                            className={`absolute w-10 h-10 rounded-full border-4 border-white shadow-2xl cursor-grab active:cursor-grabbing transition-all flex items-center justify-center z-30 ${isDragging ? 'bg-orange-500 scale-125' : 'bg-orange-600'}`}
                            style={{ left: `${OFFSET_X + x * SCALE - 20}px`, top: `${OFFSET_Y - 20}px` }}
                            onMouseDown={(e) => { e.preventDefault(); setIsDragging(true); }}
                        >
                            <MousePointer2 size={20} className="text-white opacity-50" />
                        </div>
                    </div>

                    {/* Control dx/dt */}
                    <div className="mt-6 bg-slate-50 p-5 rounded-xl border border-slate-200 shadow-inner z-40 relative">
                        <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-bold flex items-center gap-2">
                Velocidad de alejamiento <span style={mathFont} className="text-green-600 font-black text-lg">dx/dt</span>:
              </span>
                            <span className="font-mono text-green-700 font-bold bg-green-50 px-4 py-1.5 rounded-lg border border-green-200 shadow-sm">
                {dxdt.toFixed(2)} m/s
              </span>
                        </div>

                        <input
                            type="range" min="0.1" max="5" step="0.1" value={dxdt}
                            onChange={(e) => setDxdt(parseFloat(e.target.value))}
                            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                        />

                        <div className="flex justify-between text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-tighter">
                            <span>Lento</span>
                            <span>Rápido</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ✅ CAMBIO: panel derecho ocupa exactamente 50% y textos más grandes */}
            <div className="w-full lg:w-1/2 bg-slate-900 text-slate-100 p-10 flex flex-col shadow-2xl overflow-y-auto text-base lg:text-lg">
                <div className="flex items-center gap-3 mb-8 border-b border-slate-700 pb-4">
                    <BookOpen className="text-indigo-400" size={32} />
                    <h2 className="text-3xl font-bold tracking-tight">Análisis del Diferencial</h2>
                </div>

                <div className="space-y-10">
                    <section className="bg-indigo-950/40 p-8 rounded-2xl border border-indigo-500/30">
                        <h3 className="text-indigo-100 font-black text-xl lg:text-2xl mb-4 uppercase tracking-wider">
                            ¿Qué es el Diferencial aquí?
                        </h3>

                        <p className="leading-relaxed text-slate-100 text-lg lg:text-xl">
                            El <strong>diferencial</strong> representa un cambio infinitamente pequeño en una variable.
                            En este laboratorio interactivo:
                            <br/><br/>

                            <span className="block mb-3">
      • <strong className="text-green-300">dx</strong> (Diferencial de x):
      Es la variación pequeña de la distancia horizontal. Al mover la base, generas un
      <span className="italic"> dx</span> que, en el tiempo, define la velocidad
      <span className="italic"> dx/dt</span>.
    </span>

                            <span className="block mb-3">
      • <strong className="text-rose-300">dy</strong> (Diferencial de y):
      Es el cambio resultante en la altura. Observa cómo un mismo
      <span className="italic"> dx</span> puede generar un
      <span className="italic"> dy</span> pequeño (cuando la escalera está muy vertical)
      o un <span className="italic"> dy</span> enorme (cuando está casi acostada).
    </span>

                            <span className="block mt-4 font-semibold text-indigo-200">
      Esta relación es la esencia de las razones de cambio relacionadas.
    </span>
                        </p>
                    </section>


                    <section className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div
                                className="bg-indigo-600 w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-black text-white">1
                            </div>
                            <div className="w-full">
                                <h4 className="font-black text-white text-xl">Ecuación de Enlace</h4>
                                <div
                                    className="bg-slate-950 p-4 rounded-xl text-center font-serif italic text-3xl text-indigo-300 border border-slate-800 mt-3">
                                    x² + y² = 100
                                </div>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div
                                className="bg-rose-600 w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-black text-white">2
                            </div>
                            <div className="w-full">
                                <h4 className="font-black text-white text-xl">Derivación Temporal</h4>
                                <div
                                    className="bg-slate-950 p-5 rounded-xl font-serif italic border border-slate-800 mt-3">
                                    <div className="text-center text-white text-2xl py-1">
                                        2x · <span className="text-green-300">dx/dt</span> + 2y · <span
                                        className="text-rose-300">dy/dt</span> = 0
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div
                                className="bg-green-600 w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-black text-white">3
                            </div>
                            <div className="w-full">
                                <h4 className="font-black text-white text-xl">Cálculo de la Respuesta</h4>
                                <div className="bg-indigo-600 p-6 rounded-2xl shadow-inner text-center mt-3">
                                    <div className="text-3xl font-black text-white" style={mathFont}>
                                        dy/dt = - (x / y) · (dx/dt)
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bg-slate-800/50 p-5 rounded-xl border border-slate-700">
                        <h4 className="text-xs font-black text-slate-400 uppercase mb-4 tracking-widest font-sans">Estado
                            del Sistema</h4>
                        <div className="grid grid-cols-2 gap-4 text-base font-mono text-slate-100">
                            <div className="bg-slate-950 p-3 rounded">
                                <span className="block text-[11px] text-slate-500">RELACIÓN x/y</span>
                                <span className="text-indigo-300 text-xl">{(x / y).toFixed(3)}</span>
                            </div>
                            <div className="bg-slate-950 p-3 rounded border border-rose-900/30">
                                <span className="block text-[11px] text-rose-300">VELOCIDAD dy/dt</span>
                                <span className="text-rose-300 font-black text-xl">{dydt.toFixed(3)} m/s</span>
                            </div>
                        </div>
                    </section>

                </div>
            </div>

        </div>
    );
};

export default App;

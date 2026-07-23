const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');
const lines = content.split('\n');

const newSection = `          {/* Catálogo Premium (13 Estilos) */}
          <div className="mb-20" id="estilos">
            <div className="text-center mb-10">
              <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">Catálogo de Arquitecturas Premium</h3>
              <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">Nuestras 13 plantillas diseñadas con las últimas tendencias de UI/UX (Awwwards 2024).</p>
            </div>
            
            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto px-4">
              
              {/* 1. Ferrari */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Ferrari', desc: 'Hyper-Sport Premium, agresivo, tonos rojos.', claseFondo: 'bg-[#0a0a0a]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-2 bg-[#0a0a0a] rounded-3xl overflow-hidden cursor-pointer relative group border border-white/10 shadow-2xl h-64 flex flex-col justify-end p-6"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-red-900/40 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <h4 className="text-3xl font-black text-white tracking-tighter uppercase relative z-10">Ferrari</h4>
                <p className="text-sm text-gray-400 mt-1 relative z-10">Hyper-Sport Premium</p>
              </motion.div>

              {/* 2. Apple */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Apple', desc: 'Minimalismo puro, bordes redondeados y desenfoques.', claseFondo: 'bg-white' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-white/90 backdrop-blur-xl rounded-3xl overflow-hidden cursor-pointer group border border-gray-200/50 shadow-sm h-64 p-6 flex flex-col justify-end"
              >
                <h4 className="text-3xl font-semibold text-gray-900 tracking-tight relative z-10">Apple</h4>
                <p className="text-sm text-gray-500 mt-1 relative z-10">Glassmorphism Minimalista</p>
              </motion.div>

              {/* 3. Airbnb */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Airbnb', desc: 'Acogedor, tipografías serif, fotografía protagonista.', claseFondo: 'bg-[#fafafa]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-[#fafafa] rounded-3xl overflow-hidden cursor-pointer group border border-gray-200 shadow-sm h-64 p-6 flex flex-col justify-end"
              >
                <h4 className="text-3xl font-medium text-gray-900 relative z-10" style={{ fontFamily: 'Georgia, serif' }}>Airbnb</h4>
                <p className="text-sm text-gray-600 mt-1 relative z-10">Editorial Hospitality</p>
              </motion.div>

              {/* 4. Tesla */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Tesla', desc: 'Cyber-tech, interfaces futuristas oscuras.', claseFondo: 'bg-[#111111]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-4 bg-[#111111] rounded-3xl overflow-hidden cursor-pointer group border border-[#222] shadow-[0_0_15px_rgba(255,255,255,0.05)] h-64 p-6 flex flex-col justify-end"
              >
                <h4 className="text-3xl font-normal text-gray-200 tracking-widest uppercase relative z-10">Tesla</h4>
                <p className="text-sm text-gray-500 mt-1 relative z-10">Cyber-Tech Oscuro</p>
              </motion.div>

              {/* 5. Visionary (Ocupa 2 columnas) */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Visionary', desc: 'Minimalismo oscuro extremo, tipografía gigante. Inspirado en Tesla.', claseFondo: 'bg-[#0a0a0a]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-2 bg-[#0a0a0a] rounded-3xl overflow-hidden cursor-pointer relative group border border-white/10 shadow-2xl h-64 flex flex-col justify-between p-6"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                <div className="w-full flex justify-between items-center border-b border-white/10 pb-2">
                  <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500"></div><div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div><div className="w-2.5 h-2.5 rounded-full bg-green-500"></div></div>
                  <div className="h-2 w-16 bg-white/20 rounded-full"></div>
                </div>
                <div className="mt-auto">
                  <h4 className="text-3xl font-black text-white tracking-tighter">VISIONARY</h4>
                  <p className="text-sm text-gray-400 mt-1">Estilo Tesla. Puro minimalismo oscuro.</p>
                </div>
              </motion.div>

              {/* 6. Bento Dealer */}
              <motion.div 
                whileHover={{ y: -5 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Bento Dealer', desc: 'Cuadrículas perfectas y bordes muy redondeados. Estilo Apple.', claseFondo: 'bg-gray-100' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-gray-100 rounded-3xl overflow-hidden cursor-pointer group border border-gray-200 shadow-md h-64 p-5 flex flex-col gap-3"
              >
                <div className="flex gap-3 h-1/2">
                   <div className="bg-white rounded-xl w-1/2 shadow-sm border border-gray-100 flex items-center justify-center"><div className="w-8 h-8 rounded-full bg-blue-100"></div></div>
                   <div className="bg-white rounded-xl w-1/2 shadow-sm border border-gray-100"></div>
                </div>
                <div className="bg-white rounded-xl h-1/2 shadow-sm border border-gray-100 p-3 flex flex-col justify-end">
                  <h4 className="font-bold text-gray-900">Bento Dealer</h4>
                  <p className="text-[10px] text-gray-500">Apple-esque layout</p>
                </div>
              </motion.div>

              {/* 7. Speedway */}
              <motion.div 
                whileHover={{ rotate: 1, scale: 1.05 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Speedway', desc: 'Colores flúor y tipografía en movimiento para autos deportivos.', claseFondo: 'bg-black' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-black rounded-3xl overflow-hidden cursor-pointer group border border-green-500/30 shadow-[0_0_30px_rgba(34,197,94,0.15)] h-64 p-6 relative"
              >
                <h4 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-green-400 to-emerald-600 italic -skew-x-12 transform group-hover:translate-x-2 transition-transform">SPEED</h4>
                <div className="absolute bottom-6 right-6 text-green-400 font-mono text-xs">CYBERPUNK // KINETIC</div>
              </motion.div>

              {/* 8. Heritage */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Heritage', desc: 'Clásico, elegante, tonos crema y serif para autos de alta gama.', claseFondo: 'bg-[#F9F6F0]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-1 bg-[#F9F6F0] rounded-3xl cursor-pointer border border-[#E8E1D5] shadow-sm h-64 p-6 flex flex-col items-center justify-center text-center"
              >
                <div className="w-12 h-12 border border-amber-700/30 rounded-full flex items-center justify-center mb-4 group-hover:bg-amber-700/5 transition-colors">
                  <div className="w-1 h-6 bg-amber-700/50 rotate-45"></div>
                </div>
                <h4 className="text-xl font-serif text-[#2C3E50]">Heritage</h4>
                <p className="text-xs text-[#7F8C8D] mt-2 italic">Luxury & Classic Cars</p>
              </motion.div>

              {/* 9. Urban Flow */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Urban Flow', desc: 'Neomorfismo. Elementos extruidos y sombras direccionales.', claseFondo: 'bg-[#e0e5ec]' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-[#e0e5ec] rounded-3xl cursor-pointer h-64 p-6 flex flex-col justify-center items-center"
                style={{ boxShadow: "9px 9px 16px rgb(163,177,198,0.6), -9px -9px 16px rgba(255,255,255, 0.5)" }}
              >
                <div className="w-16 h-16 rounded-2xl mb-4 flex items-center justify-center" style={{ boxShadow: "inset 6px 6px 10px 0 rgba(163,177,198, 0.7), inset -6px -6px 10px 0 rgba(255,255,255, 0.8)" }}>
                  <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                </div>
                <h4 className="font-bold text-gray-700">Urban Flow</h4>
                <p className="text-xs text-gray-500">Neomorfismo Puro</p>
              </motion.div>

              {/* 10. Trust & Go */}
              <motion.div 
                whileHover={{ y: -5 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Trust & Go', desc: 'Azul corporativo, insignias de garantía, máxima confianza.', claseFondo: 'bg-blue-900' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 bg-blue-900 rounded-3xl cursor-pointer h-64 p-8 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="flex items-center gap-3 mb-6">
                  <svg className="w-8 h-8 text-blue-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  <span className="text-blue-200 text-xs font-bold tracking-widest uppercase">Certificados</span>
                </div>
                <h4 className="text-3xl font-bold text-white">Trust & Go</h4>
                <div className="h-1 w-12 bg-blue-400 mt-4 rounded-full"></div>
              </motion.div>

              {/* 11. Flash Promo */}
              <motion.div 
                whileHover={{ scale: 1.03 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Flash Promo', desc: 'Rojos agresivos, urgencia, ideal para ferias de usados.', claseFondo: 'bg-red-600' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-red-600 rounded-3xl cursor-pointer h-64 overflow-hidden relative"
              >
                <div className="absolute top-4 -right-8 bg-yellow-400 text-red-900 font-bold text-[10px] px-8 py-1 rotate-45 uppercase tracking-widest">Outlet</div>
                <div className="p-6 h-full flex flex-col justify-end">
                  <h4 className="text-2xl font-black text-white italic">FLASH</h4>
                  <h4 className="text-2xl font-black text-yellow-400 italic">PROMO</h4>
                </div>
              </motion.div>

              {/* 12. Glass Gallery */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Glass Gallery', desc: 'Backdrop blur extremo sobre fondos fotográficos gigantes.', claseFondo: 'bg-gradient-to-br from-indigo-500 to-purple-600' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 md:col-span-2 lg:col-span-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl cursor-pointer h-64 p-4 relative group"
              >
                <div className="w-full h-full bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 flex flex-col justify-between group-hover:bg-white/20 transition-colors">
                  <div className="flex gap-2">
                    <div className="w-16 h-2 bg-white/30 rounded-full"></div>
                    <div className="w-8 h-2 bg-white/20 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="text-2xl font-light text-white">Glass Gallery</h4>
                    <p className="text-sm text-indigo-100/70 mt-1">Glassmorphism elegante</p>
                  </div>
                </div>
              </motion.div>

              {/* 13. Eco Drive */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => { setSelectedPremiumTheme({ nombre: 'Eco Drive', desc: 'Tonos esmeralda, líneas orgánicas, para híbridos y eléctricos.', claseFondo: 'bg-emerald-50' }); setImmersivePreviewerOpen(true) }}
                className="col-span-1 bg-emerald-50 rounded-3xl cursor-pointer h-64 p-6 border border-emerald-100 flex flex-col items-center justify-center relative overflow-hidden group"
              >
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-emerald-200/50 rounded-full blur-xl group-hover:scale-150 transition-transform"></div>
                <svg className="w-12 h-12 text-emerald-600 mb-3 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <h4 className="font-bold text-emerald-900 relative z-10">Eco Drive</h4>
                <p className="text-xs text-emerald-600 mt-1 relative z-10">Flujo Orgánico</p>
              </motion.div>

            </div>
          </div>`.split('\n');

const newLines = [...lines.slice(0, 636), ...newSection, ...lines.slice(725)];
fs.writeFileSync('src/app/page.tsx', newLines.join('\n'));
console.log('Restored and Injected');

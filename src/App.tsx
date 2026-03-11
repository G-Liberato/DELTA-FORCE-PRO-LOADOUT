import React, { useState } from 'react';
import { 
  Target, 
  Shield, 
  Zap, 
  Crosshair, 
  ChevronDown, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Star,
  Gamepad2,
  Cpu,
  MousePointer2,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-tactical-dark/80 backdrop-blur-md border-b border-tactical-green/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Target className="w-8 h-8 text-tactical-green" />
            <span className="font-display font-black text-xl tracking-tighter uppercase italic">
              Delta<span className="text-tactical-green">Force</span> Pro
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#problema" className="text-gray-300 hover:text-tactical-green px-3 py-2 text-sm font-medium transition-colors">Problemas</a>
              <a href="#solucao" className="text-gray-300 hover:text-tactical-green px-3 py-2 text-sm font-medium transition-colors">Solução</a>
              <a href="#conteudo" className="text-gray-300 hover:text-tactical-green px-3 py-2 text-sm font-medium transition-colors">O que recebe</a>
              <a href="#faq" className="text-gray-300 hover:text-tactical-green px-3 py-2 text-sm font-medium transition-colors">FAQ</a>
              <a 
                href="https://pay.cakto.com.br/rr4k8jd_799441" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-tactical-green text-black px-4 py-2 rounded-sm font-bold text-sm uppercase tracking-wider hover:bg-white transition-all transform hover:scale-105 inline-block"
              >
                Comprar Agora
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-tactical-gray border-b border-tactical-green/20"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#problema" onClick={() => setIsOpen(false)} className="text-gray-300 block px-3 py-2 text-base font-medium">Problemas</a>
              <a href="#solucao" onClick={() => setIsOpen(false)} className="text-gray-300 block px-3 py-2 text-base font-medium">Solução</a>
              <a href="#conteudo" onClick={() => setIsOpen(false)} className="text-gray-300 block px-3 py-2 text-base font-medium">O que recebe</a>
              <a href="#faq" onClick={() => setIsOpen(false)} className="text-gray-300 block px-3 py-2 text-base font-medium">FAQ</a>
              <a 
                href="https://pay.cakto.com.br/rr4k8jd_799441" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full bg-tactical-green text-black px-4 py-3 rounded-sm font-bold text-base uppercase tracking-wider mt-4 inline-block text-center"
              >
                Comprar Agora
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden tactical-grid">
      <div className="scanline"></div>
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.imgur.com/Bpp85B6.jpeg" 
          alt="Delta Force Background" 
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-tactical-dark via-tactical-dark/80 to-tactical-dark"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tactical-green/10 border border-tactical-green/30 text-tactical-green text-xs font-bold uppercase tracking-widest mb-6">
              <Zap className="w-3 h-3" />
              ATUALIZADO FREQUENTEMENTE
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-7xl leading-none tracking-tighter uppercase italic mb-6">
              DOMINE O CAMPO DE <br />
              <span className="text-tactical-green glow-text">BATALHA</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-lg leading-relaxed">
              Desbloqueie os loadouts secretos usados pelos pro-players. Controle o recoil, maximize o TTK e pare de perder gunfights hoje mesmo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a 
                href="https://pay.cakto.com.br/rr4k8jd_799441" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-tactical-green text-black px-8 py-4 rounded-sm font-black text-lg uppercase tracking-tighter hover:bg-white transition-all transform hover:scale-105 flex items-center justify-center gap-2 group"
              >
                Desbloquear Loadouts Pro
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                    className="w-8 h-8 rounded-full border-2 border-tactical-dark" 
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-center sm:text-left max-w-[280px] sm:max-w-none">
                <span className="text-white font-bold">+1.240 jogadores</span> competitivos dominando as partidas.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="hud-border p-4 bg-tactical-gray/50 backdrop-blur-sm border border-tactical-green/20">
              <img 
                src="https://i.imgur.com/SSDOJDg.jpeg" 
                alt="Weapon Loadout Preview" 
                className="w-full h-auto rounded-sm grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-4 -right-4 bg-tactical-green text-black p-3 font-mono font-bold text-xs">
                ID: DF-772-META
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div className="h-1 bg-tactical-green"></div>
                <div className="h-1 bg-tactical-green"></div>
                <div className="h-1 bg-tactical-green/30"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Problem = () => {
  const problems = [
    { icon: <MousePointer2 className="w-6 h-6" />, title: "Recoil Incontrolável", desc: "Sua mira sobe e você erra tiros cruciais em momentos decisivos." },
    { icon: <XCircle className="w-6 h-6" />, title: "Builds Fracas", desc: "Você usa acessórios que pioram sua arma sem nem perceber." },
    { icon: <Target className="w-6 h-6" />, title: "Perdendo Gunfights", desc: "Inimigos te matam mais rápido mesmo quando você atira primeiro." },
    { icon: <Cpu className="w-6 h-6" />, title: "Horas Perdidas", desc: "Você gasta tempo testando builds em vez de estar jogando e subindo de elo." },
  ];

  return (
    <section id="problema" className="py-24 bg-tactical-gray/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase italic mb-4">
            Cansado de ser <span className="text-red-500">Eliminado?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            O Delta Force é punitivo. Se você não estiver usando a build certa, você já entra na partida em desvantagem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-6 bg-tactical-dark border border-white/5 hover:border-tactical-green/30 transition-all"
            >
              <div className="text-tactical-green mb-4">{p.icon}</div>
              <h3 className="text-xl font-bold mb-2 uppercase tracking-tight">{p.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Solution = () => {
  const benefits = [
    "Builds META 100% Atualizadas",
    "Acessórios Testados Exaustivamente",
    "Recoil Otimizado para Zero Drift",
    "Configurações com o Menor TTK",
    "Fácil de Copiar e Colar no Jogo",
    "Dicas de Posicionamento Tático"
  ];

  return (
    <section id="solucao" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="hud-border p-2 inline-block mb-6">
              <span className="text-tactical-green font-mono text-xs px-2">SISTEMA DE ARMAS ATIVO</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase italic mb-6">
              A SOLUÇÃO DEFINITIVA: <br />
              <span className="text-tactical-green">PACOTE LOADOUTS PRO</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Nós fizemos o trabalho sujo. Testamos cada cano, cada mira e cada coronha para encontrar a combinação perfeita que transforma qualquer arma em um laser.
            </p>
            
            <ul className="space-y-4 mb-10">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-tactical-green flex-shrink-0" />
                  <span className="text-gray-200 font-medium">{b}</span>
                </li>
              ))}
            </ul>

            <a 
              href="https://pay.cakto.com.br/rr4k8jd_799441" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-tactical-green text-black px-8 py-4 rounded-sm font-black text-lg uppercase tracking-tighter hover:bg-white transition-all transform hover:scale-105 inline-block"
            >
              Quero o META Agora
            </a>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="relative z-10 rounded-lg overflow-hidden border border-tactical-green/20 shadow-2xl shadow-tactical-green/5">
              <img 
                src="https://i.imgur.com/3fQ4vII.png" 
                alt="Tactical UI" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-tactical-dark via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-tactical-dark/80 backdrop-blur-md border border-tactical-green/30">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-mono text-tactical-green">ESTATÍSTICAS DA ARMA</span>
                  <span className="text-xs font-mono text-gray-500">VER. 1.0.4</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] w-16 text-gray-400">CONTROLE</span>
                    <div className="flex-1 h-1 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: '95%' }} className="h-full bg-tactical-green"></motion.div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] w-16 text-gray-400">DANO</span>
                    <div className="flex-1 h-1 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: '88%' }} className="h-full bg-tactical-green"></motion.div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] w-16 text-gray-400">MOBILIDADE</span>
                    <div className="flex-1 h-1 bg-gray-800 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} whileInView={{ width: '92%' }} className="h-full bg-tactical-green"></motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-tactical-green/10 blur-3xl rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-tactical-green/10 blur-3xl rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhatYouGet = () => {
  const categories = [
    { title: "Assault Rifles", icon: <Crosshair />, items: ["M4A1 Laser ", "AK-12 ", "CI-19 "] },
    { title: "SMGs", icon: <Zap />, items: ["Vector CQC ", "MP5 ", "P90  "] },
    { title: "Snipers", icon: <Target />, items: ["AWM ", "M24 ", "R93"] },
    { title: "BÔNUS", icon: <Star />, items: ["Configurações de Sensibilidade", "Melhores Gráficos para FPS", "Guia de Movimentação"] },
  ];

  return (
    <section id="conteudo" className="py-24 bg-tactical-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl uppercase italic mb-4">
            O QUE VOCÊ <span className="text-tactical-green">RECEBE</span>
          </h2>
          <p className="text-gray-400">Acesso completo ao banco de dados tático mais avançado do Delta Force.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <div key={i} className="bg-tactical-gray p-8 border border-white/5 relative group hover:border-tactical-green/50 transition-all">
              <div className="text-tactical-green mb-6 bg-tactical-dark p-3 inline-block rounded-sm">
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold mb-6 uppercase italic tracking-tighter">{cat.title}</h3>
              <ul className="space-y-3">
                {cat.items.map((item, idx) => (
                  <li key={idx} className="text-sm text-gray-500 flex items-center gap-2">
                    <div className="w-1 h-1 bg-tactical-green"></div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="absolute top-0 right-0 p-2 text-[10px] font-mono text-gray-700">0{i+1}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    { q: "Funciona para iniciantes?", a: "Sim! Os loadouts são fáceis de copiar e tem para as armas já desbloqueadas no começo do jogo quanto as que desbloqueam posteriormente." },
    { q: "Os loadouts são atualizados?", a: "Sim, sempre que houver um patch de balanceamento no jogo, nós atualizamos o guia." },
    { q: "Como recebo acesso?", a: "Imediatamente após a confirmação do pagamento, você recebe um link de acesso no seu e-mail." },
    { q: "Preciso de todos os acessórios desbloqueados?", a: "Recomendamos ter o nível da arma necessário para ter a melhor experiência com os loadout's." },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-tactical-gray/20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-black text-3xl sm:text-4xl uppercase italic mb-12 text-center">
          PERGUNTAS <span className="text-tactical-green">FREQUENTES</span>
        </h2>
        
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="border border-white/5 bg-tactical-dark">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-tactical-green/5 transition-colors"
              >
                <span className="font-bold uppercase text-sm tracking-wide">{f.q}</span>
                <ChevronDown className={`w-5 h-5 text-tactical-green transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-400 text-sm leading-relaxed border-t border-white/5">
                      {f.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-tactical-green/5"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="hud-border p-8 md:p-16 bg-tactical-dark border border-tactical-green/20">
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-6xl uppercase italic mb-6 leading-tight">
            PARE DE PERDER GUNFIGHTS. <br />
            <span className="text-tactical-green glow-text">USE O META.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Não seja apenas mais um no servidor. Seja o jogador que todos temem encontrar.
          </p>
          <div className="flex flex-col items-center gap-6">
            <a 
              href="https://pay.cakto.com.br/rr4k8jd_799441" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-tactical-green text-black px-12 py-6 rounded-sm font-black text-2xl uppercase tracking-tighter hover:bg-white transition-all transform hover:scale-105 shadow-2xl shadow-tactical-green/20 inline-block"
            >
              Quero Acesso Imediato
            </a>
            <div className="flex items-center gap-2 text-tactical-green font-mono text-xs">
              <Shield className="w-4 h-4" />
              PAGAMENTO 100% SEGURO & ACESSO INSTANTÂNEO
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-tactical-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Target className="w-6 h-6 text-tactical-green" />
            <span className="font-display font-black text-lg tracking-tighter uppercase italic">
              Delta<span className="text-tactical-green">Force</span> Pro
            </span>
          </div>
          
          <div className="text-gray-600 text-xs font-mono">
            © 2024 DELTA FORCE PRO LOADOUTS. TODOS OS DIREITOS RESERVADOS. <br />
            ESTE SITE NÃO É AFILIADO À TENCEN OU TEAM GRYPHON.
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-tactical-green transition-colors"><Gamepad2 className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-tactical-green transition-colors"><Target className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-tactical-green transition-colors"><Cpu className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-tactical-dark selection:bg-tactical-green selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <WhatYouGet />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

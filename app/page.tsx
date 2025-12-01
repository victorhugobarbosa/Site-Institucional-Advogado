"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Scale, Shield, Briefcase, Users, Menu, X, Phone, Mail, MapPin, ChevronRight, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

// Data for Areas of Practice with detailed content
const areasOfPractice = [
  {
    id: "civil",
    icon: Scale,
    title: "Direito Civil",
    desc: "Resolução de conflitos, contratos, responsabilidade civil e proteção patrimonial.",
    details: [
      "Elaboração e revisão de contratos complexos",
      "Ações de responsabilidade civil e indenizações",
      "Proteção patrimonial e planejamento sucessório",
      "Questões imobiliárias, posse e propriedade",
      "Cobrança e recuperação de ativos"
    ]
  },
  {
    id: "criminal",
    icon: Shield,
    title: "Direito Criminal",
    desc: "Defesa técnica especializada em inquéritos e processos criminais.",
    details: [
      "Acompanhamento em inquéritos policiais",
      "Defesa em ações penais (Justiça Estadual e Federal)",
      "Atuação em crimes empresariais e tributários",
      "Habeas Corpus e recursos aos tribunais superiores",
      "Tribunal do Júri"
    ]
  },
  {
    id: "empresarial",
    icon: Briefcase,
    title: "Direito Empresarial",
    desc: "Assessoria jurídica para empresas, compliance e contratos mercantis.",
    details: [
      "Consultoria societária e fusões e aquisições (M&A)",
      "Compliance e governança corporativa",
      "Recuperação judicial e falência",
      "Contratos mercantis e bancários",
      "Planejamento tributário estratégico"
    ]
  },
  {
    id: "familia",
    icon: Users,
    title: "Direito de Família",
    desc: "Divórcios, guarda, pensão alimentícia e inventários com sigilo absoluto.",
    details: [
      "Divórcios consensuais e litigiosos",
      "Ações de guarda, visitas e alienação parental",
      "Pensão alimentícia (fixação, revisão e execução)",
      "Inventários judiciais e extrajudiciais",
      "Pactos antenupciais e união estável"
    ]
  },
];

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState<typeof areasOfPractice[0] | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#hero" },
    { name: "Atuação", href: "#atuacao" },
    { name: "Sobre", href: "#sobre" },
    { name: "Contato", href: "#contato" },
  ];

  const whatsappUrl = "https://wa.me/5519995828604?text=Ol%C3%A1,%20gostaria%20de%20agendar%20uma%20consulta.";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header
        className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? "bg-navy-900/95 backdrop-blur-sm shadow-lg py-4" : "bg-transparent py-6"
          }`}
      >
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          <Link href="/" className="text-2xl md:text-3xl font-serif font-bold text-white tracking-wide">
            VH <span className="text-gold-500">Advocacia</span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-gold-500 transition-colors text-sm uppercase tracking-wider font-medium"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-navy-900 transition-all duration-300 rounded-sm uppercase text-xs font-bold tracking-widest"
            >
              Agendar Consulta
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 w-full bg-navy-900 border-t border-white/10 p-4 md:hidden shadow-xl"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-gold-500 py-2 block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center w-full py-3 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-navy-900 transition-colors uppercase text-sm font-bold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Agendar Consulta
              </a>
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop")' }}
          ></div>
          <div className="absolute inset-0 bg-navy-900/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-gold-500 uppercase tracking-[0.2em] text-sm md:text-base mb-4 font-bold">
              Escritório de Advocacia
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-8 leading-tight max-w-4xl mx-auto">
              Excelência Jurídica e Defesa <span className="italic text-gold-500">Intransigente</span> dos Seus Direitos.
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
              Compromisso com a ética, transparência e resultados. Atuação especializada para proteger o que é mais importante para você.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-gold-500 text-navy-900 font-bold uppercase tracking-wider hover:bg-white transition-colors duration-300 rounded-sm shadow-lg hover:shadow-gold-500/20"
              >
                Falar com um Advogado
              </a>
              <Link
                href="#atuacao"
                className="px-8 py-4 border border-white/30 text-white font-bold uppercase tracking-wider hover:bg-white/10 transition-colors duration-300 rounded-sm backdrop-blur-sm"
              >
                Conheça Nossas Áreas
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Areas of Practice */}
      <section id="atuacao" className="py-20 md:py-32 bg-offwhite">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-gold-500 uppercase tracking-widest text-sm font-bold mb-2">Especialidades</h3>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy-900">Áreas de Atuação</h2>
            <div className="w-24 h-1 bg-gold-500 mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {areasOfPractice.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white p-8 rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 border-b-2 border-transparent hover:border-gold-500 relative top-0 hover:-top-2 flex flex-col"
              >
                <div className="w-14 h-14 bg-navy-900/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-gold-500 transition-colors duration-300">
                  <area.icon className="w-7 h-7 text-navy-900 group-hover:text-white transition-colors duration-300" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif font-bold text-navy-900 mb-4">{area.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">{area.desc}</p>
                <button
                  onClick={() => setSelectedArea(area)}
                  className="flex items-center text-gold-500 font-bold text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform duration-300 focus:outline-none"
                >
                  <span>Saiba mais</span>
                  <ChevronRight size={16} className="ml-1" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 md:py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <h3 className="text-gold-500 uppercase tracking-widest text-sm font-bold mb-2">Sobre o Escritório</h3>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy-900 mb-8 leading-tight">
                Tradição, Experiência e <br />Resultados Comprovados.
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Com mais de 10 anos de experiência, o escritório VH Advocacia se consolidou como referência em soluções jurídicas complexas. Nossa atuação é pautada pela excelência técnica e pelo atendimento personalizado.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Atuamos nos tribunais superiores com um histórico de vitórias expressivas, sempre buscando a melhor estratégia para garantir os direitos de nossos clientes.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Atendimento personalizado e sigiloso",
                  "Especialistas renomados em cada área",
                  "Atuação em todo o território nacional",
                  "Tecnologia jurídica de ponta"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-navy-900 font-medium">
                    <div className="w-6 h-6 rounded-full bg-gold-500/20 flex items-center justify-center mr-3">
                      <ArrowRight size={14} className="text-gold-500" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="#contato"
                className="inline-block px-8 py-4 bg-navy-900 text-white font-bold uppercase tracking-wider hover:bg-gold-500 hover:text-navy-900 transition-colors duration-300 rounded-sm"
              >
                Conheça Nossa Equipe
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10">
                <div className="aspect-[4/5] bg-gray-200 rounded-sm overflow-hidden shadow-2xl relative">
                  {/* Placeholder for Professional Photo */}
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1000&auto=format&fit=crop")' }}
                  ></div>
                  <div className="absolute inset-0 bg-navy-900/10"></div>
                </div>

                {/* Decorative Element */}
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gold-500 z-[-1] hidden md:block"></div>
                <div className="absolute -top-10 -right-10 w-40 h-40 border-4 border-navy-900 z-[-1] hidden md:block"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-6">
            Precisa de orientação jurídica especializada?
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Não deixe seus direitos desprotegidos. Agende uma consulta inicial e descubra como podemos ajudar no seu caso.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-gold-500 text-navy-900 font-bold uppercase tracking-wider hover:bg-white transition-colors duration-300 rounded-sm shadow-lg"
          >
            Agendar Consulta Agora
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-navy-950 text-white pt-20 pb-10 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <Link href="/" className="text-2xl font-serif font-bold text-white tracking-wide block mb-6">
                VH <span className="text-gold-500">Advocacia</span>
              </Link>
              <p className="text-gray-400 leading-relaxed mb-6">
                Comprometidos com a excelência e a defesa incansável dos interesses de nossos clientes. Uma trajetória marcada pela ética e resultados.
              </p>
              <div className="flex space-x-4">
                {/* Social Icons Placeholders */}
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-colors cursor-pointer">
                  <span className="font-bold">in</span>
                </div>
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-colors cursor-pointer">
                  <span className="font-bold">ig</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-gold-500 uppercase tracking-wider">Links Rápidos</h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-gray-400 hover:text-gold-500 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-gold-500 uppercase tracking-wider">Contato</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-gold-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">Av. Paulista, 1000 - Bela Vista<br />São Paulo - SP</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 text-gold-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-400">+55 (11) 99999-9999</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-5 h-5 text-gold-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-400">contato@vhadvocacia.com.br</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-gold-500 uppercase tracking-wider">Horário</h4>
              <ul className="space-y-2 text-gray-400">
                <li className="flex justify-between">
                  <span>Segunda - Sexta</span>
                  <span>09:00 - 18:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Sábado</span>
                  <span>Agendamento</span>
                </li>
                <li className="flex justify-between">
                  <span>Domingo</span>
                  <span>Fechado</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} VH Advocacia. Todos os direitos reservados.</p>
            <p className="mt-2 md:mt-0">OAB/SP 000.000</p>
          </div>
        </div>
      </footer>

      {/* Modal for Area Details */}
      <AnimatePresence>
        {selectedArea && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArea(null)}
              className="absolute inset-0 bg-navy-900/90 backdrop-blur-sm"
            ></motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden"
            >
              <div className="bg-navy-900 p-6 flex justify-between items-center border-b border-gold-500">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center text-navy-900">
                    <selectedArea.icon size={20} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white">{selectedArea.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedArea(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-8">
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {selectedArea.desc}
                </p>

                <h4 className="text-navy-900 font-bold uppercase tracking-wider mb-6 text-sm border-b border-gray-100 pb-2">
                  Nossos Serviços
                </h4>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {selectedArea.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <CheckCircle2 size={18} className="text-gold-500 mr-3 mt-1 flex-shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-end">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSelectedArea(null)}
                    className="px-6 py-3 bg-gold-500 text-navy-900 font-bold uppercase tracking-wider hover:bg-navy-900 hover:text-white transition-colors duration-300 rounded-sm text-sm"
                  >
                    Agendar Consulta
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

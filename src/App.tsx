import { ReactNode } from "react";
import { motion } from "motion/react";
import { 
  Verified, 
  Star, 
  Mail, 
  Share,
  Phone,
  MapPin,
  Globe,
  Stethoscope,
  Award,
  ShieldCheck,
  Sparkles,
  Microscope,
  MoveHorizontal
} from "lucide-react";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="bg-background text-on-surface overflow-x-hidden selection:bg-primary/20">
      {/* TopAppBar Navigation */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-[1200px] px-6 py-3 rounded-2xl border border-white/20 liquid-glass premium-shadow flex items-center justify-between gap-8 z-50 transition-all duration-300">
        <div className="flex items-center gap-2">
          <Stethoscope className="text-primary w-6 h-6" />
          <span className="text-xl font-bold text-primary tracking-tighter font-headline">Prime Odontologia</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a className="text-primary font-bold border-b-2 border-primary pb-1 text-sm tracking-tight" href="#">Início</a>
          <a className="text-slate-600 hover:text-primary transition-all duration-300 text-sm font-semibold tracking-tight" href="#especialidades">Especialidades</a>
          <a className="text-slate-600 hover:text-primary transition-all duration-300 text-sm font-semibold tracking-tight" href="#sobre">Sobre</a>
          <a className="text-slate-600 hover:text-primary transition-all duration-300 text-sm font-semibold tracking-tight" href="#contato">Contato</a>
        </div>
        <button className="bg-primary-container text-white px-5 py-2.5 rounded-xl font-semibold text-sm tracking-tight hover:scale-105 active:scale-95 transition-all duration-300 inner-light premium-shadow">
          Agendar Consulta
        </button>
      </nav>

      <main className="max-w-[1600px] mx-auto">
        {/* Hero Section */}
        <section className="relative min-h-screen flex flex-col justify-center px-6 pt-32 pb-20 overflow-hidden">
          {/* Background Orbs */}
          <div className="absolute top-[-100px] left-[-50px] w-[500px] h-[500px] bg-[#D8F1FF] opacity-40 blur-[120px] rounded-full -z-10"></div>
          <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] glass-orb rounded-full -z-10"></div>
          
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="z-10"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-[20px] border border-white/30 premium-shadow mb-8">
                <span className="text-sm font-semibold text-primary">⭐ Avaliação 4.9/5 por mais de 1.200 pacientes</span>
              </div>
              <h1 className="font-headline text-[42px] lg:text-[72px] leading-[1.05] font-bold text-on-surface tracking-[-2px] mb-6">
                Seu sorriso com <br/>
                <span className="text-primary">tecnologia e precisão</span>
              </h1>
              <p className="font-body text-lg lg:text-xl text-on-surface-variant font-medium leading-[1.6] tracking-[-1px] max-w-[520px] mb-10 opacity-80">
                Tratamentos odontológicos modernos, equipe especializada e atendimento humanizado para transformar seu sorriso com segurança.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 bg-gradient-to-br from-primary to-primary-container text-white rounded-2xl font-bold text-lg hover:scale-105 active:scale-95 transition-all duration-300 premium-shadow inner-light">
                  Agendar Avaliação
                </button>
                <button className="px-8 py-4 bg-white/40 backdrop-blur-md border border-white/40 text-primary rounded-2xl font-bold text-lg hover:bg-white/60 transition-all duration-300">
                  Nossos Serviços
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden premium-shadow">
                <img 
                  alt="Clínica Moderna" 
                  className="w-full h-[600px] object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5ttjtK12B0DQT_aaFVx-kqxCw0NSDcp0UIjC4X71nf6i6QPCvLmnipj7abM8LzQ_VX16MmmCfB12bAvaMG4DEcxoW1jtpTuHJ1x36DJTZUFRbWKTJypJj6NlIX53mZ9sDvtk2mzSEd3Ksx1W6oEorNqi4oyjgHM5Q2az9677xYmJjoWP0PXggrbuizI7Gp9-jur0cqWP5hZCnFyalG5iUG6TQ_OpY8ebE9jzX3Um49OXVMB1uCdU3vuCb29tWDh4iu36V_SYsG5Tm"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary-container rounded-3xl -z-10 opacity-20 blur-2xl"></div>
            </motion.div>
          </div>
        </section>

        {/* Authority Bar */}
        <section className="py-12 bg-surface-container-lowest relative z-10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-8 border-y border-outline-variant/20">
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-primary font-headline">Desde 2012</span>
                <div className="h-12 w-[1px] bg-outline-variant/30 hidden md:block"></div>
                <span className="text-slate-500 font-medium tracking-tight">Excelência comprovada</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-primary font-headline">+5.000</span>
                <div className="h-12 w-[1px] bg-outline-variant/30 hidden md:block"></div>
                <span className="text-slate-500 font-medium tracking-tight">Pacientes atendidos</span>
              </div>
              <div className="flex items-center gap-8 grayscale opacity-60">
                <Verified className="w-10 h-10" />
                <Award className="w-10 h-10" />
                <ShieldCheck className="w-10 h-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Specialties Section */}
        <section className="py-32 bg-[#F7FBFF]" id="especialidades">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="font-headline text-4xl lg:text-5xl font-bold tracking-[-2px] mb-4">Especialidades Premium</h2>
              <p className="text-on-surface-variant font-medium max-w-2xl mx-auto">Tecnologia de ponta aliada ao conhecimento técnico para resultados extraordinários.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <SpecialtyCard 
                icon={<Sparkles className="w-10 h-10 text-primary" />}
                title="Lentes de Contato"
                description="Transformação estética do sorriso com mínima invasão e precisão digital absoluta."
              />
              <SpecialtyCard 
                icon={<Microscope className="w-10 h-10 text-primary" />}
                title="Implantes 3D"
                description="Planejamento computadorizado para cirurgias guiadas, rápidas e com recuperação acelerada."
              />
              <SpecialtyCard 
                icon={<MoveHorizontal className="w-10 h-10 text-primary" />}
                title="Invisalign®"
                description="Ortodontia invisível para alinhar seu sorriso com conforto, discrição e previsibilidade."
              />
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-32 bg-background" id="sobre">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-end justify-between gap-8 mb-20">
              <div className="max-w-2xl">
                <h2 className="font-headline text-4xl lg:text-5xl font-bold tracking-[-2px] mb-4">Nossos Especialistas</h2>
                <p className="text-on-surface-variant font-medium">Corpo clínico graduado nas melhores instituições, focado em tecnologia e humanização.</p>
              </div>
              <button className="px-8 py-3 bg-primary-fixed text-on-primary-fixed-variant rounded-xl font-bold text-sm hover:scale-105 transition-all duration-300">Conhecer Trajetória</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <DoctorCard 
                name="Dr. Ricardo Mendes"
                specialty="Reabilitação Oral & Estética"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuAO1jseMcm4C4-fGE-ot_Ijx_EqnbU25B3ykTXZ9PE2i-tbLDmyh6B6OeWE6TOtA0MSW7ixR_5PsG0OHvSLrhpoeprt37wRfpIBK5sI0K1en4-r3eOwBdXZcFtU22Jqbgkh8eYDPV2GFBOTcmOTYMt-datXajueZnjMBUd_mj-NiLOm-ToOw0zRsfhInQRGSBGqEJFnvRP7RHyae4WpYdELuKOUZwJ1lSJBksT4zKyDDPcNodNtG1PvoRtneIY1d_e7EPwfg1O7PM8D"
              />
              <DoctorCard 
                name="Dra. Letícia Faro"
                specialty="Ortodontia Digital"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuD_CMrRvClaqerc_ceppEPfvMK8Vbd1cpfHdHjfZs0EVDQfEXE7assqvjxvUinKX57j43aVg1XfYqWhOq6xNzo3HYW_Y1lb2rmyFwxOUxn3BVlTPa_8sSXEBDuGJ5yc8RrkFbv8w9w2Xo91jfXCN0hYYLy3YdemVLndEPnXpReXc8ycLBcc_CEdDT4r1tf3hrH2OiY1cu2uiRwmBJurstce6w_joqqIUCVMqbhgT7h1_I84p-rHxehdEjaCb3hwCSNDDlfpZjofq_z_"
              />
              <DoctorCard 
                name="Dr. Bruno Silva"
                specialty="Implantodontia 3D"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuCfSQlfU-ywsDCqSmaIAVtcTAqHvqw-yP5W6h1SHspNm_l92zMukxOO50ABdRAvPjI64k7nmFpkI8UBtGoHv6g39__vGCOnALIM9aE3rw2rXHynyr_B8CQOqUO-flN7gJQcB8FkPANXwBBtW-bKhmkVrRNGNZKquUO3Ee-5ZgSHLkW9cBgRxij9QhcONMqMKJVlZmnJ4k0-6Bm4eDzn40M5an5ghizwCGOdj86klxEz_AaW_SdoMrgnV_QAESOqz8cQFsTBnBz6BJuO"
              />
              <DoctorCard 
                name="Dra. Ana Costa"
                specialty="Endodontia Microscópica"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuDgz38hljbMv0te-cwvcVMVXXNDZdw4g9uEs2TI8Ty-wZO2KaTkNpS-vR15rLv9xjpdubjcj3YQfeI27dl0gZshcq5-oaZl4eOtPrb9F_2YntVBMTBs5PAf8C28YviOFvp_vQ-FOkzxf3GuiG6H2ifZRPiNXi6vJPSAqnqZkNMP-KlJIdJAf35bQTGfZlLdSmfT7G5hLorSqmfNZ3maL8I1Y6l7Tn5cuuVe8BRJG1hs8YeBsjXnPMsKw_zZt5fhYYbHM9v2CVhBs08F"
              />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-32 bg-[#F2F8FF] overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-20">
              <h2 className="font-headline text-4xl lg:text-5xl font-bold tracking-[-2px] mb-4">Experiência dos Pacientes</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <TestimonialCard 
                name="Mariana Silveira"
                role="Empresária"
                text="O atendimento é impecável. Fiz minhas lentes de contato e a precisão do planejamento digital me deixou muito segura com o resultado final. Ficou perfeito!"
              />
              <TestimonialCard 
                name="Carlos Eduardo"
                role="Engenheiro"
                text="Sempre tive medo de dentista, mas a Prime mudou minha visão. O uso de sedação consciente e a equipe humana me deixaram muito tranquilo para o implante."
                className="mt-12 md:mt-0"
              />
              <TestimonialCard 
                name="Juliana Mendes"
                role="Arquiteta"
                text="Clínica de primeiro mundo. O scanner intraoral evita aquela moldagem chata e os resultados do Invisalign foram muito rápidos. Recomendo demais!"
                className="mt-12 md:mt-0"
              />
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondary-container opacity-20 blur-[100px] -z-10"></div>
        </section>

        {/* CTA Section */}
        <section className="py-32 px-6" id="contato">
          <motion.div 
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-br from-primary to-primary-container p-12 lg:p-24 text-center text-white premium-shadow relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10">
              <h2 className="font-headline text-4xl lg:text-6xl font-bold mb-8 leading-tight tracking-tight">Pronto para transformar seu sorriso?</h2>
              <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto font-medium">Agende agora sua consulta de avaliação e descubra como a tecnologia pode elevar sua autoestima.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="w-full sm:w-auto px-12 py-5 bg-white text-primary font-bold text-lg rounded-2xl hover:scale-105 transition-all duration-300 premium-shadow">Agendar via WhatsApp</button>
                <button className="w-full sm:w-auto px-12 py-5 bg-primary/20 backdrop-blur-md border border-white/30 text-white font-bold text-lg rounded-2xl hover:bg-white/10 transition-all duration-300">Ligar para Clínica</button>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full bg-slate-50 border-t border-slate-200 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6">
                <Stethoscope className="text-primary w-6 h-6" />
                <span className="text-xl font-bold text-primary tracking-tighter font-headline">Prime Odontologia</span>
              </div>
              <p className="text-slate-500 font-medium text-sm leading-relaxed">Clínica reconhecida por tecnologia e excelência em tratamentos odontológicos avançados desde 2012.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div>
                <h6 className="font-bold text-primary mb-6">Links</h6>
                <ul className="space-y-4">
                  <li><a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Início</a></li>
                  <li><a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Especialidades</a></li>
                  <li><a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Sobre</a></li>
                  <li><a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Contato</a></li>
                </ul>
              </div>
              <div>
                <h6 className="font-bold text-primary mb-6">Especialidades</h6>
                <ul className="space-y-4">
                  <li><a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Lentes de Contato</a></li>
                  <li><a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Implantes</a></li>
                  <li><a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Ortodontia</a></li>
                  <li><a className="text-slate-500 hover:text-primary transition-colors text-sm font-medium" href="#">Check-up Digital</a></li>
                </ul>
              </div>
              <div className="col-span-2 md:col-span-1">
                <h6 className="font-bold text-primary mb-6">Contatos</h6>
                <ul className="space-y-4 text-sm text-slate-500 font-medium">
                  <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> (11) 4002-8922</li>
                  <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> contato@primeodonto.com</li>
                  <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Av. Paulista, 1000 - SP</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-slate-200">
            <p className="text-xs tracking-wide text-slate-500">© 2024 Prime Odontologia. Todos os direitos reservados.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Globe className="w-5 h-5 text-slate-400 hover:text-primary cursor-pointer transition-colors" />
              <Share className="w-5 h-5 text-slate-400 hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SpecialtyCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group p-8 rounded-3xl bg-white/20 backdrop-blur-[30px] border border-white/40 premium-shadow hover:bg-white/40 transition-all duration-300 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary-container/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
      <div className="mb-6 block">{icon}</div>
      <h3 className="font-headline text-xl font-bold mb-4">{title}</h3>
      <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{description}</p>
      <div className="w-12 h-1 bg-primary/20 group-hover:w-full transition-all duration-500"></div>
    </motion.div>
  );
}

function DoctorCard({ name, specialty, image }: { name: string, specialty: string, image: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden premium-shadow"
    >
      <img 
        alt={name} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        src={image}
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <div className="bg-white/20 backdrop-blur-xl p-6 rounded-2xl border border-white/20 inner-light">
          <h4 className="font-headline text-xl font-bold text-white mb-1">{name}</h4>
          <p className="text-white/80 text-sm font-medium">{specialty}</p>
        </div>
      </div>
    </motion.div>
  );
}

function TestimonialCard({ name, role, text, className = "" }: { name: string, role: string, text: string, className?: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.03 }}
      className={`p-8 rounded-3xl bg-white/40 backdrop-blur-[40px] border border-white/60 premium-shadow ${className}`}
    >
      <div className="flex gap-1 mb-6 text-secondary-container">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-current" />
        ))}
      </div>
      <p className="italic text-on-surface-variant font-medium mb-8 leading-relaxed">"{text}"</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary-fixed"></div>
        <div>
          <h5 className="font-bold text-sm">{name}</h5>
          <p className="text-xs text-slate-500">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

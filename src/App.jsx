import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const useCountUp = (target, duration = 2000, startAnimating = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimating) return;
    
    let startTime;
    let animationFrame;

    const updateCount = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };

    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration, startAnimating]);

  return count;
};

const useParallax = (ref, offset = 0.1) => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        const scrollY = window.scrollY;
        const elementTop = rect.top + scrollY;
        setOffsetY((scrollY - elementTop) * offset);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ref, offset]);

  return offsetY;
};

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const heroRef = useRef(null);
  const parallaxOffset = useParallax(heroRef, 0.05);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    const timer = setTimeout(() => setIsLoading(false), 1500);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setShowModal(true);
      e.target.reset();
    } catch (error) {
      alert('Erro ao enviar. Por favor, tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className={`app ${isDarkMode ? 'dark-theme' : ''}`}>
      {/* Preloader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            className="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="preloader-content">
              <div className="preloader-icon">
                <i className="fas fa-heartbeat"></i>
              </div>
              <div className="preloader-spinner"></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className={isScrolled ? 'scrolled' : ''}>
        <div className="container">
          <nav>
            <a href="#" className="logo">
              <div className="logo-icon">
                <i className="fas fa-heartbeat"></i>
              </div>
              <span className="logo-text">Clínica Premium</span>
            </a>
            
            <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
              <li><a href="#inicio" onClick={() => setIsMobileMenuOpen(false)}>Início</a></li>
              <li><a href="#sobre" onClick={() => setIsMobileMenuOpen(false)}>Sobre</a></li>
              <li><a href="#servicos" onClick={() => setIsMobileMenuOpen(false)}>Serviços</a></li>
              <li><a href="#equipe" onClick={() => setIsMobileMenuOpen(false)}>Equipe</a></li>
              <li><a href="#contato" onClick={() => setIsMobileMenuOpen(false)}>Contato</a></li>
            </ul>

            <div className="header-actions">
              <button 
                className="theme-toggle" 
                onClick={() => setIsDarkMode(!isDarkMode)}
                aria-label={isDarkMode ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
              >
                {isDarkMode ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
              </button>
              <button 
                className="mobile-toggle" 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={isMobileMenuOpen}
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="inicio" ref={heroRef}>
        <motion.div 
          className="hero-parallax-bg"
          style={{ y: parallaxOffset * 2 }}
          aria-hidden="true"
        />
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-badge">
              <i className="fas fa-star" style={{ color: 'var(--primary)' }}></i>
              <span>Excelência & Confiança</span>
            </div>
            <h1>Sua Saúde em Boas <span>Mãos</span></h1>
            <p>Agende sua consulta na Clínica Premium e experimente o melhor da tecnologia médica com um atendimento verdadeiramente humanizado.</p>
            <div className="hero-buttons">
              <a href="#contato" className="btn btn-green">
                <i className="fas fa-calendar-alt"></i>
                Agendar Consulta
              </a>
              <a href="#servicos" className="btn btn-secondary">
                <i className="fas fa-play-circle"></i>
                Ver Especialidades
              </a>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            {[
              { icon: <i className="fas fa-clock"></i>, title: "Pronto Atendimento", text: "Suporte médico disponível para urgências com agilidade e precisão." },
              { icon: <i className="fas fa-user-md"></i>, title: "Especialistas", text: "Nosso corpo clínico é formado por especialistas renomados em suas áreas." },
              { icon: <i className="fas fa-microchip"></i>, title: "Tecnologia", text: "Equipamentos de última geração para diagnósticos rápidos e indolores." }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                className="feature-card"
                {...fadeInUp}
                transition={{ delay: index * 0.2 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* About */}
      <section className="about section" id="sobre">
        <div className="container">
          <div className="about-grid">
            <motion.div className="about-image" {...fadeInUp}>
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=700&fit=crop" alt="Clínica Médica" loading="lazy" />
            </motion.div>
            <motion.div className="about-content" {...fadeInUp} transition={{ delay: 0.2 }}>
              <span>Nossa História</span>
              <h2>Referência em Saúde e Qualidade</h2>
              <p>A Clínica Premium nasceu da necessidade de um espaço que unisse a frieza da alta tecnologia com o calor do atendimento humano.</p>
              <div className="about-features">
                {["Diagnóstico Digital", "Salas Modernas", "Check-up Completo", "Pós-consulta Online"].map((item, i) => (
                  <div key={i} className="about-feature">
                    <i><i className="fas fa-check"></i></i>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <a href="#contato" className="btn btn-primary">
                <i className="fas fa-arrow-right"></i>
                Nossa Missão
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services section" id="servicos">
        <div className="container">
          <motion.div className="section-title" {...fadeInUp}>
            <span>Serviços</span>
            <h2>Nossas Especialidades</h2>
            <p>Tratamentos personalizados com foco no seu conforto e recuperação.</p>
          </motion.div>
          <div className="services-grid">
            {[
              { icon: <i className="fas fa-heart"></i>, title: "Cardiologia", text: "Cuidado completo com seu coração através de exames precisos." },
              { icon: <i className="fas fa-brain"></i>, title: "Neurologia", text: "Acompanhamento especializado para funções neurológicas avançadas." },
              { icon: <i className="fas fa-bone"></i>, title: "Ortopedia", text: "Excelência em reabilitação e cuidados musculoesqueléticos." },
              { icon: <i className="fas fa-baby"></i>, title: "Pediatria", text: "Saúde infantil tratada com o carinho que seu filho merece." },
              { icon: <i className="fas fa-female"></i>, title: "Ginecologia", text: "Atenção integral à saúde feminina em todas as fases da vida." },
              { icon: <i className="fas fa-stethoscope"></i>, title: "Clínica Geral", text: "O ponto de partida para sua jornada de saúde preventiva." }
            ].map((service, index) => (
              <motion.div 
                key={index} 
                className="service-card"
                {...fadeInUp}
                transition={{ delay: index * 0.1 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#" className="service-link">
                  Explorar <i className="fas fa-arrow-right"></i>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery section">
        <div className="container">
          <motion.div className="section-title" {...fadeInUp}>
            <span>Instalações</span>
            <h2>Nossa Estrutura</h2>
          </motion.div>
          <div className="gallery-grid">
            {[
              { img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400", alt: "Recepção da clínica" },
              { img: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400", alt: "Sala de atendimento" },
              { img: "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=400", alt: "Equipamentos modernos" },
              { img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400", alt: "Ambiente infantil" }
            ].map((item, i) => (
              <motion.div 
                key={i} 
                className="gallery-item"
                {...fadeInUp}
                transition={{ delay: i * 0.1 }}
              >
                <img src={item.img} alt={item.alt} loading="lazy" decoding="async" />
                <div className="gallery-item-overlay">
                  <i className="fas fa-search-plus"></i>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Slider Section */}
      <section className="testimonials section" id="depoimentos">
        <div className="container">
          <motion.div className="section-title" {...fadeInUp}>
            <span>Depoimentos</span>
            <h2>O que Nossos Pacientes Dizem</h2>
          </motion.div>
          <TestimonialsSlider />
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <StatItem target={12} label="+ Mil Pacientes" />
            <StatItem target={14} label="Anos no Mercado" />
            <StatItem target={45} label="Médicos Titulares" />
            <StatItem target={99} label="% de Recomendação" />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq section">
        <div className="container">
          <motion.div className="section-title" {...fadeInUp}>
            <span>Dúvidas</span>
            <h2>Perguntas Frequentes</h2>
          </motion.div>
          <div className="faq-grid">
            {[
              { q: "Quais os horários de atendimento?", a: "Funcionamos de segunda a sexta, das 07h às 20h, e aos sábados das 08h às 14h." },
              { q: "A clínica aceita convênios?", a: "Sim, aceitamos os principais planos de saúde do país. Consulte nossa lista completa acima." },
              { q: "Como faço para agendar uma consulta?", a: "Você pode agendar diretamente pelo formulário abaixo ou pelo nosso WhatsApp flutuante." }
            ].map((item, i) => (
              <FAQItem key={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog/Dicas Preview */}
      <section className="blog section">
        <div className="container">
          <motion.div className="section-title" {...fadeInUp}>
            <span>Saúde</span>
            <h2>Dicas de Bem-estar</h2>
          </motion.div>
          <div className="blog-grid">
            {[
              { title: "5 Dicas para um Coração Saudável", img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=400" },
              { title: "A Importância do Check-up Anual", img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400" },
              { title: "Higiene Bucal na Infância", img: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=400" }
            ].map((post, i) => (
              <motion.div key={i} className="blog-card" {...fadeInUp} transition={{ delay: i * 0.1 }}>
                <img src={post.img} alt={post.title} loading="lazy" />
                <div className="blog-content">
                  <h4>{post.title}</h4>
                  <a href="#">Ler mais <i className="fas fa-chevron-right"></i></a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact section" id="contato">
        <div className="container">
          <motion.div className="section-title" {...fadeInUp}>
            <span>Contato</span>
            <h2>Fale Conosco</h2>
          </motion.div>
          <motion.div className="contact-grid" {...fadeInUp}>
            <div className="contact-info">
              <h3>Agende Agora</h3>
              <p>Nossa equipe entrará em contato em menos de 30 minutos para confirmar seu horário.</p>
              <ContactItem icon={<i className="fas fa-map-marker-alt"></i>} title="Onde Estamos" text="Rua das Flores, 123 - Jardins, SP" />
              <ContactItem icon={<i className="fas fa-phone-alt"></i>} title="Central de Atendimento" text="(11) 4002-8922" />
              <ContactItem icon={<i className="fas fa-envelope"></i>} title="Canal Digital" text="ola@clinicapremium.com.br" />
            </div>
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Seu Nome</label>
                    <input type="text" name="name" required />
                  </div>
                  <div className="form-group">
                    <label>WhatsApp</label>
                    <input type="tel" name="phone" required placeholder="(11) 99999-9999" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Como podemos ajudar?</label>
                  <textarea name="message" placeholder="Conte-nos brevemente o motivo do seu contato..."></textarea>
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ width: '100%', justifyContent: 'center' }} 
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="btn-spinner" aria-hidden="true"></span>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i>
                      Confirmar Pré-Agendamento
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="logo">
                <div className="logo-icon"><i className="fas fa-heartbeat"></i></div>
                <span className="logo-text" style={{ color: 'white' }}>Clínica Premium</span>
              </a>
              <p>Cuidando de você com o que há de mais moderno na medicina.</p>
              <div className="footer-social">
                <a href="#"><i className="fab fa-facebook-f"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-linkedin-in"></i></a>
              </div>
            </div>
            <div className="footer-column">
              <h4>Navegação</h4>
              <ul>
                <li><a href="#inicio">Início</a></li>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#servicos">Serviços</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Ajuda</h4>
              <ul>
                <li><a href="#">Privacidade</a></li>
                <li><a href="#">Termos de Uso</a></li>
                <li><a href="#">Trabalhe Conosco</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Suporte</h4>
              <ul>
                <li>0800 777 9999</li>
                <li>suporte@clinicapremium.com.br</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Clínica Premium. Excelência Médica Ltda.</p>
            <p>Feito com <i className="fas fa-heart" style={{ color: 'var(--primary)' }}></i> por Clínica Premium</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a href="https://wa.me/5511999999999" className="whatsapp-float" target="_blank" rel="noreferrer">
        <i className="fab fa-whatsapp" style={{ fontSize: '35px' }}></i>
      </a>

      {/* Success Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            className="modal-overlay active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div 
              className="modal"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
            >
              <div className="modal-icon"><i className="fas fa-check"></i></div>
              <h3>Mensagem Enviada!</h3>
              <p>Entraremos em contato em breve.</p>
              <button className="modal-close" onClick={() => setShowModal(false)}>Ok, entendi!</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Sub-components
const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`faq-item ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
      <div className="faq-question">
        <h4>{question}</h4>
        <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'}`}></i>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <p>{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Helper Components
const StatItem = ({ target, label }) => {
  const ref = React.useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(el);
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    }
  }, []);

  const count = useCountUp(target, 2000, isInView);

  return (
    <div className="stat-item" ref={ref}>
      <h3>{count}{label.includes('%') ? '%' : '+'}</h3>
      <p>{label}</p>
    </div>
  );
};

const TestimonialsSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [
    {
      text: "Atendimento excepcional! A equipe da Clínica Premium me fez sentir muito confortável. O ambiente é moderno e acolhedor.",
      author: "Mariana Silva",
      role: "Paciente há 2 anos",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
    },
    {
      text: "Profissionais altamente qualificados. Minha experiência com o tratamento foi positiva do início ao fim.",
      author: "Carlos Eduardo",
      role: "Paciente há 1 ano",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      text: "A clínica é impecável! Tecnologia de ponta e um atendimento humanizado que faz toda a diferença.",
      author: "Patrícia Santos",
      role: "Paciente há 3 anos",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
    }
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="testimonials-slider" role="region" aria-label="Carrossel de depoimentos">
      <div className="testimonials-wrapper">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="testimonial-card"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5 }}
          >
            <div className="testimonial-stars">
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
              <i className="fas fa-star"></i>
            </div>
            <p>"{testimonials[currentIndex].text}"</p>
            <div className="testimonial-author">
              <img 
                src={testimonials[currentIndex].avatar} 
                alt={`Foto de ${testimonials[currentIndex].author}`}
                decoding="async"
              />
              <div>
                <h5>{testimonials[currentIndex].author}</h5>
                <span>{testimonials[currentIndex].role}</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="testimonials-nav">
        <button 
          onClick={prev} 
          aria-label="Depoimento anterior"
          className="testimonial-nav-btn"
        >
          <i className="fas fa-chevron-left"></i>
        </button>
        <div className="testimonials-dots">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              className={`testimonial-dot ${idx === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir para depoimento ${idx + 1}`}
              aria-current={idx === currentIndex ? 'true' : 'false'}
            />
          ))}
        </div>
        <button 
          onClick={next} 
          aria-label="Próximo depoimento"
          className="testimonial-nav-btn"
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

const ContactItem = ({ icon, title, text }) => (
  <div className="contact-item">
    <i>{icon}</i>
    <div>
      <h5>{title}</h5>
      <p>{text}</p>
    </div>
  </div>
);

export default App;

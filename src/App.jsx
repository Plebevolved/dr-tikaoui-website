import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Menu, 
  X, 
  Baby, 
  Heart, 
  Stethoscope, 
  Calendar, 
  Star, 
  ShieldCheck, 
  Award, 
  Activity,
  CheckCircle2,
  Sparkles,
  HeartPulse, 
  ClipboardList, 
  Scissors, 
  Zap, 
  Droplets,
  Loader2,
  Users,
  MessageSquare,
  Lock
} from 'lucide-react';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Supprimé les états expertiseImageUrl, isGenerating, et error car la génération IA est remplacée par un design fixe
  
  // Numéros de téléphone pour les CTAs d'appel direct
  const phoneLandline = "212536686363";
  const phoneMobile = "212709438817"; 
  
  // URL de l'image locale (Doit être placée dans le dossier /public)
  const heroImageSrc = "/laser_oujda.jpg"; 
  
  // NOUVELLES URLS LOCALES pour la section Expertise (doivent être dans le dossier /public)
  const echoImageSrc = "/echo.jpg"; // Image de la machine d'échographie (Position 3)
  const acouImageSrc = "/acou.jpg"; // Image d'accouchement/maternité (Position 4)

  // Coordonnées GPS pour la carte
  const mapUrl = "https://maps.app.goo.gl/E3xes4xa8KEP5PDt7";

  // URL du fond vidéo local
  const videoSrc = "/videoplayback.mp4"; 

  // Couleurs de la charte
  const colors = {
    navy: '#0D214F',
    pink: '#F4A7B6',
    mint: '#4ECDC4',
    bg: '#FAFAFA',
    text: '#334155'
  };

  // La fonction generateImage est supprimée car non utilisée.

  // Gestion du scroll pour la navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  // Navigation fluide
  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Fonction d'appel (utilise le fixe en principal)
  const handleCall = () => {
    window.location.href = `tel:${phoneLandline}`;
  };

  const detailedServices = [
    { icon: Baby, title: "Suivi de grossesse", description: "De la conception à l'accouchement, un accompagnement médical rigoureux et bienveillant." },
    { icon: HeartPulse, title: "Accouchement & Césarienne", description: "Prise en charge complète en maternité, sécurisée et adaptée à votre plan de naissance." }, 
    { icon: Heart, title: "Fertilité & PMA", description: "Bilan de fertilité, inséminations et FIV. Nous vous guidons vers votre projet parental." },
    { icon: Stethoscope, title: "Échographie 2D, 3D et 4D", description: "Imagerie de pointe pour le suivi fœtal, le diagnostic et l'exploration gynécologique." },
    { icon: ClipboardList, title: "Gynécologie Générale & Chirurgie", description: "Dépistage, contraception, hystéroscopie et prise en charge chirurgicale mini-invasive." },
    { icon: Zap, title: "Soins intimes au laser", description: "Dernière technologie laser pour des traitements non invasifs et efficaces." },
    { icon: Droplets, title: "Troubles de la ménopause", description: "Prise en charge hormonale et non-hormonale pour gérer les symptômes et améliorer la qualité de vie." },
    { icon: ShieldCheck, title: "Incontinence & Prolapsus", description: "Diagnostic précis et solutions thérapeutiques adaptées pour retrouver confort et confiance." },
    { icon: Scissors, title: "Rajeunissement intime & Nymphoplastie", description: "Médecine et chirurgie esthétique personnalisée pour l'harmonie et le bien-être intime." },
  ];
  
  // --- NOUVEAUX CHIFFRES CLES POUR LA SECTION EXPERTISE ---
  const keyMetrics = [
    { value: "4580+", label: "patientes accompagnées", color: 'white', bg: '#F0F5FF', icon: Users },
    { value: "100+", label: "d'écoute et de confidentialité", color: colors.navy, bg: 'white', icon: MessageSquare },
  ];

  return (
    <div className="font-sans text-slate-700 bg-[#FAFAFA] min-h-screen selection:bg-[#F4A7B6] selection:text-[#0D214F]">
      
      {/* --- HEADER --- */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex flex-col items-start cursor-pointer" onClick={() => scrollToSection('hero')}>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight" style={{ color: colors.navy }}>
              Dr Tikaoui Nadia Hanane
            </h1>
            <span className="text-xs md:text-sm font-medium tracking-wide uppercase text-slate-500">
              Gynécologue Obstétricienne & Médecine Esthétique • Oujda {/* MODIFICATION APPLIQUÉE ICI */}
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {['Expertise', 'Services', 'Cabinet', 'Avis'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium hover:text-[#4ECDC4] transition-colors duration-200"
                style={{ color: colors.navy }}
              >
                {item}
              </button>
            ))}
            <button 
              onClick={handleCall}
              className="px-6 py-2.5 rounded-full font-bold text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              style={{ backgroundColor: colors.mint }}
            >
              Prendre Rendez-vous
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-md"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ color: colors.navy }}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-slate-100 py-6 px-4 flex flex-col space-y-4">
             {['Expertise', 'Services', 'Cabinet', 'Avis'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-lg font-medium py-2 border-b border-slate-50 text-left"
                style={{ color: colors.navy }}
              >
                {item}
              </button>
            ))}
            <a 
              href={`tel:${phoneLandline}`}
              className="w-full py-3 rounded-lg font-bold text-white mt-4 text-center"
              style={{ backgroundColor: colors.mint }}
            >
              Appeler le Cabinet
            </a>
          </div>
        )}
      </header>

      {/* --- HERO SECTION --- */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        
        {/* NOUVEAU: Video Background (Desktop only) */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover z-0 hidden md:block"
        >
          <source src={videoSrc} type="video/mp4" />
          {/* Fallback */}
          Votre navigateur ne supporte pas la vidéo en arrière-plan.
        </video>

        {/* Overlay pour la Lisibilité et Fallback Couleur sur Mobile */}
        <div className="absolute inset-0 z-0 bg-[#FAFAFA] md:bg-white/90 lg:bg-white/80"></div> 
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            
            {/* Text Content */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-800 text-xs font-bold uppercase tracking-wider mb-6">
                <Star size={12} className="mr-2" fill={colors.mint} stroke={colors.mint}/> Excellence Médicale à Oujda
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ color: colors.navy }}>
                Votre santé intime mérite <br className="hidden md:block"/>
                <span className="relative inline-block">
                  <span className="relative z-10">bienveillance</span>
                  <span className="absolute bottom-1 left-0 w-full h-3 opacity-40 z-0" style={{ backgroundColor: colors.pink }}></span>
                </span> et expertise.
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed">
                Le Dr Tikaoui Nadia Hanane vous accompagne à chaque étape de votre vie de femme. 
                De la contraception à la maternité, en passant par la fertilité (PMA) et la médecine esthétique intime.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button 
                  onClick={handleCall}
                  className="px-8 py-4 rounded-full font-bold text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  style={{ backgroundColor: colors.mint }}
                >
                  Prendre Rendez-vous
                </button>
                <button 
                   onClick={() => scrollToSection('services')}
                   className="px-8 py-4 rounded-full font-bold bg-white border-2 hover:bg-slate-50 transition-all duration-300"
                   style={{ borderColor: colors.navy, color: colors.navy }}
                >
                  Découvrir les Soins
                </button>
              </div>
            </div>

            {/* Image Content - Utilise l'image locale */}
            <div className="flex-1 relative w-full max-w-md md:max-w-full">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square">
                {/* Image du Dr Tikaoui (laser_oujda.jpg) */}
                <img 
                  src={heroImageSrc} 
                  alt="Dr Tikaoui Nadia Hanane Gynécologue Obstétricienne" 
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D214F]/60 to-transparent"></div>
                
                {/* Floating Badge (Updated Content) */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur p-4 rounded-xl shadow-lg flex items-center gap-4">
                  <div className="p-3 rounded-full bg-blue-50 text-blue-900 shrink-0">
                    <Award size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800 text-sm md:text-base leading-tight">Expertise reconnue en PMA,</p>
                    <p className="text-xs md:text-sm text-slate-600">Chirurgie Gynécologique, Obstétrique & Médecine Esthétique</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- REASSURANCE BAR --- */}
      <section className="bg-white py-12 border-y border-slate-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Confiance & Sécurité", desc: "Un espace médical sécurisé respectant la confidentialité absolue." },
              { icon: Sparkles, title: "Technologie 3D/4D & Laser Thérapie", desc: "Échographies précises et dernière technologie de laser en esthétique & chirurgie intime." },
              { icon: Heart, title: "Écoute Active", desc: "Une approche humaine où chaque patiente est unique et entendue." },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-pink-50 shrink-0" style={{ color: colors.navy }}>
                  <item.icon size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1" style={{ color: colors.navy }}>{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CABINET (Expertise) - NOUVEAU DESIGN --- */}
      <section id="expertise" className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            
            {/* Colonne de Gauche (Visuel Refondu - Collage) */}
            <div className="flex-1 order-2 md:order-1 relative w-full pt-10 pb-16 md:pt-0 md:pb-0">
                
                {/* Conteneur pour le collage visuel (seulement actif à partir de md) */}
                <div className="hidden md:block relative w-full h-[550px] mx-auto">
                    
                    {/* 1. Grande Image (Top-Left) - Z10 */}
                    <div className="absolute top-0 left-0 w-[60%] h-[75%] rounded-3xl overflow-hidden shadow-2xl z-10 border-4" style={{ borderColor: colors.pink }}>
                        <img 
                            src={heroImageSrc} 
                            alt="Dr Tikaoui dans son cabinet de laser" 
                            className="object-cover w-full h-full"
                        />
                    </div>

                    {/* 2. Carte 4580+ (Top-Right) - Z20 */}
                    <div className="absolute top-0 right-0 w-[50%] -translate-y-6 translate-x-4 z-20">
                        <div className="p-6 rounded-3xl shadow-xl border bg-white h-full" style={{ borderColor: '#F0F5FF', backgroundColor: '#F0F5FF' }}>
                            {/* NOUVELLE ICÔNE PATIENT (Users) */}
                            <div className="w-12 h-12 rounded-full mb-3 inline-flex items-center justify-center bg-white shadow-inner" style={{ color: colors.navy }}>
                                <Users size={24} />
                            </div> 
                            <p className="text-3xl font-extrabold" style={{ color: colors.pink }}>4580+</p>
                            <p className="text-sm text-slate-600 font-medium">patientes accompagnées</p>
                        </div>
                    </div>

                    {/* 3. Image Echographie (Bottom-Right) - Z15 - UTILISATION DE /echo.jpg */}
                    <div className="absolute bottom-0 right-0 w-[55%] h-[50%] rounded-3xl overflow-hidden shadow-xl z-15 border-4" style={{ borderColor: colors.mint, transform: 'translate(0, 0%)' }}>
                        <img 
                            src={echoImageSrc} // Image de l'échographe
                            alt="Machine d'échographie 4D" 
                            className="object-cover w-full h-full"
                        />
                    </div>

                    {/* 4. Badge d'expérience Centré (Z30) */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30
                                    w-40 h-40 rounded-full flex flex-col items-center justify-center 
                                    font-extrabold text-2xl uppercase tracking-wider p-4 rotate-[-15deg] shadow-2xl"
                         style={{ backgroundColor: colors.mint, color: 'white', opacity: 0.95 }}>
                        <span className="text-3xl">20+</span>
                        <span className="text-sm -mt-1 rotate-[15deg]">Ans d'Expérience</span>
                    </div>
                    
                    {/* 5. Carte 100%+ (Bottom-Left) - Z25 - UTILISATION DE /acou.jpg ET ICONE LOCK */}
                    <div className="absolute bottom-0 left-0 w-[50%] translate-y-6 -translate-x-4 z-25">
                         <div className="p-6 rounded-3xl shadow-xl border bg-white h-full" style={{ borderColor: colors.pink, backgroundColor: '#FFF0F3' }}>
                            {/* NOUVELLE ICÔNE CONFIDENTIALITÉ (Lock) */}
                            <div className="w-12 h-12 rounded-full mb-3 inline-flex items-center justify-center bg-white shadow-inner" style={{ color: colors.navy }}>
                                <Lock size={24} />
                            </div> 
                            <p className="text-3xl font-extrabold" style={{ color: colors.pink }}>100%</p>
                            <p className="text-sm text-slate-600 font-medium">Confidentialité</p>
                        </div>
                    </div>

                </div>

                {/* Conteneur simple pour le Mobile (actif uniquement en dessous de md) */}
                <div className="md:hidden space-y-4">
                    <div className="w-full rounded-2xl overflow-hidden shadow-xl border-4 aspect-square" style={{ borderColor: colors.pink }}>
                        <img src={heroImageSrc} alt="Dr Tikaoui dans son cabinet" className="object-cover w-full h-full"/>
                    </div>
                    <div className="p-6 rounded-2xl shadow-md border text-center" style={{ backgroundColor: colors.mint, color: 'white' }}>
                        <span className="text-4xl font-extrabold block">20+</span>
                        <span className="text-sm">Ans d'Expérience</span>
                    </div>
                    
                    {/* Cartes métriques empilées en mobile */}
                    <div className="grid grid-cols-2 gap-4">
                         <div className="p-4 rounded-2xl shadow-md border" style={{ backgroundColor: '#FFF0F3', borderColor: colors.pink }}>
                            <p className="text-xl font-bold mb-1" style={{ color: colors.navy }}>4580+</p>
                            <p className="text-xs text-slate-600">patientes</p>
                        </div>
                        <div className="p-4 rounded-2xl shadow-md border bg-white" style={{ borderColor: colors.mint }}>
                            <p className="text-xl font-bold mb-1" style={{ color: colors.navy }}>100%</p>
                            <p className="text-xs text-slate-600">confidentialité</p>
                        </div>
                    </div>

                </div>

            </div>
            
            {/* Colonne de Droite (Texte - AUCUN CHANGEMENT) */}
            <div className="flex-1 order-1 md:order-2">
              <h2 className="text-3xl md:text-3xl lg:text-4xl font-bold mb-6" style={{ color: colors.navy }}>
                Cabinet spécialisé en santé féminine, sous la direction d’une Gynécologue Obstétricienne à Oujda.
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed text-justify">
                Dr Tikaoui Nadia Hanane, gynécologue obstétricienne à Oujda, vous accompagne à chaque étape de votre santé féminine. Elle propose un suivi de grossesse complet, des soins gynécologiques adaptés et des traitements de médecine esthétique personnalisés, pour un accompagnement sur mesure et en toute confiance.
              </p>
              
              <div className="space-y-4">
                {["Suivi personnalisé", "Plateau technique moderne (Laser, Écho 4D)", "Approche centrée patiente"].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.mint }}></div>
                    <span className="font-medium text-slate-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES (REFONTE UNIQUE) --- */}
      <section id="services" className="py-20 bg-white md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: colors.navy }}>
              Notre expertise, vos soins
            </h2>
            <p className="text-slate-500 text-lg">
              Découvrez la gamme complète de nos spécialités, du suivi de routine à la médecine de pointe.
            </p>
          </div>

          {/* Nouvelle Grille Unique des Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {detailedServices.map((service, i) => (
              <div 
                key={i} 
                className="p-6 rounded-xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 shrink-0" style={{ backgroundColor: '#FFF0F3', color: colors.navy }}>
                  <service.icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold mb-2" style={{ color: colors.navy }}>{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <button 
              onClick={handleCall}
              className="px-8 py-3 rounded-full font-bold text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
              style={{ backgroundColor: colors.mint }}
            >
              Parler à la Secrétaire
            </button>
          </div>

        </div>
      </section>

      {/* --- CTA & AVIS --- */}
      <section id="avis" className="py-20 relative overflow-hidden" style={{ backgroundColor: colors.navy }}>
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4ECDC4] opacity-10 rounded-full -ml-10 -mb-10 blur-3xl"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          
          {/* Google Reviews Badge */}
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-8">
            <span className="font-bold text-white mr-2">4.9</span>
            <div className="flex mr-2">
              {[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-[#FFD700] text-[#FFD700]" />)}
            </div>
            <span className="text-white text-sm">• Google Reviews</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white">
            Elles nous font confiance
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              { text: "Le Dr Tikaoui a été d'une douceur incroyable durant toute ma grossesse. Je me suis sentie en sécurité et comprise.", name: "Sarah M." },
              { text: "Grâce à son expertise en PMA, nous avons enfin pu réaliser notre rêve. Merci pour votre patience et votre soutien.", name: "Leila & Ahmed" },
              { text: "Un cabinet moderne, propre et une écoute rare de nos jours. Je recommande vivement pour le suivi gynécologique.", name: "Nadia K." }
            ].map((review, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10 text-left">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <Star key={s} size={16} className="fill-[#4ECDC4] text-[#4ECDC4]" />)}
                </div>
                <p className="text-white/90 text-sm italic mb-4">"{review.text}"</p>
                <p className="text-white font-bold text-sm">{review.name}</p>
              </div>
            ))}
          </div>

          <button 
            onClick={handleCall}
            className="px-10 py-4 rounded-full font-bold text-slate-800 bg-white hover:bg-[#4ECDC4] hover:text-white transition-all duration-300 shadow-xl"
          >
            Appeler pour Rendez-vous
          </button>
        </div>
      </section>

      {/* --- INFOS PRATIQUES & CONTACT --- */}
      <section id="contact" className="py-20 bg-[#FAFAFA]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 flex flex-col lg:flex-row">
            
            {/* Formulaire */}
            <div className="flex-1 p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-2" style={{ color: colors.navy }}>Contactez-nous</h2>
              <p className="text-slate-500 mb-8">Remplissez ce formulaire pour une demande de rendez-vous. Nous vous rappelons sous 24h.</p>
              
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Nom complet</label>
                    <input type="text" placeholder="Votre nom" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] focus:border-transparent transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Téléphone</label>
                    <input type="tel" placeholder="06 XX XX XX XX" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] focus:border-transparent transition-all" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Motif de consultation</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] focus:border-transparent transition-all bg-white">
                    <option>Choisissez un motif...</option>
                    <option>Suivi de Grossesse</option>
                    <option>Consultation PMA / Fertilité</option>
                    <option>Esthétique & Laser</option>
                    <option>Gynécologie Générale</option>
                    <option>Autre demande</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Message (Optionnel)</label>
                  <textarea rows="3" placeholder="Précisez votre demande..." className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#4ECDC4] focus:border-transparent transition-all"></textarea>
                </div>

                <button className="w-full py-4 rounded-lg font-bold text-white shadow-md hover:shadow-lg transition-all duration-300" style={{ backgroundColor: colors.mint }}>
                  Envoyer ma demande
                </button>
                <p className="text-xs text-center text-slate-400 mt-4">Vos données médicales sont strictement confidentielles.</p>
              </form>
            </div>

            {/* Infos & Carte */}
            <div className="flex-1 bg-slate-50 p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-slate-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-6" style={{ color: colors.navy }}>Informations Cabinet</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-white shadow-sm text-[#4ECDC4]"><MapPin size={20}/></div>
                    <div>
                      <p className="font-bold text-slate-700">Adresse</p>
                      <p className="text-sm text-slate-500">Boulevard Mohammed V<br/>Imm. 12, 2ème étage<br/>60000 Oujda, Maroc</p>
                      <p className="text-sm text-slate-500 mt-1">
                        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-blue-500 hover:text-blue-700">Voir sur Google Maps</a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-white shadow-sm text-[#4ECDC4]"><Clock size={20}/></div>
                    <div>
                      <p className="font-bold text-slate-700">Horaires d'ouverture</p>
                      <p className="text-sm text-slate-500">
                        Lundi - Vendredi : 08h30 - 16h30<br/>
                        Samedi : 09h00 - 12h30<br/>
                        Dimanche : Fermé
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-white shadow-sm text-[#4ECDC4]"><Phone size={20}/></div>
                    <div>
                      <p className="font-bold text-slate-700">Téléphones</p>
                      <p className="text-sm text-slate-500">
                        <a href={`tel:${phoneLandline}`} className="hover:text-[#4ECDC4] transition-colors">{phoneLandline}</a> (Fixe)
                        <br/>
                        <a href={`tel:${phoneMobile}`} className="hover:text-[#4ECDC4] transition-colors">{phoneMobile}</a> (Mobile)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Fake Map Image */}
              <div className="mt-8 rounded-xl overflow-hidden shadow-sm h-48 bg-slate-200 relative group cursor-pointer">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1774&auto=format&fit=crop" alt="Carte Oujda" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                  <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="bg-white px-4 py-2 rounded-lg shadow font-medium text-sm text-slate-700 hover:bg-slate-50">
                    Ouvrir la Carte
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 text-white border-t border-white/10" style={{ backgroundColor: colors.navy }}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <div>
              <h4 className="text-lg font-bold mb-2">Dr Tikaoui Nadia Hanane</h4>
              <p className="text-sm text-white/60 max-w-xs">Gynécologie Obstétrique, PMA, Esthétique & Chirurgie.<br/>Votre santé, notre engagement à Oujda.</p>
            </div>
            
            <div className="flex gap-6 text-sm text-white/70">
              <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
              <a href="#" className="hover:text-white transition-colors">Politique de Confidentialité</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-xs text-white/40">
            © {new Date().getFullYear()} Dr Tikaoui. Tous droits réservés. Design by Architecte-Génie Médical.
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;
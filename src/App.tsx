/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Wrench, 
  Cpu, 
  Wind, 
  Disc, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronRight,
  Car,
  ShieldCheck,
  Timer,
  Settings,
  Mail,
  Info,
  ExternalLink,
  Lock,
  Zap,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const BRANDS = [
  "Volkswagen", "Mercedes", "AlfaRomeo", "Audi", "Seat", "Skoda", "Jeep", "Rover", "BMW", "Pontiac", "Opel", "Toyota", "Honda", "Suzuki", "Nissan", "Daewoo", "Mitsubishi", "Ford", "Lexus", "Renault", "Peugeot", "Citroen", "Lancia", "Dacia", "Daihatsu", "Kia", "Isuzu", "Saab", "Subaru", "Tata", "Tavria", "Volvo", "Ssang Yong"
];

const SERVICES = [
  {
    id: 'mechanika',
    title: 'Mechanika i Eksploatacja',
    description: 'Kompletna oferta usług serwisowych dla samochodów osobowych wszystkich marek.',
    details: [
      'Wymiana płynów (olej, skrzynia, hamulcowy, chłodniczy)',
      'Wymiana klocków, tarcz, szczęk, bębnów i linek',
      'Odpowietrzanie i wymiana przewodów hamulcowych',
      'Dorabianie i obsadzanie końcówek przewodów sztywnych',
      'Wymiana układów rozrządu i wydechowych',
      'Naprawy zawieszenia (wahacze, sprężyny, amortyzatory)',
      'Naprawy układu kierowniczego i elektrycznego',
      'Regulacje silnika i wymiana pomp paliwowych',
      'Przygotowanie pojazdu do przeglądu okresowego',
      'Montaż akcesoriów'
    ],
    icon: Wrench,
    color: 'text-brand-red'
  },
  {
    id: 'klimatyzacja',
    title: 'Serwis Klimatyzacji',
    description: 'Obsługa nowoczesnymi stacjami Clima-Tech Plus i Alaska Evo H (Magneti Marelli).',
    details: [
      'Obsługa czynników R134a oraz R1234yf',
      'Odzysk, oczyszczanie i odwadnianie czynnika',
      'Przepłukiwanie układu (także hybrydy)',
      'Ciśnieniowa kontrola szczelności azotem',
      'Osuszanie układu pompą próżniową',
      'Automatyczny lub manualny wtrysk oleju',
      'Odgrzybianie kanałów i wymiana filtrów',
      'Baza danych usprawniająca obsługę'
    ],
    icon: Wind,
    color: 'text-brand-blue'
  },
  {
    id: 'diagnostyka',
    title: 'Diagnostyka Komputerowa',
    description: 'Zaawansowana diagnostyka urządzeniem Texa AXONE Smart.',
    details: [
      'Automatyczny skan wszystkich centralek (TGS2)',
      'Kasowanie kontrolek, poduszek i inspekcji',
      'Kodowanie centralek i kluczy',
      'Odczyt parametrów, stanów i regulacje',
      'Diagnostyka silnika, skrzyni biegów i elektroniki',
      'Obsługa systemów Keyless, 4x4 i ABS/ESP',
      'Dostęp do zaawansowanych funkcji IDC4 POCKET Light'
    ],
    icon: Cpu,
    color: 'text-brand-red'
  },
  {
    id: 'ogumienie',
    title: 'Serwis Ogumienia',
    description: 'Obsługa kół urządzeniami UNI-TROL Janka (od stycznia 2018).',
    details: [
      'Obsługa kół od 10" do 23" (zewn.) i 26" (wewn.)',
      'Wymiana opon i całych kół',
      'Wyważanie i wulkanizacja',
      'Naprawa opon i dętek',
      'Wymiana zaworów (wentyli)',
      'Obsługa kół dętkowych i bezdętkowych'
    ],
    icon: Disc,
    color: 'text-brand-blue'
  }
];

const ADVANTAGES = [
  { icon: Timer, title: 'Krótkie terminy', description: 'Szybka realizacja napraw i szanowanie czasu Klienta.' },
  { icon: ShieldCheck, title: 'Korzystne ceny', description: 'Wieloletnia współpraca z hurtowniami części.' },
  { icon: Settings, title: 'Specjalistyczny sprzęt', description: 'Kompresory, prasy, dedykowane ściągacze i uchwyty.' },
  { icon: CheckCircle2, title: 'Fachowa obsługa', description: 'Doświadczenie zdobyte w ASO FIAT.' }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // W rzeczywistej aplikacji tutaj nastąpiłoby wysłanie danych do API/Backendu
    // Dla demonstracji symulujemy wysyłkę
    setTimeout(() => {
      setFormStatus('sent');
      // Reset statusu po 5 sekundach
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white selection:bg-brand-red selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-graphite py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="bg-brand-red p-1.5 rounded-sm">
              <Car className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-extrabold tracking-tighter text-white">ARTI</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['o-nas', 'uslugi', 'kontakt'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-sm font-medium text-gray-300 hover:text-white uppercase tracking-widest transition-colors"
              >
                {item.replace('-', ' ')}
              </button>
            ))}
            <div className="flex items-center gap-6">
              <a href="tel:+48608401622" className="text-white font-bold hover:text-brand-red transition-colors flex items-center gap-2">
                <Phone size={18} />
                608 401 622
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-graphite pt-24 px-4 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {['o-nas', 'uslugi', 'kontakt'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-2xl font-bold text-white uppercase tracking-widest"
                >
                  {item.replace('-', ' ')}
                </button>
              ))}
              <div className="flex flex-col gap-4 mt-8">
                <a href="tel:+48608401622" className="bg-brand-red text-white py-4 rounded-sm font-bold text-xl flex items-center justify-center gap-3">
                  <Phone size={24} />
                  608 401 622
                </a>
                <a href="tel:224984094" className="text-white py-2 font-bold text-lg">
                  22 498 40 94
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-graphite">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=2000"
            alt="Warsztat ARTI"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-graphite/50 via-graphite to-graphite" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-8xl font-black text-white leading-none mb-8 tracking-tighter">
              WARSZTAT <br />
              <span className="text-brand-red">ARTI</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-2xl font-medium">
              Kompletny serwis samochodów osobowych wszystkich marek. 
              Fachowa obsługa i nowoczesne, stale rozwijane zaplecze serwisowe.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="tel:+48608401622"
                className="bg-brand-red hover:bg-red-700 text-white px-8 py-4 rounded-sm font-black text-lg transition-all flex items-center justify-center gap-3 shadow-2xl"
              >
                <Phone size={24} />
                ZADZWOŃ: 608 401 622
              </a>
              <button
                onClick={() => scrollToSection('uslugi')}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-sm font-bold text-lg transition-all backdrop-blur-sm"
              >
                NASZA OFERTA
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="o-nas" className="section-padding bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 relative">
              <div className="bg-gray-100 p-8 rounded-sm">
                <h2 className="text-4xl font-black mb-8 tracking-tight uppercase">O Firmie</h2>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Warsztat prowadzi były pracownik Autoryzowanej Stacji Obsługi FIAT-a. Początkowo specjalizowaliśmy się głównie w tej marce, lecz z upływem czasu rozszerzyliśmy nasze usługi na wszystkie marki samochodów osobowych.
                  </p>
                  <p>
                    Realizujemy zlecenia nietypowe wymagające indywidualnego podejścia do problemu. Dysponujemy na miejscu specjalistycznymi narzędziami, takimi jak kompresory, prasy oraz dedykowane ściągacze i uchwyty.
                  </p>
                  <div className="pt-4">
                    <h4 className="font-bold text-graphite mb-4 uppercase tracking-widest text-sm">Obsługujemy m.in.:</h4>
                    <div className="flex flex-wrap gap-2">
                      {BRANDS.slice(0, 15).map(brand => (
                        <span key={brand} className="bg-gray-200 px-3 py-1 rounded-full text-xs font-bold text-gray-600">{brand}</span>
                      ))}
                      <span className="bg-brand-red/10 px-3 py-1 rounded-full text-xs font-bold text-brand-red">i wiele innych marek</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {ADVANTAGES.map((adv, i) => (
                <div key={i} className="p-6 border border-gray-100 hover:border-brand-red transition-colors group">
                  <adv.icon className="text-brand-red mb-4 group-hover:scale-110 transition-transform" size={40} />
                  <h3 className="text-xl font-bold mb-2">{adv.title}</h3>
                  <p className="text-gray-500 text-sm">{adv.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="uslugi" className="section-padding bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">Zakres Usług</h2>
            <div className="w-24 h-2 bg-brand-red" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8">
                <div className={`shrink-0 w-16 h-16 flex items-center justify-center bg-gray-50 ${service.color}`}>
                  <service.icon size={40} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-4 uppercase tracking-tight">{service.title}</h3>
                  <p className="text-gray-500 mb-6">{service.description}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                    {service.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 p-8 bg-graphite text-white rounded-sm flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h4 className="text-xl font-bold mb-2 uppercase tracking-widest">Kompletna oferta serwisowa</h4>
              <p className="text-gray-400">Ciężko jest wymienić wszystko. Powyższe czynności to tylko przykłady. Realizujemy zlecenia nietypowe i indywidualne.</p>
            </div>
            <a href="tel:+48608401622" className="bg-brand-red px-8 py-4 font-bold whitespace-nowrap hover:bg-red-700 transition-colors">ZADZWOŃ I ZAPYTAJ</a>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <h2 className="text-4xl font-black mb-8 uppercase tracking-tight">Formularz kontaktowy</h2>
                <p className="text-gray-600 mb-8">Prosimy o wypełnienie wszystkich wymaganych pól (tych z gwiazdką).</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Imię lub nick *</label>
                    <input type="text" className="w-full border-b-2 border-gray-200 py-2 focus:border-brand-red outline-none transition-colors" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Wpisz email *</label>
                    <input type="email" className="w-full border-b-2 border-gray-200 py-2 focus:border-brand-red outline-none transition-colors" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Wpisz treść pytania... *</label>
                    <textarea className="w-full border-b-2 border-gray-200 py-2 focus:border-brand-red outline-none transition-colors h-32 resize-none" required></textarea>
                  </div>
                  <div className="flex items-start gap-3 py-4">
                    <input type="checkbox" className="mt-1" required />
                    <p className="text-xs text-gray-500">
                      Zatwierdzając ten formularz akceptujesz naszą <button type="button" onClick={() => setShowPrivacy(true)} className="text-brand-red hover:underline">politykę prywatności</button>.
                    </p>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={formStatus === 'sending' || formStatus === 'sent'}
                    className={`w-full py-4 font-bold transition-all uppercase tracking-widest flex items-center justify-center gap-2 ${
                      formStatus === 'sent' 
                        ? 'bg-green-600 text-white' 
                        : 'bg-graphite text-white hover:bg-black'
                    }`}
                  >
                    {formStatus === 'idle' && 'Wyślij'}
                    {formStatus === 'sending' && (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Wysyłanie...
                      </>
                    )}
                    {formStatus === 'sent' && (
                      <>
                        <CheckCircle2 size={18} />
                        Wysłano pomyślnie!
                      </>
                    )}
                  </button>
                  
                  {formStatus === 'sent' && (
                    <p className="text-xs text-green-600 font-bold text-center mt-2">
                      Dziękujemy za kontakt! Odpowiemy na adres e-mail tak szybko, jak to możliwe.
                    </p>
                  )}
                </form>
              </div>
              
              <div id="kontakt" className="bg-gray-50 p-8 rounded-sm">
                <h2 className="text-2xl font-black mb-8 uppercase tracking-tight">Dane Kontaktowe</h2>
                <div className="space-y-8">
                  <div>
                    <div className="text-xs font-bold text-brand-red uppercase mb-2">Adres</div>
                    <p className="text-xl font-bold text-graphite">"ARTI" Artur Przepiórka</p>
                    <p className="text-gray-600">ul. Prawnicza 13A<br />02-495 Warszawa</p>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-brand-red uppercase mb-2">Telefony</div>
                    <a href="tel:+48608401622" className="block text-2xl font-black text-graphite hover:text-brand-red transition-colors">+48 608 401 622</a>
                    <a href="tel:224984094" className="block text-xl font-bold text-gray-500 hover:text-brand-red transition-colors">22 498 40 94</a>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-brand-red uppercase mb-2">Lokalizacja</div>
                    <p className="text-sm text-gray-600 mb-4">Warsztat zlokalizowany jest w starej części Ursusa. Blisko (ul. Spisaka) przystanek linii: 177, 178, 207, 191 oraz 517.</p>
                    <div className="flex flex-col gap-2">
                      <a 
                        href="https://www.google.com/maps/search/ARTI+Artur+Przepi%C3%B3rka+Prawnicza+13A" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-brand-blue font-bold hover:underline text-sm"
                      >
                        <ExternalLink size={14} />
                        Mapa dojazdowa
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-graphite text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-brand-red p-1.5 rounded-sm">
                  <Car className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-extrabold tracking-tighter">ARTI</span>
              </div>
              <p className="text-gray-400 max-w-md mb-6 text-sm">
                Warsztat samochodowy realizujący usługi serwisowe dla samochodów osobowych wszystkich marek. Fachowa obsługa i nowoczesne zaplecze.
              </p>
              <div className="flex gap-4">
                <button onClick={() => setShowPrivacy(true)} className="text-xs text-gray-500 hover:text-white transition-colors flex items-center gap-1">
                  <Lock size={12} />
                  Polityka Prywatności
                </button>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-brand-red">Nawigacja</h4>
              <ul className="space-y-4 text-gray-400 text-xs uppercase font-bold">
                <li><button onClick={() => scrollToSection('o-nas')} className="hover:text-white transition-colors">O Firmie</button></li>
                <li><button onClick={() => scrollToSection('uslugi')} className="hover:text-white transition-colors">Zakres Usług</button></li>
                <li><button onClick={() => scrollToSection('kontakt')} className="hover:text-white transition-colors">Kontakt</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-brand-red">Formalności</h4>
              <ul className="space-y-2 text-gray-400 text-xs">
                <li className="text-white font-bold">"ARTI" Artur Przepiórka</li>
                <li>NIP: 522-180-96-13</li>
                <li>Regon: 017487233</li>
                <li>02-495 Warszawa</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-xs text-gray-600">
            &copy; {new Date().getFullYear()} ARTI Serwis Samochodowy. Wszystkie prawa zastrzeżone.
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {showPrivacy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full max-w-4xl max-h-[80vh] overflow-y-auto rounded-sm p-8 md:p-12 relative"
            >
              <button 
                onClick={() => setShowPrivacy(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-graphite transition-colors"
              >
                <X size={32} />
              </button>
              
              <div className="prose prose-sm max-w-none text-gray-600">
                <h2 className="text-3xl font-black text-graphite mb-8 uppercase">Polityka prywatności ARTI</h2>
                <p className="mb-4">Niniejsza polityka prywatności dotyczy witryny internetowej prowadzonej przez firmę Arti (www.arti.waw.pl) i wyjaśnia w jaki sposób gromadzone i chronione są dane osób (użytkowników) korzystających z witryny internetowej firmy. Korzystając z naszej witryny internetowej wyrażacie Państwo jednocześnie akceptację niniejszej polityki prywatności oraz zgodę na przetwarzanie Państwa danych osobowych zgodnie z przepisami prawa oraz przedstawionymi poniżej warunkami.</p>
                
                <h3 className="text-xl font-bold text-graphite mt-8 mb-4 uppercase">Gromadzenie danych osobowych</h3>
                <p className="mb-4">Korzystanie z większości witryny internetowej arti.waw.pl nie wiąże się z koniecznością rejestracji, podawania danych osobowych oraz logowania. Przekazywane nam dane osobowe (takie jak: imię i nazwisko, adres e-mail, nazwa użytkownika, numer telefonu itp.) mogą dotyczyć m.in. nawiązania kontaktu z Państwem, lub też umieszczenia Państwa na liście odbiorców wiadomości ("newsletterów").</p>
                <p className="mb-4">Za pośrednictwem naszej witryny mogą także być gromadzone dane nieosobowe, takie jak nazwa domeny, adres IP komputera, typ przeglądarki itp. Dane te wykorzystywane mogą być w celu analizy statystyk dotyczących prowadzonej witryny internetowej oraz w celu optymalizacji działania naszej witryny.</p>
                
                <h3 className="text-xl font-bold text-graphite mt-8 mb-4 uppercase">Wykorzystywanie danych osobowych</h3>
                <p className="mb-4">Arti.waw.pl wykorzystuje gromadzone dane osobowe wyłącznie dla własnych potrzeb (takich jak budowanie bazy klientów, wysyłka wiadomości lub biuletynów informacyjnych, identyfikacja potrzeb rynkowych, rozwój produktów, itp.).</p>
                <p className="mb-4">Nie dzielimy się, nie licencjonujemy i nie odsprzedajemy danych osobowych gromadzonych w ramach naszej witryny internetowej. Zgromadzone dane mogą zostać przekazane w szczególnych przypadkach wyłącznie: następcom prawnym lub potencjalnym następcom prawnym prowadzonej przez Arti działalności gospodarczej, lub też niezależnym zleceniobiorcom zatrudnionym w celu wykonania na nasze zlecenie lub w naszym imieniu prac związanych ze zleconymi przez klientów zadaniami.</p>
                
                <h3 className="text-xl font-bold text-graphite mt-8 mb-4 uppercase">Środki bezpieczeństwa</h3>
                <p className="mb-4">Arti.waw.pl stosuje odpowiednie środki ostrożności mające na celu ochronę gromadzonych danych osobowych przed utratą, ujawnieniem oraz nieupoważnionym dostępem lub modyfikacją. Do stosowanych środków bezpieczeństwa należą m.in. środki prawne, administracyjne oraz techniczne (takie jak bariery ochronne, oprogramowanie antywirusowe i antyszpiegowskie oraz – tam gdzie jest to wymagane – technologie szyfrujące).</p>
                
                <h3 className="text-xl font-bold text-graphite mt-8 mb-4 uppercase">Polityka dotycząca plików Cookies</h3>
                <p className="mb-4">Serwis nie zbiera w sposób automatyczny żadnych informacji, z wyjątkiem informacji zawartych w plikach cookies. Pliki cookies (tzw. „ciasteczka”) stanowią dane informatyczne, w szczególności pliki tekstowe, które przechowywane są w urządzeniu końcowym Użytkownika Serwisu i przeznaczone są do korzystania ze stron internetowych Serwisu.</p>
                <p className="mb-4">Pliki cookies wykorzystywane są w celu dostosowania zawartości stron internetowych Serwisu do preferencji Użytkownika oraz optymalizacji korzystania ze stron internetowych; tworzenia statystyk, które pomagają zrozumieć, w jaki sposób Użytkownicy Serwisu korzystają ze stron internetowych.</p>
              </div>
              
              <button 
                onClick={() => setShowPrivacy(false)}
                className="mt-12 w-full bg-graphite text-white py-4 font-bold uppercase tracking-widest hover:bg-black transition-colors"
              >
                Rozumiem i akceptuję
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Click-to-Call FAB */}
      <a
        href="tel:+48608401622"
        className="fixed bottom-6 right-6 z-50 md:hidden bg-brand-red text-white p-4 rounded-full shadow-2xl flex items-center justify-center animate-bounce"
      >
        <Phone size={32} />
      </a>
    </div>
  );
}

import { MessageCircle, Phone, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';

const WHATSAPP_NUMBER = '5511948938317';
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

function openWhatsApp(text?: string) {
  const url = text
    ? `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`
    : WHATSAPP_BASE;
  window.open(url, '_blank');
}

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageCircle className="w-7 h-7 text-pink-500" strokeWidth={2.5} />
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Atende<span className="text-pink-500">Ja</span>
            </span>
          </div>
          <button
            onClick={() => openWhatsApp('Olá! Gostaria de falar com um atendente.')}
            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-pink-200 active:scale-95"
          >
            Fale Conosco
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-white to-pink-100" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-pink-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-100/40 rounded-full blur-3xl" />

        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-4 py-1.5 rounded-full text-sm font-medium mb-8">
            <span className="w-2 h-2 bg-pink-500 rounded-full animate-pulse" />
            Atendentes disponíveis agora
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Precisa de ajuda?{' '}
            <span className="text-pink-500">Fale conosco</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-500 leading-relaxed mb-10 max-w-2xl mx-auto">
            Nossa equipe de atendentes está pronta para solucionar o seu problema
            de forma rápida e eficiente. Basta enviar uma mensagem e resolveremos
            juntos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => openWhatsApp('Olá! Preciso de ajuda para resolver um problema.')}
              className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200 hover:shadow-xl hover:shadow-pink-200 active:scale-95 flex items-center gap-3"
            >
              <MessageCircle className="w-5 h-5" />
              Iniciar conversa no WhatsApp
            </button>

            <button
              onClick={() => openWhatsApp('Olá! Gostaria de obter mais informações.')}
              className="border-2 border-pink-300 text-pink-500 hover:bg-pink-50 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-200 active:scale-95"
            >
              Saiba mais
            </button>
          </div>
        </div>

        <a
          href="#servicos"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-pink-400 animate-bounce"
        >
          <ChevronDown className="w-8 h-8" />
        </a>
      </section>

      {/* Services */}
      <section id="servicos" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Como podemos te ajudar
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Selecione o assunto e fale diretamente com um especialista
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Dúvidas gerais',
                desc: 'Tire suas dúvidas sobre nossos serviços, horários, valores e qualquer outra informação.',
                msg: 'Olá! Tenho algumas dúvidas gerais e gostaria de ajuda.',
              },
              {
                title: 'Suporte técnico',
                desc: 'Problemas técnicos, erros no sistema ou dificuldades de acesso? Nossa equipe resolve.',
                msg: 'Olá! Estou com um problema técnico e preciso de suporte.',
              },
              {
                title: 'Reclamações',
                desc: 'Registre sua reclamação e nosso time vai analisar e resolver o mais rápido possível.',
                msg: 'Olá! Gostaria de registrar uma reclamação.',
              },
            ].map((item) => (
              <button
                key={item.title}
                onClick={() => openWhatsApp(item.msg)}
                className="group text-left bg-white border border-pink-100 rounded-2xl p-8 transition-all duration-300 hover:border-pink-300 hover:shadow-xl hover:shadow-pink-100/50 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-5 group-hover:bg-pink-500 transition-colors duration-300">
                  <MessageCircle className="w-6 h-6 text-pink-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-500 leading-relaxed mb-4">
                  {item.desc}
                </p>
                <span className="text-pink-500 font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Falar no WhatsApp
                  <MessageCircle className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-pink-500 to-pink-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-400/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-300/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 max-w-3xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Não fique com dúvidas, fale conosco agora
          </h2>
          <p className="text-pink-100 text-lg mb-10 leading-relaxed">
            Um atendente está pronto para te ajudar. Envie uma mensagem pelo
            WhatsApp e resolva seu problema em minutos.
          </p>
          <button
            onClick={() => openWhatsApp('Olá! Gostaria de falar com um atendente.')}
            className="bg-white text-pink-600 hover:bg-pink-50 px-8 py-4 rounded-full text-lg font-bold transition-all duration-200 hover:shadow-xl active:scale-95 inline-flex items-center gap-3"
          >
            <Phone className="w-5 h-5" />
            Fale Conosco no WhatsApp
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-6 h-6 text-pink-500" />
              <span className="text-lg font-bold text-white">
                Atende<span className="text-pink-500">Ja</span>
              </span>
            </div>

            <button
              onClick={() => openWhatsApp('Olá! Gostaria de falar com um atendente.')}
              className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:shadow-lg active:scale-95 inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Fale Conosco
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
            <p>&copy; {new Date().getFullYear()} AtendeJa. Todos os direitos reservados.</p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-pink-500" />
              (11) 94893-8317
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <button
        onClick={() => openWhatsApp('Olá! Preciso de ajuda.')}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-16 h-16 rounded-full shadow-xl shadow-green-200 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
        aria-label="Fale conosco no WhatsApp"
      >
          <MessageCircle className="w-8 h-8" />
        </button>
    </div>
  );
}

export default App;

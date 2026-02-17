import { Shield, MessageCircle, Zap, Target, Clock, Gift, Star, ChevronDown, Lock, Check } from "lucide-react";
import { useState } from "react";

const CTA_LINK_BASIC = "https://go.mundpay.com/bibzu4rj6q?utm_source=organic&utm_campaign=&utm_medium=&utm_content=&utm_term=";
const CTA_LINK_UPGRADE = "https://go.mundpay.com/nwmsnpmhhk?utm_source=organic&utm_campaign=&utm_medium=&utm_content=&utm_term=";

function CTAButton({ href = CTA_LINK_BASIC, children = "QUERO VIRAR O JOGO AGORA →" }: { href?: string; children?: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      <button className="bg-gradient-cta text-primary-foreground font-bold uppercase tracking-wider px-10 py-5 rounded-full text-base md:text-lg shadow-cta hover:shadow-cta-hover hover:scale-105 transition-all duration-300 animate-pulse-cta cursor-pointer">
        {children}
      </button>
    </a>
  );
}

const identificationItems = [
  "Ele responde quando quer, no tempo dele",
  "Sumiu do nada, sem explicação",
  "Está frio e distante com você",
  "Você dá mais do que recebe",
  "Ele só aparece quando precisa de algo",
  "Você está cansada de ser tratada como opção",
];

const faqItems = [
  {
    q: "Quanto tempo demora para ter acesso?",
    a: "O acesso é imediato! Assim que o pagamento for aprovado, você recebe o link de acesso por email. Você pode começar a usar o Manual da Virada em minutos.",
  },
  {
    q: "Funciona mesmo se ele estiver distante?",
    a: "Sim! O método foi criado justamente para situações onde ele está frio, distante ou sumido. Os gatilhos funcionam mesmo nessas condições, pois focam em reverter a dinâmica de poder.",
  },
  {
    q: "É só para quem terminou o relacionamento?",
    a: "Não! Funciona para qualquer situação: relacionamento esfriado, ficante que sumiu, ex que você quer de volta, ou homem que te trata como opção. É um manual de comunicação estratégica.",
  },
  {
    q: "E se não funcionar pra mim?",
    a: "Você tem 7 dias de garantia incondicional. Se você aplicar o método e não ver resultados, ou simplesmente não gostar, devolvemos 100% do seu dinheiro, sem perguntas.",
  },
];

const testimonials = [
  {
    name: "Mariana, 28 anos",
    text: "Mandei e ele me chamou em 15 minutos. Fiquei em choque. Ele estava sumido há 2 semanas. As mensagens são muito inteligentes.",
  },
  {
    name: "Juliana, 32 anos",
    text: "Achei que ele nunca voltaria. Usei o protocolo de 3 dias e funcionou. Hoje ele corre atrás e eu me sinto no controle.",
  },
  {
    name: "Fernanda, 30 anos",
    text: "Em 24h a postura dele mudou totalmente. As mensagens são muito inteligentes e me deram a confiança que eu precisava.",
  },
  {
    name: "Carolina, 29 anos",
    text: "Estava sendo tratada como opção. Hoje sou prioridade. O Manual da Virada me fez perceber meu valor novamente. Obrigada por isso.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left cursor-pointer"
      >
        <span className="font-semibold text-foreground pr-4">{q}</span>
        <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 text-muted-foreground leading-relaxed text-sm">
          {a}
        </div>
      )}
    </div>
  );
}

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* HERO */}
      <section className="px-4 py-20 md:py-28 text-center">
        <div className="max-w-3xl mx-auto animate-fade-up">
          <span className="inline-block bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full mb-8">
            Método comprovado por +12 mil mulheres
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Se ele te ignora, isso pode{" "}
            <span className="text-primary">virar o jogo</span> em até{" "}
            <span className="inline-block bg-primary text-primary-foreground px-4 py-1 rounded-lg">24h</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Mensagens prontas, psicológicas e impossíveis de ignorar — para fazer qualquer homem mudar a postura, mesmo que esteja frio, distante ou te tratando como opção.
          </p>
          <CTAButton />
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5"><Shield className="w-4 h-4" /> Compra 100% Segura</span>
            <span className="flex items-center gap-1.5"><MessageCircle className="w-4 h-4" /> 150+ Mensagens Prontas</span>
            <span className="flex items-center gap-1.5"><Zap className="w-4 h-4" /> Acesso Imediato</span>
          </div>
        </div>
      </section>

      {/* IDENTIFICAÇÃO */}
      <section className="px-4 py-16 md:py-20">
        <div className="max-w-2xl mx-auto">
          <div className="border-2 border-primary/30 rounded-2xl p-8 md:p-10 bg-card">
            <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8">
              Isso é para você se...
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {identificationItems.map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-secondary rounded-xl p-4">
                  <Target className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p className="text-foreground text-sm font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUEBRA DE CRENÇA */}
      <section className="px-4 py-16 md:py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10">
            Por que nada funcionou até agora?
          </h2>
          <div className="space-y-6">
            <BreakCard
              title="Você está tentando do jeito errado"
              text="Testar DR, enviar textões emocionais e fazer declarações só afasta ele ainda mais. Quanto mais você insiste, mais ele recua. O erro está na abordagem emocional e não na sua intenção."
            />
            <BreakCard
              title="Homens respondem a gatilhos específicos"
              text="Eles não reagem a emoções diretas. Eles reagem a gatilhos psicológicos acionados de forma estratégica e no momento certo. É uma questão de comunicação de alto valor."
            />
            <BreakCard
              title="Você precisa mudar o IMPACTO"
              text="Não é sobre insistir mais. É sobre mudar completamente a forma como você se comunica e recuperar o poder emocional da situação, fazendo com que ele sinta sua falta."
            />
          </div>
        </div>
      </section>

      {/* O QUE VOCÊ VAI RECEBER */}
      <section className="px-4 py-16 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10">
            O que você vai receber:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<MessageCircle className="w-7 h-7 text-primary" />}
              title="150 Mensagens Prontas"
              text="Copie, cole e envie. Para quando ele some, quando está frio, quando te trata como opção. A mensagem certa na hora certa."
            />
            <FeatureCard
              icon={<Star className="w-7 h-7 text-primary" />}
              title="Modelos de Conversa Completos"
              text="Do início ao fim. Como começar, desenvolver e finalizar conversas que criam impacto e fazem ele investir mais."
            />
            <FeatureCard
              icon={<Clock className="w-7 h-7 text-primary" />}
              title="Protocolos Práticos de Timing"
              text="Quando falar, quando ficar em silêncio e o que esperar em cada etapa. Use o tempo a seu favor para aumentar o desejo dele."
            />
          </div>
        </div>
      </section>

      {/* BÔNUS */}
      <section className="px-4 py-16 md:py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-2">
            BÔNUS EXCLUSIVOS
          </h2>
          <p className="text-center text-muted-foreground mb-10">Incluídos gratuitamente na sua compra</p>
          <div className="space-y-4">
            <BonusCard
              num="01"
              title="Mensagens Proibidas"
              text="As frases que criam mais impacto (use com cuidado) e fazem ele correr atrás."
            />
            <BonusCard
              num="02"
              title="Silêncio Inteligente de 48h"
              text="Como usar o silêncio como ferramenta de poder e fazer ele sentir sua falta."
            />
            <BonusCard
              num="03"
              title="Como saber se ele ainda sente algo"
              text="Sinais verdadeiros de interesse (e os falsos) para você não se iludir."
            />
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL */}
      <section className="px-4 py-16 md:py-20">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10">
            Mulheres que viraram o jogo:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-6">
                <p className="text-muted-foreground text-sm italic leading-relaxed mb-4">
                  "{t.text}"
                </p>
                <p className="font-bold text-foreground text-sm">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFERTA / PLANOS */}
      <section className="px-4 py-16 md:py-20" id="oferta">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-2">
            Escolha Seu Plano
          </h2>
          <p className="text-center text-muted-foreground mb-10">
            Comece com a oferta básica ou aproveite o upgrade para resultados ainda melhores
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Plano Básico */}
            <div className="bg-card border border-border rounded-2xl p-8 flex flex-col animate-float hover:shadow-lg transition-shadow duration-300">
              <h3 className="font-extrabold text-lg uppercase tracking-wide mb-1">Manual da Virada</h3>
              <p className="text-muted-foreground text-sm mb-4">Acesso imediato e sigiloso</p>
              <div className="mb-4">
                <span className="text-4xl font-extrabold text-foreground">R$ 10,00</span>
              </div>
              <p className="text-xs text-muted-foreground mb-6">Pagamento único • Acesso vitalício</p>
              <ul className="space-y-3 mb-8 flex-1">
                <PlanItem>150 mensagens prontas</PlanItem>
                <PlanItem>Modelos de conversa completos</PlanItem>
                <PlanItem>Protocolos de timing</PlanItem>
                <PlanItem>3 Bônus exclusivos</PlanItem>
              </ul>
              <CTAButton href={CTA_LINK_BASIC}>QUERO VIRAR O JOGO AGORA</CTAButton>
              <p className="text-center text-xs text-muted-foreground mt-3 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> 100% seguro e sigiloso
              </p>
            </div>

            {/* Plano Upgrade */}
            <div className="bg-card border-2 border-primary rounded-2xl p-8 flex flex-col relative animate-float-delayed hover:shadow-lg transition-shadow duration-300">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                Upgrade Recomendado
              </span>
              <h3 className="font-extrabold text-lg uppercase tracking-wide mb-1 mt-2">Plano de Reconquista</h3>
              <p className="text-muted-foreground text-sm mb-4">Roteiro completo de 10 dias</p>
              <div className="mb-4">
                <span className="text-4xl font-extrabold text-foreground">R$ 19,90</span>
              </div>
              <p className="text-xs text-muted-foreground mb-6">Adicione ao seu pedido agora</p>
              <ul className="space-y-3 mb-8 flex-1">
                <PlanItem>Roteiro dia a dia com ações específicas</PlanItem>
                <PlanItem>O que fazer em cada fase</PlanItem>
                <PlanItem>Mensagens específicas para cada dia</PlanItem>
                <PlanItem>Estratégias avançadas de reconquista</PlanItem>
              </ul>
              <CTAButton href={CTA_LINK_UPGRADE}>QUERO VIRAR O JOGO AINDA HOJE</CTAButton>
              <p className="text-center text-xs text-muted-foreground mt-3">
                + Acesso ao Manual da Virada básico
              </p>
            </div>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">
            Ambos os planos incluem acesso imediato, 7 dias de garantia e suporte completo
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 md:py-20">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10">
            Perguntas Frequentes
          </h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <FAQItem key={i} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-4 py-8 text-center border-t border-border">
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} Manual da Virada. Todos os direitos reservados.
        </p>
        <p className="text-muted-foreground text-xs mt-1">
          Este produto não garante resultados específicos. Resultados variam de pessoa para pessoa.
        </p>
      </footer>
    </div>
  );
}

function BreakCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6">
      <h3 className="font-bold text-foreground mb-2 flex items-center gap-2">
        <span className="text-primary text-lg">⚠</span> {title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
    </div>
  );
}

function FeatureCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="font-bold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
    </div>
  );
}

function BonusCard({ num, title, text }: { num: string; title: string; text: string }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 flex items-start gap-4">
      <div className="bg-secondary rounded-full w-10 h-10 flex items-center justify-center shrink-0">
        <Gift className="w-5 h-5 text-primary" />
      </div>
      <div>
        <p className="text-xs text-primary font-bold mb-1">Bônus {num}</p>
        <h3 className="font-bold text-foreground mb-1">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

function PlanItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2 text-sm text-foreground">
      <Check className="w-4 h-4 text-primary shrink-0" />
      {children}
    </li>
  );
}

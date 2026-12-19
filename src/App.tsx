import { useState } from 'react'

/* ============================================================
   CONFIGURAÇÃO — substitua pelos seus textos, imagens e links
   ============================================================ */

const CHECKOUT_URL = '#' // cole aqui o link do seu checkout (ex: Hotmart)

const CONFIGS = {
  kicker: 'COLEÇÃO DIGITAL • MAPAS VISUAIS',
  title: '[SEU TÍTULO AQUI]',
  subtitle:
    'Uma coleção digital de mapas e páginas ilustradas para você visualizar onde as histórias acontecem e os caminhos percorridos pelos personagens.',
  badge: 'Acesso vitalício + atualizações • 100% digital',

  galleryTitle: 'Veja algumas páginas que você vai encontrar',
  gallerySubtitle:
    'Mapas, rotas, cidades, regiões e referências organizados visualmente para consulta. Clique em qualquer página para ampliar e ver o contexto.',
  galleryItems: Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    src: `https://picsum.photos/seed/atlas-${i + 1}/400/500`,
    alt: `Página de amostra ${i + 1}`,
  })),

  steps: [
    {
      num: '01',
      title: 'Finalize sua compra',
      text: 'Informe o e-mail em que deseja receber as instruções de acesso.',
    },
    {
      num: '02',
      title: 'Receba as instruções por e-mail',
      text: 'Após a confirmação do pagamento, você recebe os dados para entrar na área de membros.',
    },
    {
      num: '03',
      title: 'Abra e consulte seus materiais',
      text: 'Acesse pelo navegador do celular, tablet ou computador. Se preferir, adicione à tela inicial.',
    },
  ],

  benefits: [
    {
      num: '01',
      title: 'Compreenda o cenário dos relatos',
      text: 'Veja onde ficam as cidades e regiões mencionadas e como os lugares se relacionam com os acontecimentos da sua leitura.',
    },
    {
      num: '02',
      title: 'Siture os acontecimentos na história',
      text: 'Consulte a linha do tempo e os guias de personagens, profetas e reinos para entender melhor quem viveu em cada período.',
    },
    {
      num: '03',
      title: 'Consulte enquanto lê',
      text: 'Encontrou um lugar ou uma jornada que não consegue visualizar? Consulte os mapas para acompanhar o texto com os lugares diante dos olhos.',
    },
    {
      num: '04',
      title: 'Use mesmo se estiver começando',
      text: 'Você não precisa ter conhecimento avançado nem estudar os volumes em sequência. Consulte os temas conforme avança na sua leitura.',
    },
  ],

  depoimentos: [
    { nome: 'Ana S.', texto: 'Material excelente, ajuda muito a entender o contexto dos relatos.' },
    { nome: 'Carlos M.', texto: 'Mapas bem organizados e fáceis de consultar no celular.' },
    { nome: 'Fernanda L.', texto: 'Superou minhas expectativas. Recomendo para quem estuda o tema.' },
  ],

  volumes: [
    {
      num: 'Volume 1',
      title: 'O Mundo da Bíblia',
      text: 'Conheça as cidades, regiões, rios e montanhas que compõem o cenário das histórias.',
    },
    {
      num: 'Volume 2',
      title: 'Os Patriarcas',
      text: 'Acompanhe as jornadas de Abraão, Isaque, Jacó e José, visualizando os lugares por onde passaram.',
    },
    {
      num: 'Volume 3',
      title: 'Os Caminhos de Jesus',
      text: 'Explore as cidades e regiões dos relatos dos Evangelhos e acompanhe os percursos do ministério.',
    },
    {
      num: 'Volume 4',
      title: 'As Viagens de Paulo',
      text: 'Siga as rotas missionárias de Paulo e localize as cidades por onde a mensagem se espalhou.',
    },
  ],

  bonus: [
    { num: 'Bônus 1', title: 'Guia Visual dos Personagens', valor: 'R$ 4', texto: 'Consulte personagens, relações, acontecimentos e o papel de cada um nos relatos.' },
    { num: 'Bônus 2', title: 'Linha do Tempo Visual', valor: 'R$ 6', texto: 'Veja a sequência dos acontecimentos e situe cada um em seu período.' },
    { num: 'Bônus 3', title: 'Guia Visual dos Profetas', valor: 'R$ 4', texto: 'Consulte quem foram os profetas, quando viveram e o contexto de suas mensagens.' },
    { num: 'Bônus 4', title: 'Reinos, Reis e Conflitos', valor: 'R$ 6', texto: 'Entenda as relações entre governantes, reinos e conflitos.' },
  ],

  oferta: {
    title: 'Tudo que você recebe:',
    items: [
      '+300 páginas visuais de mapas e conteúdos para consulta',
      '4 volumes completos da coleção',
      '4 guias visuais + material extra de revisão',
      'Arquivos disponíveis para baixar e imprimir',
      'Acesso pelo celular, tablet ou computador',
      'Área de membros com experiência de app',
      'Acesso liberado após a confirmação do pagamento',
      'Acesso vitalício + Atualizações',
    ],
    precoDe: 'De R$ 20',
    precoPor: 'POR APENAS',
    preco: 'R$ 8,90',
    precoDetalhe: 'Pagamento único • Acesso vitalício',
  },

  garantia: {
    icon: '🛡️',
    title: 'Garantia incondicional de 7 dias',
    text: 'Acesse o material e conheça a coleção com tranquilidade. Se dentro de 7 dias você decidir que não é para você, basta solicitar o reembolso dentro do prazo.',
  },

  faq: [
    {
      q: 'O material é físico ou digital?',
      a: 'É 100% digital. Após a confirmação do pagamento, você recebe por e-mail o acesso à área de membros.',
    },
    {
      q: 'Preciso instalar algum aplicativo?',
      a: 'Não. Você acessa pelo navegador do celular, tablet ou computador. Se preferir, pode adicionar à tela inicial para abrir como um aplicativo.',
    },
    {
      q: 'Posso baixar e imprimir os materiais?',
      a: 'Sim. Os arquivos estão disponíveis para download e impressão.',
    },
    {
      q: 'Preciso conhecer muito o tema ou seguir uma ordem?',
      a: 'Não. Você consulta os temas conforme avança na sua leitura, sem necessidade de conhecimento avançado.',
    },
    {
      q: 'O conteúdo é interativo ou em 3D?',
      a: 'Não. São mapas e páginas ilustradas em PDF, organizados visualmente para consulta.',
    },
    {
      q: 'E se o e-mail de acesso não chegar?',
      a: 'Entre em contato pelo suporte por e-mail ou WhatsApp que a equipe resolve para você.',
    },
    {
      q: 'O pagamento é único? O acesso é vitalício?',
      a: 'Sim. Pagamento único com acesso vitalício e atualizações incluídas.',
    },
  ],

  ctaFinal: 'QUERO ACESSAR A COLEÇÃO COMPLETA',
}

/* ============================================================
   COMPONENTES
   ============================================================ */

const Button = ({ children, href, onClick, variant = 'primary', full = false }: any) => (
  <a
    href={href}
    onClick={onClick}
    target={href && href.startsWith('http') ? '_blank' : undefined}
    rel={href && href.startsWith('http') ? 'noopener noreferrer' : undefined}
    className={`btn btn-${variant} ${full ? 'btn-full' : ''}`}
  >
    {children}
  </a>
)

const GalleryItem = ({ item }: any) => (
  <div className="gallery-item">
    <img src={item.src} alt={item.alt} loading="lazy" />
    <div className="gallery-overlay">Clique para ampliar</div>
  </div>
)

const Carousel = () => {
  const [active, setActive] = useState(0)
  return (
    <section className="carousel">
      <div className="carousel-track">
        {CONFIGS.depoimentos.map((d, i) => (
          <div key={i} className="carousel-card">
            <img src={CONFIGS.galleryItems[i % CONFIGS.galleryItems.length].src} alt={`Depoimento ${i + 1}`} loading="lazy" />
            <p>"{d.texto}" — {d.nome}</p>
          </div>
        ))}
      </div>
      <div className="carousel-nav">
        {CONFIGS.depoimentos.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} className={`carousel-dot ${active === i ? 'active' : ''}`} />
        ))}
      </div>
    </section>
  )
}

const Offer = () => (
  <section className="offer section">
    <div className="container">
      <div className="offer-inner">
        <div className="offer-left">
          <h2>{CONFIGS.oferta.title}</h2>
          <ul>
            {CONFIGS.oferta.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <div className="price">
            <span className="price-old">{CONFIGS.oferta.precoDe}</span><br />
            <span className="price-new">{CONFIGS.oferta.preco}</span><br />
            <span className="price-label">{CONFIGS.oferta.precoDetalhe}</span>
          </div>
          <Button variant="primary" href={CHECKOUT_URL} full>
            {CONFIGS.ctaFinal}
          </Button>
        </div>
        <div className="offer-right">
          <h3>O que você vai receber:</h3>
          <p>4 volumes + 4 bônus + material extra + acesso vitalício</p>
          <Button variant="outline" href={CHECKOUT_URL} full>
            Garantir meu acesso
          </Button>
        </div>
      </div>
    </div>
  </section>
)

const Guarantee = () => (
  <section className="guarantee section">
    <div className="container">
      <span className="guarantee-icon">{CONFIGS.garantia.icon}</span>
      <div className="guarantee-text">
        <h3>{CONFIGS.garantia.title}</h3>
        <p>{CONFIGS.garantia.text}</p>
      </div>
    </div>
  </section>
)

const HowAccess = () => (
  <section className="how-access section">
    <div className="container">
      <div className="section-header">
        <h2>Como acessar sua coleção</h2>
        <p>Em poucos passos, seus materiais estarão disponíveis para consulta.</p>
      </div>
      {CONFIGS.steps.map((step, i) => (
        <div key={i} className="access-card">
          <div className="access-step">{step.num}</div>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </div>
      ))}
    </div>
  </section>
)

const Faq = () => (
  <section className="faq-list section">
    <div className="container">
      <div className="section-header">
        <h2>Dúvidas frequentes</h2>
        <p>Tire suas dúvidas sobre o acesso, conteúdo e formato.</p>
      </div>
      {CONFIGS.faq.map((item, i) => {
        const [open, setOpen] = useState(false)
        return (
          <div key={i} className="faq-item">
            <button
              className="faq-question"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
            >
              <span>{item.q}</span>
              <span>{open ? '−' : '+'}</span>
            </button>
            {open && <div className="faq-answer">{item.a}</div>}
          </div>
        )
      })}
    </div>
  </section>
)

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <p>© 2026 Sua Coleção Digital. Todos os direitos reservados.</p>
      <p className="mt-4">Suporte por e-mail • 100% digital • Pagamento seguro</p>
    </div>
  </footer>
)

const CtaBar = () => (
  <section className="cta-bar">
    <div className="container">
      <h2>Tenha a coleção completa para consultar sempre que precisar</h2>
      <p>4 volumes + 4 bônus + material extra + acesso vitalício</p>
      <Button variant="primary" href={CHECKOUT_URL} full>
        {CONFIGS.ctaFinal}
      </Button>
    </div>
  </section>
)

export default function App() {
  return (
    <div className="container">
      {/* Hero */}
      <section className="hero">
        <span className="hero-kicker">{CONFIGS.kicker}</span>
        <h1>{CONFIGS.title}</h1>
        <p>{CONFIGS.subtitle}</p>
        <div className="hero-actions">
          <Button variant="primary" href={CHECKOUT_URL}>
            {CONFIGS.ctaFinal}
          </Button>
          <Button variant="outline" href="#conteudo">
            Ver o que está dentro
          </Button>
        </div>
        <div className="hero-badge">{CONFIGS.badge}</div>
      </section>

      {/* Galeria */}
      <section id="conteudo" className="gallery section">
        <div className="container">
          <div className="section-header">
            <h2>{CONFIGS.galleryTitle}</h2>
            <p>{CONFIGS.gallerySubtitle}</p>
          </div>
          <div className="gallery">
            {CONFIGS.galleryItems.map((item) => (
              <GalleryItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* 3 Passos */}
      <section className="steps section">
        <div className="container">
          <div className="section-header">
            <h2>Como acessar seu material</h2>
            <p>Em poucos passos, seus conteúdos estarão disponíveis.</p>
          </div>
          <div className="steps">
            {CONFIGS.steps.map((step, i) => (
              <div key={i} className="step">
                <div className="step-number">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Benefícios */}
      <section className="benefits-grid section">
        <div className="container">
          <div className="section-header">
            <h2>Benefícios da coleção</h2>
            <p>Uma nova forma de enxergar e compreender os relatos.</p>
          </div>
          <div className="benefits-grid">
            {CONFIGS.benefits.map((b, i) => (
              <div key={i} className="benefit">
                <div className="benefit-number">{b.num}</div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="carousel section">
        <div className="container">
          <div className="section-header">
            <h2>Depoimentos reais</h2>
            <p>Veja a experiência de quem já recebeu a coleção.</p>
          </div>
          <Carousel />
        </div>
      </section>

      {/* Volumes */}
      <section className="benefits-grid section">
        <div className="container">
          <div className="section-header">
            <h2>O que você vai receber</h2>
            <p>4 volumes para acompanhar sua leitura.</p>
          </div>
          <div className="benefits-grid">
            {CONFIGS.volumes.map((v, i) => (
              <div key={i} className="benefit">
                <div className="benefit-number">{v.num}</div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bônus */}
      <section className="benefits-grid section">
        <div className="container">
          <div className="section-header">
            <h2>Bônus incluídos</h2>
            <p>Guias visuais complementares para sua consulta.</p>
          </div>
          <div className="benefits-grid">
            {CONFIGS.bonus.map((b, i) => (
              <div key={i} className="benefit">
                <div className="benefit-number">{b.num}</div>
                <h3>{b.title}</h3>
                <p>{b.texto}</p>
                <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', display: 'block', marginTop: '0.5rem' }}>
                  Valor: {b.valor} • INCLUSO
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Oferta */}
      <Offer />

      {/* Garantia */}
      <Guarantee />

      {/* Como acessar */}
      <HowAccess />

      {/* FAQ */}
      <Faq />

      {/* CTA final */}
      <CtaBar />

      <Footer />
    </div>
  )
}

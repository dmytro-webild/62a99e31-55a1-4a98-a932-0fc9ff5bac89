"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutLayoutOverlay/NavbarLayoutLayoutOverlay";
import HeroBillboardRotatedCarousel from "@/components/sections/hero/HeroBillboardRotatedCarousel";
import InlineImageSplitTextAbout from "@/components/sections/about/InlineImageSplitTextAbout";
import FeatureCardTwentyOne from "@/components/sections/feature/FeatureCardTwentyOne";
import ProductCardOne from "@/components/sections/product/ProductCardOne";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import BlogCardThree from "@/components/sections/blog/BlogCardThree";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterBase from "@/components/sections/footer/FooterBase";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="small"
      sizing="largeSmall"
      background="noiseDiagonalGradient"
      cardStyle="gradient-radial"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Panificio Sardo"
          navItems={[
            { name: "Home", id: "#hero" },
            { name: "Chi Siamo", id: "#about" },
            { name: "Prodotti", id: "#products" },
            { name: "Qualità", id: "#quality" },
            { name: "Testimonianze", id: "#testimonials" },
            { name: "Blog", id: "#blog" },
            { name: "Contatti", id: "#contact" }
          ]}
          logoSrc="http://img.b2bpic.net/free-photo/bake-bakery-baking-bread-breakfast-cake-culinary-concept_53876-26214.jpg"
          logoAlt="italian bakery logo traditional"
        />
      </div>
      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Il Cuore della Sardegna in Ogni Morso"
          description="Dal nostro forno tradizionale sardo, pane e dolci fatti con passione, ingredienti locali e ricette custodite da generazioni. Gusta l'autenticità di un'isola millenaria."
          background={{ variant: "rotated-rays-animated-grid" }}
          carouselItems={[
            { id: "hero-carousel-item-1", imageSrc: "http://img.b2bpic.net/free-photo/fresh-homemade-bread-recipe-idea_53876-105983.jpg", imageAlt: "Freshly baked sourdough bread on a wooden board" },
            { id: "hero-carousel-item-2", imageSrc: "http://img.b2bpic.net/free-photo/crispy-cooked-roll-cookies-with-stuffing-wooden-board_114579-22187.jpg", imageAlt: "Assortment of traditional Sardinian pastries" },
            { id: "hero-carousel-item-3", imageSrc: "http://img.b2bpic.net/free-photo/baker-keeping-baked-bread-counter_1170-2095.jpg", imageAlt: "Baker's hands kneading dough on a floured surface" },
            { id: "hero-carousel-item-4", imageSrc: "http://img.b2bpic.net/free-photo/delicious-apple-pie-will-be-ready-soon_329181-7728.jpg", imageAlt: "Traditional stone oven glowing with warmth" },
            { id: "hero-carousel-item-5", imageSrc: "http://img.b2bpic.net/free-photo/closeup-dry-club-wheat-bundle-textured-background_53876-47213.jpg", imageAlt: "Golden wheat fields under the Sardinian sun" },
            { id: "hero-carousel-item-6", imageSrc: "http://img.b2bpic.net/free-photo/oktoberfest-entrance-with-pumpkins-decorations_23-2152012114.jpg", imageAlt: "Cozy bakery shop interior with bread display" }
          ]}
          autoPlay={true}
          autoPlayInterval={4500}
          ariaLabel="Sezione Hero con carosello di prodotti e paesaggi sardi"
          useInvertedBackground={true}
        />
      </div>
      <div id="about" data-section="about">
        <InlineImageSplitTextAbout
          heading={[{ type: "text", content: "La Nostra Storia, il Cuore del Nostro Forno" }]
          }
          description="Il nostro panificio affonda le radici nella tradizione sarda, tramandando di generazione in generazione l'arte della panificazione. Ogni giorno, onoriamo le antiche ricette, utilizzando solo ingredienti genuini e a km 0 per garantire un sapore autentico e inconfondibile che racconta la storia della nostra terra."
          imageSrc="http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-carrying-tray-with-croissants_23-2148334769.jpg"
          imageAlt="Old family recipe book and traditional baking tools"
          useInvertedBackground={false}
          ariaLabel="Sezione Chi Siamo"
        />
      </div>
      <div id="quality" data-section="quality">
        <FeatureCardTwentyOne
          title="Ingredienti Freschi, Qualità Insuperabile"
          description="Crediamo che la vera eccellenza nasca dalla cura per ogni dettaglio. Per questo, selezioniamo solo il meglio della natura sarda: dalle farine dei grani antichi macinate a pietra al lievito madre vivo, ogni elemento contribuisce a creare prodotti dal gusto superiore."
          mediaAnimation="slide-up"
          accordionItems={[
            { id: "quality-1", title: "Grani Antichi Sardi", content: "Utilizziamo farine di grani antichi sardi, coltivati con metodi sostenibili e macinati a pietra per preservarne tutte le proprietà nutritive e aromatiche." },
            { id: "quality-2", title: "Lievito Madre Naturale", content: "Il nostro lievito madre, rinfrescato quotidianamente, dona ai nostri prodotti una digeribilità eccezionale e un profumo inconfondibile, frutto di una lenta e naturale fermentazione." },
            { id: "quality-3", title: "Acqua Pura di Sorgente", content: "L'acqua utilizzata nelle nostre impasti proviene da sorgenti locali, pura e cristallina, un ingrediente essenziale per la qualità e la freschezza dei nostri prodotti." },
            { id: "quality-4", title: "Tradizione e Innovazione", content: "Pur rispettando le ricette della nonna, integriamo le migliori tecniche moderne per garantire standard igienici elevati e una consistenza perfetta, senza mai compromettere il sapore autentico." }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/white-plate-grains-wheat-marble-space_114579-76373.jpg"
          imageAlt="Fresh organic wheat grains close up"
          useInvertedBackground={true}
          ariaLabel="Sezione Qualità"
        />
      </div>
      <div id="products" data-section="products">
        <ProductCardOne
          title="Le Nostre Specialità Sarde"
          description="Un viaggio nei sapori unici della Sardegna. Dal croccante Pane Carasau ai morbidi dolci alla ricotta, ogni creazione è un omaggio alla ricchezza gastronomica della nostra isola."
          gridVariant="three-columns-all-equal-width"
          animationType="scale-rotate"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Sezione Prodotti"
          products={[
            { id: "prod-1", name: "Pane Carasau", price: "€ 3.50", imageSrc: "http://img.b2bpic.net/free-photo/variety-fresh-fragrant-bread-with-bowl-barley-blue-surface_114579-41694.jpg", imageAlt: "Pane Carasau, traditional Sardinian flatbread" },
            { id: "prod-2", name: "Civraxiu", price: "€ 4.80", imageSrc: "http://img.b2bpic.net/free-photo/khash-soup-with-side-crackers_140725-3775.jpg", imageAlt: "Civraxiu, large round Sardinian sourdough bread" },
            { id: "prod-3", name: "Pistoccu", price: "€ 4.00", imageSrc: "http://img.b2bpic.net/free-photo/pile-sliced-bread-board-egg-flour-tea-towel-blue-surface_114579-55068.jpg", imageAlt: "Pistoccu, traditional hard Sardinian bread" },
            { id: "prod-4", name: "Pardulas", price: "€ 2.00 /pz", imageSrc: "http://img.b2bpic.net/free-photo/various-cookies-wooden-tray-gray-background_114579-8065.jpg", imageAlt: "Pardulas, Sardinian cheese tarts" },
            { id: "prod-5", name: "Seadas", price: "€ 3.00 /pz", imageSrc: "http://img.b2bpic.net/free-photo/top-view-fresh-buns-bucket-sack-cloth-white-background-with-copy-space_141793-52936.jpg", imageAlt: "Seadas, fried Sardinian pastry with cheese and honey" },
            { id: "prod-6", name: "Amaretti Sardi", price: "€ 6.50", imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-sugar-cookies-white-background-biscuit-sugar-cookie-sweet-tea-cake_140725-85949.jpg", imageAlt: "Amaretti Sardi, soft almond cookies" }
          ]}
        />
      </div>
      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="Dicono di Noi"
          description="La soddisfazione dei nostri clienti è la nostra più grande ricompensa. Ascoltiamo le loro voci e ci ispiriamo ai loro sorrisi per portare ogni giorno la qualità e la tradizione sarda sulle loro tavole."
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          ariaLabel="Sezione Testimonianze"
          testimonials={[
            { id: "test-1", name: "Maria G.", role: "Cliente Fedele", company: "Cagliari", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eats-croissants-with-coffee-cafe_169016-22375.jpg", imageAlt: "Happy woman eating bread bakery" },
            { id: "test-2", name: "Giuseppe R.", role: "Appassionato di Sapori", company: "Oristano", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-hungry-hipster-guy-with-stylish-haircut-beard-sits-table-decided-dine-roadside-cafe-eating-hamburger_613910-19655.jpg", imageAlt: "Man enjoying coffee pastry" },
            { id: "test-3", name: "Elena S.", role: "Cuoca Tradizionale", company: "Nuoro", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/crazy-chef-happy-expression_1194-1322.jpg", imageAlt: "Woman smiling in an Italian kitchen" },
            { id: "test-4", name: "Antonio M.", role: "Residente Locale", company: "Alghero", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-eating-ice-cream_23-2148262895.jpg", imageAlt: "Older man smiling with bread" },
            { id: "test-5", name: "Laura & Marco", role: "Giovane Coppia", company: "Sassari", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/beautiful-girls-buys-buns-bakery_1157-24669.jpg", imageAlt: "Young couple happy in a bakery" },
            { id: "test-6", name: "Famiglia C.", role: "Clienti Storici", company: "Olbia", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/breakfast-with-bread-butter_181624-714.jpg", imageAlt: "Family enjoying Italian bread" }
          ]}
          kpiItems={[
            { value: "30+", label: "Anni di Tradizione" },
            { value: "100%", label: "Ingredienti Locali" },
            { value: "Migliaia", label: "Clienti Soddisfatti" }
          ]}
        />
      </div>
      <div id="blog" data-section="blog">
        <BlogCardThree
          title="Ricette e Storie dalla Sardegna"
          description="Esplora il nostro blog per scoprire i segreti delle ricette sarde, le storie dietro i nostri ingredienti e le tradizioni che rendono unica la nostra panificazione."
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          ariaLabel="Sezione Blog"
          blogs={[
            { id: "blog-post-1", category: "Ricette", title: "Il Segreto del Pane Carasau Perfetto", excerpt: "Scopri i passaggi e i trucchi per preparare in casa l'iconico pane croccante della Sardegna, un'esperienza culinaria che affonda le radici nella storia pastorale.", imageSrc: "http://img.b2bpic.net/free-photo/chef-holds-fresh-bread-hand-man-preparing-dough-table-kitchen-black-background-healthy-cooking-concept_639032-475.jpg", imageAlt: "Pane Carasau baking process" },
            { id: "blog-post-2", category: "Tradizione", title: "Un Viaggio nei Borghi del Pane Sardo", excerpt: "Ti portiamo alla scoperta dei piccoli paesi sardi dove l'arte della panificazione è ancora viva, tra forni comunitari e feste dedicate al pane antico.", imageSrc: "http://img.b2bpic.net/free-photo/young-adults-wearing-folk-dance-costume_23-2149646764.jpg", imageAlt: "Picturesque Sardinian village bakery" },
            { id: "blog-post-3", category: "Ingredienti", title: "I Grani Antichi: Il Tesoro Nascosto della Sardegna", excerpt: "Approfondiamo l'importanza dei grani antichi sardi, la loro coltivazione e come contribuiscono al sapore inconfondibile dei nostri prodotti da forno.", imageSrc: "http://img.b2bpic.net/free-photo/circular-sand-shapes-high-view_23-2148254625.jpg", imageAlt: "Harvesting wheat fields in Sardinia" }
          ]}
        />
      </div>
      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Contattaci"
          title="Vieni a Trovarci o Chiamaci"
          description="Siamo qui per rispondere a tutte le tue domande. Visita il nostro panificio in Sardegna o contattaci direttamente per ordini speciali e informazioni."
          background={{ variant: "downward-rays-static" }}
          useInvertedBackground={true}
          inputPlaceholder="Inserisci la tua email"
          buttonText="Iscriviti alla Newsletter"
          termsText="Cliccando 'Iscriviti' accetti i nostri Termini e Condizioni."
          ariaLabel="Sezione Contatti"
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Panificio Sardo"
          logoSrc="http://img.b2bpic.net/free-photo/bake-bakery-baking-bread-breakfast-cake-culinary-concept_53876-26214.jpg"
          logoAlt="Logo Panificio Sardo"
          copyrightText="© 2024 Panificio Sardo. Tutti i diritti riservati."
          columns={[
            {
              title: "Esplora",              items: [
                { label: "Home", href: "#hero" },
                { label: "Chi Siamo", href: "#about" },
                { label: "Prodotti", href: "#products" },
                { label: "Blog", href: "#blog" }
              ]
            },
            {
              title: "Supporto",              items: [
                { label: "Contatti", href: "#contact" },
                { label: "FAQ", href: "#" },
                { label: "Privacy Policy", href: "#" },
                { label: "Termini di Servizio", href: "#" }
              ]
            },
            {
              title: "Seguici",              items: [
                { label: "Facebook", href: "https://facebook.com/panificiosardo" },
                { label: "Instagram", href: "https://instagram.com/panificiosardo" },
                { label: "TikTok", href: "https://tiktok.com/panificiosardo" }
              ]
            }
          ]}
          ariaLabel="Footer del sito"
        />
      </div>
    </ThemeProvider>
  );
}

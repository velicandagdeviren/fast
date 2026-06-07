import { useEffect, useState } from "react";
import {
  Phone, MessageCircle, Star, MapPin, Bed, Maximize, Building2, Home, Briefcase,
  TrendingUp, Calculator, Megaphone, ShieldCheck, Award, Users, Clock, Sparkles,
  Target, ArrowRight, ArrowUp, Mail, Instagram, Facebook,
} from "lucide-react";
import heroImg from "@/assets/hero-istanbul.jpg";
import logo from "@/assets/ag-logo.png";
import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";
import p4 from "@/assets/property-4.jpg";
import p5 from "@/assets/property-5.jpg";
import p6 from "@/assets/property-6.jpg";
import office1Asset from "@/assets/office/office-1.webp.asset.json";
import office2Asset from "@/assets/office/office-2.webp.asset.json";
import office3Asset from "@/assets/office/office-3.webp.asset.json";
import office4Asset from "@/assets/office/office-4.webp.asset.json";
import office5Asset from "@/assets/office/office-5.webp.asset.json";
import agBrandAsset from "@/assets/office/ag-brand.webp.asset.json";

const office1 = office1Asset.url;
const office2 = office2Asset.url;
const office3 = office3Asset.url;
const office4 = office4Asset.url;
const office5 = office5Asset.url;
const agBrand = agBrandAsset.url;

const PHONE = "0544 673 87 89";
const PHONE_TEL = "+905446738789";
const WHATSAPP = "https://wa.me/905446738789";
const ADDRESS = "Bağlarçeşme Mah. Yaşar Kemal Cad. A-Blok No:102/E, Esenyurt / İstanbul";

/* =================== SPLASH (1.7s) =================== */
function Splash({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), 1300);
    const t2 = setTimeout(() => onDone(), 1700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onDone]);
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-[400ms] ${leaving ? "opacity-0" : "opacity-100"}`}
      style={{ background: "radial-gradient(ellipse at center, oklch(0.2 0.03 260) 0%, oklch(0.1 0.025 260) 70%)" }}
      aria-hidden={leaving}
    >
      <div className="relative flex flex-col items-center gap-6 animate-fade-up">
        <div className="absolute -inset-24 rounded-full opacity-40 blur-3xl"
             style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }} />
        <div className="relative">
          <div className="absolute inset-0 rounded-full animate-ping"
               style={{ background: "var(--gradient-gold)", opacity: 0.4 }} />
          <img src={logo} alt="Altıntaş Group" className="relative h-24 w-24 object-contain drop-shadow-[0_0_30px_rgba(245,217,122,0.6)]" />
        </div>
        <div className="relative text-center">
          <div className="font-display text-3xl md:text-4xl text-gold-gradient tracking-[0.18em] font-semibold">
            ALTINTAŞ GROUP
          </div>
          <div className="text-[10px] md:text-xs tracking-[0.4em] text-foreground/60 mt-2 uppercase">
            İnşaat · Emlak · Kentsel Dönüşüm
          </div>
        </div>
        <div className="relative w-40 h-px overflow-hidden bg-foreground/10 mt-2">
          <div className="absolute inset-y-0 left-0 w-full splash-bar" style={{ background: "var(--gradient-gold)" }} />
        </div>
      </div>
    </div>
  );
}

function useScrolled() {
  const [s, setS] = useState(false);
  useEffect(() => {
    const onScroll = () => setS(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return s;
}

function useCounter(target: number, trigger: boolean, duration = 1800) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, trigger, duration]);
  return v;
}

function Nav() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#hakkimizda", label: "Hakkımızda" },
    { href: "#hizmetler", label: "Hizmetler" },
    { href: "#ilanlar", label: "İlanlar" },
    { href: "#ofisimiz", label: "Ofisimiz" },
    { href: "#referanslar", label: "Referanslar" },
    { href: "#iletisim", label: "İletişim" },
  ];
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "glass py-3" : "py-5 bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="Altıntaş Group" className="h-10 w-10 object-contain" width={40} height={40} />
          <div className="leading-tight">
            <div className="font-display text-lg text-gold-gradient font-semibold tracking-wide">ALTINTAŞ GROUP</div>
            <div className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">Emlak Danışmanlığı</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm text-foreground/80 hover:text-primary transition-colors">{l.label}</a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href={`tel:${PHONE_TEL}`} className="text-sm text-foreground/90 hover:text-primary flex items-center gap-2">
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener" className="btn-gold btn-gold-hover px-5 py-2.5 rounded-full text-sm inline-flex items-center gap-2">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="lg:hidden text-foreground" aria-label="menu">
          <div className="space-y-1.5">
            <span className="block w-6 h-px bg-current" />
            <span className="block w-6 h-px bg-current" />
            <span className="block w-6 h-px bg-current" />
          </div>
        </button>
      </div>
      {open && (
        <div className="lg:hidden glass border-t border-border/30 mt-3 py-4 px-6 space-y-3">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-foreground/90">{l.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <img src={heroImg} alt="İstanbul lüks gayrimenkul" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_0%,oklch(0.11_0.025_260/0.7)_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            <span className="text-xs tracking-wider text-foreground/90">4.9 / 5 GOOGLE PUANI · 49+ MÜŞTERİ YORUMU</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] text-white mb-6">
            İstanbul'da Güvenilir<br />
            <span className="text-gold-gradient italic">Gayrimenkul</span> Danışmanlığı
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mb-10 leading-relaxed">
            Evinizi daha hızlı satın, doğru gayrimenkule güvenle ulaşın. Esenyurt, Beylikdüzü ve Avcılar'da
            10 yılı aşkın yerel uzmanlığımızla yanınızdayız.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={`tel:${PHONE_TEL}`} className="btn-gold btn-gold-hover px-8 py-4 rounded-full inline-flex items-center gap-3 text-base">
              <Phone className="h-5 w-5" /> Hemen Arayın
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener" className="glass px-8 py-4 rounded-full inline-flex items-center gap-3 text-base text-foreground hover:bg-white/10 transition-colors">
              <MessageCircle className="h-5 w-5" /> WhatsApp'tan Yazın
            </a>
          </div>
          <div className="mt-14 grid grid-cols-3 gap-6 max-w-xl">
            {[
              { v: "49+", l: "Mutlu Müşteri" },
              { v: "100+", l: "Başarılı İşlem" },
              { v: "10+", l: "Yıl Deneyim" },
            ].map((s) => (
              <div key={s.l} className="border-l-2 border-primary/60 pl-4">
                <div className="font-display text-3xl text-gold-gradient">{s.v}</div>
                <div className="text-xs uppercase tracking-wider text-foreground/60 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-foreground/50 text-xs tracking-[0.4em] animate-float">
        AŞAĞI KAYDIRIN
      </div>
    </section>
  );
}

function Trust() {
  const items = [
    { icon: Star, t: "4.9 Google Puanı", d: "Yüzlerce müşterimizin onayı" },
    { icon: Users, t: "49+ Olumlu Yorum", d: "Doğrulanmış müşteri deneyimleri" },
    { icon: Award, t: "Profesyonel Hizmet", d: "Kurumsal standartlarda süreç" },
    { icon: MapPin, t: "Bölge Uzmanlığı", d: "Esenyurt, Beylikdüzü, Avcılar" },
    { icon: Clock, t: "Hızlı Satış Süreci", d: "Doğru fiyat, doğru alıcı" },
  ];
  return (
    <section className="py-20 border-y border-border/40 bg-[color-mix(in_oklab,var(--navy-deep)_60%,transparent)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="text-center group">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-full glass mb-4 group-hover:scale-110 transition-transform">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div className="font-display text-lg mb-1">{t}</div>
              <div className="text-xs text-muted-foreground">{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="hakkimizda" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img src={office4} alt="Altıntaş Group ofisi" className="rounded-2xl shadow-[var(--shadow-elegant)] w-full object-cover aspect-[4/3]" loading="lazy" />
          <div className="absolute -bottom-8 -right-8 glass rounded-2xl p-6 max-w-[220px] hidden md:block">
            <div className="font-display text-4xl text-gold-gradient">10+</div>
            <div className="text-sm text-foreground/80 mt-1">Yıllık sektör tecrübesi ile yanınızdayız.</div>
          </div>
        </div>
        <div>
          <div className="text-xs tracking-[0.4em] text-primary mb-4">HAKKIMIZDA</div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">
            Gayrimenkulde <span className="text-gold-gradient italic">güvenin</span> ve <span className="text-gold-gradient italic">şeffaflığın</span> adresi.
          </h2>
          <p className="text-foreground/75 leading-relaxed mb-5">
            Altıntaş Group Emlak olarak, ev sahiplerinin ve alıcıların gayrimenkul yolculuğunda doğru kararlar
            verebilmesi için kurumsal danışmanlık standartlarını Esenyurt ve çevresine taşıyoruz. Her dosyayı
            kendi mülkümüz gibi titizlikle yönetiyor, müşterilerimize karşı tam şeffaflık ilkesiyle çalışıyoruz.
          </p>
          <p className="text-foreground/75 leading-relaxed mb-8">
            Bölgenin nabzını tutan ekibimiz, profesyonel pazarlama ve doğru fiyatlandırma stratejileriyle
            mülkünüzü kısa sürede ideal alıcıyla buluşturur.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: ShieldCheck, t: "Güven & Şeffaflık" },
              { icon: Target, t: "Doğru Fiyatlandırma" },
              { icon: MapPin, t: "Yerel Uzmanlık" },
              { icon: Sparkles, t: "Müşteri Memnuniyeti" },
            ].map(({ icon: Icon, t }) => (
              <div key={t} className="flex items-center gap-3 glass rounded-xl p-4">
                <Icon className="h-5 w-5 text-primary" />
                <span className="text-sm">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { icon: Home, t: "Satılık Daire Danışmanlığı", d: "Bölgenin en güncel ilanlarıyla rüya evinize ulaşın." },
    { icon: Building2, t: "Kiralık Gayrimenkul", d: "Bütçenize ve ihtiyacınıza uygun kiralık seçenekler." },
    { icon: Briefcase, t: "Ticari Gayrimenkul", d: "Ofis, dükkan ve plazalarla işinizi büyütün." },
    { icon: TrendingUp, t: "Arsa & Yatırım Danışmanlığı", d: "Geleceği değerli yatırım fırsatları sunuyoruz." },
    { icon: Calculator, t: "Gayrimenkul Değerleme", d: "Mülkünüzün gerçek piyasa değerini öğrenin." },
    { icon: Megaphone, t: "Profesyonel Pazarlama", d: "Doğru hedef kitleye, doğru sunumla ulaşıyoruz." },
  ];
  return (
    <section id="hizmetler" className="py-28 bg-[color-mix(in_oklab,var(--navy-deep)_50%,transparent)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs tracking-[0.4em] text-primary mb-4">HİZMETLERİMİZ</div>
          <h2 className="font-display text-4xl md:text-5xl mb-4">Uçtan uca <span className="text-gold-gradient italic">gayrimenkul</span> çözümleri</h2>
          <p className="text-foreground/70">Alım, satım, kiralama ve yatırım süreçlerinizde size özel danışmanlık.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, t, d }) => (
            <div key={t} className="glass rounded-2xl p-8 group hover:border-primary/50 transition-all duration-500 hover:-translate-y-1">
              <div className="h-14 w-14 rounded-xl flex items-center justify-center mb-6" style={{ background: "var(--gradient-gold)" }}>
                <Icon className="h-7 w-7 text-[var(--navy-deep)]" />
              </div>
              <h3 className="font-display text-2xl mb-3">{t}</h3>
              <p className="text-foreground/70 text-sm leading-relaxed mb-6">{d}</p>
              <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 text-primary text-sm group-hover:gap-3 transition-all">
                Bilgi Alın <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Properties() {
  const props = [
    { img: p1, title: "Modern 3+1 Daire", loc: "Esenyurt, İstanbul", price: "₺ 4.250.000", bed: 3, area: "145 m²", tag: "Satılık" },
    { img: p2, title: "Lüks Penthouse Manzaralı", loc: "Beylikdüzü, İstanbul", price: "₺ 12.900.000", bed: 4, area: "260 m²", tag: "Satılık" },
    { img: p3, title: "Sitede Bahçeli 2+1", loc: "Beylikdüzü, İstanbul", price: "₺ 3.150.000", bed: 2, area: "110 m²", tag: "Satılık" },
    { img: p4, title: "Deniz Manzaralı Rezidans", loc: "Avcılar, İstanbul", price: "₺ 8.500.000", bed: 3, area: "175 m²", tag: "Satılık" },
    { img: p5, title: "Plaza Ofis Katı", loc: "Esenyurt, İstanbul", price: "₺ 95.000 / Ay", bed: 0, area: "320 m²", tag: "Kiralık" },
    { img: p6, title: "Müstakil Havuzlu Villa", loc: "Beylikdüzü, İstanbul", price: "₺ 28.500.000", bed: 5, area: "480 m²", tag: "Satılık" },
  ];
  return (
    <section id="ilanlar" className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="text-xs tracking-[0.4em] text-primary mb-4">ÖNE ÇIKAN İLANLAR</div>
            <h2 className="font-display text-4xl md:text-5xl">Sizin için <span className="text-gold-gradient italic">seçtiklerimiz</span></h2>
          </div>
          <a href={WHATSAPP} target="_blank" rel="noopener" className="text-sm text-primary inline-flex items-center gap-2">
            Tüm ilanları görüntüleyin <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {props.map((p) => (
            <article key={p.title} className="group rounded-2xl overflow-hidden glass hover:border-primary/50 transition-all duration-500 hover:-translate-y-2">
              <div className="relative overflow-hidden aspect-[4/3]">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]" loading="lazy" width={1024} height={768} />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold tracking-wider" style={{ background: "var(--gradient-gold)", color: "var(--navy-deep)" }}>{p.tag}</div>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="font-display text-2xl text-white">{p.price}</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl mb-2">{p.title}</h3>
                <div className="flex items-center text-sm text-foreground/60 gap-1.5 mb-5">
                  <MapPin className="h-4 w-4" /> {p.loc}
                </div>
                <div className="flex items-center justify-between text-sm text-foreground/80 border-t border-border/40 pt-4">
                  <span className="flex items-center gap-1.5"><Bed className="h-4 w-4 text-primary" /> {p.bed > 0 ? `${p.bed}+1` : "Ofis"}</span>
                  <span className="flex items-center gap-1.5"><Maximize className="h-4 w-4 text-primary" /> {p.area}</span>
                  <a href={`tel:${PHONE_TEL}`} className="text-primary hover:underline">Detay →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== OFİSİMİZ — gerçek fotoğraflar ============== */
function OurOffice() {
  return (
    <section id="ofisimiz" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(ellipse at top, var(--gold) 0%, transparent 60%)" }} />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs tracking-[0.4em] text-primary mb-4">OFİSİMİZ</div>
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            <span className="text-gold-gradient italic">Esenyurt</span>'taki kurumsal ofisimiz
          </h2>
          <p className="text-foreground/70">Modern, ferah ve profesyonel bir ortamda sizleri ağırlıyoruz.</p>
        </div>

        {/* Bento-style görsel grid */}
        <div className="grid grid-cols-12 grid-rows-2 gap-4 md:gap-5 h-[520px] md:h-[640px]">
          <div className="col-span-12 md:col-span-6 row-span-2 rounded-2xl overflow-hidden glass group relative">
            <img src={office4} alt="Altıntaş Group resepsiyon" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.4s]" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deep)]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-xs tracking-[0.3em] text-primary mb-2 uppercase">Ofis Karşılama</div>
              <div className="font-display text-2xl md:text-3xl">Profesyonel ve sıcak bir karşılama</div>
            </div>
          </div>
          <div className="col-span-6 md:col-span-3 row-span-1 rounded-2xl overflow-hidden glass">
            <img src={office2} alt="Müşteri görüşmesi" className="w-full h-full object-cover hover:scale-110 transition-transform duration-[1.4s]" loading="lazy" />
          </div>
          <div className="col-span-6 md:col-span-3 row-span-1 rounded-2xl overflow-hidden glass">
            <img src={office3} alt="Yönetici ofisi" className="w-full h-full object-cover hover:scale-110 transition-transform duration-[1.4s]" loading="lazy" />
          </div>
          <div className="col-span-12 md:col-span-6 row-span-1 rounded-2xl overflow-hidden glass">
            <img src={office5} alt="Ekip ve müşterimiz" className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.4s]" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== TAPU TESLİMİ ============== */
function DeedSection() {
  return (
    <section className="py-28 bg-[color-mix(in_oklab,var(--navy-deep)_55%,transparent)]">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div className="order-2 lg:order-1">
          <div className="text-xs tracking-[0.4em] text-primary mb-4">TAPU TESLİMLERİMİZ</div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">
            Mutlu son: <span className="text-gold-gradient italic">tapunuz</span> elinizde
          </h2>
          <p className="text-foreground/75 leading-relaxed mb-8">
            Süreci sizin adınıza A'dan Z'ye yönetiyoruz. Tapu randevusundan teslime kadar her aşamada
            yanınızdayız. Aşağıda, müşterilerimizle birlikte gerçekleştirdiğimiz tapu devirlerinden anılar.
          </p>
          <div className="space-y-4">
            {[
              { icon: ShieldCheck, t: "Güvenli devir süreci", d: "Tapu Müdürlüğü'nde profesyonel takip." },
              { icon: Briefcase, t: "Eksiksiz evrak yönetimi", d: "Tüm belgeler tarafımızca hazırlanır." },
              { icon: Sparkles, t: "Anahtar teslim memnuniyet", d: "Müşterilerimiz tapularıyla mutlu ayrılır." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="flex gap-4 glass rounded-xl p-5">
                <div className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: "var(--gradient-gold)" }}>
                  <Icon className="h-5 w-5 text-[var(--navy-deep)]" />
                </div>
                <div>
                  <div className="font-display text-lg">{t}</div>
                  <div className="text-sm text-foreground/65">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
          <div className="rounded-2xl overflow-hidden glass aspect-[4/5] col-span-2">
            <img src={office1} alt="Küçükçekmece Tapu Müdürlüğü tapu teslimi" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="rounded-2xl overflow-hidden glass aspect-square">
            <img src={office5} alt="Tapu teslimi ekip" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="rounded-2xl overflow-hidden glass aspect-square">
            <img src={office4} alt="Müşteri tapu teslimi" className="w-full h-full object-cover" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const items = [
    { icon: MapPin, t: "Bölge Uzmanlığı", d: "Esenyurt ve çevresinde derin yerel bilgi." },
    { icon: ShieldCheck, t: "Güvenilir Danışmanlık", d: "Şeffaf süreç, dürüst iletişim." },
    { icon: Briefcase, t: "Profesyonel Süreç Yönetimi", d: "Belgeden tapuya kadar yanınızdayız." },
    { icon: Clock, t: "Hızlı Sonuç", d: "Doğru alıcı, kısa sürede." },
    { icon: Megaphone, t: "Güçlü Pazarlama", d: "Profesyonel fotoğraf, geniş erişim." },
    { icon: Sparkles, t: "Yüksek Müşteri Memnuniyeti", d: "4.9/5 puan, 49+ pozitif yorum." },
  ];
  return (
    <section className="py-28 bg-[color-mix(in_oklab,var(--navy-deep)_50%,transparent)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs tracking-[0.4em] text-primary mb-4">NEDEN BİZ</div>
          <h2 className="font-display text-4xl md:text-5xl">Müşterilerimiz neden <span className="text-gold-gradient italic">bizi</span> seçiyor?</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t} className="relative p-8 rounded-2xl glass overflow-hidden group">
              <div className="absolute -top-6 -right-6 h-32 w-32 rounded-full bg-primary/10 blur-2xl group-hover:bg-primary/20 transition-colors" />
              <Icon className="h-8 w-8 text-primary mb-5 relative" />
              <h3 className="font-display text-xl mb-2 relative">{t}</h3>
              <p className="text-foreground/70 text-sm relative">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const [trigger, setTrigger] = useState(false);
  useEffect(() => {
    const el = document.getElementById(`c-${label}`);
    if (!el) return;
    const io = new IntersectionObserver((entries) => entries.forEach(e => e.isIntersecting && setTrigger(true)), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [label]);
  const v = useCounter(value, trigger);
  return (
    <div id={`c-${label}`} className="text-center">
      <div className="font-display text-6xl md:text-7xl text-gold-gradient">{v}{suffix}</div>
      <div className="mt-3 text-sm tracking-[0.3em] uppercase text-foreground/70">{label}</div>
    </div>
  );
}

function Metrics() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(ellipse at center, var(--gold) 0%, transparent 70%)" }} />
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <Counter value={49} suffix="+" label="Mutlu Müşteri" />
          <Counter value={100} suffix="+" label="Başarılı İşlem" />
          <Counter value={10} suffix="+" label="Yıl Deneyim" />
          <Counter value={98} suffix="%" label="Memnuniyet" />
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const tt = [
    { q: "Kesinlikle tavsiye ederim. Dairem kısa sürede satıldı.", n: "Mehmet Y." },
    { q: "İlgi ve alakaları gerçekten çok iyiydi. Profesyonel bir hizmet aldık.", n: "Ayşe K." },
    { q: "Kurumsal ve profesyonel bir ekip. Her aşamada bilgilendirildik.", n: "Fatih D." },
    { q: "Satış sürecinin tamamında yanımızda oldular, teşekkürler.", n: "Selin A." },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % tt.length), 5500);
    return () => clearInterval(t);
  }, [tt.length]);
  return (
    <section id="referanslar" className="py-28">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="text-xs tracking-[0.4em] text-primary mb-4">MÜŞTERİ YORUMLARI</div>
        <h2 className="font-display text-4xl md:text-5xl mb-12">Bizi <span className="text-gold-gradient italic">deneyimleyenler</span> anlatıyor</h2>
        <div className="relative glass rounded-3xl p-10 md:p-14 min-h-[260px]">
          <div className="flex justify-center gap-1 mb-6">
            {[0,1,2,3,4].map(k => <Star key={k} className="h-5 w-5 fill-primary text-primary" />)}
          </div>
          <p key={i} className="font-display italic text-2xl md:text-3xl leading-relaxed animate-fade-in">"{tt[i].q}"</p>
          <div className="mt-8 text-sm tracking-[0.3em] uppercase text-primary">— {tt[i].n}</div>
        </div>
        <div className="flex justify-center gap-2 mt-6">
          {tt.map((_, k) => (
            <button key={k} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${i === k ? "w-8 bg-primary" : "w-2 bg-foreground/30"}`} aria-label={`yorum ${k+1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const msg = `Yeni Değerleme Talebi:%0A
Ad: ${fd.get("name")}%0A
Tel: ${fd.get("phone")}%0A
Tür: ${fd.get("type")}%0A
Mesaj: ${fd.get("message")}`;
    window.open(`${WHATSAPP}?text=${msg}`, "_blank");
    setSent(true);
  };
  return (
    <section className="py-28 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-3xl overflow-hidden glass relative">
          <div className="absolute inset-0 opacity-50" style={{ background: "radial-gradient(ellipse at top right, var(--gold) 0%, transparent 60%)" }} />
          <div className="relative grid lg:grid-cols-2 gap-0">
            <div className="p-10 lg:p-14">
              <div className="text-xs tracking-[0.4em] text-primary mb-4">ÜCRETSİZ DEĞERLEME</div>
              <h2 className="font-display text-4xl md:text-5xl mb-4">Evinizi <span className="text-gold-gradient italic">satmak</span> mı istiyorsunuz?</h2>
              <p className="text-foreground/75 mb-8 leading-relaxed">Gayrimenkulünüzün gerçek değerini bölge uzmanlarımızdan ücretsiz öğrenin. 24 saat içinde sizi arayalım.</p>
              <ul className="space-y-3 text-sm">
                {["Ücretsiz piyasa analizi", "Profesyonel fotoğraf çekimi", "Geniş alıcı portföyü", "Hızlı satış garantisi"].map(t => (
                  <li key={t} className="flex items-center gap-3"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> {t}</li>
                ))}
              </ul>
              <div className="mt-10 rounded-2xl overflow-hidden border border-primary/20">
                <img src={agBrand} alt="Altıntaş Group marka kartı" className="w-full object-cover" loading="lazy" />
              </div>
            </div>
            <form onSubmit={onSubmit} className="p-10 lg:p-14 bg-[var(--navy-deep)]/60 backdrop-blur space-y-4">
              <div>
                <label className="text-xs tracking-wider uppercase text-foreground/60">Ad Soyad</label>
                <input name="name" required className="mt-2 w-full bg-transparent border-b border-border/60 focus:border-primary outline-none py-3 text-foreground" />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase text-foreground/60">Telefon</label>
                <input name="phone" required type="tel" className="mt-2 w-full bg-transparent border-b border-border/60 focus:border-primary outline-none py-3 text-foreground" />
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase text-foreground/60">Gayrimenkul Türü</label>
                <select name="type" required className="mt-2 w-full bg-transparent border-b border-border/60 focus:border-primary outline-none py-3 text-foreground">
                  <option className="bg-[var(--navy-deep)]">Daire</option>
                  <option className="bg-[var(--navy-deep)]">Villa</option>
                  <option className="bg-[var(--navy-deep)]">Ticari</option>
                  <option className="bg-[var(--navy-deep)]">Arsa</option>
                </select>
              </div>
              <div>
                <label className="text-xs tracking-wider uppercase text-foreground/60">Mesaj</label>
                <textarea name="message" rows={3} className="mt-2 w-full bg-transparent border-b border-border/60 focus:border-primary outline-none py-3 text-foreground resize-none" />
              </div>
              <button type="submit" className="btn-gold btn-gold-hover w-full py-4 rounded-full inline-flex items-center justify-center gap-2 mt-4">
                <Sparkles className="h-4 w-4" /> Ücretsiz Değerleme Talep Et
              </button>
              {sent && <p className="text-xs text-primary text-center">Talebiniz iletildi. En kısa sürede dönüş yapacağız.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="iletisim" className="py-28 bg-[color-mix(in_oklab,var(--navy-deep)_60%,transparent)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-xs tracking-[0.4em] text-primary mb-4">İLETİŞİM</div>
          <h2 className="font-display text-4xl md:text-5xl">Sizi <span className="text-gold-gradient italic">dinlemek</span> için buradayız</h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            {[
              { icon: Phone, t: "Telefon", d: PHONE, href: `tel:${PHONE_TEL}` },
              { icon: MessageCircle, t: "WhatsApp", d: "Anında yanıt alın", href: WHATSAPP },
              { icon: MapPin, t: "Adres", d: ADDRESS, href: undefined as string | undefined },
              { icon: Mail, t: "E-posta", d: "info@altintasgroup.com", href: "mailto:info@altintasgroup.com" },
            ].map(({ icon: Icon, t, d, href }) => (
              <a key={t} href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex items-start gap-5 glass rounded-2xl p-6 hover:border-primary/50 transition-all group">
                <div className="h-12 w-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--gradient-gold)" }}>
                  <Icon className="h-5 w-5 text-[var(--navy-deep)]" />
                </div>
                <div>
                  <div className="text-xs tracking-[0.3em] uppercase text-primary mb-1">{t}</div>
                  <div className="text-lg text-foreground/90">{d}</div>
                </div>
              </a>
            ))}
          </div>
          <div className="rounded-2xl overflow-hidden border border-border/50 min-h-[420px]">
            <iframe
              title="Altıntaş Group Konum"
              src="https://www.google.com/maps?q=Ba%C4%9Flar%C3%A7e%C5%9Fme+Mah.+Ya%C5%9Far+Kemal+Cad.+Esenyurt+%C4%B0stanbul&output=embed"
              className="w-full h-full min-h-[420px] grayscale-[40%]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--navy-deep)] border-t border-border/40 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="Altıntaş Group" className="h-12 w-12" width={48} height={48} />
              <div>
                <div className="font-display text-xl text-gold-gradient">ALTINTAŞ GROUP</div>
                <div className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">Emlak Danışmanlığı</div>
              </div>
            </div>
            <p className="text-foreground/60 text-sm max-w-md leading-relaxed">
              İstanbul Esenyurt, Beylikdüzü ve Avcılar bölgelerinde 10 yılı aşkın deneyimle premium gayrimenkul danışmanlığı sunuyoruz.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition" aria-label="Instagram"><Instagram className="h-4 w-4" /></a>
              <a href="#" className="h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition" aria-label="Facebook"><Facebook className="h-4 w-4" /></a>
              <a href={WHATSAPP} target="_blank" rel="noopener" className="h-10 w-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition" aria-label="WhatsApp"><MessageCircle className="h-4 w-4" /></a>
            </div>
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-4">Hızlı Erişim</div>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li><a href="#hakkimizda" className="hover:text-primary">Hakkımızda</a></li>
              <li><a href="#hizmetler" className="hover:text-primary">Hizmetler</a></li>
              <li><a href="#ilanlar" className="hover:text-primary">İlanlar</a></li>
              <li><a href="#ofisimiz" className="hover:text-primary">Ofisimiz</a></li>
              <li><a href="#referanslar" className="hover:text-primary">Referanslar</a></li>
              <li><a href="#iletisim" className="hover:text-primary">İletişim</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-primary mb-4">İletişim</div>
            <ul className="space-y-3 text-sm text-foreground/70">
              <li className="flex gap-2"><Phone className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {PHONE}</li>
              <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" /> {ADDRESS}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border/40 pt-6 flex flex-col md:flex-row justify-between gap-4 text-xs text-foreground/50">
          <div>© {new Date().getFullYear()} Altıntaş Group Emlak. Tüm hakları saklıdır.</div>
          <div>İstanbul, Türkiye</div>
        </div>
      </div>
    </footer>
  );
}

function StickyActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const f = () => setShow(window.scrollY > 600);
    f(); window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <>
      <a href={WHATSAPP} target="_blank" rel="noopener" className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full flex items-center justify-center shadow-[var(--shadow-gold)] animate-float" style={{ background: "#25D366" }} aria-label="WhatsApp">
        <MessageCircle className="h-7 w-7 text-white" />
      </a>
      <a href={`tel:${PHONE_TEL}`} className="md:hidden fixed bottom-6 left-6 z-40 h-14 w-14 rounded-full flex items-center justify-center btn-gold" aria-label="Ara">
        <Phone className="h-6 w-6" />
      </a>
      {show && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hidden md:flex fixed bottom-24 right-6 z-40 h-11 w-11 rounded-full glass items-center justify-center hover:bg-primary/20" aria-label="Yukarı">
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}

export default function App() {
  const [splashing, setSplashing] = useState(true);
  return (
    <>
      {splashing && <Splash onDone={() => setSplashing(false)} />}
      <main>
        <Nav />
        <Hero />
        <Trust />
        <About />
        <Services />
        <Properties />
        <OurOffice />
        <DeedSection />
        <WhyUs />
        <Metrics />
        <Testimonials />
        <LeadForm />
        <Contact />
        <Footer />
        <StickyActions />
      </main>
    </>
  );
}

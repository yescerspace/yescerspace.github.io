import type { GalleryCategory } from "../context/WorksCategoryContext";
import portfolioContentEn from "../data/portfolio-content-en.json";
import portfolioContentDe from "../data/portfolio-content-de.json";
import portfolioContentTr from "../data/portfolio-content-tr.json";
import { slugFromProjectKey } from "../utils/galleryProjectKey";

/**
 * **Single source of truth for all user-visible UI strings** (nav, layout, gallery chrome,
 * About/Contact, aria labels, locale switcher labels).
 * Portfolio project copy (EN / DE / TR): `portfolio-content-en.json`, `portfolio-content-de.json`, `portfolio-content-tr.json`.
 * English UI uses `en` below; project titles/descriptions for locale `en` come **only** from `portfolio-content-en.json` (`portfolioEn`).
 * Project list and file paths come from `gallery-manifest.json` + `public/` (see `galleryData.ts`).
 */
export type Locale = "en" | "de" | "tr";

const ABOUT_PROFICIENCIES = [
  "TouchDesigner",
  "Blender 3D",
  "Unity Engine",
  "Substance Painter",
  "Figma",
  "After Effects",
  "Premiere Pro",
  "Photoshop",
  "Illustrator",
] as const;

const ABOUT_SKILLS = [
  "Vibe Coding",
  "Generative Systems",
  "VR Development",
  "Real-time Rendering",
  "Environment Design",
  "3D Modeling & Prop Design",
  "UV-mapping & Weight Painting",
  "Character Rigging & Animation",
] as const;

/**
 * Header language switcher: fixed order and labels (never passed through UI translation).
 * Single tuple avoids lookup bugs; use {@link LOCALES} for locale codes only.
 */
export const LOCALE_SWITCHER_ENTRIES: readonly {
  code: Locale;
  label: string;
  flag?: string;
}[] = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "de", label: "DE", flag: "🇩🇪" },
  { code: "tr", label: "TR" },
];

/** Display and persistence order: EN → DE → TR */
export const LOCALES: Locale[] = LOCALE_SWITCHER_ENTRIES.map((e) => e.code);

/**
 * Short codes for the language switcher only — always EN / DE / TR (never localized),
 * so the three options stay unambiguous regardless of the active UI language.
 */
export const LOCALE_DISPLAY_LABELS: Record<Locale, string> =
  LOCALE_SWITCHER_ENTRIES.reduce(
    (acc, e) => {
      acc[e.code] = e.label;
      return acc;
    },
    {} as Record<Locale, string>,
  );

export const defaultLocale: Locale = "en";

/** Current persisted locale (v2). */
export const LOCALE_STORAGE_KEY = "portfolio-locale-v2";

/** Legacy key — removed when persisting locale from the language switcher. */
export const LEGACY_LOCALE_STORAGE_KEY = "portfolio-locale";

export type CategoryMessages = { all: string } & Record<GalleryCategory, string>;

/** Keys: `categoryFolder/slug` (see gallery-manifest.json). */
export type PortfolioProjectCopy = {
  title: string;
  /** Optional second line under the main title (e.g. role). */
  subtitle?: string;
  description: string;
  year: string;
  /** Comma-separated or free-text tool names (e.g. "Adobe", "Blender, Unity"). */
  tools: string;
  /**
   * Gallery nav / modal tag — canonical English labels only (`GALLERY_CATEGORIES`).
   * Set in **`portfolio-content-en.json`**; overrides `gallery-manifest.json` `category` when present.
   */
  category?: string;
};

export type HandGestureRuleItem = {
  emojis: readonly string[];
  label: string;
  imageKey?: "escKey";
};

export type TranslationMessages = {
  /** Shell: document title, header brand, optional non-route UI. */
  layout: {
    documentTitle: string;
    brandName: string;
    /** Opt-in gallery hand orbit — shown under the brand name. */
    cameraControl: string;
    cameraControlOn: string;
    handGestureAwaitPalm: string;
    handGestureArmedHint: string;
    handGestureRulesBookAria: string;
    handGestureRulesDialogAria: string;
    handGestureRulesBookTitle: string;
    handGestureRules: readonly HandGestureRuleItem[];
    handGestureRulesStart: string;
    handModeFree: string;
    handModePointer: string;
    handModeRotate: string;
    handModeDetail: string;
    gestureControlOff: string;
    copyright: string;
  };
  /** Accessibility labels (not visible copy). */
  aria: {
    primaryNavigation: string;
    workCategoriesNavigation: string;
    languageSwitcher: string;
  };
  nav: {
    gallery: string;
    about: string;
    contact: string;
  };
  sidebar: {
    /** Header line under brand (e.g. PORTFOLIO). */
    portfolio: string;
    taglineWorks: string;
    taglineOther: string;
  };
  categories: CategoryMessages;
  gallery: {
    exploreHint: string;
    switchToCamera: string;
    switchToCameraOff: string;
    modalYear: string;
    /** Label for the role line in the project detail modal (meta row, same style as tools/year). */
    modalRoleLabel: string;
    /** Label for sound credit below responsibilities (Sound:/Klang:/Ses: in copy). */
    modalSoundLabel: string;
    /** Label above the tools line in the project detail modal (shown with a trailing colon in UI). */
    modalToolsLabel: string;
    /** Section header when description uses Responsibilities bullets (fallback for prose-only copy). */
    modalResponsibilitiesLabel: string;
    /** Title when no `portfolio.projects[projectKey]` entry exists (never show raw `projectKey`). */
    modalProjectFallback: string;
    /** Year line when entry is missing or `year` is empty in copy (never use manifest). */
    modalYearFallback: string;
    backToGallery: string;
    /** Detail modal: copy or system share the deep link (`?project=…`). */
    modalShare: string;
    modalShareAriaLabel: string;
    modalShareCopied: string;
    /** Heart toggle; pair with `aria-pressed` on the control. */
    modalFavoriteAriaLabel: string;
    /** work/2 detail: ArtStation icon next to back (opens in new tab). */
    artStationAlbumAriaLabel: string;
    /** Hair, Aura & FX projects: note below responsibilities linking to Gumroad. */
    modalGumroadEffectsNote: string;
    close: string;
    /** Alt text when an image fails to load (fallback UI). */
    imageErrorAlt: string;
  };
  about: {
    lead: string;
    p2: string;
    p3: string;
    p4: string;
    p5: string;
    proficienciesTitle: string;
    proficiencies: readonly string[];
    skillsTitle: string;
    skills: readonly string[];
  };
  contact: {
    headline: string;
    description: string;
    emailCta: string;
    /** Between mailto CTA and address: "or" / "oder" / "veya". */
    emailInlineOr: string;
    copyEmail: string;
    emailCopiedFeedback: string;
    artStationProfileAriaLabel: string;
    behanceProfileAriaLabel: string;
    instagramProfileAriaLabel: string;
    gumroadProfileAriaLabel: string;
    rolesLine: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    placeholderName: string;
    placeholderEmail: string;
    placeholderMessage: string;
    send: string;
    formSubject: string;
    noFormNote: string;
  };
  portfolio: {
    projects: Record<string, PortfolioProjectCopy>;
  };
};

/** Keys = `categoryFolder/slug` (see gallery-manifest). Same keys in all three JSON files. */
function normalizePortfolioContentJson(
  raw: unknown,
): Record<string, PortfolioProjectCopy> {
  if (typeof raw !== "object" || raw === null) return {};
  const out: Record<string, PortfolioProjectCopy> = {};
  for (const [key, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v !== "object" || v === null) {
      out[key] = {
        title: "",
        description: "",
        year: "",
        tools: "",
      };
      continue;
    }
    const o = v as Record<string, unknown>;
    const category =
      typeof o.category === "string" && o.category.trim() !== ""
        ? o.category.trim()
        : undefined;
    const subtitle =
      typeof o.subtitle === "string" && o.subtitle.trim() !== ""
        ? o.subtitle.trim()
        : undefined;
    out[key] = {
      title: typeof o.title === "string" ? o.title : "",
      description: typeof o.description === "string" ? o.description : "",
      year: typeof o.year === "string" ? o.year : "",
      tools: typeof o.tools === "string" ? o.tools : "",
      ...(subtitle !== undefined ? { subtitle } : {}),
      ...(category !== undefined ? { category } : {}),
    };
  }
  return out;
}

const portfolioEn = normalizePortfolioContentJson(portfolioContentEn);
const portfolioDe = normalizePortfolioContentJson(portfolioContentDe);
const portfolioTr = normalizePortfolioContentJson(portfolioContentTr);

const categoryEn: Record<GalleryCategory, string> = {
  "ANIMATION PROJECT": "ANIMATION PROJECT",
  "GAME DESIGN": "GAME DESIGN",
  Motion: "Motion",
  "REAL-TIME INTERACTION DESIGN": "REAL-TIME INTERACTION DESIGN",
  "GENERATIVE MOTION TRACKING": "GENERATIVE MOTION TRACKING",
  "3D Archive": "3D Archive",
  "2D Archive": "2D Archive",
  "3D PARTICLE SIMULATION": "3D PARTICLE SIMULATION",
};

const en: TranslationMessages = {
  layout: {
    documentTitle: "cerryhub Portfolio",
    brandName: "cerryhub",
    cameraControl: "camera control",
    cameraControlOn: "camera control on",
    handGestureAwaitPalm: "🎉 Hands Mode Activated! 🎉",
    handGestureArmedHint:
      "🖐️ up: reset · 🖐️ ↔️↕️: steer (center=stop) · ☝️: point · 👌: pick planet · ☝️ hold menu: page · detail 🖐️ ↕️: scroll · ✊: close",
    handGestureRulesBookAria: "Show hand gesture rules",
    handGestureRulesDialogAria: "Hand gesture rules",
    handGestureRulesBookTitle: "RULE BOOK",
    handGestureRules: [
      { emojis: ["✋", "↔️"], label: "TRAVEL" },
      { emojis: ["☝️"], label: "CHOOSE" },
      { emojis: ["👌"], label: "CLICK (THUMB + INDEX)" },
      { emojis: ["✊"], label: "CLOSE" },
      { emojis: [], imageKey: "escKey", label: "QUIT" },
    ],
    handGestureRulesStart: "Start",
    handModeFree: "waiting",
    handModePointer: "pointer",
    handModeRotate: "rotate",
    handModeDetail: "project",
    gestureControlOff: "Turn off gesture control",
    copyright: "© 2026 Yesim Ceren. All rights reserved.",
  },
  aria: {
    primaryNavigation: "Primary",
    workCategoriesNavigation: "Work categories",
    languageSwitcher: "Language",
  },
  nav: {
    gallery: "SPACE",
    about: "ABOUT ME",
    contact: "CONNECT",
  },
  sidebar: {
    portfolio: "PORTFOLIO",
    taglineWorks:
      "A creative playground for art, code, and interactive experience.",
    taglineOther:
      "A creative technologist focused on interactive design and real-time experiences.",
  },
  categories: {
    all: "All",
    ...categoryEn,
  },
  gallery: {
    exploreHint: "Drag, scroll.. You're in control!",
    switchToCamera: "✋ ENTER HANDS MODE 🤚",
    switchToCameraOff: "HANDS MODE OFF",
    modalYear: "Year",
    modalRoleLabel: "Role",
    modalSoundLabel: "Sound",
    modalToolsLabel: "Tools",
    modalResponsibilitiesLabel: "Responsibilities",
    modalProjectFallback: "Project",
    modalYearFallback: "—",
    backToGallery: "Back",
    modalShare: "Share",
    modalShareAriaLabel: "Share a link to this project",
    modalShareCopied: "Link copied",
    modalFavoriteAriaLabel: "Favorite",
    artStationAlbumAriaLabel: "ArtStation album (opens in new tab)",
    modalGumroadEffectsNote:
      "You can explore more effects on my Gumroad page",
    close: "Close",
    imageErrorAlt: "Error loading image",
  },
  about: {
    lead:
      "Hi, I'm Yesim Ceren. I'm a Cologne-based real-time FX artist who uses 2D/3D visual assets to create visual FX, generative systems, and real-time interactive experiences.",
    p2:
      "I received my M.A. in 3D Animation for Film & Games from TH Köln in 2025, and my B.A. in Graphic Design from Bilkent University in 2019.",
    p3:
      "My journey started in graphic design, where visuals were meant to stay still. That didn't last very long. I continued my career as a 3D environment artist and character artist for long years.",
    p4:
      "Today, I'm more interested in motion, reaction, and participation. That curiosity made me a creative technologist, VFX magician, and digital explorer where I found my authentic real self ✨",
    p5: "",
    proficienciesTitle: "Proficiencies:",
    proficiencies: ABOUT_PROFICIENCIES,
    skillsTitle: "Skills:",
    skills: ABOUT_SKILLS,
  },
  contact: {
    headline:
      "Did you hear my heartbeat while viewing my artworks?\n\nGot a project in mind? Let's talk. Reach me out via social media or email!",
    description: "",
    emailCta: "Email Me",
    emailInlineOr: "or",
    copyEmail: "Copy Email",
    emailCopiedFeedback: "Copied!",
    artStationProfileAriaLabel: "ArtStation profile (opens in new tab)",
    behanceProfileAriaLabel: "Behance profile (opens in new tab)",
    instagramProfileAriaLabel: "Instagram profile (opens in new tab)",
    gumroadProfileAriaLabel: "Gumroad shop (opens in new tab)",
    rolesLine: "",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    placeholderName: "Your name",
    placeholderEmail: "you@example.com",
    placeholderMessage: "Tell me about your project or role…",
    send: "Send message",
    formSubject: "Portfolio contact",
    noFormNote: "",
  },
  portfolio: {
    projects: portfolioEn,
  },
};

const de: TranslationMessages = {
  layout: {
    documentTitle: "cerryhub Portfolio",
    brandName: "cerryhub",
    cameraControl: "camera control",
    cameraControlOn: "camera control on",
    handGestureAwaitPalm: "🎉 Hands Mode aktiviert! 🎉",
    handGestureArmedHint:
      "🖐️ hoch: Reset · 🖐️ ↔️↕️: steuern (Mitte=Stopp) · ☝️: zeigen · 👌: Planet wählen · ☝️ Menü halten: Seite · Detail 🖐️ ↕️: scrollen · ✊: schließen",
    handGestureRulesBookAria: "Handgesten-Regeln anzeigen",
    handGestureRulesDialogAria: "Handgesten-Regeln",
    handGestureRulesBookTitle: "REGELBUCH",
    handGestureRules: [
      { emojis: ["✋", "↔️"], label: "STEUERN" },
      { emojis: ["☝️"], label: "AUSWÄHLEN" },
      { emojis: ["👌"], label: "KLICKEN (DAUMEN + ZEIGEFINGER)" },
      { emojis: ["✊"], label: "SCHLIESSEN" },
      { emojis: [], imageKey: "escKey", label: "BEENDEN" },
    ],
    handGestureRulesStart: "Start",
    handModeFree: "warten",
    handModePointer: "zeiger",
    handModeRotate: "drehen",
    handModeDetail: "projekt",
    gestureControlOff: "Gestensteuerung ausschalten",
    copyright: "© 2026 Yesim Ceren. Alle Rechte vorbehalten.",
  },
  aria: {
    primaryNavigation: "Hauptnavigation",
    workCategoriesNavigation: "Werkkategorien",
    languageSwitcher: "Sprache",
  },
  nav: {
    gallery: "RAUM",
    about: "ÜBER MICH",
    contact: "VERNETZEN",
  },
  sidebar: {
    portfolio: "PORTFOLIO",
    taglineWorks:
      "Ein kreativer Spielraum für neue Tools, KI-gestützte Workflows und präzisen visuellen Craft.",
    taglineOther:
      "Multidisziplinäres Design und Creative Technology.",
  },
  categories: {
    all: "Alle",
    "ANIMATION PROJECT": "Animationsprojekt",
    "GAME DESIGN": "SPIELDESIGN",
    Motion: "BEWEGTBILD",
    "REAL-TIME INTERACTION DESIGN": "REALTIME-INTERAKTIONSDESIGN",
    "GENERATIVE MOTION TRACKING": "GENERATIVES MOTION TRACKING",
    "3D Archive": "3D-Archiv",
    "2D Archive": "2D-Archiv",
    "3D PARTICLE SIMULATION": "3D-PARTIKEL-SIMULATION",
  },
  gallery: {
    exploreHint: "Scrollen, ziehen… deine Kontrolle, einfach volle!",
    switchToCamera: "✋ HANDS MODE STARTEN 🤚",
    switchToCameraOff: "HANDS MODE AUS",
    modalYear: "Jahr",
    modalRoleLabel: "Rolle",
    modalSoundLabel: "Klang",
    modalToolsLabel: "Tools",
    modalResponsibilitiesLabel: "Aufgaben",
    modalProjectFallback: "Projekt",
    modalYearFallback: "—",
    backToGallery: "Zurück",
    modalShare: "Teilen",
    modalShareAriaLabel: "Link zu diesem Projekt teilen",
    modalShareCopied: "Link kopiert",
    modalFavoriteAriaLabel: "Favorit",
    artStationAlbumAriaLabel: "ArtStation-Album (öffnet in neuem Tab)",
    modalGumroadEffectsNote:
      "Weitere Effekte findest du auf meiner Gumroad-Seite",
    close: "Schließen",
    imageErrorAlt: "Bild konnte nicht geladen werden",
  },
  about: {
    lead:
      "Hallo, ich bin Yesim Ceren. Ich bin eine in Köln ansässige Real-Time-FX-Künstlerin, die mit 2D/3D-Visual-Assets arbeitet, um Visual FX, generative Systeme und interaktive Echtzeit-Erlebnisse zu schaffen.",
    p2:
      "Meinen M.A. in 3D Animation for Film & Games habe ich 2025 an der TH Köln erhalten, meinen B.A. in Grafikdesign 2019 an der Bilkent University.",
    p3:
      "Meine Reise begann im Grafikdesign, wo Visuals dazu gedacht waren, still zu bleiben. Das hielt nicht lange an. Ich setzte meine Karriere über viele Jahre als 3D-Environment-Artist und Charakterkünstlerin fort.",
    p4:
      "Heute interessiere ich mich mehr für Bewegung, Reaktion und Teilhabe. Diese Neugier machte mich zu einer Creative Technologistin, VFX-Magierin und digitalen Entdeckerin, in der ich mein authentisches wahres Selbst gefunden habe ✨",
    p5: "",
    proficienciesTitle: "Softwarekenntnisse:",
    proficiencies: ABOUT_PROFICIENCIES,
    skillsTitle: "Fachkompetenzen:",
    skills: ABOUT_SKILLS,
  },
  contact: {
    headline:
      "Haben Sie meinen Herzschlag gehört, während Sie meine Arbeiten angesehen haben?\n\nHaben Sie ein Projekt im Sinn? Lassen Sie uns reden. Schreiben Sie mir über Social Media oder E-Mail!",
    description: "",
    emailCta: "E-Mail schreiben",
    emailInlineOr: "oder",
    copyEmail: "E-Mail kopieren",
    emailCopiedFeedback: "Kopiert!",
    artStationProfileAriaLabel: "ArtStation-Profil (öffnet in neuem Tab)",
    behanceProfileAriaLabel: "Behance-Profil (öffnet in neuem Tab)",
    instagramProfileAriaLabel: "Instagram-Profil (öffnet in neuem Tab)",
    gumroadProfileAriaLabel: "Gumroad-Shop (öffnet in neuem Tab)",
    rolesLine: "",
    nameLabel: "Name",
    emailLabel: "E-Mail",
    messageLabel: "Nachricht",
    placeholderName: "Ihr Name",
    placeholderEmail: "sie@beispiel.de",
    placeholderMessage: "Erzählen Sie von Ihrem Projekt oder der Rolle…",
    send: "Nachricht senden",
    formSubject: "Portfolio Kontakt",
    noFormNote: "",
  },
  portfolio: {
    projects: portfolioDe,
  },
};

const tr: TranslationMessages = {
  layout: {
    documentTitle: "cerryhub Portfolio",
    brandName: "cerryhub",
    cameraControl: "camera control",
    cameraControlOn: "camera control on",
    handGestureAwaitPalm: "🎉 Hands Mode Aktif! 🎉",
    handGestureArmedHint:
      "🖐️ yukarı: sıfırla · 🖐️ ↔️↕️: yönlendir (orta=dur) · ☝️: işaret · 👌: gezegen seç · ☝️ menüde bekle: sayfa · detay 🖐️ ↕️: kaydır · ✊: kapat",
    handGestureRulesBookAria: "El jesti kurallarını göster",
    handGestureRulesDialogAria: "El jesti kuralları",
    handGestureRulesBookTitle: "KURAL KİTABI",
    handGestureRules: [
      { emojis: ["✋", "↔️"], label: "GEZİN" },
      { emojis: ["☝️"], label: "SEÇ" },
      { emojis: ["👌"], label: "TIKLA (BAŞPARMAK + İŞARET)" },
      { emojis: ["✊"], label: "KAPAT" },
      { emojis: [], imageKey: "escKey", label: "ÇIK" },
    ],
    handGestureRulesStart: "Başla",
    handModeFree: "bekleme",
    handModePointer: "imleç",
    handModeRotate: "döndür",
    handModeDetail: "proje",
    gestureControlOff: "Jest kontrolünü kapat",
    copyright: "© 2026 Yeşim Ceren. Tüm hakları saklıdır.",
  },
  aria: {
    primaryNavigation: "Birincil gezinme",
    workCategoriesNavigation: "Çalışma kategorileri",
    languageSwitcher: "Dil",
  },
  nav: {
    gallery: "ALAN",
    about: "HAKKIMDA",
    contact: "İLETİŞİM",
  },
  sidebar: {
    portfolio: "PORTFOLYO",
    taglineWorks:
      "Yeni araçlar, yapay zekâ destekli iş akışları ve rafine görsel ustalık için yaratıcı bir oyun alanı.",
    taglineOther:
      "Disiplinlerarası tasarım ve yaratıcı teknoloji.",
  },
  categories: {
    all: "Tümü",
    "ANIMATION PROJECT": "Animasyon Projesi",
    "GAME DESIGN": "Oyun Tasarımı",
    Motion: "Hareket",
    "REAL-TIME INTERACTION DESIGN": "Gerçek zamanlı etkileşim tasarımı",
    "GENERATIVE MOTION TRACKING": "Üretken hareket izleme",
    "3D Archive": "3D arşiv",
    "2D Archive": "2D arşiv",
    "3D PARTICLE SIMULATION": "3B parçacık simülasyonu",
  },
  gallery: {
    exploreHint: "Kaydır, sürükle.. kontrol sende!",
    switchToCamera: "✋ HANDS MODE'A GİR 🤚",
    switchToCameraOff: "HANDS MODE KAPAT",
    modalYear: "Yıl",
    modalRoleLabel: "Rol",
    modalSoundLabel: "Ses",
    modalToolsLabel: "Araçlar",
    modalResponsibilitiesLabel: "Sorumluluklar",
    modalProjectFallback: "Proje",
    modalYearFallback: "—",
    backToGallery: "Geri",
    modalShare: "Paylaş",
    modalShareAriaLabel: "Bu projeye giden bağlantıyı paylaş",
    modalShareCopied: "Bağlantı kopyalandı",
    modalFavoriteAriaLabel: "Favori",
    artStationAlbumAriaLabel: "ArtStation albümü (yeni sekmede açılır)",
    modalGumroadEffectsNote:
      "Daha fazla efekti Gumroad sayfamda keşfedebilirsin",
    close: "Kapat",
    imageErrorAlt: "Görüntü yüklenemedi",
  },
  about: {
    lead:
      "Hi, ben Yesim Ceren, 3D, motion ve interaktif tasarım alanlarında çalışan multidisipliner bir tasarımcıyım. Meraklıyım, öğrenmeyi severim ve yaptığım işleri olduğu gibi bırakmak yerine sürekli geliştirmeye ve iyileştirmeye çalışırım.",
    p2:
      "Yolculuğum grafik tasarımla başladı; tasarımlarımın aslında statik kalması gerekliydi. Ama bu uzun sürmedi. Kısa sürede tasarımlarım hareket etmeye, tepki vermeye ve etkileşime davet etmeye başladı. Bu nedenle kariyerim beni oyun geliştirme, animasyon, immersive medya ve interaktif deneyimlere yönlendirdi. Bu alanlarda ritim, hareket ve etkileşimin insanların dijital dünyaları algılama biçimini nasıl şekillendirdiğini keşfettim.",
    p3:
      "Bugün özellikle creative technologies, audio-reactive görseller ve tasarım, motion ve code arasındaki sınırları bulanıklaştıran generatif sistemlerle ilgileniyorum. Deney yapmayı, yeni araçlar öğrenmeyi ve canlı hissettiren deneyimler üretmeyi seviyorum. Şu anda odak noktam audio-reactive görseller, generatif tasarım ve real-time görsel ortamlar.",
    p4: "",
    p5: "",
    proficienciesTitle: "Proficiencies:",
    proficiencies: ABOUT_PROFICIENCIES,
    skillsTitle: "Skills:",
    skills: ABOUT_SKILLS,
  },
  contact: {
    headline:
      "Çalışmalarımı incelerken kalp atışlarımı duydunuz mu?\n\nAklınızda bir proje mi var? Konuşalım. Sosyal medya veya e-posta ile ulaşabilirsiniz!",
    description: "",
    emailCta: "E-posta gönder",
    emailInlineOr: "veya",
    copyEmail: "E-postayı kopyala",
    emailCopiedFeedback: "Kopyalandı!",
    artStationProfileAriaLabel: "ArtStation profili (yeni sekmede açılır)",
    behanceProfileAriaLabel: "Behance profili (yeni sekmede açılır)",
    instagramProfileAriaLabel: "Instagram profili (yeni sekmede açılır)",
    gumroadProfileAriaLabel: "Gumroad mağazası (yeni sekmede açılır)",
    rolesLine: "",
    nameLabel: "Ad",
    emailLabel: "E-posta",
    messageLabel: "Mesaj",
    placeholderName: "Adınız",
    placeholderEmail: "ornek@e-posta.com",
    placeholderMessage: "Projeniz veya rol hakkında yazın…",
    send: "Mesaj gönder",
    formSubject: "Portfolyo iletişim",
    noFormNote: "",
  },
  portfolio: {
    projects: portfolioTr,
  },
};

export const translations: Record<Locale, TranslationMessages> = {
  en,
  de,
  tr,
};

/** Safe lookup for bootstrap / runtime; invalid or missing locale → English. */
export function resolveMessagesForLocale(
  locale: string | undefined | null,
): TranslationMessages {
  const loc = isLocale(locale) ? locale : defaultLocale;
  const msgs = translations[loc] ?? translations[defaultLocale];
  return msgs;
}

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "de" || value === "tr";
}

/** Resolve canonical English category from data to localized label */
export function localizedCategory(
  messages: TranslationMessages,
  canonical: string,
): string {
  const v = messages.categories?.[canonical as GalleryCategory];
  return v !== undefined ? v : canonical;
}

/**
 * Resolves portfolio copy for the current locale.
 * Lookup is a plain object get: `messages.portfolio.projects[projectKey]` — must match
 * `projectKeyFromManifestEntry` / `gallery-manifest.json` keys (see `galleryProjectKey.ts`).
 */
/** Strip EN draft marker (` … --` at end of title) so modals never show the raw suffix. */
function stripPortfolioTitleDraftSuffix(title: string): string {
  return title.replace(/\s*--\s*$/, "").trim();
}

export function portfolioProjectCopy(
  messages: TranslationMessages,
  projectKey: string,
): PortfolioProjectCopy {
  const slug = slugFromProjectKey(projectKey);
  const yearDash = messages.gallery?.modalYearFallback ?? "—";

  const p = messages.portfolio?.projects?.[projectKey];
  if (p) {
    const rawTitle = p.title?.trim() ?? "";
    const title = stripPortfolioTitleDraftSuffix(rawTitle);
    const year = String(p.year ?? "").trim();
    const titleOut = title || slug;
    const yearOut = year || yearDash;
    if (import.meta.env?.DEV) {
      if (!title && !rawTitle) {
        console.warn(
          `[portfolio] Empty title — using slug fallback | projectKey=${JSON.stringify(projectKey)} | slug=${JSON.stringify(slug)}`,
        );
      }
      if (!year) {
        console.warn(
          `[portfolio] Empty year — using "—" | projectKey=${JSON.stringify(projectKey)}`,
        );
      }
    }
    return {
      title: titleOut,
      ...(p.subtitle?.trim() ? { subtitle: p.subtitle.trim() } : {}),
      description: p.description ?? "",
      year: yearOut,
      tools: (p.tools ?? "").trim(),
    };
  }
  if (import.meta.env?.DEV) {
    const available = Object.keys(messages.portfolio?.projects ?? {});
    console.error(
      `[portfolio] PROJECT KEY MISMATCH: expected=${JSON.stringify(projectKey)} (portfolio.projects lookup) | actual=missing — no entry for this key.`,
    );
    console.error(
      "[portfolio] translation keys (sample):",
      available.slice(0, 8),
      "| total:",
      available.length,
    );
    for (const candidate of available) {
      if (candidate.length !== projectKey.length) continue;
      if (candidate === projectKey) continue;
      const diff: number[] = [];
      for (let i = 0; i < projectKey.length; i++) {
        if (candidate.charCodeAt(i) !== projectKey.charCodeAt(i)) {
          diff.push(i);
        }
      }
      if (diff.length <= 4 && diff.length > 0) {
        console.error("[portfolio] Similar key (char diff at indices):", {
          candidate,
          projectKey,
          indices: diff,
        });
      }
    }
  }
  return {
    title: slug,
    description: "",
    year: yearDash,
    tools: "",
  };
}

/** Explicit locale + key lookup (same data as `portfolioProjectCopy(translations[locale], projectKey)`). */
export function getPortfolioProjectCopy(
  locale: Locale,
  projectKey: string,
): PortfolioProjectCopy {
  return portfolioProjectCopy(resolveMessagesForLocale(locale), projectKey);
}

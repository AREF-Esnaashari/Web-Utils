import {
    UI_PACKS,
    catalogEn,
    categoryDescEn,
    homeEn,
    settingsExtraEn,
    statusEn,
} from "@/lib/i18n-ui";
import { localizedToolName } from "@/lib/i18n-tools";

export { localizedToolName } from "@/lib/i18n-tools";

export const LOCALES = [
    { id: "en", label: "English" },
    { id: "es", label: "Español" },
    { id: "pt", label: "Português" },
    { id: "de", label: "Deutsch" },
    { id: "fr", label: "Français" },
    { id: "it", label: "Italiano" },
    { id: "nl", label: "Nederlands" },
    { id: "pl", label: "Polski" },
    { id: "cs", label: "Čeština" },
    { id: "sv", label: "Svenska" },
    { id: "tr", label: "Türkçe" },
    { id: "ru", label: "Русский" },
    { id: "uk", label: "Українська" },
    { id: "hi", label: "हिन्दी" },
    { id: "bn", label: "বাংলা" },
    { id: "ta", label: "தமிழ்" },
    { id: "te", label: "తెలుగు" },
    { id: "mr", label: "मराठी" },
    { id: "gu", label: "ગુજરાતી" },
    { id: "kn", label: "ಕನ್ನಡ" },
    { id: "ml", label: "മലയാളം" },
    { id: "pa", label: "ਪੰਜਾਬੀ" },
    { id: "ar", label: "العربية" },
    { id: "ur", label: "اردو" },
    { id: "fa", label: "فارسی" },
    { id: "he", label: "עברית" },
    { id: "ja", label: "日本語" },
    { id: "zh", label: "中文" },
    { id: "ko", label: "한국어" },
    { id: "vi", label: "Tiếng Việt" },
    { id: "th", label: "ไทย" },
    { id: "id", label: "Bahasa Indonesia" },
    { id: "da", label: "Dansk" },
    { id: "no", label: "Norsk" },
    { id: "fi", label: "Suomi" },
    { id: "ro", label: "Română" },
    { id: "hu", label: "Magyar" },
    { id: "el", label: "Ελληνικά" },
    { id: "ms", label: "Bahasa Melayu" },
    { id: "tl", label: "Filipino" },
    { id: "sw", label: "Kiswahili" },
    { id: "ne", label: "नेपाली" },
] as const;

export type Locale = (typeof LOCALES)[number]["id"];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "locale";

export function isLocale(value: string | null | undefined): value is Locale {
    return LOCALES.some((locale) => locale.id === value);
}

export function filterLocales(query: string) {
    const needle = query.trim().toLowerCase();
    if (!needle) return LOCALES;
    return LOCALES.filter(
        (locale) =>
            locale.id.toLowerCase().includes(needle) ||
            locale.label.toLowerCase().includes(needle),
    );
}

const RTL_LOCALES = new Set<Locale>(["ar", "ur", "fa", "he"]);

export function localeDir(id: Locale): "rtl" | "ltr" {
    return RTL_LOCALES.has(id) ? "rtl" : "ltr";
}

export function localeMeta(id: Locale) {
    return LOCALES.find((item) => item.id === id) ?? LOCALES[0];
}

const extraCategory = {
    pdf: "PDF & Documents",
    images: "Images",
    audio: "Audio & Video",
    developer: "Developer",
    data: "Data & Spreadsheets",
    text: "Text & Writing",
    design: "Design & Color",
    calc: "Calculators",
    security: "Security & Privacy",
    business: "Business & Finance",
    social: "Social & Marketing",
    files: "Files & Archives",
};

const extraNav = {
    github: "GitHub",
    star: "Star",
    discussions: "Discussions",
    contributors: "Contributors",
    favorite: "Favorite",
    unfavorite: "Remove favorite",
    favorites: "Favorites",
    languageSearch: "Search languages",
};

const en = {
    nav: {
        search: "Search tools...",
        toggleTheme: "Toggle theme",
        toggleSidebar: "Toggle sidebar",
        language: "Language",
        home: "Home",
        ...extraNav,
    },
    sidebar: {
        tools: "Tools",
        filter: "Filter tools...",
        noMatch: "No tools match “{query}”.",
        docs: "Documentation",
        settings: "Settings",
        close: "Close sidebar",
        open: "Open sidebar",
    },
    command: {
        title: "Search tools",
        description: "Jump to a Web Utils tool",
        empty: "No tools found.",
        pages: "Pages",
    },
    category: {
        core: "Core Workspace",
        formats: "Document Formats",
        time: "Time & Date",
        crypto: "Cryptography",
        media: "Media & Assets",
        utilities: "Utilities",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "FAQ",
        about: "About",
        contact: "Contact",
        privacy: "Privacy",
        terms: "Terms",
        cookies: "Cookie settings",
    },
    settings: {
        languageTitle: "Language",
        ...settingsExtraEn,
    },
    home: homeEn,
    status: statusEn,
    catalog: catalogEn,
    categoryDesc: categoryDescEn,
};

const es = {
    nav: {
        search: "Buscar herramientas...",
        toggleTheme: "Cambiar tema",
        toggleSidebar: "Mostrar u ocultar el menú",
        language: "Idioma",
        home: "Inicio",
        ...extraNav,
    },
    sidebar: {
        tools: "Herramientas",
        filter: "Filtrar herramientas...",
        noMatch: "Ninguna herramienta coincide con “{query}”.",
        docs: "Documentación",
        settings: "Ajustes",
        close: "Cerrar el menú",
        open: "Abrir el menú",
    },
    command: {
        title: "Buscar herramientas",
        description: "Ir a una herramienta de Web Utils",
        empty: "No se encontraron herramientas.",
        pages: "Páginas",
    },
    category: {
        core: "Espacio de trabajo",
        formats: "Formatos de documento",
        time: "Fecha y hora",
        crypto: "Criptografía",
        media: "Medios y recursos",
        utilities: "Utilidades",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "Preguntas",
        about: "Acerca de",
        contact: "Contacto",
        privacy: "Privacidad",
        terms: "Términos",
        cookies: "Ajustes de cookies",
    },
    settings: {
        languageTitle: "Idioma",
        languageDescription: "Elige el idioma de los menús, la barra lateral y la interfaz.",
    },
};

const hi = {
    nav: {
        search: "टूल्स खोजें...",
        toggleTheme: "थीम बदलें",
        toggleSidebar: "साइडबार खोलें या बंद करें",
        language: "भाषा",
        home: "होम",
        ...extraNav,
    },
    sidebar: {
        tools: "टूल्स",
        filter: "टूल्स फ़िल्टर करें...",
        noMatch: "“{query}” से कोई टूल नहीं मिला।",
        docs: "दस्तावेज़",
        settings: "सेटिंग्स",
        close: "साइडबार बंद करें",
        open: "साइडबार खोलें",
    },
    command: {
        title: "टूल्स खोजें",
        description: "Web Utils टूल पर जाएँ",
        empty: "कोई टूल नहीं मिला।",
        pages: "पेज",
    },
    category: {
        core: "मुख्य कार्यक्षेत्र",
        formats: "दस्तावेज़ फ़ॉर्मैट",
        time: "समय और तारीख",
        crypto: "क्रिप्टोग्राफ़ी",
        media: "मीडिया और फ़ाइलें",
        utilities: "उपयोगिताएँ",
        ...extraCategory,
    },
    footer: {
        docs: "डॉक्स",
        faq: "सवाल",
        about: "परिचय",
        contact: "संपर्क",
        privacy: "गोपनीयता",
        terms: "नियम",
        cookies: "कुकी सेटिंग्स",
    },
    settings: {
        languageTitle: "भाषा",
        languageDescription: "मेनू, साइडबार और इंटरफ़ेस की भाषा चुनें।",
    },
};

const de = {
    nav: {
        search: "Tools suchen...",
        toggleTheme: "Design umschalten",
        toggleSidebar: "Seitenleiste ein- oder ausblenden",
        language: "Sprache",
        home: "Startseite",
        ...extraNav,
    },
    sidebar: {
        tools: "Tools",
        filter: "Tools filtern...",
        noMatch: "Keine Tools passen zu „{query}“.",
        docs: "Dokumentation",
        settings: "Einstellungen",
        close: "Seitenleiste schließen",
        open: "Seitenleiste öffnen",
    },
    command: {
        title: "Tools suchen",
        description: "Zu einem Web-Utils-Tool springen",
        empty: "Keine Tools gefunden.",
        pages: "Seiten",
    },
    category: {
        core: "Hauptarbeitsbereich",
        formats: "Dokumentformate",
        time: "Zeit und Datum",
        crypto: "Kryptografie",
        media: "Medien und Dateien",
        utilities: "Dienstprogramme",
        ...extraCategory,
    },
    footer: {
        docs: "Doku",
        faq: "FAQ",
        about: "Über uns",
        contact: "Kontakt",
        privacy: "Datenschutz",
        terms: "Nutzungsbedingungen",
        cookies: "Cookie-Einstellungen",
    },
    settings: {
        languageTitle: "Sprache",
        languageDescription: "Sprache für Menüs, Seitenleiste und Oberfläche wählen.",
    },
};

const fr = {
    nav: {
        search: "Rechercher des outils...",
        toggleTheme: "Changer de thème",
        toggleSidebar: "Afficher ou masquer le menu",
        language: "Langue",
        home: "Accueil",
        ...extraNav,
    },
    sidebar: {
        tools: "Outils",
        filter: "Filtrer les outils...",
        noMatch: "Aucun outil ne correspond à « {query} ».",
        docs: "Documentation",
        settings: "Paramètres",
        close: "Fermer le menu",
        open: "Ouvrir le menu",
    },
    command: {
        title: "Rechercher des outils",
        description: "Aller vers un outil Web Utils",
        empty: "Aucun outil trouvé.",
        pages: "Pages",
    },
    category: {
        core: "Espace de travail",
        formats: "Formats de documents",
        time: "Date et heure",
        crypto: "Cryptographie",
        media: "Médias et fichiers",
        utilities: "Utilitaires",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "FAQ",
        about: "À propos",
        contact: "Contact",
        privacy: "Confidentialité",
        terms: "Conditions",
        cookies: "Paramètres des cookies",
    },
    settings: {
        languageTitle: "Langue",
        languageDescription: "Choisissez la langue des menus, de la barre latérale et de l’interface.",
    },
};

const ja = {
    nav: {
        search: "ツールを検索...",
        toggleTheme: "テーマを切り替え",
        toggleSidebar: "サイドバーを開閉",
        language: "言語",
        home: "ホーム",
        ...extraNav,
    },
    sidebar: {
        tools: "ツール",
        filter: "ツールを絞り込む...",
        noMatch: "「{query}」に一致するツールはありません。",
        docs: "ドキュメント",
        settings: "設定",
        close: "サイドバーを閉じる",
        open: "サイドバーを開く",
    },
    command: {
        title: "ツールを検索",
        description: "Web Utils のツールへ移動",
        empty: "ツールが見つかりません。",
        pages: "ページ",
    },
    category: {
        core: "メインワークスペース",
        formats: "ドキュメント形式",
        time: "日付と時刻",
        crypto: "暗号",
        media: "メディアとファイル",
        utilities: "ユーティリティ",
        ...extraCategory,
    },
    footer: {
        docs: "ドキュメント",
        faq: "FAQ",
        about: "概要",
        contact: "お問い合わせ",
        privacy: "プライバシー",
        terms: "利用規約",
        cookies: "Cookie 設定",
    },
    settings: {
        languageTitle: "言語",
        languageDescription: "メニュー、サイドバー、画面の言語を選びます。",
    },
};

const zh = {
    nav: {
        search: "搜索工具...",
        toggleTheme: "切换主题",
        toggleSidebar: "打开或关闭侧边栏",
        language: "语言",
        home: "首页",
        ...extraNav,
    },
    sidebar: {
        tools: "工具",
        filter: "筛选工具...",
        noMatch: "没有与“{query}”匹配的工具。",
        docs: "文档",
        settings: "设置",
        close: "关闭侧边栏",
        open: "打开侧边栏",
    },
    command: {
        title: "搜索工具",
        description: "跳转到 Web Utils 工具",
        empty: "未找到工具。",
        pages: "页面",
    },
    category: {
        core: "核心工作区",
        formats: "文档格式",
        time: "时间与日期",
        crypto: "加密",
        media: "媒体与资源",
        utilities: "实用工具",
        ...extraCategory,
    },
    footer: {
        docs: "文档",
        faq: "常见问题",
        about: "关于",
        contact: "联系",
        privacy: "隐私",
        terms: "条款",
        cookies: "Cookie 设置",
    },
    settings: {
        languageTitle: "语言",
        languageDescription: "选择菜单、侧边栏和界面的语言。",
    },
};

const ko = {
    nav: {
        search: "도구 검색...",
        toggleTheme: "테마 전환",
        toggleSidebar: "사이드바 열기 또는 닫기",
        language: "언어",
        home: "홈",
        ...extraNav,
    },
    sidebar: {
        tools: "도구",
        filter: "도구 필터...",
        noMatch: "“{query}”와 일치하는 도구가 없습니다.",
        docs: "문서",
        settings: "설정",
        close: "사이드바 닫기",
        open: "사이드바 열기",
    },
    command: {
        title: "도구 검색",
        description: "Web Utils 도구로 이동",
        empty: "도구를 찾을 수 없습니다.",
        pages: "페이지",
    },
    category: {
        core: "핵심 작업 공간",
        formats: "문서 형식",
        time: "날짜 및 시간",
        crypto: "암호화",
        media: "미디어 및 자산",
        utilities: "유틸리티",
        ...extraCategory,
    },
    footer: {
        docs: "문서",
        faq: "FAQ",
        about: "소개",
        contact: "문의",
        privacy: "개인정보",
        terms: "약관",
        cookies: "쿠키 설정",
    },
    settings: {
        languageTitle: "언어",
        languageDescription: "메뉴, 사이드바, 화면 언어를 선택하세요.",
    },
};

const ar = {
    nav: {
        search: "ابحث عن الأدوات...",
        toggleTheme: "تبديل المظهر",
        toggleSidebar: "إظهار أو إخفاء الشريط الجانبي",
        language: "اللغة",
        home: "الرئيسية",
        ...extraNav,
    },
    sidebar: {
        tools: "الأدوات",
        filter: "تصفية الأدوات...",
        noMatch: "لا توجد أدوات تطابق “{query}”.",
        docs: "التوثيق",
        settings: "الإعدادات",
        close: "إغلاق الشريط الجانبي",
        open: "فتح الشريط الجانبي",
    },
    command: {
        title: "ابحث عن الأدوات",
        description: "الانتقال إلى أداة في Web Utils",
        empty: "لم يتم العثور على أدوات.",
        pages: "الصفحات",
    },
    category: {
        core: "مساحة العمل",
        formats: "تنسيقات المستندات",
        time: "الوقت والتاريخ",
        crypto: "التشفير",
        media: "الوسائط والملفات",
        utilities: "أدوات مساعدة",
        ...extraCategory,
    },
    footer: {
        docs: "المستندات",
        faq: "أسئلة",
        about: "حول",
        contact: "تواصل",
        privacy: "الخصوصية",
        terms: "الشروط",
        cookies: "إعدادات ملفات تعريف الارتباط",
    },
    settings: {
        languageTitle: "اللغة",
        languageDescription: "اختر لغة القوائم والشريط الجانبي والواجهة.",
    },
};

const pt = {
    nav: {
        search: "Pesquisar ferramentas...",
        toggleTheme: "Alternar tema",
        toggleSidebar: "Mostrar ou ocultar o menu",
        language: "Idioma",
        home: "Início",
        ...extraNav,
    },
    sidebar: {
        tools: "Ferramentas",
        filter: "Filtrar ferramentas...",
        noMatch: "Nenhuma ferramenta corresponde a “{query}”.",
        docs: "Documentação",
        settings: "Definições",
        close: "Fechar barra lateral",
        open: "Abrir barra lateral",
    },
    command: {
        title: "Pesquisar ferramentas",
        description: "Ir para uma ferramenta do Web Utils",
        empty: "Nenhuma ferramenta encontrada.",
        pages: "Páginas",
    },
    category: {
        core: "Área de trabalho",
        formats: "Formatos de documento",
        time: "Data e hora",
        crypto: "Criptografia",
        media: "Média e ficheiros",
        utilities: "Utilitários",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "FAQ",
        about: "Sobre",
        contact: "Contacto",
        privacy: "Privacidade",
        terms: "Termos",
        cookies: "Definições de cookies",
    },
    settings: {
        languageTitle: "Idioma",
        languageDescription: "Escolha o idioma dos menus, da barra lateral e da interface.",
    },
};

const it = {
    nav: {
        search: "Cerca strumenti...",
        toggleTheme: "Cambia tema",
        toggleSidebar: "Mostra o nascondi il menu",
        language: "Lingua",
        home: "Home",
        ...extraNav,
    },
    sidebar: {
        tools: "Strumenti",
        filter: "Filtra strumenti...",
        noMatch: "Nessuno strumento corrisponde a “{query}”.",
        docs: "Documentazione",
        settings: "Impostazioni",
        close: "Chiudi la barra laterale",
        open: "Apri la barra laterale",
    },
    command: {
        title: "Cerca strumenti",
        description: "Vai a uno strumento di Web Utils",
        empty: "Nessuno strumento trovato.",
        pages: "Pagine",
    },
    category: {
        core: "Area di lavoro",
        formats: "Formati di documento",
        time: "Data e ora",
        crypto: "Crittografia",
        media: "Media e file",
        utilities: "Utilità",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "FAQ",
        about: "Info",
        contact: "Contatti",
        privacy: "Privacy",
        terms: "Termini",
        cookies: "Impostazioni cookie",
    },
    settings: {
        languageTitle: "Lingua",
        languageDescription: "Scegli la lingua di menu, barra laterale e interfaccia.",
    },
};

const nl = {
    nav: {
        search: "Hulpmiddelen zoeken...",
        toggleTheme: "Thema wisselen",
        toggleSidebar: "Zijbalk tonen of verbergen",
        language: "Taal",
        home: "Home",
        ...extraNav,
    },
    sidebar: {
        tools: "Hulpmiddelen",
        filter: "Hulpmiddelen filteren...",
        noMatch: "Geen hulpmiddelen komen overeen met “{query}”.",
        docs: "Documentatie",
        settings: "Instellingen",
        close: "Zijbalk sluiten",
        open: "Zijbalk openen",
    },
    command: {
        title: "Hulpmiddelen zoeken",
        description: "Ga naar een Web Utils-hulpmiddel",
        empty: "Geen hulpmiddelen gevonden.",
        pages: "Pagina's",
    },
    category: {
        core: "Werkruimte",
        formats: "Documentformaten",
        time: "Datum en tijd",
        crypto: "Cryptografie",
        media: "Media en bestanden",
        utilities: "Hulpmiddelen",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "FAQ",
        about: "Over",
        contact: "Contact",
        privacy: "Privacy",
        terms: "Voorwaarden",
        cookies: "Cookie-instellingen",
    },
    settings: {
        languageTitle: "Taal",
        languageDescription: "Kies de taal voor menu's, zijbalk en interface.",
    },
};

const pl = {
    nav: {
        search: "Szukaj narzędzi...",
        toggleTheme: "Przełącz motyw",
        toggleSidebar: "Pokaż lub ukryj menu",
        language: "Język",
        home: "Strona główna",
        ...extraNav,
    },
    sidebar: {
        tools: "Narzędzia",
        filter: "Filtruj narzędzia...",
        noMatch: "Brak narzędzi pasujących do „{query}”.",
        docs: "Dokumentacja",
        settings: "Ustawienia",
        close: "Zamknij pasek boczny",
        open: "Otwórz pasek boczny",
    },
    command: {
        title: "Szukaj narzędzi",
        description: "Przejdź do narzędzia Web Utils",
        empty: "Nie znaleziono narzędzi.",
        pages: "Strony",
    },
    category: {
        core: "Obszar roboczy",
        formats: "Formaty dokumentów",
        time: "Data i godzina",
        crypto: "Kryptografia",
        media: "Media i pliki",
        utilities: "Narzędzia",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "FAQ",
        about: "O nas",
        contact: "Kontakt",
        privacy: "Prywatność",
        terms: "Regulamin",
        cookies: "Ustawienia plików cookie",
    },
    settings: {
        languageTitle: "Język",
        languageDescription: "Wybierz język menu, paska bocznego i interfejsu.",
    },
};

const cs = {
    nav: {
        search: "Hledat nástroje...",
        toggleTheme: "Přepnout motiv",
        toggleSidebar: "Zobrazit nebo skrýt nabídku",
        language: "Jazyk",
        home: "Domů",
        ...extraNav,
    },
    sidebar: {
        tools: "Nástroje",
        filter: "Filtrovat nástroje...",
        noMatch: "Žádné nástroje neodpovídají „{query}“.",
        docs: "Dokumentace",
        settings: "Nastavení",
        close: "Zavřít postranní panel",
        open: "Otevřít postranní panel",
    },
    command: {
        title: "Hledat nástroje",
        description: "Přejít na nástroj Web Utils",
        empty: "Nebyly nalezeny žádné nástroje.",
        pages: "Stránky",
    },
    category: {
        core: "Pracovní plocha",
        formats: "Formáty dokumentů",
        time: "Datum a čas",
        crypto: "Kryptografie",
        media: "Média a soubory",
        utilities: "Nástroje",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "FAQ",
        about: "O nás",
        contact: "Kontakt",
        privacy: "Soukromí",
        terms: "Podmínky",
        cookies: "Nastavení cookies",
    },
    settings: {
        languageTitle: "Jazyk",
        languageDescription: "Vyberte jazyk nabídek, postranního panelu a rozhraní.",
    },
};

const sv = {
    nav: {
        search: "Sök verktyg...",
        toggleTheme: "Växla tema",
        toggleSidebar: "Visa eller dölj menyn",
        language: "Språk",
        home: "Hem",
        ...extraNav,
    },
    sidebar: {
        tools: "Verktyg",
        filter: "Filtrera verktyg...",
        noMatch: "Inga verktyg matchar “{query}”.",
        docs: "Dokumentation",
        settings: "Inställningar",
        close: "Stäng sidofältet",
        open: "Öppna sidofältet",
    },
    command: {
        title: "Sök verktyg",
        description: "Gå till ett Web Utils-verktyg",
        empty: "Inga verktyg hittades.",
        pages: "Sidor",
    },
    category: {
        core: "Arbetsyta",
        formats: "Dokumentformat",
        time: "Datum och tid",
        crypto: "Kryptografi",
        media: "Media och filer",
        utilities: "Verktyg",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "FAQ",
        about: "Om",
        contact: "Kontakt",
        privacy: "Integritet",
        terms: "Villkor",
        cookies: "Cookieinställningar",
    },
    settings: {
        languageTitle: "Språk",
        languageDescription: "Välj språk för menyer, sidofält och gränssnitt.",
    },
};

const tr = {
    nav: {
        search: "Araç ara...",
        toggleTheme: "Temayı değiştir",
        toggleSidebar: "Kenar çubuğunu aç veya kapat",
        language: "Dil",
        home: "Ana sayfa",
        ...extraNav,
    },
    sidebar: {
        tools: "Araçlar",
        filter: "Araçları süz...",
        noMatch: "“{query}” ile eşleşen araç yok.",
        docs: "Belgeler",
        settings: "Ayarlar",
        close: "Kenar çubuğunu kapat",
        open: "Kenar çubuğunu aç",
    },
    command: {
        title: "Araç ara",
        description: "Bir Web Utils aracına git",
        empty: "Araç bulunamadı.",
        pages: "Sayfalar",
    },
    category: {
        core: "Çalışma alanı",
        formats: "Belge biçimleri",
        time: "Tarih ve saat",
        crypto: "Kriptografi",
        media: "Medya ve dosyalar",
        utilities: "Yardımcı araçlar",
        ...extraCategory,
    },
    footer: {
        docs: "Belgeler",
        faq: "SSS",
        about: "Hakkında",
        contact: "İletişim",
        privacy: "Gizlilik",
        terms: "Şartlar",
        cookies: "Çerez ayarları",
    },
    settings: {
        languageTitle: "Dil",
        languageDescription: "Menüler, kenar çubuğu ve arayüz dilini seçin.",
    },
};

const ru = {
    nav: {
        search: "Поиск инструментов...",
        toggleTheme: "Сменить тему",
        toggleSidebar: "Показать или скрыть меню",
        language: "Язык",
        home: "Главная",
        ...extraNav,
    },
    sidebar: {
        tools: "Инструменты",
        filter: "Фильтр инструментов...",
        noMatch: "Нет инструментов по запросу «{query}».",
        docs: "Документация",
        settings: "Настройки",
        close: "Закрыть боковую панель",
        open: "Открыть боковую панель",
    },
    command: {
        title: "Поиск инструментов",
        description: "Перейти к инструменту Web Utils",
        empty: "Инструменты не найдены.",
        pages: "Страницы",
    },
    category: {
        core: "Рабочая область",
        formats: "Форматы документов",
        time: "Дата и время",
        crypto: "Криптография",
        media: "Медиа и файлы",
        utilities: "Утилиты",
        ...extraCategory,
    },
    footer: {
        docs: "Документы",
        faq: "FAQ",
        about: "О проекте",
        contact: "Контакты",
        privacy: "Конфиденциальность",
        terms: "Условия",
        cookies: "Настройки cookie",
    },
    settings: {
        languageTitle: "Язык",
        languageDescription: "Выберите язык меню, боковой панели и интерфейса.",
    },
};

const uk = {
    nav: {
        search: "Пошук інструментів...",
        toggleTheme: "Змінити тему",
        toggleSidebar: "Показати або сховати меню",
        language: "Мова",
        home: "Головна",
        ...extraNav,
    },
    sidebar: {
        tools: "Інструменти",
        filter: "Фільтр інструментів...",
        noMatch: "Немає інструментів за запитом «{query}».",
        docs: "Документація",
        settings: "Налаштування",
        close: "Закрити бічну панель",
        open: "Відкрити бічну панель",
    },
    command: {
        title: "Пошук інструментів",
        description: "Перейти до інструмента Web Utils",
        empty: "Інструменти не знайдено.",
        pages: "Сторінки",
    },
    category: {
        core: "Робоча область",
        formats: "Формати документів",
        time: "Дата і час",
        crypto: "Криптографія",
        media: "Медіа та файли",
        utilities: "Утиліти",
        ...extraCategory,
    },
    footer: {
        docs: "Документи",
        faq: "FAQ",
        about: "Про проєкт",
        contact: "Контакти",
        privacy: "Приватність",
        terms: "Умови",
        cookies: "Налаштування cookie",
    },
    settings: {
        languageTitle: "Мова",
        languageDescription: "Оберіть мову меню, бічної панелі та інтерфейсу.",
    },
};

const bn = {
    nav: {
        search: "টুল খুঁজুন...",
        toggleTheme: "থিম বদলান",
        toggleSidebar: "সাইডবার খুলুন বা বন্ধ করুন",
        language: "ভাষা",
        home: "হোম",
        ...extraNav,
    },
    sidebar: {
        tools: "টুল",
        filter: "টুল ফিল্টার...",
        noMatch: "“{query}” এর সাথে মিলে এমন টুল নেই।",
        docs: "ডকুমেন্টেশন",
        settings: "সেটিংস",
        close: "সাইডবার বন্ধ করুন",
        open: "সাইডবার খুলুন",
    },
    command: {
        title: "টুল খুঁজুন",
        description: "Web Utils টুলে যান",
        empty: "কোনো টুল পাওয়া যায়নি।",
        pages: "পৃষ্ঠা",
    },
    category: {
        core: "কর্মক্ষেত্র",
        formats: "ডকুমেন্ট ফরম্যাট",
        time: "তারিখ ও সময়",
        crypto: "ক্রিপ্টোগ্রাফি",
        media: "মিডিয়া ও ফাইল",
        utilities: "ইউটিলিটি",
        ...extraCategory,
    },
    footer: {
        docs: "ডক্স",
        faq: "FAQ",
        about: "সম্পর্কে",
        contact: "যোগাযোগ",
        privacy: "গোপনীয়তা",
        terms: "শর্তাবলি",
        cookies: "কুকি সেটিংস",
    },
    settings: {
        languageTitle: "ভাষা",
        languageDescription: "মেনু, সাইডবার এবং ইন্টারফেসের ভাষা বেছে নিন।",
    },
};

const ur = {
    nav: {
        search: "اوزار تلاش کریں...",
        toggleTheme: "تھیم تبدیل کریں",
        toggleSidebar: "سائیڈ بار دکھائیں یا چھپائیں",
        language: "زبان",
        home: "ہوم",
        ...extraNav,
    },
    sidebar: {
        tools: "اوزار",
        filter: "اوزار فلٹر کریں...",
        noMatch: "“{query}” سے کوئی اوزار نہیں ملتا۔",
        docs: "دستاویزات",
        settings: "ترتیبات",
        close: "سائیڈ بار بند کریں",
        open: "سائیڈ بار کھولیں",
    },
    command: {
        title: "اوزار تلاش کریں",
        description: "Web Utils کے اوزار پر جائیں",
        empty: "کوئی اوزار نہیں ملا۔",
        pages: "صفحات",
    },
    category: {
        core: "ورک اسپیس",
        formats: "دستاویز فارمیٹس",
        time: "تاریخ اور وقت",
        crypto: "کرپٹوگرافی",
        media: "میڈیا اور فائلیں",
        utilities: "یوٹیلیٹیز",
        ...extraCategory,
    },
    footer: {
        docs: "دستاویزات",
        faq: "سوالات",
        about: "تعارف",
        contact: "رابطہ",
        privacy: "رازداری",
        terms: "شرائط",
        cookies: "کوکی ترتیبات",
    },
    settings: {
        languageTitle: "زبان",
        languageDescription: "مینو، سائیڈ بار اور انٹرفیس کی زبان منتخب کریں۔",
    },
};

const fa = {
    nav: {
        search: "جستجوی ابزارها...",
        toggleTheme: "تغییر پوسته",
        toggleSidebar: "نمایش یا پنهان کردن نوار کناری",
        language: "زبان",
        home: "خانه",
        ...extraNav,
    },
    sidebar: {
        tools: "ابزارها",
        filter: "فیلتر ابزارها...",
        noMatch: "هیچ ابزاری با «{query}» مطابقت ندارد.",
        docs: "مستندات",
        settings: "تنظیمات",
        close: "بستن نوار کناری",
        open: "باز کردن نوار کناری",
    },
    command: {
        title: "جستجوی ابزارها",
        description: "رفتن به یک ابزار Web Utils",
        empty: "ابزاری پیدا نشد.",
        pages: "صفحات",
    },
    category: {
        core: "فضای کاری",
        formats: "قالب‌های سند",
        time: "تاریخ و زمان",
        crypto: "رمزنگاری",
        media: "رسانه و فایل",
        utilities: "ابزارهای کمکی",
        ...extraCategory,
    },
    footer: {
        docs: "مستندات",
        faq: "پرسش‌ها",
        about: "درباره",
        contact: "تماس",
        privacy: "حریم خصوصی",
        terms: "شرایط",
        cookies: "تنظیمات کوکی",
    },
    settings: {
        languageTitle: "زبان",
        languageDescription: "زبان منوها، نوار کناری و رابط را انتخاب کنید.",
    },
};

const he = {
    nav: {
        search: "חיפוש כלים...",
        toggleTheme: "החלפת ערכת נושא",
        toggleSidebar: "הצגה או הסתרה של התפריט",
        language: "שפה",
        home: "דף הבית",
        ...extraNav,
    },
    sidebar: {
        tools: "כלים",
        filter: "סינון כלים...",
        noMatch: "אין כלים שתואמים ל-“{query}”.",
        docs: "תיעוד",
        settings: "הגדרות",
        close: "סגירת סרגל הצד",
        open: "פתיחת סרגל הצד",
    },
    command: {
        title: "חיפוש כלים",
        description: "מעבר לכלי של Web Utils",
        empty: "לא נמצאו כלים.",
        pages: "עמודים",
    },
    category: {
        core: "סביבת עבודה",
        formats: "פורמטי מסמכים",
        time: "תאריך ושעה",
        crypto: "קריפטוגרפיה",
        media: "מדיה וקבצים",
        utilities: "כלי עזר",
        ...extraCategory,
    },
    footer: {
        docs: "מסמכים",
        faq: "שאלות",
        about: "אודות",
        contact: "יצירת קשר",
        privacy: "פרטיות",
        terms: "תנאים",
        cookies: "הגדרות עוגיות",
    },
    settings: {
        languageTitle: "שפה",
        languageDescription: "בחרו את שפת התפריטים, סרגל הצד והממשק.",
    },
};

const vi = {
    nav: {
        search: "Tìm công cụ...",
        toggleTheme: "Đổi giao diện",
        toggleSidebar: "Hiện hoặc ẩn thanh bên",
        language: "Ngôn ngữ",
        home: "Trang chủ",
        ...extraNav,
    },
    sidebar: {
        tools: "Công cụ",
        filter: "Lọc công cụ...",
        noMatch: "Không có công cụ nào khớp “{query}”.",
        docs: "Tài liệu",
        settings: "Cài đặt",
        close: "Đóng thanh bên",
        open: "Mở thanh bên",
    },
    command: {
        title: "Tìm công cụ",
        description: "Chuyển tới công cụ Web Utils",
        empty: "Không tìm thấy công cụ.",
        pages: "Trang",
    },
    category: {
        core: "Không gian làm việc",
        formats: "Định dạng tài liệu",
        time: "Ngày và giờ",
        crypto: "Mật mã",
        media: "Media và tệp",
        utilities: "Tiện ích",
        ...extraCategory,
    },
    footer: {
        docs: "Tài liệu",
        faq: "FAQ",
        about: "Giới thiệu",
        contact: "Liên hệ",
        privacy: "Quyền riêng tư",
        terms: "Điều khoản",
        cookies: "Cài đặt cookie",
    },
    settings: {
        languageTitle: "Ngôn ngữ",
        languageDescription: "Chọn ngôn ngữ cho menu, thanh bên và giao diện.",
    },
};

const th = {
    nav: {
        search: "ค้นหาเครื่องมือ...",
        toggleTheme: "สลับธีม",
        toggleSidebar: "แสดงหรือซ่อนแถบด้านข้าง",
        language: "ภาษา",
        home: "หน้าแรก",
        ...extraNav,
    },
    sidebar: {
        tools: "เครื่องมือ",
        filter: "กรองเครื่องมือ...",
        noMatch: "ไม่มีเครื่องมือที่ตรงกับ “{query}”",
        docs: "เอกสาร",
        settings: "การตั้งค่า",
        close: "ปิดแถบด้านข้าง",
        open: "เปิดแถบด้านข้าง",
    },
    command: {
        title: "ค้นหาเครื่องมือ",
        description: "ไปยังเครื่องมือของ Web Utils",
        empty: "ไม่พบเครื่องมือ",
        pages: "หน้า",
    },
    category: {
        core: "พื้นที่ทำงาน",
        formats: "รูปแบบเอกสาร",
        time: "วันที่และเวลา",
        crypto: "วิทยาการเข้ารหัส",
        media: "สื่อและไฟล์",
        utilities: "ยูทิลิตี้",
        ...extraCategory,
    },
    footer: {
        docs: "เอกสาร",
        faq: "คำถาม",
        about: "เกี่ยวกับ",
        contact: "ติดต่อ",
        privacy: "ความเป็นส่วนตัว",
        terms: "ข้อกำหนด",
        cookies: "การตั้งค่าคุกกี้",
    },
    settings: {
        languageTitle: "ภาษา",
        languageDescription: "เลือกภาษาของเมนู แถบด้านข้าง และอินเทอร์เฟซ",
    },
};

const id = {
    nav: {
        search: "Cari alat...",
        toggleTheme: "Ganti tema",
        toggleSidebar: "Tampilkan atau sembunyikan bilah sisi",
        language: "Bahasa",
        home: "Beranda",
        ...extraNav,
    },
    sidebar: {
        tools: "Alat",
        filter: "Saring alat...",
        noMatch: "Tidak ada alat yang cocok dengan “{query}”.",
        docs: "Dokumentasi",
        settings: "Pengaturan",
        close: "Tutup bilah sisi",
        open: "Buka bilah sisi",
    },
    command: {
        title: "Cari alat",
        description: "Buka alat Web Utils",
        empty: "Alat tidak ditemukan.",
        pages: "Halaman",
    },
    category: {
        core: "Ruang kerja",
        formats: "Format dokumen",
        time: "Tanggal dan waktu",
        crypto: "Kriptografi",
        media: "Media dan berkas",
        utilities: "Utilitas",
        ...extraCategory,
    },
    footer: {
        docs: "Docs",
        faq: "FAQ",
        about: "Tentang",
        contact: "Kontak",
        privacy: "Privasi",
        terms: "Ketentuan",
        cookies: "Pengaturan cookie",
    },
    settings: {
        languageTitle: "Bahasa",
        languageDescription: "Pilih bahasa untuk menu, bilah sisi, dan antarmuka.",
    },
};

const ta = {
    nav: { search: "கருவிகளைத் தேடு...", toggleTheme: "தீம் மாற்று", toggleSidebar: "பக்கப்பட்டியைக் காட்டு அல்லது மறை", language: "மொழி", home: "முகப்பு", ...extraNav },
    sidebar: { tools: "கருவிகள்", filter: "கருவிகளை வடிகட்டு...", noMatch: "“{query}” உடன் பொருந்தும் கருவி இல்லை.", docs: "ஆவணங்கள்", settings: "அமைப்புகள்", close: "பக்கப்பட்டியை மூடு", open: "பக்கப்பட்டியைத் திற" },
    command: { title: "கருவிகளைத் தேடு", description: "Web Utils கருவிக்குச் செல்", empty: "கருவிகள் இல்லை.", pages: "பக்கங்கள்" },
    category: { core: "பணிவெளி", formats: "ஆவண வடிவங்கள்", time: "தேதி மற்றும் நேரம்", crypto: "மறையீடு", media: "ஊடகம் மற்றும் கோப்புகள்", utilities: "பயன்பாடுகள்", ...extraCategory },
    footer: { docs: "ஆவணம்", faq: "கேள்விகள்", about: "பற்றி", contact: "தொடர்பு", privacy: "தனியுரிமை", terms: "விதிகள்", cookies: "குக்கீ அமைப்புகள்" },
    settings: { languageTitle: "மொழி", languageDescription: "மெனு, பக்கப்பட்டி மற்றும் இடைமுக மொழியைத் தேர்ந்தெடுக்கவும்." },
};

const te = {
    nav: { search: "టూల్స్ వెతకండి...", toggleTheme: "థీమ్ మార్చు", toggleSidebar: "సైడ్‌బార్ చూపు లేదా దాచు", language: "భాష", home: "హోమ్", ...extraNav },
    sidebar: { tools: "టూల్స్", filter: "టూల్స్ ఫిల్టర్...", noMatch: "“{query}”కి సరిపోయే టూల్ లేదు.", docs: "డాక్యుమెంటేషన్", settings: "సెట్టింగ్‌లు", close: "సైడ్‌బార్ మూసివేయి", open: "సైడ్‌బార్ తెరువు" },
    command: { title: "టూల్స్ వెతకండి", description: "Web Utils టూల్‌కు వెళ్లండి", empty: "టూల్స్ కనబడలేదు.", pages: "పేజీలు" },
    category: { core: "వర్క్‌స్పేస్", formats: "డాక్యుమెంట్ ఫార్మాట్లు", time: "తేదీ మరియు సమయం", crypto: "క్రిప్టోగ్రఫీ", media: "మీడియా మరియు ఫైళ్లు", utilities: "యుటిలిటీలు", ...extraCategory },
    footer: { docs: "డాక్స్", faq: "ప్రశ్నలు", about: "గురించి", contact: "సంప్రదించండి", privacy: "గోప్యత", terms: "నిబంధనలు", cookies: "కుకీ సెట్టింగ్‌లు" },
    settings: { languageTitle: "భాష", languageDescription: "మెనూలు, సైడ్‌బార్ మరియు ఇంటర్‌ఫేస్ భాషను ఎంచుకోండి." },
};

const mr = {
    nav: { search: "साधने शोधा...", toggleTheme: "थीम बदला", toggleSidebar: "साइडबार दाखवा किंवा लपवा", language: "भाषा", home: "मुख्यपृष्ठ", ...extraNav },
    sidebar: { tools: "साधने", filter: "साधने फिल्टर...", noMatch: "“{query}” शी जुळणारे साधन नाही.", docs: "दस्तऐवज", settings: "सेटिंग्ज", close: "साइडबार बंद करा", open: "साइडबार उघडा" },
    command: { title: "साधने शोधा", description: "Web Utils साधनावर जा", empty: "साधने सापडली नाहीत.", pages: "पृष्ठे" },
    category: { core: "कार्यक्षेत्र", formats: "दस्तऐवज स्वरूप", time: "दिनांक आणि वेळ", crypto: "क्रिप्टोग्राफी", media: "मीडिया आणि फाइल्स", utilities: "युटिलिटीज", ...extraCategory },
    footer: { docs: "डॉक्स", faq: "प्रश्न", about: "विषयी", contact: "संपर्क", privacy: "गोपनीयता", terms: "अटी", cookies: "कुकी सेटिंग्ज" },
    settings: { languageTitle: "भाषा", languageDescription: "मेनू, साइडबार आणि इंटरफेसची भाषा निवडा." },
};

const gu = {
    nav: { search: "સાધનો શોધો...", toggleTheme: "થીમ બદલો", toggleSidebar: "સાઇડબાર બતાવો કે છુપાવો", language: "ભાષા", home: "હોમ", ...extraNav },
    sidebar: { tools: "સાધનો", filter: "સાધનો ફિલ્ટર...", noMatch: "“{query}” સાથે મેળ ખાતું સાધન નથી.", docs: "દસ્તાવેજીકરણ", settings: "સેટિંગ્સ", close: "સાઇડબાર બંધ કરો", open: "સાઇડબાર ખોલો" },
    command: { title: "સાધનો શોધો", description: "Web Utils સાધન પર જાઓ", empty: "સાધનો મળ્યાં નહીં.", pages: "પૃષ્ઠો" },
    category: { core: "વર્કસ્પેસ", formats: "દસ્તાવેજ ફોર્મેટ", time: "તારીખ અને સમય", crypto: "ક્રિપ્ટોગ્રાફી", media: "મીડિયા અને ફાઇલો", utilities: "યુટિલિટીઝ", ...extraCategory },
    footer: { docs: "ડૉક્સ", faq: "પ્રશ્નો", about: "વિશે", contact: "સંપર્ક", privacy: "ગોપનીયતા", terms: "શરતો", cookies: "કુકી સેટિંગ્સ" },
    settings: { languageTitle: "ભાષા", languageDescription: "મેનૂ, સાઇડબાર અને ઇન્ટરફેસની ભાષા પસંદ કરો." },
};

const kn = {
    nav: { search: "ಉಪಕರಣಗಳನ್ನು ಹುಡುಕಿ...", toggleTheme: "ಥೀಮ್ ಬದಲಿಸಿ", toggleSidebar: "ಸೈಡ್‌ಬಾರ್ ತೋರಿಸಿ ಅಥವಾ ಮರೆಮಾಡಿ", language: "ಭಾಷೆ", home: "ಮುಖಪುಟ", ...extraNav },
    sidebar: { tools: "ಉಪಕರಣಗಳು", filter: "ಉಪಕರಣಗಳನ್ನು ಫಿಲ್ಟರ್...", noMatch: "“{query}” ಗೆ ಹೊಂದುವ ಉಪಕರಣವಿಲ್ಲ.", docs: "ದಾಖಲೆ", settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು", close: "ಸೈಡ್‌ಬಾರ್ ಮುಚ್ಚಿ", open: "ಸೈಡ್‌ಬಾರ್ ತೆರೆಯಿರಿ" },
    command: { title: "ಉಪಕರಣಗಳನ್ನು ಹುಡುಕಿ", description: "Web Utils ಉಪಕರಣಕ್ಕೆ ಹೋಗಿ", empty: "ಉಪಕರಣಗಳು ಸಿಗಲಿಲ್ಲ.", pages: "ಪುಟಗಳು" },
    category: { core: "ಕಾರ್ಯಕ್ಷೇತ್ರ", formats: "ದಾಖಲೆ ಸ್ವರೂಪಗಳು", time: "ದಿನಾಂಕ ಮತ್ತು ಸಮಯ", crypto: "ಕ್ರಿಪ್ಟೋಗ್ರಫಿ", media: "ಮಾಧ್ಯಮ ಮತ್ತು ಫೈಲ್‌ಗಳು", utilities: "ಉಪಯುಕ್ತತೆಗಳು", ...extraCategory },
    footer: { docs: "ಡಾಕ್ಸ್", faq: "ಪ್ರಶ್ನೆಗಳು", about: "ಬಗ್ಗೆ", contact: "ಸಂಪರ್ಕ", privacy: "ಗೌಪ್ಯತೆ", terms: "ನಿಯಮಗಳು", cookies: "ಕುಕೀ ಸೆಟ್ಟಿಂಗ್‌ಗಳು" },
    settings: { languageTitle: "ಭಾಷೆ", languageDescription: "ಮೆನು, ಸೈಡ್‌ಬಾರ್ ಮತ್ತು ಇಂಟರ್‌ಫೇಸ್ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ." },
};

const ml = {
    nav: { search: "ടൂളുകൾ തിരയുക...", toggleTheme: "തീം മാറ്റുക", toggleSidebar: "സൈഡ്‌ബാർ കാണിക്കുകയോ മറയ്ക്കുകയോ ചെയ്യുക", language: "ഭാഷ", home: "ഹോം", ...extraNav },
    sidebar: { tools: "ടൂളുകൾ", filter: "ടൂളുകൾ ഫിൽട്ടർ...", noMatch: "“{query}” ആയി ചേരുന്ന ടൂൾ ഇല്ല.", docs: "ഡോക്യുമെന്റേഷൻ", settings: "ക്രമീകരണങ്ങൾ", close: "സൈഡ്‌ബാർ അടയ്ക്കുക", open: "സൈഡ്‌ബാർ തുറക്കുക" },
    command: { title: "ടൂളുകൾ തിരയുക", description: "Web Utils ടൂളിലേക്ക് പോകുക", empty: "ടൂളുകൾ കണ്ടെത്തിയില്ല.", pages: "പേജുകൾ" },
    category: { core: "വർക്ക്‌സ്പേസ്", formats: "ഡോക്യുമെന്റ് ഫോർമാറ്റുകൾ", time: "തീയതിയും സമയവും", crypto: "ക്രിപ്‌റ്റോഗ്രഫി", media: "മീഡിയയും ഫയലുകളും", utilities: "യൂട്ടിലിറ്റികൾ", ...extraCategory },
    footer: { docs: "ഡോക്‌സ്", faq: "ചോദ്യങ്ങൾ", about: "കുറിച്ച്", contact: "ബന്ധപ്പെടുക", privacy: "സ്വകാര്യത", terms: "നിബന്ധനകൾ", cookies: "കുക്കി ക്രമീകരണങ്ങൾ" },
    settings: { languageTitle: "ഭാഷ", languageDescription: "മെനു, സൈഡ്‌ബാർ, ഇന്റർഫേസ് ഭാഷ തിരഞ്ഞെടുക്കുക." },
};

const pa = {
    nav: { search: "ਟੂਲ ਖੋਜੋ...", toggleTheme: "ਥੀਮ ਬਦਲੋ", toggleSidebar: "ਸਾਈਡਬਾਰ ਵਿਖਾਓ ਜਾਂ ਲੁਕਾਓ", language: "ਭਾਸ਼ਾ", home: "ਘਰ", ...extraNav },
    sidebar: { tools: "ਟੂਲ", filter: "ਟੂਲ ਫਿਲਟਰ...", noMatch: "“{query}” ਨਾਲ ਮੇਲ ਖਾਂਦਾ ਟੂਲ ਨਹੀਂ।", docs: "ਦਸਤਾਵੇਜ਼", settings: "ਸੈਟਿੰਗਾਂ", close: "ਸਾਈਡਬਾਰ ਬੰਦ ਕਰੋ", open: "ਸਾਈਡਬਾਰ ਖੋਲ੍ਹੋ" },
    command: { title: "ਟੂਲ ਖੋਜੋ", description: "Web Utils ਟੂਲ ਤੇ ਜਾਓ", empty: "ਕੋਈ ਟੂਲ ਨਹੀਂ ਮਿਲਿਆ।", pages: "ਪੰਨੇ" },
    category: { core: "ਵਰਕਸਪੇਸ", formats: "ਦਸਤਾਵੇਜ਼ ਫਾਰਮੈਟ", time: "ਮਿਤੀ ਅਤੇ ਸਮਾਂ", crypto: "ਕ੍ਰਿਪਟੋਗ੍ਰਾਫੀ", media: "ਮੀਡੀਆ ਅਤੇ ਫਾਈਲਾਂ", utilities: "ਯੂਟਿਲਿਟੀਆਂ", ...extraCategory },
    footer: { docs: "ਡੌਕਸ", faq: "ਸਵਾਲ", about: "ਬਾਰੇ", contact: "ਸੰਪਰਕ", privacy: "ਪਰਦੇਦਾਰੀ", terms: "ਸ਼ਰਤਾਂ", cookies: "ਕੂਕੀ ਸੈਟਿੰਗਾਂ" },
    settings: { languageTitle: "ਭਾਸ਼ਾ", languageDescription: "ਮੀਨੂ, ਸਾਈਡਬਾਰ ਅਤੇ ਇੰਟਰਫੇਸ ਦੀ ਭਾਸ਼ਾ ਚੁਣੋ." },
};

const da = {
    nav: { search: "Søg værktøjer...", toggleTheme: "Skift tema", toggleSidebar: "Vis eller skjul sidepanel", language: "Sprog", home: "Hjem", ...extraNav },
    sidebar: { tools: "Værktøjer", filter: "Filtrer værktøjer...", noMatch: "Ingen værktøjer matcher “{query}”.", docs: "Dokumentation", settings: "Indstillinger", close: "Luk sidepanel", open: "Åbn sidepanel" },
    command: { title: "Søg værktøjer", description: "Gå til et Web Utils-værktøj", empty: "Ingen værktøjer fundet.", pages: "Sider" },
    category: { core: "Arbejdsområde", formats: "Dokumentformater", time: "Tid og dato", crypto: "Kryptografi", media: "Medier og filer", utilities: "Hjælpeværktøjer", ...extraCategory },
    footer: { docs: "Dokumenter", faq: "FAQ", about: "Om", contact: "Kontakt", privacy: "Privatliv", terms: "Vilkår", cookies: "Cookieindstillinger" },
    settings: { languageTitle: "Sprog", languageDescription: "Vælg sprog for menuer, sidepanel og brugerflade." },
};

const no = {
    nav: { search: "Søk verktøy...", toggleTheme: "Bytt tema", toggleSidebar: "Vis eller skjul sidepanel", language: "Språk", home: "Hjem", ...extraNav },
    sidebar: { tools: "Verktøy", filter: "Filtrer verktøy...", noMatch: "Ingen verktøy passer til “{query}”.", docs: "Dokumentasjon", settings: "Innstillinger", close: "Lukk sidepanel", open: "Åpne sidepanel" },
    command: { title: "Søk verktøy", description: "Gå til et Web Utils-verktøy", empty: "Ingen verktøy funnet.", pages: "Sider" },
    category: { core: "Arbeidsområde", formats: "Dokumentformater", time: "Tid og dato", crypto: "Kryptografi", media: "Medier og filer", utilities: "Verktøy", ...extraCategory },
    footer: { docs: "Dokumenter", faq: "FAQ", about: "Om", contact: "Kontakt", privacy: "Personvern", terms: "Vilkår", cookies: "Cookie-innstillinger" },
    settings: { languageTitle: "Språk", languageDescription: "Velg språk for menyer, sidepanel og grensesnitt." },
};

const fi = {
    nav: { search: "Etsi työkaluja...", toggleTheme: "Vaihda teema", toggleSidebar: "Näytä tai piilota sivupalkki", language: "Kieli", home: "Etusivu", ...extraNav },
    sidebar: { tools: "Työkalut", filter: "Suodata työkaluja...", noMatch: "Haulla “{query}” ei löytynyt työkaluja.", docs: "Dokumentaatio", settings: "Asetukset", close: "Sulje sivupalkki", open: "Avaa sivupalkki" },
    command: { title: "Etsi työkaluja", description: "Siirry Web Utils -työkaluun", empty: "Työkaluja ei löytynyt.", pages: "Sivut" },
    category: { core: "Työtila", formats: "Asiakirjamuodot", time: "Aika ja päivämäärä", crypto: "Salaus", media: "Media ja tiedostot", utilities: "Apuvälineet", ...extraCategory },
    footer: { docs: "Ohjeet", faq: "UKK", about: "Tietoja", contact: "Yhteystiedot", privacy: "Tietosuoja", terms: "Käyttöehdot", cookies: "Evästeasetukset" },
    settings: { languageTitle: "Kieli", languageDescription: "Valitse valikoiden, sivupalkin ja käyttöliittymän kieli." },
};

const ro = {
    nav: { search: "Caută instrumente...", toggleTheme: "Schimbă tema", toggleSidebar: "Afișează sau ascunde bara laterală", language: "Limbă", home: "Acasă", ...extraNav },
    sidebar: { tools: "Instrumente", filter: "Filtrează instrumente...", noMatch: "Niciun instrument nu se potrivește cu “{query}”.", docs: "Documentație", settings: "Setări", close: "Închide bara laterală", open: "Deschide bara laterală" },
    command: { title: "Caută instrumente", description: "Deschide un instrument Web Utils", empty: "Nu s-au găsit instrumente.", pages: "Pagini" },
    category: { core: "Spațiu de lucru", formats: "Formate documente", time: "Timp și dată", crypto: "Criptografie", media: "Media și fișiere", utilities: "Utilitare", ...extraCategory },
    footer: { docs: "Documente", faq: "Întrebări", about: "Despre", contact: "Contact", privacy: "Confidențialitate", terms: "Termeni", cookies: "Setări cookie" },
    settings: { languageTitle: "Limbă", languageDescription: "Alege limba pentru meniuri, bara laterală și interfață." },
};

const hu = {
    nav: { search: "Eszközök keresése...", toggleTheme: "Téma váltása", toggleSidebar: "Oldalsáv megjelenítése vagy elrejtése", language: "Nyelv", home: "Kezdőlap", ...extraNav },
    sidebar: { tools: "Eszközök", filter: "Eszközök szűrése...", noMatch: "Nincs a(z) “{query}” keresésnek megfelelő eszköz.", docs: "Dokumentáció", settings: "Beállítások", close: "Oldalsáv bezárása", open: "Oldalsáv megnyitása" },
    command: { title: "Eszközök keresése", description: "Ugrás egy Web Utils eszközhöz", empty: "Nem található eszköz.", pages: "Oldalak" },
    category: { core: "Munkaterület", formats: "Dokumentumformátumok", time: "Idő és dátum", crypto: "Kriptográfia", media: "Média és fájlok", utilities: "Segédprogramok", ...extraCategory },
    footer: { docs: "Dokumentumok", faq: "GYIK", about: "Névjegy", contact: "Kapcsolat", privacy: "Adatvédelem", terms: "Feltételek", cookies: "Sütibeállítások" },
    settings: { languageTitle: "Nyelv", languageDescription: "Válaszd ki a menük, az oldalsáv és a felület nyelvét." },
};

const el = {
    nav: { search: "Αναζήτηση εργαλείων...", toggleTheme: "Εναλλαγή θέματος", toggleSidebar: "Εμφάνιση ή απόκρυψη πλευρικής μπάρας", language: "Γλώσσα", home: "Αρχική", ...extraNav },
    sidebar: { tools: "Εργαλεία", filter: "Φιλτράρισμα εργαλείων...", noMatch: "Κανένα εργαλείο δεν ταιριάζει με “{query}”.", docs: "Τεκμηρίωση", settings: "Ρυθμίσεις", close: "Κλείσιμο πλευρικής μπάρας", open: "Άνοιγμα πλευρικής μπάρας" },
    command: { title: "Αναζήτηση εργαλείων", description: "Μετάβαση σε εργαλείο Web Utils", empty: "Δεν βρέθηκαν εργαλεία.", pages: "Σελίδες" },
    category: { core: "Χώρος εργασίας", formats: "Μορφές εγγράφων", time: "Ώρα και ημερομηνία", crypto: "Κρυπτογραφία", media: "Πολυμέσα και αρχεία", utilities: "Βοηθήματα", ...extraCategory },
    footer: { docs: "Έγγραφα", faq: "Συχνές ερωτήσεις", about: "Σχετικά", contact: "Επικοινωνία", privacy: "Απόρρητο", terms: "Όροι", cookies: "Ρυθμίσεις cookie" },
    settings: { languageTitle: "Γλώσσα", languageDescription: "Επιλέξτε τη γλώσσα για τα μενού, την πλευρική μπάρα και τη διεπαφή." },
};

const ms = {
    nav: { search: "Cari alat...", toggleTheme: "Tukar tema", toggleSidebar: "Tunjuk atau sembunyikan bar sisi", language: "Bahasa", home: "Utama", ...extraNav },
    sidebar: { tools: "Alat", filter: "Tapis alat...", noMatch: "Tiada alat sepadan dengan “{query}”.", docs: "Dokumentasi", settings: "Tetapan", close: "Tutup bar sisi", open: "Buka bar sisi" },
    command: { title: "Cari alat", description: "Pergi ke alat Web Utils", empty: "Tiada alat ditemui.", pages: "Halaman" },
    category: { core: "Ruang Kerja", formats: "Format Dokumen", time: "Masa & Tarikh", crypto: "Kriptografi", media: "Media & Fail", utilities: "Utiliti", ...extraCategory },
    footer: { docs: "Dokumen", faq: "Soalan Lazim", about: "Perihal", contact: "Hubungi", privacy: "Privasi", terms: "Terma", cookies: "Tetapan kuki" },
    settings: { languageTitle: "Bahasa", languageDescription: "Pilih bahasa untuk menu, bar sisi dan antara muka." },
};

const tl = {
    nav: { search: "Maghanap ng tool...", toggleTheme: "Palitan ang tema", toggleSidebar: "Ipakita o itago ang sidebar", language: "Wika", home: "Home", ...extraNav },
    sidebar: { tools: "Mga Tool", filter: "Salain ang mga tool...", noMatch: "Walang tool na tumutugma sa “{query}”.", docs: "Dokumentasyon", settings: "Mga Setting", close: "Isara ang sidebar", open: "Buksan ang sidebar" },
    command: { title: "Maghanap ng tool", description: "Pumunta sa isang tool ng Web Utils", empty: "Walang nakitang tool.", pages: "Mga Pahina" },
    category: { core: "Workspace", formats: "Mga Format ng Dokumento", time: "Oras at Petsa", crypto: "Kriptograpiya", media: "Media at File", utilities: "Mga Utility", ...extraCategory },
    footer: { docs: "Docs", faq: "FAQ", about: "Tungkol", contact: "Makipag-ugnayan", privacy: "Privacy", terms: "Mga Tuntunin", cookies: "Mga setting ng cookie" },
    settings: { languageTitle: "Wika", languageDescription: "Piliin ang wika para sa mga menu, sidebar at interface." },
};

const sw = {
    nav: { search: "Tafuta zana...", toggleTheme: "Badili mandhari", toggleSidebar: "Onyesha au ficha upau wa pembeni", language: "Lugha", home: "Mwanzo", ...extraNav },
    sidebar: { tools: "Zana", filter: "Chuja zana...", noMatch: "Hakuna zana inayolingana na “{query}”.", docs: "Nyaraka", settings: "Mipangilio", close: "Funga upau wa pembeni", open: "Fungua upau wa pembeni" },
    command: { title: "Tafuta zana", description: "Nenda kwenye zana ya Web Utils", empty: "Hakuna zana iliyopatikana.", pages: "Kurasa" },
    category: { core: "Eneo la Kazi", formats: "Miundo ya Nyaraka", time: "Muda na Tarehe", crypto: "Kriptografia", media: "Vyombo na Faili", utilities: "Zana Saidizi", ...extraCategory },
    footer: { docs: "Nyaraka", faq: "Maswali", about: "Kuhusu", contact: "Wasiliana", privacy: "Faragha", terms: "Masharti", cookies: "Mipangilio ya vidakuzi" },
    settings: { languageTitle: "Lugha", languageDescription: "Chagua lugha ya menyu, upau wa pembeni na kiolesura." },
};

const ne = {
    nav: { search: "उपकरण खोज्नुहोस्...", toggleTheme: "थिम बदल्नुहोस्", toggleSidebar: "साइडबार देखाउनुहोस् वा लुकाउनुहोस्", language: "भाषा", home: "गृहपृष्ठ", ...extraNav },
    sidebar: { tools: "उपकरणहरू", filter: "उपकरण फिल्टर...", noMatch: "“{query}” सँग मिल्ने उपकरण छैन।", docs: "दस्तावेज", settings: "सेटिङहरू", close: "साइडबार बन्द गर्नुहोस्", open: "साइडबार खोल्नुहोस्" },
    command: { title: "उपकरण खोज्नुहोस्", description: "Web Utils उपकरणमा जानुहोस्", empty: "कुनै उपकरण भेटिएन।", pages: "पृष्ठहरू" },
    category: { core: "कार्यक्षेत्र", formats: "कागजात ढाँचा", time: "समय र मिति", crypto: "क्रिप्टोग्राफी", media: "मिडिया र फाइलहरू", utilities: "उपयोगिताहरू", ...extraCategory },
    footer: { docs: "दस्तावेज", faq: "प्रश्नोत्तर", about: "बारेमा", contact: "सम्पर्क", privacy: "गोपनीयता", terms: "सर्तहरू", cookies: "कुकी सेटिङहरू" },
    settings: { languageTitle: "भाषा", languageDescription: "मेनु, साइडबार र इन्टरफेसको भाषा छान्नुहोस्।" },
};

function complete(locale: Locale, chrome: typeof es): typeof en {
    const ui = UI_PACKS[locale];
    return {
        nav: { ...chrome.nav, ...ui.nav },
        sidebar: chrome.sidebar,
        command: chrome.command,
        category: { ...chrome.category, ...ui.category },
        footer: chrome.footer,
        settings: { ...en.settings, ...chrome.settings, ...ui.settings },
        home: ui.home,
        status: ui.status,
        catalog: ui.catalog,
        categoryDesc: ui.categoryDesc,
    };
}

export const DICTIONARIES: Record<Locale, typeof en> = {
    en,
    es: complete("es", es),
    pt: complete("pt", pt),
    de: complete("de", de),
    fr: complete("fr", fr),
    it: complete("it", it),
    nl: complete("nl", nl),
    pl: complete("pl", pl),
    cs: complete("cs", cs),
    sv: complete("sv", sv),
    tr: complete("tr", tr),
    ru: complete("ru", ru),
    uk: complete("uk", uk),
    hi: complete("hi", hi),
    bn: complete("bn", bn),
    ta: complete("ta", ta),
    te: complete("te", te),
    mr: complete("mr", mr),
    gu: complete("gu", gu),
    kn: complete("kn", kn),
    ml: complete("ml", ml),
    pa: complete("pa", pa),
    ar: complete("ar", ar),
    ur: complete("ur", ur),
    fa: complete("fa", fa),
    he: complete("he", he),
    ja: complete("ja", ja),
    zh: complete("zh", zh),
    ko: complete("ko", ko),
    vi: complete("vi", vi),
    th: complete("th", th),
    id: complete("id", id),
    da: complete("da", da),
    no: complete("no", no),
    fi: complete("fi", fi),
    ro: complete("ro", ro),
    hu: complete("hu", hu),
    el: complete("el", el),
    ms: complete("ms", ms),
    tl: complete("tl", tl),
    sw: complete("sw", sw),
    ne: complete("ne", ne),
};

const GENERIC_CATALOG = / runs in your browser\. Files stay on this device\.$/;

export function localizedToolDescription(locale: Locale, name: string, description: string): string {
    const localizedName = localizedToolName(locale, name);
    if (GENERIC_CATALOG.test(description)) {
        return translate(locale, "catalog.generic", { name: localizedName });
    }
    return description;
}

export type MessageKey = string;

export function translate(locale: Locale, key: string, vars?: Record<string, string>): string {
    const dict = DICTIONARIES[locale] ?? en;
    const value = key.split(".").reduce<unknown>((node, part) => {
        if (typeof node !== "object" || node === null || !(part in node)) return undefined;
        return (node as Record<string, unknown>)[part];
    }, dict);
    if (typeof value !== "string") return key;
    if (!vars) return value;
    return value.replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? `{${name}}`);
}

export function dictionaryKeys(locale: Locale = "en"): string[] {
    const walk = (node: unknown, prefix: string): string[] => {
        if (typeof node !== "object" || node === null) return prefix ? [prefix] : [];
        return Object.entries(node as Record<string, unknown>).flatMap(([key, child]) =>
            walk(child, prefix ? `${prefix}.${key}` : key),
        );
    };
    return walk(DICTIONARIES[locale], "");
}

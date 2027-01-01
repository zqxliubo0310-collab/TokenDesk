export const LOCALES = [
  { id: "en", prefix: "", htmlLang: "en", hreflang: "en", og: "en_US", native: "English" },
  { id: "zh-CN", prefix: "/zh-CN", htmlLang: "zh-Hans", hreflang: "zh-CN", og: "zh_CN", native: "简体中文" },
  { id: "zh-TW", prefix: "/zh-TW", htmlLang: "zh-Hant", hreflang: "zh-TW", og: "zh_TW", native: "繁體中文" },
  { id: "ja", prefix: "/ja", htmlLang: "ja", hreflang: "ja", og: "ja_JP", native: "日本語" },
  { id: "ko", prefix: "/ko", htmlLang: "ko", hreflang: "ko", og: "ko_KR", native: "한국어" },
  { id: "es", prefix: "/es", htmlLang: "es", hreflang: "es", og: "es_ES", native: "Español" },
];

export const CORE_PATHS = [
  "/",
  "/pricing",
  "/models",
  "/gpt-api",
  "/claude-api",
  "/gemini-api",
  "/chinese-models",
  "/channels",
  "/enterprise",
  "/resellers",
  "/wholesale",
  "/contact",
  "/faq",
];

export const UI = {
  en: {
    search: "Search models or docs",
    quote: "Get a quote",
    menu: "Menu",
    models: "Models",
    channels: "Channels",
    pricing: "Pricing",
    solutions: "Solutions",
    docs: "Docs",
    home: "Home",
    english: "English",
  },
  "zh-CN": {
    search: "搜索模型或文档",
    quote: "获取报价",
    menu: "菜单",
    models: "模型",
    channels: "渠道",
    pricing: "价格",
    solutions: "方案",
    docs: "文档",
    home: "首页",
    english: "English",
  },
  "zh-TW": {
    search: "搜尋模型或文件",
    quote: "取得報價",
    menu: "選單",
    models: "模型",
    channels: "渠道",
    pricing: "價格",
    solutions: "方案",
    docs: "文件",
    home: "首頁",
    english: "English",
  },
  ja: {
    search: "モデルやドキュメントを検索",
    quote: "見積もりを依頼",
    menu: "メニュー",
    models: "モデル",
    channels: "チャネル",
    pricing: "料金",
    solutions: "ソリューション",
    docs: "ドキュメント",
    home: "ホーム",
    english: "English",
  },
  ko: {
    search: "모델 또는 문서 검색",
    quote: "견적 요청",
    menu: "메뉴",
    models: "모델",
    channels: "채널",
    pricing: "가격",
    solutions: "솔루션",
    docs: "문서",
    home: "홈",
    english: "English",
  },
  es: {
    search: "Buscar modelos o documentación",
    quote: "Pedir presupuesto",
    menu: "Menú",
    models: "Modelos",
    channels: "Canales",
    pricing: "Precios",
    solutions: "Soluciones",
    docs: "Documentación",
    home: "Inicio",
    english: "English",
  },
};

const PHRASES = {
  "zh-CN": [
    ["Get a written quote", "获取书面报价"],
    ["No minimum order; TokenDesk serves business (B2B) customers only.", "无最低起订量；TokenDesk 仅服务企业（B2B）客户。"],
    ["Payment: USDT or corporate bank transfer.", "付款方式：USDT 或对公转账。"],
    ["Delivery: API key delivered immediately after payment.", "交付：付款后立即发放 API key。"],
    ["Billing: prepaid; unused balance is refundable.", "计费：预付；未使用余额可退。"],
    ["Testing: about $10 test credit available for official-relay keys only; no trial for official keys.", "测试：仅官转 key 可申请约 $10 测试额度；官 key 无试用。"],
    ["No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.", "TokenDesk 侧无 TPM 限制、无地区限制；账户等级 T3–T6；可签合同并对账。"],
    ["Prices are quoted per model and supply type.", "价格按模型和供应类型报价。"],
    ["Official key", "官 key"],
    ["Official relay", "官转"],
    ["Pool", "号池"],
    ["Self-hosted", "自部署"],
    ["Get a quote →", "获取报价 →"],
    ["See live rates", "查看实时价格"],
    ["All models", "全部模型"],
    ["Chinese models", "中国模型"],
    ["Supply channels", "供应渠道"],
    ["Related buying and limits guides", "相关采购与限额指南"],
    ["Related reseller and wholesale guides", "相关转售与批发指南"],
    [">Models<", ">模型<"],
    [">Channels<", ">渠道<"],
    [">Pricing<", ">价格<"],
    [">Solutions<", ">方案<"],
    [">Docs<", ">文档<"],
  ],
  "zh-TW": [
    ["Get a written quote", "取得書面報價"],
    ["No minimum order; TokenDesk serves business (B2B) customers only.", "無最低訂購量；TokenDesk 僅服務企業（B2B）客戶。"],
    ["Payment: USDT or corporate bank transfer.", "付款方式：USDT 或對公轉帳。"],
    ["Delivery: API key delivered immediately after payment.", "交付：付款後立即提供 API key。"],
    ["Billing: prepaid; unused balance is refundable.", "計費：預付；未使用餘額可退。"],
    ["Testing: about $10 test credit available for official-relay keys only; no trial for official keys.", "測試：僅官轉 key 可申請約 $10 測試額度；官 key 無試用。"],
    ["No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.", "TokenDesk 端無 TPM 限制、無地區限制；帳戶等級 T3–T6；可簽合約並對帳。"],
    ["Prices are quoted per model and supply type.", "價格依模型與供應類型報價。"],
    ["Official key", "官 key"],
    ["Official relay", "官轉"],
    ["Pool", "號池"],
    ["Self-hosted", "自架"],
    ["Get a quote →", "取得報價 →"],
    ["See live rates", "查看即時價格"],
    ["All models", "全部模型"],
    ["Chinese models", "中國模型"],
    ["Supply channels", "供應渠道"],
    ["Related buying and limits guides", "相關採購與限額指南"],
    ["Related reseller and wholesale guides", "相關轉售與批發指南"],
    [">Models<", ">模型<"],
    [">Channels<", ">渠道<"],
    [">Pricing<", ">價格<"],
    [">Solutions<", ">方案<"],
    [">Docs<", ">文件<"],
  ],
  ja: [
    ["Get a written quote", "書面での見積もりを依頼"],
    ["No minimum order; TokenDesk serves business (B2B) customers only.", "最低注文数量はありません。TokenDesk は法人（B2B）のお客様のみを対象としています。"],
    ["Payment: USDT or corporate bank transfer.", "支払い方法：USDT または法人口座への銀行振込。"],
    ["Delivery: API key delivered immediately after payment.", "納品：入金後すぐに API key を発行します。"],
    ["Billing: prepaid; unused balance is refundable.", "課金：前払い。未使用残高は返金できます。"],
    ["Testing: about $10 test credit available for official-relay keys only; no trial for official keys.", "テスト：公式リレー key のみ約 $10 のテストクレジット。公式 key に試用はありません。"],
    ["No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.", "TokenDesk 側に TPM 制限と地域制限はありません。アカウント等級は T3–T6。契約と請求照合が可能です。"],
    ["Prices are quoted per model and supply type.", "価格はモデルと供給タイプごとに見積もります。"],
    ["Official key", "公式キー"],
    ["Official relay", "公式リレー"],
    ["Pool", "プール"],
    ["Self-hosted", "セルフホスト"],
    ["Get a quote →", "見積もりを依頼 →"],
    ["See live rates", "最新料金を見る"],
    ["All models", "すべてのモデル"],
    ["Chinese models", "中国モデル"],
    ["Supply channels", "供給チャネル"],
    ["Related buying and limits guides", "購入と制限に関するガイド"],
    ["Related reseller and wholesale guides", "再販と卸売に関するガイド"],
    [">Models<", ">モデル<"],
    [">Channels<", ">チャネル<"],
    [">Pricing<", ">料金<"],
    [">Solutions<", ">ソリューション<"],
    [">Docs<", ">ドキュメント<"],
  ],
  ko: [
    ["Get a written quote", "서면 견적 받기"],
    ["No minimum order; TokenDesk serves business (B2B) customers only.", "최소 주문 수량이 없습니다. TokenDesk는 기업(B2B) 고객만 대상으로 합니다."],
    ["Payment: USDT or corporate bank transfer.", "결제: USDT 또는 법인 계좌 이체."],
    ["Delivery: API key delivered immediately after payment.", "제공: 결제 즉시 API key를 발급합니다."],
    ["Billing: prepaid; unused balance is refundable.", "과금: 선불이며 미사용 잔액은 환불됩니다."],
    ["Testing: about $10 test credit available for official-relay keys only; no trial for official keys.", "테스트: 공식 릴레이 key에만 약 $10 테스트 크레딧이 있으며, 공식 key는 체험이 없습니다."],
    ["No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.", "TokenDesk 측에는 TPM 제한과 지역 제한이 없습니다. 계정 등급은 T3–T6이며 계약과 사용량 대조가 가능합니다."],
    ["Prices are quoted per model and supply type.", "가격은 모델과 공급 유형별로 견적합니다."],
    ["Official key", "공식 키"],
    ["Official relay", "공식 릴레이"],
    ["Pool", "풀"],
    ["Self-hosted", "자체 호스팅"],
    ["Get a quote →", "견적 요청 →"],
    ["See live rates", "실시간 가격 보기"],
    ["All models", "모든 모델"],
    ["Chinese models", "중국 모델"],
    ["Supply channels", "공급 채널"],
    ["Related buying and limits guides", "구매 및 한도 가이드"],
    ["Related reseller and wholesale guides", "리셀러 및 도매 가이드"],
    [">Models<", ">모델<"],
    [">Channels<", ">채널<"],
    [">Pricing<", ">가격<"],
    [">Solutions<", ">솔루션<"],
    [">Docs<", ">문서<"],
  ],
  es: [
    ["Get a written quote", "Pedir un presupuesto por escrito"],
    ["No minimum order; TokenDesk serves business (B2B) customers only.", "Sin pedido mínimo; TokenDesk atiende solo a clientes empresariales (B2B)."],
    ["Payment: USDT or corporate bank transfer.", "Pago: USDT o transferencia bancaria corporativa."],
    ["Delivery: API key delivered immediately after payment.", "Entrega: la API key se envía inmediatamente después del pago."],
    ["Billing: prepaid; unused balance is refundable.", "Facturación: prepago; el saldo no usado es reembolsable."],
    ["Testing: about $10 test credit available for official-relay keys only; no trial for official keys.", "Prueba: crédito de unos $10 solo para keys de relay oficial; las keys oficiales no tienen prueba."],
    ["No TPM limit and no region limit on TokenDesk's side; account tiers T3–T6; contracts and bill reconciliation available.", "En TokenDesk no hay límite de TPM ni de región; niveles de cuenta T3–T6; contratos y conciliación disponibles."],
    ["Prices are quoted per model and supply type.", "Los precios se cotizan por modelo y tipo de suministro."],
    ["Official key", "Key oficial"],
    ["Official relay", "Relay oficial"],
    ["Pool", "Pool"],
    ["Self-hosted", "Autoalojado"],
    ["Get a quote →", "Pedir presupuesto →"],
    ["See live rates", "Ver tarifas actuales"],
    ["All models", "Todos los modelos"],
    ["Chinese models", "Modelos chinos"],
    ["Supply channels", "Canales de suministro"],
    ["Related buying and limits guides", "Guías de compra y límites"],
    ["Related reseller and wholesale guides", "Guías de reventa y mayorista"],
    [">Models<", ">Modelos<"],
    [">Channels<", ">Canales<"],
    [">Pricing<", ">Precios<"],
    [">Solutions<", ">Soluciones<"],
    [">Docs<", ">Documentación<"],
  ],
};

export const PAGE_META = {
  "/": {
    "zh-CN": ["TokenDesk：面向企业的 GPT、Claude 与 Gemini API 供应", "为企业买家和转售商提供预付费 GPT、Claude、Gemini API 渠道。标明供应类型，支持 USDT 或对公转账。"],
    "zh-TW": ["TokenDesk：面向企業的 GPT、Claude 與 Gemini API 供應", "為企業買家和轉售商提供預付費 GPT、Claude、Gemini API 渠道。標明供應類型，支援 USDT 或對公轉帳。"],
    ja: ["TokenDesk：法人向け GPT・Claude・Gemini API 供給", "法人バイヤーと再販事業者向けの前払い GPT、Claude、Gemini API チャネル。供給タイプを明示し、USDT または法人振込に対応します。"],
    ko: ["TokenDesk: 기업용 GPT, Claude, Gemini API 공급", "기업 구매자와 리셀러를 위한 선불 GPT, Claude, Gemini API 채널. 공급 유형을 표시하며 USDT 또는 법인 계좌 이체를 지원합니다."],
    es: ["TokenDesk: suministro de API GPT, Claude y Gemini para empresas", "Canales prepago de API GPT, Claude y Gemini para compradores y revendedores empresariales. Tipo de suministro indicado. USDT o transferencia corporativa."],
  },
  "/pricing": {
    "zh-CN": ["TokenDesk 价格：按模型和渠道报价", "按模型与供应类型查看 TokenDesk 渠道价格。价格以来源和核对日期标注。"],
    "zh-TW": ["TokenDesk 價格：依模型與渠道報價", "依模型與供應類型查看 TokenDesk 渠道價格。價格標示來源與核對日期。"],
    ja: ["TokenDesk 料金：モデルとチャネル別の見積もり", "モデルと供給タイプごとの TokenDesk チャネル料金。価格には出典と確認日を表示します。"],
    ko: ["TokenDesk 가격: 모델 및 채널별 견적", "모델과 공급 유형별 TokenDesk 채널 가격. 가격에는 출처와 확인일이 표시됩니다."],
    es: ["Precios de TokenDesk por modelo y canal", "Precios de canal de TokenDesk por modelo y tipo de suministro, con fuente y fecha de revisión."],
  },
  "/models": {
    "zh-CN": ["模型目录 | TokenDesk", "浏览 TokenDesk 的 GPT、Claude 和 Gemini 模型页，可按厂商、供应类型和模态筛选。"],
    "zh-TW": ["模型目錄 | TokenDesk", "瀏覽 TokenDesk 的 GPT、Claude 和 Gemini 模型頁，可依廠商、供應類型和模態篩選。"],
    ja: ["モデル一覧 | TokenDesk", "TokenDesk の GPT、Claude、Gemini モデルページ。ベンダー、供給タイプ、モダリティで絞り込めます。"],
    ko: ["모델 목록 | TokenDesk", "TokenDesk의 GPT, Claude, Gemini 모델 페이지. 공급사, 공급 유형, 모달리티로 필터링할 수 있습니다."],
    es: ["Catálogo de modelos | TokenDesk", "Explore las páginas de modelos GPT, Claude y Gemini de TokenDesk, con filtros por proveedor, suministro y modalidad."],
  },
};

export function localeById(id) {
  return LOCALES.find((l) => l.id === id) || LOCALES[0];
}

export function localizedPath(path, localeId) {
  const locale = localeById(localeId);
  if (!locale.prefix) return path;
  return path === "/" ? locale.prefix : locale.prefix + path;
}

export function translateHtml(html, localeId) {
  if (localeId === "en") return html;
  let out = html;
  const pairs = [...(PHRASES[localeId] || [])].sort((a, b) => b[0].length - a[0].length);
  for (const [en, tr] of pairs) out = out.split(en).join(tr);
  return out;
}

export function rewriteLocaleLinks(html, localeId) {
  if (localeId === "en") return html;
  return html.replace(/<a data-lang-switch="1"[^>]*>/g, (tag) => tag).replace(/href="(\/[^"]*)"/g, (full, href, offset) => {
    const before = html.slice(Math.max(0, offset - 220), offset);
    if (before.includes("data-lang-switch")) return full;
    const clean = href.split("#")[0].split("?")[0];
    if (CORE_PATHS.includes(clean)) return `href="${localizedPath(href, localeId)}"`;
    if (clean.startsWith("/docs") || clean.startsWith("/blog") || clean.startsWith("/terms") || clean.startsWith("/privacy") || clean.startsWith("/refund") || clean.startsWith("/playground")) {
      return `href="${href}" data-english="1"`;
    }
    return full;
  });
}

export function hreflangMap(path) {
  const map = { "x-default": path === "/" ? "/" : path };
  for (const locale of LOCALES) map[locale.hreflang] = localizedPath(path, locale.id);
  return map;
}

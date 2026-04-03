import type { AppLanguage } from "../types/i18n";
import type { LegalTranslationMap, LegalTranslations } from "../types/legal";

const LEGAL_RESOURCES: LegalTranslationMap = {
  en: {
    openSourcePrefix: "This project is open source:",
    openSourceLinkLabel: "View Repository",
    adsApiVersionLabel: "Google Ads API version",
    copyrightTemplate: "Copyright © {year} Ads OAuth2 Playground contributors.",
    legalNotice:
      "Legal notice: This content is for product transparency and is not legal advice. Local laws may require additional terms.",
    aboutLinkLabel: "About",
    privacyLinkLabel: "Privacy Policy",
    cookiesLinkLabel: "Cookie Policy",
    closeLabel: "Close",
    documents: {
      about: {
        title: "About This Project",
        paragraphs: [
          "Google Ads OAuth2 Playground is a lightweight test utility for OAuth2 authentication, accessible customer listing, and campaign metric previews.",
          "The application is maintained as an open source project and is intended for development, QA, and integration validation workflows.",
          "Direct browser calls to Google Ads API can fail due to CORS restrictions. In these cases, the UI can show sample data for flow testing.",
        ],
      },
      privacy: {
        title: "Privacy Policy",
        paragraphs: [
          "This application processes configuration values such as Client ID, Developer Token, Manager Customer ID, and OAuth2 access token to execute requested actions.",
          "Session preferences including language, theme, and short-lived auth data can be stored in browser storage/cookies. Data is not sold and is only used to provide requested functionality.",
          "API requests are sent to Google endpoints you configure. You are responsible for legal compliance in your jurisdiction, including disclosures, lawful basis, and data subject rights.",
        ],
      },
      cookies: {
        title: "Cookie Policy",
        paragraphs: [
          "Cookies may be used to remember language and theme preferences and to retain temporary authentication state.",
          "These cookies are functional cookies required for consistent user experience and are not used for advertising profiling in this tool.",
          "You can clear cookies from browser settings at any time. If you disable cookies, some features may not persist between sessions.",
        ],
      },
    },
  },
  tr: {
    openSourcePrefix: "Bu proje açık kaynaklıdır:",
    openSourceLinkLabel: "Depoyu Görüntüle",
    adsApiVersionLabel: "Google Ads API sürümü",
    copyrightTemplate: "Telif Hakkı © {year} Ads OAuth2 Playground katkıda bulunanları.",
    legalNotice:
      "Hukuki not: Bu içerik şeffaflık amaçlıdır, hukuki danışmanlık değildir. Yerel mevzuata göre ek metinler gerekebilir.",
    aboutLinkLabel: "Hakkında",
    privacyLinkLabel: "Gizlilik Politikası",
    cookiesLinkLabel: "Çerez Politikası",
    closeLabel: "Kapat",
    documents: {
      about: {
        title: "Proje Hakkında",
        paragraphs: [
          "Google Ads OAuth2 Playground; OAuth2 kimlik doğrulama, erişilebilir müşteri listesi ve kampanya metrik önizlemeleri için hafif bir test aracıdır.",
          "Uygulama açık kaynak olarak sürdürülür ve geliştirme, QA ve entegrasyon doğrulama süreçleri için tasarlanmıştır.",
          "Google Ads API'ye tarayıcıdan doğrudan çağrı CORS nedeniyle başarısız olabilir. Bu durumda akış testi için örnek veri gösterilebilir.",
        ],
      },
      privacy: {
        title: "Gizlilik Politikası",
        paragraphs: [
          "Bu uygulama, istenen işlemleri yürütmek için Client ID, Developer Token, Manager Customer ID ve OAuth2 erişim belirteci gibi yapılandırma verilerini işler.",
          "Dil, tema ve kısa süreli oturum verileri tarayıcı depolama/çerezlerde tutulabilir. Veriler satılmaz ve yalnızca istenen işlevler için kullanılır.",
          "API istekleri, yapılandırdığınız Google uç noktalarına gönderilir. Bulunduğunuz ülkedeki yasal yükümlülüklerden (aydınlatma, hukuki dayanak, veri sahibi hakları) siz sorumlusunuz.",
        ],
      },
      cookies: {
        title: "Çerez Politikası",
        paragraphs: [
          "Çerezler; dil ve tema tercihlerini hatırlamak ve geçici kimlik doğrulama durumunu korumak için kullanılabilir.",
          "Bu çerezler işlevseldir ve bu araçta reklam profillemesi amacıyla kullanılmaz.",
          "Çerezleri istediğiniz zaman tarayıcı ayarlarından silebilirsiniz. Çerezleri kapatırsanız bazı tercihler oturumlar arasında korunmayabilir.",
        ],
      },
    },
  },
  "zh-CN": {
    openSourcePrefix: "本项目为开源项目：",
    openSourceLinkLabel: "查看代码仓库",
    adsApiVersionLabel: "Google Ads API 版本",
    copyrightTemplate: "版权所有 © {year} Ads OAuth2 Playground 贡献者。",
    legalNotice: "法律声明：本内容仅用于产品透明说明，不构成法律意见。各地区法规可能要求额外条款。",
    aboutLinkLabel: "关于",
    privacyLinkLabel: "隐私政策",
    cookiesLinkLabel: "Cookie 政策",
    closeLabel: "关闭",
    documents: {
      about: {
        title: "关于本项目",
        paragraphs: [
          "Google Ads OAuth2 Playground 是一个轻量级测试工具，用于 OAuth2 认证、可访问客户列表查询和广告系列指标预览。",
          "该应用以开源方式维护，主要用于开发、测试和集成验证场景。",
          "浏览器直接请求 Google Ads API 可能因 CORS 失败。失败时可显示示例数据以验证流程。",
        ],
      },
      privacy: {
        title: "隐私政策",
        paragraphs: [
          "本应用会处理 Client ID、Developer Token、Manager Customer ID、OAuth2 access token 等配置数据，以执行你发起的操作。",
          "语言、主题和短期认证状态可能保存在浏览器存储/Cookie 中。数据不会被出售，仅用于提供功能。",
          "API 请求会发送到你配置的 Google 接口。你需自行确保所在地法规合规，包括告知义务、合法性基础和数据主体权利。",
        ],
      },
      cookies: {
        title: "Cookie 政策",
        paragraphs: [
          "Cookie 可用于记住语言和主题偏好，并保留临时认证状态。",
          "这些 Cookie 属于功能型 Cookie，不用于本工具中的广告画像。",
          "你可以随时在浏览器设置中清除 Cookie。禁用 Cookie 后，部分偏好可能无法跨会话保留。",
        ],
      },
    },
  },
  fr: {
    openSourcePrefix: "Ce projet est open source :",
    openSourceLinkLabel: "Voir le dépôt",
    adsApiVersionLabel: "Version de Google Ads API",
    copyrightTemplate: "Copyright © {year} Contributeurs Ads OAuth2 Playground.",
    legalNotice:
      "Mentions légales : ce contenu est informatif et ne constitue pas un conseil juridique. Des obligations locales supplémentaires peuvent s'appliquer.",
    aboutLinkLabel: "À propos",
    privacyLinkLabel: "Politique de confidentialité",
    cookiesLinkLabel: "Politique des cookies",
    closeLabel: "Fermer",
    documents: {
      about: {
        title: "À propos du projet",
        paragraphs: [
          "Google Ads OAuth2 Playground est un utilitaire léger pour tester l'authentification OAuth2, la liste des comptes accessibles et les aperçus de métriques de campagnes.",
          "L'application est maintenue en open source pour les besoins de développement, QA et validation d'intégration.",
          "Les appels directs au Google Ads API depuis le navigateur peuvent échouer à cause de CORS. Des données d'exemple peuvent alors être affichées.",
        ],
      },
      privacy: {
        title: "Politique de confidentialité",
        paragraphs: [
          "Cette application traite des paramètres comme Client ID, Developer Token, Manager Customer ID et OAuth2 access token afin d'exécuter les actions demandées.",
          "Les préférences de langue, de thème et certaines données d'authentification temporaires peuvent être stockées dans le navigateur/cookies.",
          "Les requêtes API sont envoyées vers les services Google que vous configurez. Vous êtes responsable de la conformité juridique locale applicable.",
        ],
      },
      cookies: {
        title: "Politique des cookies",
        paragraphs: [
          "Des cookies peuvent être utilisés pour mémoriser la langue, le thème et un état d'authentification temporaire.",
          "Ces cookies sont strictement fonctionnels et ne servent pas au profilage publicitaire dans cet outil.",
          "Vous pouvez supprimer les cookies à tout moment via votre navigateur. La désactivation peut limiter la persistance de certaines préférences.",
        ],
      },
    },
  },
  pt: {
    openSourcePrefix: "Este projeto é open source:",
    openSourceLinkLabel: "Ver repositório",
    adsApiVersionLabel: "Versão da Google Ads API",
    copyrightTemplate: "Copyright © {year} Colaboradores do Ads OAuth2 Playground.",
    legalNotice:
      "Aviso legal: este conteúdo é informativo e não constitui consultoria jurídica. Leis locais podem exigir termos adicionais.",
    aboutLinkLabel: "Sobre",
    privacyLinkLabel: "Política de Privacidade",
    cookiesLinkLabel: "Política de Cookies",
    closeLabel: "Fechar",
    documents: {
      about: {
        title: "Sobre o projeto",
        paragraphs: [
          "Google Ads OAuth2 Playground é uma ferramenta leve para testar autenticação OAuth2, listagem de contas acessíveis e prévia de métricas de campanha.",
          "O aplicativo é mantido como open source para fluxos de desenvolvimento, QA e validação de integração.",
          "Chamadas diretas do navegador para Google Ads API podem falhar por CORS. Quando isso ocorre, dados de exemplo podem ser exibidos.",
        ],
      },
      privacy: {
        title: "Política de Privacidade",
        paragraphs: [
          "Este aplicativo processa valores como Client ID, Developer Token, Manager Customer ID e OAuth2 access token para executar as ações solicitadas.",
          "Preferências de idioma, tema e estado temporário de autenticação podem ser armazenados no navegador/cookies.",
          "As requisições API são enviadas aos endpoints Google configurados por você. A conformidade legal local é de sua responsabilidade.",
        ],
      },
      cookies: {
        title: "Política de Cookies",
        paragraphs: [
          "Cookies podem ser usados para lembrar idioma, tema e estado temporário de autenticação.",
          "Esses cookies são funcionais e não são usados para perfilamento de anúncios nesta ferramenta.",
          "Você pode limpar cookies no navegador a qualquer momento. Desativar cookies pode impedir a persistência de preferências.",
        ],
      },
    },
  },
  ru: {
    openSourcePrefix: "Этот проект с открытым исходным кодом:",
    openSourceLinkLabel: "Открыть репозиторий",
    adsApiVersionLabel: "Версия Google Ads API",
    copyrightTemplate: "Авторские права © {year} Участники Ads OAuth2 Playground.",
    legalNotice:
      "Юридическое уведомление: информация носит справочный характер и не является юридической консультацией. Местное законодательство может требовать дополнительных условий.",
    aboutLinkLabel: "О проекте",
    privacyLinkLabel: "Политика конфиденциальности",
    cookiesLinkLabel: "Политика cookie",
    closeLabel: "Закрыть",
    documents: {
      about: {
        title: "О проекте",
        paragraphs: [
          "Google Ads OAuth2 Playground — легкий инструмент для тестирования OAuth2, списка доступных аккаунтов и предпросмотра метрик кампаний.",
          "Приложение развивается как open source и предназначено для разработки, QA и проверки интеграций.",
          "Прямые вызовы Google Ads API из браузера могут блокироваться CORS. В таком случае показываются тестовые данные.",
        ],
      },
      privacy: {
        title: "Политика конфиденциальности",
        paragraphs: [
          "Приложение обрабатывает Client ID, Developer Token, Manager Customer ID и OAuth2 access token для выполнения выбранных действий.",
          "Настройки языка, темы и краткосрочные данные сеанса могут храниться в browser storage/cookies.",
          "Запросы отправляются в Google endpoints, настроенные вами. Вы отвечаете за соблюдение местных требований законодательства.",
        ],
      },
      cookies: {
        title: "Политика cookie",
        paragraphs: [
          "Cookie используются для сохранения языка, темы и временного состояния авторизации.",
          "Эти cookie являются функциональными и не используются для рекламного профилирования в этом инструменте.",
          "Вы можете удалить cookie в настройках браузера. При отключении часть настроек может не сохраняться между сессиями.",
        ],
      },
    },
  },
  hi: {
    openSourcePrefix: "यह प्रोजेक्ट ओपन सोर्स है:",
    openSourceLinkLabel: "रिपॉजिटरी देखें",
    adsApiVersionLabel: "Google Ads API संस्करण",
    copyrightTemplate: "कॉपीराइट © {year} Ads OAuth2 Playground योगदानकर्ता।",
    legalNotice:
      "कानूनी सूचना: यह सामग्री केवल जानकारी के लिए है, कानूनी सलाह नहीं। स्थानीय कानूनों के अनुसार अतिरिक्त शर्तें आवश्यक हो सकती हैं।",
    aboutLinkLabel: "परिचय",
    privacyLinkLabel: "प्राइवेसी पॉलिसी",
    cookiesLinkLabel: "कुकी पॉलिसी",
    closeLabel: "बंद करें",
    documents: {
      about: {
        title: "इस प्रोजेक्ट के बारे में",
        paragraphs: [
          "Google Ads OAuth2 Playground एक हल्का टूल है जो OAuth2 प्रमाणीकरण, उपलब्ध अकाउंट सूची और कैंपेन मेट्रिक्स प्रीव्यू टेस्ट करने में मदद करता है।",
          "यह एप्लिकेशन ओपन सोर्स रूप में मेंटेन किया जाता है और डेवलपमेंट, QA और इंटीग्रेशन वैलिडेशन के लिए बनाया गया है।",
          "ब्राउज़र से Google Ads API पर सीधा कॉल CORS के कारण फेल हो सकता है। ऐसे मामलों में सैंपल डेटा दिखाया जा सकता है।",
        ],
      },
      privacy: {
        title: "प्राइवेसी पॉलिसी",
        paragraphs: [
          "यह एप्लिकेशन Client ID, Developer Token, Manager Customer ID और OAuth2 access token जैसे डेटा को आपकी रिक्वेस्ट पूरी करने के लिए प्रोसेस करता है।",
          "भाषा, थीम और अस्थायी ऑथ डेटा ब्राउज़र स्टोरेज/कुकी में सहेजे जा सकते हैं।",
          "API रिक्वेस्ट आपके कॉन्फ़िगर किए गए Google एंडपॉइंट्स पर भेजी जाती हैं। स्थानीय कानूनी अनुपालन आपकी जिम्मेदारी है।",
        ],
      },
      cookies: {
        title: "कुकी पॉलिसी",
        paragraphs: [
          "कुकी का उपयोग भाषा और थीम सेटिंग याद रखने तथा अस्थायी साइन-इन स्थिति रखने के लिए किया जा सकता है।",
          "ये कुकी कार्यात्मक हैं और इस टूल में विज्ञापन प्रोफाइलिंग के लिए उपयोग नहीं होतीं।",
          "आप किसी भी समय ब्राउज़र सेटिंग से कुकी साफ कर सकते हैं। कुकी बंद होने पर कुछ सेटिंग सत्रों के बीच सुरक्षित नहीं रहेंगी।",
        ],
      },
    },
  },
  ja: {
    openSourcePrefix: "このプロジェクトはオープンソースです:",
    openSourceLinkLabel: "リポジトリを見る",
    adsApiVersionLabel: "Google Ads API バージョン",
    copyrightTemplate: "Copyright © {year} Ads OAuth2 Playground Contributors.",
    legalNotice:
      "法的通知: 本内容は情報提供のみを目的としており、法的助言ではありません。各国法に応じて追加条項が必要な場合があります。",
    aboutLinkLabel: "概要",
    privacyLinkLabel: "プライバシーポリシー",
    cookiesLinkLabel: "Cookie ポリシー",
    closeLabel: "閉じる",
    documents: {
      about: {
        title: "このプロジェクトについて",
        paragraphs: [
          "Google Ads OAuth2 Playground は、OAuth2 認証、アクセス可能なアカウント一覧、キャンペーン指標プレビューを検証する軽量ツールです。",
          "本アプリはオープンソースとして保守され、開発・QA・統合検証を目的に利用されます。",
          "ブラウザから Google Ads API への直接呼び出しは CORS により失敗する場合があります。その場合はサンプルデータを表示できます。",
        ],
      },
      privacy: {
        title: "プライバシーポリシー",
        paragraphs: [
          "本アプリは、Client ID、Developer Token、Manager Customer ID、OAuth2 access token などを、要求された処理の実行のために扱います。",
          "言語・テーマ設定や短期的な認証状態は、ブラウザストレージ/クッキーに保存される場合があります。",
          "API リクエストは設定された Google エンドポイントに送信されます。適用法令への準拠は利用者の責任です。",
        ],
      },
      cookies: {
        title: "Cookie ポリシー",
        paragraphs: [
          "Cookie は言語・テーマ設定や一時的な認証状態の保持に使用される場合があります。",
          "これらは機能性 Cookie であり、本ツールで広告プロファイリングには使用しません。",
          "Cookie はブラウザ設定でいつでも削除できます。無効化すると一部設定が保持されない場合があります。",
        ],
      },
    },
  },
  de: {
    openSourcePrefix: "Dieses Projekt ist Open Source:",
    openSourceLinkLabel: "Repository ansehen",
    adsApiVersionLabel: "Google Ads API-Version",
    copyrightTemplate: "Copyright © {year} Ads OAuth2 Playground Mitwirkende.",
    legalNotice:
      "Rechtlicher Hinweis: Diese Inhalte dienen nur der Information und stellen keine Rechtsberatung dar. Lokale Gesetze können zusätzliche Regelungen erfordern.",
    aboutLinkLabel: "Über",
    privacyLinkLabel: "Datenschutzerklärung",
    cookiesLinkLabel: "Cookie-Richtlinie",
    closeLabel: "Schließen",
    documents: {
      about: {
        title: "Über dieses Projekt",
        paragraphs: [
          "Google Ads OAuth2 Playground ist ein leichtes Testwerkzeug für OAuth2-Authentifizierung, abrufbare Konten und Kampagnenmetriken.",
          "Die Anwendung wird als Open-Source-Projekt gepflegt und für Entwicklung, QA und Integrationsvalidierung eingesetzt.",
          "Direkte Browser-Aufrufe zur Google Ads API können wegen CORS fehlschlagen. Dann können Beispieldaten angezeigt werden.",
        ],
      },
      privacy: {
        title: "Datenschutzerklärung",
        paragraphs: [
          "Diese Anwendung verarbeitet u. a. Client ID, Developer Token, Manager Customer ID und OAuth2 access token zur Ausführung angeforderter Aktionen.",
          "Sprache, Theme und kurzlebige Sitzungsdaten können in Browser-Speicher/Cookies abgelegt werden.",
          "API-Anfragen gehen an die von Ihnen konfigurierten Google-Endpunkte. Die rechtliche Compliance in Ihrer Region liegt in Ihrer Verantwortung.",
        ],
      },
      cookies: {
        title: "Cookie-Richtlinie",
        paragraphs: [
          "Cookies können verwendet werden, um Sprache, Theme und temporären Anmeldestatus zu speichern.",
          "Diese Cookies sind funktional und werden in diesem Tool nicht für Werbeprofiling genutzt.",
          "Sie können Cookies jederzeit in den Browser-Einstellungen löschen. Bei Deaktivierung werden einige Einstellungen ggf. nicht gespeichert.",
        ],
      },
    },
  },
  ko: {
    openSourcePrefix: "이 프로젝트는 오픈소스입니다:",
    openSourceLinkLabel: "저장소 보기",
    adsApiVersionLabel: "Google Ads API 버전",
    copyrightTemplate: "저작권 © {year} Ads OAuth2 Playground 기여자.",
    legalNotice:
      "법적 고지: 본 내용은 정보 제공 목적이며 법률 자문이 아닙니다. 국가/지역 법률에 따라 추가 약관이 필요할 수 있습니다.",
    aboutLinkLabel: "소개",
    privacyLinkLabel: "개인정보 처리방침",
    cookiesLinkLabel: "쿠키 정책",
    closeLabel: "닫기",
    documents: {
      about: {
        title: "프로젝트 소개",
        paragraphs: [
          "Google Ads OAuth2 Playground는 OAuth2 인증, 접근 가능한 계정 목록, 캠페인 지표 미리보기를 검증하는 경량 테스트 도구입니다.",
          "이 애플리케이션은 오픈소스로 유지되며 개발, QA, 통합 검증 용도로 사용됩니다.",
          "브라우저에서 Google Ads API를 직접 호출하면 CORS로 실패할 수 있으며, 이 경우 샘플 데이터가 표시될 수 있습니다.",
        ],
      },
      privacy: {
        title: "개인정보 처리방침",
        paragraphs: [
          "이 애플리케이션은 요청된 작업 수행을 위해 Client ID, Developer Token, Manager Customer ID, OAuth2 access token 등을 처리합니다.",
          "언어/테마 설정과 단기 인증 상태는 브라우저 저장소/쿠키에 저장될 수 있습니다.",
          "API 요청은 사용자가 설정한 Google 엔드포인트로 전송됩니다. 현지 법규 준수 책임은 사용자에게 있습니다.",
        ],
      },
      cookies: {
        title: "쿠키 정책",
        paragraphs: [
          "쿠키는 언어 및 테마 기본값과 임시 로그인 상태를 유지하는 데 사용될 수 있습니다.",
          "이 쿠키는 기능성 쿠키이며 본 도구에서 광고 프로파일링에 사용되지 않습니다.",
          "브라우저 설정에서 언제든 쿠키를 삭제할 수 있습니다. 쿠키를 비활성화하면 일부 설정이 유지되지 않을 수 있습니다.",
        ],
      },
    },
  },
  es: {
    openSourcePrefix: "Este proyecto es de código abierto:",
    openSourceLinkLabel: "Ver repositorio",
    adsApiVersionLabel: "Versión de Google Ads API",
    copyrightTemplate: "Copyright © {year} Colaboradores de Ads OAuth2 Playground.",
    legalNotice:
      "Aviso legal: este contenido es informativo y no constituye asesoramiento legal. La normativa local puede requerir cláusulas adicionales.",
    aboutLinkLabel: "Acerca de",
    privacyLinkLabel: "Política de privacidad",
    cookiesLinkLabel: "Política de cookies",
    closeLabel: "Cerrar",
    documents: {
      about: {
        title: "Acerca del proyecto",
        paragraphs: [
          "Google Ads OAuth2 Playground es una herramienta ligera para probar autenticación OAuth2, cuentas accesibles y métricas de campañas.",
          "La aplicación se mantiene como proyecto open source para flujos de desarrollo, QA y validación de integraciones.",
          "Las llamadas directas del navegador a Google Ads API pueden fallar por CORS. En esos casos se pueden mostrar datos de ejemplo.",
        ],
      },
      privacy: {
        title: "Política de privacidad",
        paragraphs: [
          "Esta aplicación procesa Client ID, Developer Token, Manager Customer ID y OAuth2 access token para ejecutar las acciones solicitadas.",
          "El idioma, tema y estado temporal de autenticación pueden almacenarse en storage/cookies del navegador.",
          "Las solicitudes API se envían a endpoints de Google configurados por usted. El cumplimiento legal local es responsabilidad del usuario.",
        ],
      },
      cookies: {
        title: "Política de cookies",
        paragraphs: [
          "Las cookies pueden usarse para recordar idioma, tema y estado temporal de autenticación.",
          "Estas cookies son funcionales y no se usan para perfilado publicitario en esta herramienta.",
          "Puede eliminar cookies en cualquier momento desde su navegador. Si las desactiva, algunas preferencias pueden no persistir.",
        ],
      },
    },
  },
  ar: {
    openSourcePrefix: "هذا المشروع مفتوح المصدر:",
    openSourceLinkLabel: "عرض المستودع",
    adsApiVersionLabel: "إصدار Google Ads API",
    copyrightTemplate: "حقوق النشر © {year} مساهمو Ads OAuth2 Playground.",
    legalNotice:
      "إشعار قانوني: هذا المحتوى لأغراض توضيحية فقط ولا يُعد استشارة قانونية. قد تتطلب القوانين المحلية شروطاً إضافية.",
    aboutLinkLabel: "حول",
    privacyLinkLabel: "سياسة الخصوصية",
    cookiesLinkLabel: "سياسة ملفات تعريف الارتباط",
    closeLabel: "إغلاق",
    documents: {
      about: {
        title: "حول المشروع",
        paragraphs: [
          "Google Ads OAuth2 Playground أداة خفيفة لاختبار مصادقة OAuth2 وقائمة الحسابات المتاحة ومعاينة مؤشرات الحملات.",
          "يتم تطوير التطبيق كمشروع مفتوح المصدر لسيناريوهات التطوير وضمان الجودة والتحقق من التكامل.",
          "قد تفشل الاستدعاءات المباشرة من المتصفح إلى Google Ads API بسبب CORS، وعندها يمكن عرض بيانات تجريبية.",
        ],
      },
      privacy: {
        title: "سياسة الخصوصية",
        paragraphs: [
          "يعالج هذا التطبيق قيماً مثل Client ID وDeveloper Token وManager Customer ID وOAuth2 access token لتنفيذ الإجراءات المطلوبة.",
          "يمكن حفظ تفضيلات اللغة والمظهر وحالة المصادقة المؤقتة في تخزين المتصفح/ملفات تعريف الارتباط.",
          "تُرسل طلبات API إلى نقاط Google التي تقوم بإعدادها، وتقع مسؤولية الالتزام بالقوانين المحلية على المستخدم.",
        ],
      },
      cookies: {
        title: "سياسة ملفات تعريف الارتباط",
        paragraphs: [
          "قد تُستخدم ملفات تعريف الارتباط لتذكر اللغة والمظهر وحالة تسجيل الدخول المؤقتة.",
          "هذه ملفات تعريف ارتباط وظيفية وليست مخصصة للتتبع الإعلاني في هذه الأداة.",
          "يمكنك حذف ملفات تعريف الارتباط من إعدادات المتصفح في أي وقت. تعطيلها قد يمنع حفظ بعض التفضيلات.",
        ],
      },
    },
  },
  it: {
    openSourcePrefix: "Questo progetto è open source:",
    openSourceLinkLabel: "Vedi repository",
    adsApiVersionLabel: "Versione Google Ads API",
    copyrightTemplate: "Copyright © {year} Contributori Ads OAuth2 Playground.",
    legalNotice:
      "Nota legale: questo contenuto è informativo e non costituisce consulenza legale. Le normative locali possono richiedere termini aggiuntivi.",
    aboutLinkLabel: "Informazioni",
    privacyLinkLabel: "Informativa sulla privacy",
    cookiesLinkLabel: "Cookie policy",
    closeLabel: "Chiudi",
    documents: {
      about: {
        title: "Informazioni sul progetto",
        paragraphs: [
          "Google Ads OAuth2 Playground è uno strumento leggero per testare autenticazione OAuth2, elenco account accessibili e anteprima metriche campagne.",
          "L'applicazione è mantenuta come progetto open source per sviluppo, QA e validazione integrazioni.",
          "Le chiamate dirette dal browser alla Google Ads API possono fallire per CORS. In tal caso possono essere mostrati dati di esempio.",
        ],
      },
      privacy: {
        title: "Informativa sulla privacy",
        paragraphs: [
          "Questa applicazione elabora Client ID, Developer Token, Manager Customer ID e OAuth2 access token per eseguire le azioni richieste.",
          "Lingua, tema e stato temporaneo di autenticazione possono essere salvati in storage/cookie del browser.",
          "Le richieste API sono inviate agli endpoint Google configurati da te. La conformità legale locale resta a carico dell'utente.",
        ],
      },
      cookies: {
        title: "Cookie policy",
        paragraphs: [
          "I cookie possono essere usati per ricordare lingua, tema e stato temporaneo di autenticazione.",
          "Questi cookie sono funzionali e non vengono usati per profilazione pubblicitaria in questo strumento.",
          "Puoi cancellare i cookie in qualsiasi momento dal browser. Disabilitandoli, alcune preferenze potrebbero non persistere.",
        ],
      },
    },
  },
};

export class LegalService {
  public get(language: AppLanguage): LegalTranslations {
    return LEGAL_RESOURCES[language] ?? LEGAL_RESOURCES.en;
  }
}

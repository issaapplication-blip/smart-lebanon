export const SITE_URL = "https://smart-lebanon.pages.dev/";
export const OWNER_TELEGRAM_ID = "8274857640";
export const APPROVED_GROUP_CHAT_ID = "-1005914427221";
const UPDATE_DEDUPE_TTL_MS = 10 * 60 * 1000;
const SENDER_COOLDOWN_MS = 1200;
const MAX_TRACKED_UPDATES = 1000;
const processedUpdates = new Map();
const senderLastReply = new Map();

const COPY = {
  ar: {
    welcome: "أهلًا بك في مساعد SMART LEBANON 🇱🇧\nمنصة رقمية مستقلة تساعد اللبنانيين في الداخل والاغتراب على اكتشاف المعلومات والفرص والخدمات.\n\nاختر قسمًا أو اكتب سؤالك.\nالموقع الرسمي: " + SITE_URL,
    menu: "الأقسام المتاحة حاليًا:",
    jobs: "الوظائف: لا توجد حاليًا إعلانات وظائف مباشرة منشورة ومتحقق منها على المنصة. يتوفر دليل عملي للتحقق قبل التقديم: راجع الموقع الرسمي للشركة وبيانات التواصل، وتأكد من وصف الوظيفة ومكانها والراتب وساعات العمل، واقرأ العقد وشروطه. لا تدفع رسوم توظيف ولا ترسل مستندات حساسة قبل التحقق المستقل من الجهة. راجع الدليل على: " + SITE_URL,
    education: "التعليم والمنح والدورات: لا توجد حاليًا منح أو دورات مباشرة منشورة ومتحقق منها على المنصة. قبل التقديم، تحقق من الموقع الرسمي للجهة، وشروط الأهلية والبلدان المقبولة، والمستندات المطلوبة، ولغة الدراسة، والموعد النهائي، وأي رسوم. لا ترسل وثائق حساسة إلى روابط غير موثقة. يتوفر دليل تحضيري على: " + SITE_URL,
    services: "الخدمات والمؤسسات: دليل المؤسسات والخدمات المحلية قيد الإعداد والتحقق، ولا أستطيع تأكيد جهة محددة غير منشورة على الموقع. يجب أن يتضمن أي إدراج موثوق اسم المؤسسة، ونوع الخدمة، والموقع، وقناة تواصل منشورة رسميًا، وتاريخ آخر مراجعة. " + SITE_URL,
    offers: "العروض والحسومات: لا توجد حاليًا عروض أو حسومات مباشرة منشورة ومتحقق منها على المنصة. لا تعتمد أي عرض قبل التأكد من الجهة المعلنة، والسعر أو نسبة الحسم، والشروط والاستثناءات، وتاريخ انتهاء الصلاحية، ورابط المصدر الرسمي. " + SITE_URL,
    digital: "الأدوات الرقمية والذكاء الاصطناعي: يوجد قسم مخصص للأدوات الرقمية ومصادر الذكاء الاصطناعي، لكن المحتوى التفصيلي والأدوات المحددة ما زالت قيد الإعداد والتحقق. لذلك لا أقدّم أسماء أدوات أو أسعارًا أو مزايا غير موثقة. " + SITE_URL,
    aiBasics: "الذكاء الاصطناعي هو مجال من علوم الحاسوب يطوّر أنظمة تنفّذ مهامًا تتطلب عادةً قدرات بشرية مثل فهم اللغة والتعرّف إلى الأنماط. تعمل هذه الأنظمة عبر نماذج تتعلّم أنماطًا من البيانات ثم تستخدمها لتوليد توقعات أو إجابات؛ وقد تخطئ، لذلك يجب التحقق من المعلومات المهمة وعدم مشاركة بيانات حساسة.",
    install: "لتثبيت المنصة على الهاتف: افتح الموقع في المتصفح، ثم افتح قائمة المتصفح واختر «إضافة إلى الشاشة الرئيسية» أو «تثبيت التطبيق» إذا ظهر الخيار. " + SITE_URL,
    about: "SMART LEBANON منصة رقمية مستقلة للبنان والاغتراب، بلغات العربية والإنجليزية والفرنسية. أقسامها: الوظائف، التعليم، الخدمات، العروض، والأدوات الرقمية. " + SITE_URL,
    privacy: "هذا البوت لا ينشئ حسابًا أو قاعدة بيانات للمستخدمين ولا يطلب بيانات شخصية. المحادثة تبقى ضمن Telegram وفق إعدادات وسياسات Telegram؛ لا ترسل كلمات مرور أو مستندات حساسة هنا.",
    approval: "لا أملك صلاحية تعديل الموقع أو نشر/حذف إعلانات أو إرسال إعلانات للمستخدمين. أي نشر أو تغيير إنتاجي يحتاج مراجعة وموافقة صريحة من مالك المنصة.",
    submit: "لا يوجد في النسخة المنشورة حاليًا نموذج تقديم أو قناة معتمدة لإرسال الإعلانات عبر البوت. لا ترسل بيانات شخصية أو مستندات هنا. راجع الموقع الرسمي لمعرفة التحديثات: " + SITE_URL,
    textOnly: "أستطيع حاليًا التعامل مع الرسائل النصية فقط. أرسل سؤالك كتابةً.",
    fallback: "لم أفهم المقصود بدقة. اختر أحد الأقسام أدناه أو أعد صياغة السؤال. لا أؤكد فرصًا أو أسعارًا أو جهات غير منشورة ومتحققًا منها.",
    language: "اختر لغة الرد:"
  },
  en: {
    welcome: "Welcome to the SMART LEBANON assistant 🇱🇧\nAn independent digital platform helping people in Lebanon and the diaspora discover information, opportunities and services.\n\nChoose a section or type your question.\nOfficial website: " + SITE_URL,
    menu: "Available sections:",
    jobs: "Jobs: there are currently no verified live job listings published on the platform. The practical guide recommends checking the employer’s official website and contact details, job description, location, salary, working hours and written contract. Do not pay recruitment fees or send sensitive documents before independently verifying the employer. Guide: " + SITE_URL,
    education: "Education, scholarships and courses: there are currently no verified live scholarships or course listings published on the platform. Before applying, verify eligibility, accepted countries, required documents, language of study, deadlines and any fees on the funder’s official website. Do not send sensitive documents to unverified links. Guide: " + SITE_URL,
    services: "Services and institutions: the local directory is still being prepared and verified, so I cannot confirm a specific provider that is not published on the website. A reliable listing should include the institution name, service type, location, officially published contact channel and last-reviewed date. " + SITE_URL,
    offers: "Offers and discounts: there are currently no verified live offers published on the platform. Before relying on an offer, verify the provider, advertised price or discount, terms and exclusions, expiry date and official source link. " + SITE_URL,
    digital: "Digital tools and AI: the platform has a section for digital tools and AI resources, but its detailed content and specific tools are still being prepared and verified. I will not invent tool names, prices or features. " + SITE_URL,
    aiBasics: "Artificial intelligence is a field of computing that builds systems for tasks such as understanding language and recognizing patterns. These systems learn patterns from data and use them to produce predictions or responses. They can be wrong, so verify important information and do not share sensitive data.",
    install: "To install the platform on your phone, open the website in your browser, open the browser menu, and choose “Add to Home Screen” or “Install app” if available. " + SITE_URL,
    about: "SMART LEBANON is an independent digital platform for Lebanon and the diaspora, in Arabic, English and French. Sections: jobs, education, services, offers and digital tools. " + SITE_URL,
    privacy: "This bot does not create user accounts or a user database and does not ask for personal data. The chat remains within Telegram under Telegram's settings and policies. Do not send passwords or sensitive documents here.",
    approval: "I do not have permission to edit the website, publish or delete listings, or send announcements to users. Any publication or production change requires explicit review and approval by the platform owner.",
    submit: "There is currently no published submission form or approved bot channel for sending listings. Do not send personal data or documents here. Check the official website for updates: " + SITE_URL,
    textOnly: "I can currently process text messages only. Please type your question.",
    fallback: "I could not identify the request. Choose a section below or rephrase the question. I will not confirm unpublished or unverified opportunities, prices or providers.",
    language: "Choose a reply language:"
  },
  fr: {
    welcome: "Bienvenue dans l’assistant SMART LEBANON 🇱🇧\nUne plateforme numérique indépendante pour aider les personnes au Liban et dans la diaspora à découvrir des informations, des opportunités et des services.\n\nChoisissez une rubrique ou écrivez votre question.\nSite officiel : " + SITE_URL,
    menu: "Rubriques actuellement disponibles :",
    jobs: "Emploi : aucune offre d’emploi en direct et vérifiée n’est actuellement publiée sur la plateforme. Le guide conseille de vérifier le site officiel et les coordonnées de l’employeur, le poste, le lieu, le salaire, les horaires et le contrat écrit. Ne payez pas de frais de recrutement et n’envoyez pas de documents sensibles avant une vérification indépendante. Guide : " + SITE_URL,
    education: "Éducation, bourses et formations : aucune bourse ni formation en direct et vérifiée n’est actuellement publiée sur la plateforme. Vérifiez sur le site officiel les critères d’éligibilité, les pays acceptés, les documents requis, la langue d’étude, les délais et les frais éventuels. N’envoyez pas de documents sensibles à des liens non vérifiés. Guide : " + SITE_URL,
    services: "Services et institutions : l’annuaire local est encore en préparation et en cours de vérification. Je ne peux donc pas confirmer un prestataire qui n’est pas publié sur le site. Une fiche fiable doit indiquer le nom de l’établissement, le service, l’adresse, un contact officiellement publié et la date de dernière vérification. " + SITE_URL,
    offers: "Offres et réductions : aucune offre en direct et vérifiée n’est actuellement publiée sur la plateforme. Vérifiez le prestataire, le prix ou le taux de réduction, les conditions et exclusions, la date d’expiration et le lien officiel avant de vous fier à une offre. " + SITE_URL,
    digital: "Outils numériques et IA : la plateforme dispose d’une rubrique dédiée aux outils numériques et aux ressources d’IA, mais son contenu détaillé et les outils précis sont encore en préparation et en cours de vérification. Je n’inventerai pas de noms, de prix ou de fonctionnalités. " + SITE_URL,
    aiBasics: "L’intelligence artificielle est un domaine informatique qui développe des systèmes capables de tâches telles que comprendre le langage et reconnaître des modèles. Ces systèmes apprennent des régularités à partir de données puis produisent des prédictions ou des réponses. Ils peuvent se tromper : vérifiez les informations importantes et ne partagez pas de données sensibles.",
    install: "Pour installer la plateforme sur votre téléphone, ouvrez le site dans votre navigateur, puis le menu du navigateur et choisissez « Ajouter à l’écran d’accueil » ou « Installer l’application » si cette option est proposée. " + SITE_URL,
    about: "SMART LEBANON est une plateforme numérique indépendante pour le Liban et sa diaspora, en arabe, anglais et français. Rubriques : emploi, éducation, services, offres et outils numériques. " + SITE_URL,
    privacy: "Ce bot ne crée pas de compte ni de base de données utilisateur et ne demande pas de données personnelles. La conversation reste dans Telegram selon les paramètres et politiques de Telegram. N’envoyez pas de mots de passe ni de documents sensibles ici.",
    approval: "Je ne suis pas autorisé à modifier le site, publier ou supprimer des annonces, ni envoyer des annonces aux utilisateurs. Toute publication ou modification en production exige l’examen et l’approbation explicite du propriétaire.",
    submit: "Il n’existe actuellement aucun formulaire publié ni canal approuvé dans le bot pour soumettre des annonces. N’envoyez pas de données personnelles ni de documents ici. Consultez le site officiel pour les mises à jour : " + SITE_URL,
    textOnly: "Je peux actuellement traiter uniquement les messages texte. Écrivez votre question.",
    fallback: "Je n’ai pas identifié précisément votre demande. Choisissez une rubrique ci-dessous ou reformulez votre question. Je ne confirmerai pas d’opportunités, de prix ou de prestataires non publiés et vérifiés.",
    language: "Choisissez la langue de réponse :"
  }
};

const TOPICS = ["jobs", "education", "services", "offers", "digital"];

export function detectLanguage(value = "") {
  const text = value.trim().toLowerCase();
  if (/^\/(start|help|menu|about|privacy)$/.test(text)) return "ar";
  if (/[\u0600-\u06FF]/.test(value)) return "ar";
  if (/[àâçéèêëîïôùûüÿœ]/i.test(value) || /\b(bienvenue|plateforme|rubriques|choisissez|bonjour|bonsoir|merci|emploi|travail|formation|bourse|service|offre|réduction|rubrique|installer|langue|éducation|outils|confidentialité|annuaire|comment|pourquoi|quand|où|vous|votre|vos|nous|je|cherche|chercher|trouver|besoin|avec|dans|pour|sur|une|des|les|est|suis|mon|ma|mes|quel|quelle|quels|quelles|faire|peux|pouvez)\b/i.test(value)) return "fr";
  if (/[A-Za-zÀ-ÿ]/.test(value)) return "en";
  return "ar";
}

export function menuKeyboard(lang = "ar") {
  const labels = {
    ar: ["الوظائف", "التعليم والمنح", "الخدمات", "العروض والحسومات", "الأدوات الرقمية", "عن المنصة", "تثبيت المنصة", "الخصوصية", "اللغة"],
    en: ["Jobs", "Education", "Services", "Offers", "Digital tools", "About", "Install", "Privacy", "Language"],
    fr: ["Emploi", "Éducation", "Services", "Offres", "Outils numériques", "À propos", "Installer", "Confidentialité", "Langue"]
  }[lang];
  return {
    keyboard: [
      [{ text: labels[0] }, { text: labels[1] }],
      [{ text: labels[2] }, { text: labels[3] }],
      [{ text: labels[4] }, { text: labels[5] }],
      [{ text: labels[6] }, { text: labels[7] }],
      [{ text: labels[8] }]
    ],
    resize_keyboard: true,
    is_persistent: true
  };
}

export function languageKeyboard() {
  return {
    keyboard: [[{ text: "العربية" }, { text: "English" }, { text: "Français" }]],
    resize_keyboard: true,
    one_time_keyboard: true
  };
}

export function classifyTopics(value = "") {
  const t = value.toLowerCase();
  if (/(اختبار|فحص|تجربة|technical test|test|check|ping|status|responding|response)/.test(t) && /(بوت|مساعد|منصة|موقع|ربط|استجابة|bot|assistant|platform|website|connection|respond)/.test(t)) return [];
  const topics = [];
  if (/وظائ|وظيف|توظيف|عرض عمل|عرض وظيفي|إعلان وظيفة|اعلان وظيفة|فرص? عمل|أبحث عن عمل|ابحث عن عمل|عمل عن بعد|سوق العمل|بدي شغل|أريد شغل|اريد شغل|بدور على شغل|looking for work|find work|remote work|work from home|job opening|travail|poste|stage|job|career|vacan|employment|emploi|recrut/.test(t)) topics.push("jobs");
  if (/تعليم|منح|دور|جامعة|دراس|scholar|educat|éducation|course|study|formation|bourse|étude|cours/.test(t)) topics.push("education");
  if (/خدم|مؤسس|شركة|دليل|service|institution|local|annuaire/.test(t)) topics.push("services");
  const commercialText = t.replace(/عرض\s+(?:عمل|(?:ال)?وظيف)|عروض\s+(?:عمل|(?:ال)?وظيف)|job offers?|offer (?:for|of) (?:a )?job|offer of employment|offres? d['’]emploi|offres? de travail/gi, " ");
  if (/عرض(?!\s*(?:عمل|(?:ال)?وظيف))|عروض(?!\s*(?:عمل|(?:ال)?وظيف))|حسم|خصم|تنزيل|discount|offer|promotion|réduction|promo|offre/.test(commercialText)) topics.push("offers");
  if (/أدوات|أداة|رقمي|ذكاء|اصطناعي|تقنية المعلومات|تكنولوجيا|tool|digital|technology|artificial intelligence|\bai\b|outil|numérique|technologie|intelligence artificielle/.test(t)) topics.push("digital");
  return topics;
}

export function classifyTopic(value = "") {
  return classifyTopics(value)[0] ?? null;
}

export function buildResponse(value = "", requestedLanguage) {
  const lang = COPY[requestedLanguage] ? requestedLanguage : detectLanguage(value);
  const t = value.trim().toLowerCase();
  const copy = COPY[lang];
  if (/^(العربية|arabic)$/.test(t)) return { text: COPY.ar.welcome + "\n\n" + COPY.ar.menu, reply_markup: menuKeyboard("ar") };
  if (/^(english|anglais)$/.test(t)) return { text: COPY.en.welcome + "\n\n" + COPY.en.menu, reply_markup: menuKeyboard("en") };
  if (/^(français|francais|french)$/.test(t)) return { text: COPY.fr.welcome + "\n\n" + COPY.fr.menu, reply_markup: menuKeyboard("fr") };

  if (/^\/(start|help|menu)(?:@\w+)?(?:\s|$)/.test(t) || /^(مرحبا|أهلا|اهلا|hello|hi|salut|bonjour)(?:\s|$|[!,.؟])/.test(t)) {
    return { text: copy.welcome + "\n\n" + copy.menu, reply_markup: menuKeyboard(lang) };
  }
  if (/^\/language\b/.test(t) || /^(اللغة|language|langue)$/.test(t)) {
    return { text: copy.language, reply_markup: languageKeyboard() };
  }
  if (/^\/(ar|en|fr)\b/.test(t)) {
    const chosen = t.slice(1, 3);
    return { text: COPY[chosen].welcome + "\n\n" + COPY[chosen].menu, reply_markup: menuKeyboard(chosen) };
  }
  if (/^\/(about|startabout)\b/.test(t) || /^(about|à propos|a propos)$/.test(t) || /عن المنصة|ما هي المنصة|ما هي منصة|ماذا تقدم المنصة|شو بتقدم المنصة|ما الذي تقدمه المنصة|أقسام المنصة|خدمات المنصة|about smart|what is smart lebanon|what does (?:(?:this|the) )?platform offer|what services does smart lebanon provide|platform sections|présentez smart lebanon|que propose la plateforme|quels services.*plateforme|rubriques de la plateforme|qu['’]est-ce que smart lebanon/.test(t)) {
    return { text: copy.about, reply_markup: menuKeyboard(lang) };
  }
  if (/^\/(privacy)\b/.test(t) || /خصوصية|بياناتي|privacy|confidentialité|données personnelles/.test(t)) {
    return { text: copy.privacy, reply_markup: menuKeyboard(lang) };
  }
  if (/^\/(admin|publish|delete)\b/.test(t) || /انشر|نشر إعلان|احذف إعلان|عدّل الموقع|تعديل الموقع|publish|delete listing|edit website|publier|supprimer une annonce|modifier le site/.test(t)) {
    return { text: copy.approval, reply_markup: menuKeyboard(lang) };
  }
  if (/تقديم إعلان|تقديم فرصة|أرسل إعلان|إضافة فرصة|إضافة إعلان|submit (?:a|an) (?:listing|opportunity|offer)|add (?:a|an) listing|send (?:a|an) opportunity|soumettre (?:une|un) annonce|ajouter (?:une|un) annonce/.test(t)) {
    return { text: copy.submit, reply_markup: menuKeyboard(lang) };
  }
  if (/تثبيت|ثبت التطبيق|install|add to home|installer/.test(t)) {
    return { text: copy.install, reply_markup: menuKeyboard(lang) };
  }
  const asksAiBasics = /ما هو الذكاء الاصطناعي|كيف يعمل الذكاء الاصطناعي|اشرح الذكاء الاصطناعي|تعريف الذكاء الاصطناعي|what is artificial intelligence|how does ai work|explain ai|define ai|qu['’]est-ce que l['’]intelligence artificielle|comment fonctionne l['’]intelligence artificielle|expliquez l['’]ia|définir l['’]ia/i.test(t);
  const topics = classifyTopics(t);
  if (asksAiBasics) {
    const otherAnswers = topics.filter(topic => topic !== "digital").map(topic => copy[topic]);
    return { text: [copy.aiBasics, ...otherAnswers].join("\n\n"), reply_markup: menuKeyboard(lang) };
  }
  if (topics.length) return { text: topics.map(topic => copy[topic]).join("\n\n"), reply_markup: menuKeyboard(lang) };
  return { text: copy.fallback + "\n\n" + copy.menu, reply_markup: menuKeyboard(lang) };
}

export function isOwnerUpdate(update) {
  const sender = update?.message?.from?.id;
  return String(sender ?? "") === OWNER_TELEGRAM_ID;
}

export function isPrivateCustomerUpdate(update) {
  const message = update?.message;
  return Boolean(message?.chat?.type === "private" &&
    Number.isInteger(message?.from?.id) && message.from.is_bot !== true);
}

export function isApprovedGroupUpdate(update) {
  const message = update?.message;
  return Boolean(
    message?.chat?.type === "supergroup" &&
    String(message.chat.id) === APPROVED_GROUP_CHAT_ID &&
    Number.isInteger(message?.from?.id) &&
    message.from.is_bot !== true
  );
}

export function isOwnerGroupIdRequest(update) {
  const message = update?.message;
  return Boolean(
    ["group", "supergroup"].includes(message?.chat?.type) &&
    String(message?.from?.id ?? "") === OWNER_TELEGRAM_ID &&
    typeof message?.text === "string" &&
    /^\/groupid(?:@\w+)?(?:\s|$)/i.test(message.text.trim())
  );
}

// Best-effort deduplication within one Worker isolate; it is not durable storage.
export function claimUpdateOnce(updateId, now = Date.now()) {
  if (!Number.isInteger(updateId)) return true;
  for (const [id, seenAt] of processedUpdates) {
    if (now - seenAt > UPDATE_DEDUPE_TTL_MS) processedUpdates.delete(id);
  }
  if (processedUpdates.has(updateId)) return false;
  processedUpdates.set(updateId, now);
  while (processedUpdates.size > MAX_TRACKED_UPDATES) {
    processedUpdates.delete(processedUpdates.keys().next().value);
  }
  return true;
}

export function releaseUpdateClaim(updateId) {
  if (Number.isInteger(updateId)) processedUpdates.delete(updateId);
}

export function isSenderRateLimited(senderId, now = Date.now()) {
  const key = String(senderId ?? "");
  if (!key) return true;
  const last = senderLastReply.get(key);
  if (last !== undefined && now - last < SENDER_COOLDOWN_MS) return true;
  senderLastReply.set(key, now);
  if (senderLastReply.size > MAX_TRACKED_UPDATES) {
    senderLastReply.delete(senderLastReply.keys().next().value);
  }
  return false;
}

export function releaseSenderRateLimit(senderId) {
  const key = String(senderId ?? "");
  if (key) senderLastReply.delete(key);
}

async function readLimitedBody(request, maxBytes) {
  if (!request.body) return { text: "", tooLarge: false };
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return { text: "", tooLarge: true };
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { text: new TextDecoder().decode(bytes), tooLarge: false };
}

async function telegram(env, method, payload) {
  const response = await fetch("https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/" + method, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000)
  });
  return response;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const secretPath = env.TELEGRAM_WEBHOOK_PATH;
    if (!env.TELEGRAM_BOT_TOKEN || !secretPath) return new Response("Worker configuration incomplete", { status: 503 });
    if (request.method === "GET" && url.pathname === "/health") return new Response("SMART LEBANON Telegram assistant is running");
    if (url.pathname !== "/" + secretPath) return new Response("Not found", { status: 404 });
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
    if (request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== secretPath) return new Response("Unauthorized", { status: 401 });
    if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) return new Response("Unsupported media type", { status: 415 });
    const length = Number(request.headers.get("content-length") || 0);
    if (length > 16384) return new Response("Payload too large", { status: 413 });

    let rawBody;
    try {
      const body = await readLimitedBody(request, 16384);
      if (body.tooLarge) return new Response("Payload too large", { status: 413 });
      rawBody = body.text;
    } catch {
      return new Response("Bad request", { status: 400 });
    }
    let update;
    try { update = JSON.parse(rawBody); } catch { return new Response("Bad request", { status: 400 }); }
    const message = update?.message;
    // Legacy owner-only group-ID diagnostic; normal group traffic is accepted only
    // for the single verified SMART LEBANON supergroup below.
    if (isOwnerGroupIdRequest(update)) {
      if (!claimUpdateOnce(update.update_id)) return new Response("OK");
      try {
        const group = message.chat;
        const sent = await telegram(env, "sendMessage", {
          chat_id: OWNER_TELEGRAM_ID,
          text: "بيانات مجموعة SMART LEBANON للتحقق:\nاسم المجموعة: " +
            String(group.title || "غير متاح") + "\nمعرّف المجموعة: " + String(group.id)
        });
        if (!sent.ok) {
          releaseUpdateClaim(update.update_id);
          console.error("Telegram group diagnostic DM failed with status", sent.status);
          return new Response("Telegram delivery failed", { status: 502 });
        }
      } catch (error) {
        releaseUpdateClaim(update.update_id);
        console.error("Telegram group diagnostic failed", error instanceof Error ? error.message : "unknown error");
        return new Response("Telegram delivery failed", { status: 502 });
      }
      return new Response("OK");
    }
    // Answer private chats from all real users, plus exactly one verified SMART LEBANON supergroup.
    const approvedGroup = isApprovedGroupUpdate(update);
    if (!approvedGroup && !isPrivateCustomerUpdate(update)) return new Response("OK");
    if (!claimUpdateOnce(update.update_id)) return new Response("OK");
    if (isSenderRateLimited(message.from.id)) return new Response("OK");
    try {
      const contentHint = typeof message.text === "string" ? message.text : (typeof message.caption === "string" ? message.caption : "");
      const detectedLanguage = detectLanguage(contentHint);
      const result = typeof message.text === "string"
        ? (isOwnerUpdate(update) && (message.text.trim() === "/admin" || message.text.trim().startsWith("/admin@"))
          ? { text: "تم التحقق من حساب المالك. وضع البوت الحالي للردود العامة فقط؛ لا توجد أوامر نشر أو تعديل مفعّلة.", reply_markup: menuKeyboard("ar") }
          : buildResponse(message.text.slice(0, 3000)))
        : { text: COPY[detectedLanguage].textOnly, reply_markup: menuKeyboard(detectedLanguage) };
      const sent = await telegram(env, "sendMessage", {
        chat_id: message.chat.id,
        ...(approvedGroup ? { text: result.text, reply_to_message_id: message.message_id } : result),
        disable_web_page_preview: true
      });
      if (!sent.ok) {
        releaseUpdateClaim(update.update_id);
        releaseSenderRateLimit(message.from.id);
        console.error("Telegram sendMessage failed with status", sent.status);
        return new Response("Telegram delivery failed", { status: 502 });
      }
      return new Response("OK");
    } catch (error) {
      releaseUpdateClaim(update.update_id);
      releaseSenderRateLimit(message.from.id);
      console.error("Telegram update handling failed", error instanceof Error ? error.message : "unknown error");
      return new Response("Telegram delivery failed", { status: 502 });
    }
  }
};

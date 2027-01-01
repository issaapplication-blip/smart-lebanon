import test from "node:test";
import assert from "node:assert/strict";
import {
  SITE_URL,
  OWNER_TELEGRAM_ID,
  detectLanguage,
  classifyTopic,
  classifyTopics,
  buildResponse,
  menuKeyboard,
  languageKeyboard,
  isOwnerUpdate,
  isPrivateCustomerUpdate,
  isOwnerGroupIdRequest,
  isApprovedGroupUpdate,
  claimUpdateOnce,
  isSenderRateLimited,
  releaseUpdateClaim,
  releaseSenderRateLimit
} from "../bot/worker.js";
import worker from "../bot/worker.js";

test("bot knowledge links only to the official SMART LEBANON site", () => {
  assert.equal(SITE_URL, "https://smart-lebanon.pages.dev/");
});

test("all real users can use private bot chats; owner identity stays separate", () => {
  assert.equal(OWNER_TELEGRAM_ID, "8274857640");
  assert.equal(isOwnerUpdate({ message: { from: { id: 8274857640 } } }), true);
  assert.equal(isOwnerUpdate({ message: { from: { id: 761945879 } } }), false);
  assert.equal(isPrivateCustomerUpdate({ message: { chat: { type: "private" }, from: { id: 8274857640 } } }), true);
  assert.equal(isPrivateCustomerUpdate({ message: { chat: { type: "private" }, from: { id: 761945879 } } }), true);
  assert.equal(isPrivateCustomerUpdate({ message: { chat: { type: "group" }, from: { id: 761945879 } } }), false);
  assert.equal(isPrivateCustomerUpdate({ message: { chat: { type: "private" }, from: { id: 761945879, is_bot: true } } }), false);
  assert.equal(isPrivateCustomerUpdate({ callback_query: { from: { id: 8274857640 } } }), false);
  assert.equal(isOwnerGroupIdRequest({ message: { chat: { type: "supergroup", id: -100123 }, from: { id: 8274857640 }, text: "/groupid@SmartLebanon_AssistantBot" } }), true);
  assert.equal(isOwnerGroupIdRequest({ message: { chat: { type: "group", id: -123 }, from: { id: 761945879 }, text: "/groupid" } }), false);
  assert.equal(isOwnerGroupIdRequest({ message: { chat: { type: "private", id: 8274857640 }, from: { id: 8274857640 }, text: "/groupid" } }), false);
  assert.equal(isApprovedGroupUpdate({ message: { chat: { type: "supergroup", id: -1005914427221 }, from: { id: 761945879 } } }), true);
  assert.equal(isApprovedGroupUpdate({ message: { chat: { type: "supergroup", id: -1009999999999 }, from: { id: 761945879 } } }), false);
  assert.equal(isApprovedGroupUpdate({ message: { chat: { type: "group", id: -1005914427221 }, from: { id: 761945879 } } }), false);
  assert.equal(isApprovedGroupUpdate({ message: { chat: { type: "supergroup", id: -1005914427221 }, from: { id: 761945879, is_bot: true } } }), false);
});

test("webhook updates are deduplicated and senders have a short cooldown", () => {
  assert.equal(claimUpdateOnce(990001, 10000), true);
  assert.equal(claimUpdateOnce(990001, 10001), false);
  assert.equal(claimUpdateOnce(990002, 10002), true);
  assert.equal(isSenderRateLimited(990001, 20000), false);
  assert.equal(isSenderRateLimited(990001, 20500), true);
  assert.equal(isSenderRateLimited(990001, 22000), false);
  assert.equal(claimUpdateOnce(990003, 30000), true);
  releaseUpdateClaim(990003);
  assert.equal(claimUpdateOnce(990003, 30001), true);
  assert.equal(isSenderRateLimited(990004, 30000), false);
  releaseSenderRateLimit(990004);
  assert.equal(isSenderRateLimited(990004, 30001), false);
});

test("language detection supports Arabic, English and French", () => {
  assert.equal(detectLanguage("مرحبا"), "ar");
  assert.equal(detectLanguage("Hello, jobs"), "en");
  assert.equal(detectLanguage("Bonjour, je cherche un emploi"), "fr");
  assert.equal(detectLanguage("Bienvenue dans l’assistant SMART LEBANON"), "fr");
  assert.equal(detectLanguage("Comment utiliser la plateforme au Liban ?"), "fr");
  assert.equal(detectLanguage("How can I use this platform?"), "en");
  assert.equal(detectLanguage("/start"), "ar");
  assert.match(buildResponse("Français").text, /Bienvenue/);
  assert.match(buildResponse("English").text, /Welcome/);
});

test("the default /start greeting is Arabic for the Lebanon-first deployment", () => {
  assert.match(buildResponse("/start").text, /أهلًا بك في مساعد SMART LEBANON/);
});

test("topic classification recognises all five platform categories", () => {
  assert.equal(classifyTopic("أبحث عن وظيفة"), "jobs");
  assert.equal(classifyTopic("scholarship application"), "education");
  assert.equal(classifyTopic("خدمات محلية"), "services");
  assert.equal(classifyTopic("discount offer"), "offers");
  assert.equal(classifyTopic("أدوات الذكاء الاصطناعي"), "digital");
  assert.equal(classifyTopic("Je cherche un travail"), "jobs");
  assert.equal(classifyTopic("كيف يعمل الذكاء الاصطناعي؟"), "digital");
  assert.equal(classifyTopic("I am looking for work in Beirut"), "jobs");
  assert.equal(classifyTopic("كيف يعمل البوت؟"), null);
  assert.equal(classifyTopic("هل توجد وظائف على المنصة؟"), "jobs");
  assert.match(buildResponse("هل توجد وظائف على المنصة؟", "ar").text, /لا توجد حاليًا إعلانات وظائف مباشرة/);
  assert.match(buildResponse("ماذا تقدم المنصة؟", "ar").text, /SMART LEBANON منصة رقمية مستقلة/);
  assert.match(buildResponse("What does the platform offer?", "en").text, /independent digital platform/);
  assert.match(buildResponse("Que propose la plateforme ?", "fr").text, /plateforme numérique indépendante/);
  assert.deepEqual(classifyTopics("كيف أتحقق من عرض عمل؟"), ["jobs"]);
  assert.deepEqual(classifyTopics("Comment vérifier une offre d’emploi ?"), ["jobs"]);
  assert.deepEqual(classifyTopics("I received a job offer and a discount"), ["jobs", "offers"]);
  assert.deepEqual(classifyTopics("كيف يعمل الذكاء الاصطناعي؟ وهل توجد وظائف مؤكدة الآن؟"), ["jobs", "digital"]);
  assert.match(buildResponse("كيف يعمل الذكاء الاصطناعي؟", "ar").text, /هو مجال من علوم الحاسوب/);
  assert.match(buildResponse("How does AI work?", "en").text, /field of computing/);
  assert.match(buildResponse("Comment fonctionne l’intelligence artificielle ?", "fr").text, /domaine informatique/);
});

test("generic technical test messages are not misclassified as digital-tool requests", () => {
  assert.equal(classifyTopic("اختبار تقني: هل يعمل البوت؟"), null);
  assert.equal(classifyTopic("technical test: is the bot responding?"), null);
  assert.equal(classifyTopic("أريد أدوات تقنية مجانية"), "digital");
  assert.equal(classifyTopic("free digital tools"), "digital");
  assert.match(buildResponse("اختبار تقني: هل يعمل البوت؟", "ar").text, /لم أفهم المقصود بدقة/);
});

test("job and scholarship application questions do not trigger listing-submission guidance", () => {
  const job = buildResponse("أبحث عن وظيفة في بيروت، ما الذي يجب أن أتحقق منه قبل التقديم؟", "ar").text;
  const scholarship = buildResponse("How do I apply for a scholarship?", "en").text;
  assert.match(job, /الموقع الرسمي للشركة/);
  assert.doesNotMatch(job, /لا يوجد في النسخة المنشورة حاليًا نموذج تقديم/);
  assert.match(scholarship, /verify eligibility/);
  assert.doesNotMatch(scholarship, /no published submission form/);
  assert.match(buildResponse("أريد تقديم إعلان وظيفة", "ar").text, /لا يوجد في النسخة المنشورة حاليًا نموذج تقديم/);
});

test("the bot gives actionable, platform-aligned guidance without claiming live listings", () => {
  assert.match(buildResponse("كيف أتحقق من عرض عمل؟", "ar").text, /الموقع الرسمي للشركة/);
  assert.doesNotMatch(buildResponse("كيف أتحقق من عرض عمل؟", "ar").text, /العروض والحسومات/);
  const combined = buildResponse("كيف يعمل الذكاء الاصطناعي؟ وهل توجد وظائف مؤكدة الآن؟", "ar").text;
  assert.match(combined, /الذكاء الاصطناعي هو مجال/);
  assert.match(combined, /لا توجد حاليًا إعلانات وظائف مباشرة/);
  assert.match(buildResponse("How do I verify a scholarship?", "en").text, /eligibility, accepted countries/);
  assert.match(buildResponse("Comment vérifier une offre ?", "fr").text, /lien officiel/);
  assert.doesNotMatch(buildResponse("Comment vérifier une offre d’emploi ?", "fr").text, /Offres et réductions/);
});

test("the bot never invents live listings or discounts", () => {
  const jobs = buildResponse("أحدث الوظائف", "ar").text;
  const offers = buildResponse("current discounts", "en").text;
  assert.match(jobs, /لا توجد حاليًا إعلانات وظائف مباشرة منشورة ومتحقق منها/);
  assert.match(offers, /there are currently no verified live offers published/);
});

test("administrative publication requests are refused", () => {
  assert.match(buildResponse("انشر إعلان وظيفة", "ar").text, /لا أملك صلاحية تعديل الموقع/);
  assert.match(buildResponse("publish a listing", "en").text, /do not have permission/);
});

test("reply keyboards expose category and language choices", () => {
  assert.equal(menuKeyboard("ar").keyboard.length, 5);
  assert.equal(menuKeyboard("en").keyboard[0][0].text, "Jobs");
  assert.equal(languageKeyboard().keyboard[0][2].text, "Français");
});


function webhookRequest(path, update, secret = "qa-webhook-secret") {
  return new Request("https://worker.test/" + path, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "X-Telegram-Bot-Api-Secret-Token": secret
    },
    body: typeof update === "string" ? update : JSON.stringify(update)
  });
}

const testEnv = {
  TELEGRAM_BOT_TOKEN: "test-token-not-real",
  TELEGRAM_WEBHOOK_PATH: "qa-webhook-secret"
};

test("webhook health and request guards reject invalid methods, paths, headers and content types", async () => {
  const health = await worker.fetch(new Request("https://worker.test/health"), testEnv);
  assert.equal(health.status, 200);
  const wrongPath = await worker.fetch(new Request("https://worker.test/wrong", { method: "POST" }), testEnv);
  assert.equal(wrongPath.status, 404);
  const wrongMethod = await worker.fetch(new Request("https://worker.test/qa-webhook-secret", { method: "GET" }), testEnv);
  assert.equal(wrongMethod.status, 405);
  const wrongSecret = await worker.fetch(webhookRequest("qa-webhook-secret", "{}", "wrong"), testEnv);
  assert.equal(wrongSecret.status, 401);
  const wrongType = await worker.fetch(new Request("https://worker.test/qa-webhook-secret", {
    method: "POST",
    headers: { "X-Telegram-Bot-Api-Secret-Token": "qa-webhook-secret", "content-type": "text/plain" },
    body: "{}"
  }), testEnv);
  assert.equal(wrongType.status, 415);
});

test("webhook rejects malformed and oversized JSON before processing", async () => {
  const malformed = await worker.fetch(webhookRequest("qa-webhook-secret", "{"), testEnv);
  assert.equal(malformed.status, 400);
  const oversized = await worker.fetch(webhookRequest("qa-webhook-secret", " ".repeat(16385)), testEnv);
  assert.equal(oversized.status, 413);
});

test("private chat sends localized menu responses to the correct Telegram user", async () => {
  const originalFetch = globalThis.fetch;
  let calledUrl = "";
  let payload;
  globalThis.fetch = async (url, options) => {
    calledUrl = String(url);
    payload = JSON.parse(options.body);
    return new Response(JSON.stringify({ ok: true, result: { message_id: 1 } }), { status: 200 });
  };
  try {
    const update = { update_id: 880001, message: { message_id: 51, text: "/start", chat: { id: 761945879, type: "private" }, from: { id: 761945879, is_bot: false } } };
    const response = await worker.fetch(webhookRequest("qa-webhook-secret", update), testEnv);
    assert.equal(response.status, 200);
    assert.match(calledUrl, /sendMessage$/);
    assert.equal(payload.chat_id, 761945879);
    assert.match(payload.text, /أهلًا بك في مساعد SMART LEBANON/);
    assert.equal(payload.reply_markup.keyboard.length, 5);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("only the verified supergroup receives replies, linked to the triggering message", async () => {
  const originalFetch = globalThis.fetch;
  let payload;
  let calls = 0;
  globalThis.fetch = async (_url, options) => {
    calls++;
    payload = JSON.parse(options.body);
    return new Response(JSON.stringify({ ok: true, result: { message_id: 2 } }), { status: 200 });
  };
  try {
    const approved = { update_id: 880002, message: { message_id: 77, text: "كيف أتحقق من عرض عمل؟", chat: { id: -1005914427221, type: "supergroup" }, from: { id: 761945880, is_bot: false } } };
    const response = await worker.fetch(webhookRequest("qa-webhook-secret", approved), testEnv);
    assert.equal(response.status, 200);
    assert.equal(payload.chat_id, -1005914427221);
    assert.equal(payload.reply_to_message_id, 77);
    assert.equal(payload.reply_markup, undefined);
    const otherGroup = { update_id: 880003, message: { message_id: 78, text: "hello", chat: { id: -1009999999999, type: "supergroup" }, from: { id: 761945879, is_bot: false } } };
    const ignored = await worker.fetch(webhookRequest("qa-webhook-secret", otherGroup), testEnv);
    assert.equal(ignored.status, 200);
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Telegram delivery failures return a retryable status and release dedupe and cooldown claims", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return calls === 1
      ? new Response(JSON.stringify({ ok: false, description: "temporary Telegram failure" }), { status: 500 })
      : new Response(JSON.stringify({ ok: true, result: { message_id: 3 } }), { status: 200 });
  };
  try {
    const update = { update_id: 880004, message: { message_id: 79, text: "مرحبا", chat: { id: 761945879, type: "private" }, from: { id: 761945881, is_bot: false } } };
    const first = await worker.fetch(webhookRequest("qa-webhook-secret", update), testEnv);
    assert.equal(first.status, 502);
    const retry = await worker.fetch(webhookRequest("qa-webhook-secret", update), testEnv);
    assert.equal(retry.status, 200);
    assert.equal(calls, 2);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("successful webhook updates are deduplicated and do not send duplicate replies", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return new Response(JSON.stringify({ ok: true, result: { message_id: 4 } }), { status: 200 });
  };
  try {
    const update = { update_id: 880005, message: { message_id: 80, text: "مرحبا", chat: { id: 761945879, type: "private" }, from: { id: 761945882, is_bot: false } } };
    assert.equal((await worker.fetch(webhookRequest("qa-webhook-secret", update), testEnv)).status, 200);
    assert.equal((await worker.fetch(webhookRequest("qa-webhook-secret", update), testEnv)).status, 200);
    assert.equal(calls, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

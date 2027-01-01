import test from "node:test";
import assert from "node:assert/strict";
import {
  SITE_URL,
  OWNER_TELEGRAM_ID,
  detectLanguage,
  classifyTopic,
  buildResponse,
  menuKeyboard,
  languageKeyboard,
  isOwnerUpdate,
  isPrivateCustomerUpdate,
  isOwnerGroupIdRequest,
  isApprovedGroupUpdate,
  claimUpdateOnce,
  isSenderRateLimited
} from "../bot/worker.js";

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
});

test("language detection supports Arabic, English and French", () => {
  assert.equal(detectLanguage("مرحبا"), "ar");
  assert.equal(detectLanguage("Hello, jobs"), "en");
  assert.equal(detectLanguage("Bonjour, je cherche un emploi"), "fr");
  assert.equal(detectLanguage("Bienvenue dans l’assistant SMART LEBANON"), "fr");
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
  assert.match(buildResponse("How do I verify a scholarship?", "en").text, /eligibility, accepted countries/);
  assert.match(buildResponse("Comment vérifier une offre ?", "fr").text, /lien officiel/);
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

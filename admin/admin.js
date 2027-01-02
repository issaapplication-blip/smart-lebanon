const $ = (id) => document.getElementById(id);
const categoryNames = { jobs: "الوظائف", education: "التعليم والمنح", services: "الخدمات والمؤسسات", offers: "العروض والحسومات", digital: "الأدوات الرقمية" };
let items = [];
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]); }
function statusName(status) { return ({ draft:"مسودة", published:"منشور", archived:"مؤرشف" })[status] || status; }
async function api(path, options = {}) {
  const response = await fetch(path, { credentials:"same-origin", cache:"no-store", ...options, headers:{ "content-type":"application/json", ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "تعذر تنفيذ الطلب");
  return data;
}
function feedback(message, error = false) { $("feedback").textContent = message; $("feedback").style.color = error ? "#a02d2d" : "#087a3e"; }
function renderItems() {
  const filter = $("status-filter").value;
  const visible = items.filter((item) => filter === "all" || item.status === filter);
  $("items-body").innerHTML = visible.length ? visible.map((item) => `<tr>
    <td><strong>${escapeHtml(item.title)}</strong><small><a href="${escapeHtml(item.source_url)}" target="_blank" rel="noopener">مصدر الإدراج ↗</a></small></td>
    <td>${escapeHtml(categoryNames[item.category] || item.category)}</td>
    <td><span class="status status-${escapeHtml(item.status)}">${statusName(item.status)}</span></td>
    <td>${escapeHtml((item.updated_at || "").slice(0,10))}</td>
    <td><div class="row-actions"><button data-edit="${escapeHtml(item.id)}">تعديل</button><button data-archive="${escapeHtml(item.id)}">أرشفة</button></div></td>
  </tr>`).join("") : '<tr><td colspan="5">لا توجد إدراجات في هذه الحالة.</td></tr>';
}
function resetForm() { $("item-form").reset(); $("item-id").value = ""; $("item-form").hidden = true; }
function editItem(item) {
  $("item-id").value = item.id; $("category").value = item.category; $("title").value = item.title;
  $("description").value = item.description; $("source-url").value = item.source_url;
  $("verified-at").value = item.verified_at || ""; $("expires-at").value = item.expires_at || "";
  $("status").value = item.status; $("item-form").hidden = false; $("item-form").scrollIntoView({ behavior:"smooth", block:"center" });
}
async function refresh() {
  feedback("جارٍ تحديث بيانات الإدارة…");
  const [healthResult, itemsResult, monitorResult, auditResult] = await Promise.allSettled([
    api("/api/admin/health"),
    api("/api/admin/items"),
    api("/api/admin/monitor"),
    api("/api/admin/audit")
  ]);
  const errors = [];

  if (monitorResult.status === "fulfilled") {
    const monitor = monitorResult.value;
    $("site-state").textContent = monitor.site?.ok ? "متصل" : "غير متاح";
    $("bot-state").textContent = monitor.telegram_bot?.ok ? "يستجيب" : "غير متاح";
    $("bot-detail").textContent = monitor.telegram_bot?.ok ? "HTTP " + monitor.telegram_bot.status : "تعذر فحص /health";
    $("ci-state").textContent = monitor.github_actions?.ok
      ? (monitor.github_actions.conclusion || monitor.github_actions.status || "متاح")
      : "غير متاح";
    $("ci-detail").innerHTML = monitor.github_actions?.url
      ? '<a href="' + escapeHtml(monitor.github_actions.url) + '" target="_blank" rel="noopener">فتح آخر تشغيل ↗</a>'
      : "تعذر قراءة GitHub Actions";
    if (!monitor.site?.ok) errors.push("فحص الموقع");
    if (!monitor.telegram_bot?.ok) errors.push("فحص Telegram");
    if (!monitor.github_actions?.ok) errors.push("فحص GitHub Actions");
  } else {
    $("site-state").textContent = "تعذر الفحص";
    $("bot-state").textContent = "تعذر الفحص";
    $("ci-state").textContent = "تعذر الفحص";
    $("bot-detail").textContent = "تعذر الاتصال بواجهة المراقبة";
    $("ci-detail").textContent = "تعذر الاتصال بواجهة المراقبة";
    errors.push("واجهة المراقبة");
  }

  if (healthResult.status === "fulfilled") {
    const health = healthResult.value;
    $("db-state").textContent = "متصلة";
    $("db-detail").textContent = "آخر فحص: " + new Date(health.checked_at).toLocaleTimeString("ar-LB");
    $("total-count").textContent = health.content?.total ?? 0;
    $("published-count").textContent = health.content?.published ?? 0;
    $("audit-count").textContent = "عمليات مسجلة: " + (health.audit_events ?? 0);
  } else {
    $("db-state").textContent = "فشل الفحص";
    $("db-detail").textContent = "تعذر قراءة قاعدة المحتوى";
    errors.push("قاعدة المحتوى");
  }

  if (itemsResult.status === "fulfilled") {
    items = itemsResult.value.items || [];
    renderItems();
  } else {
    $("items-body").innerHTML = '<tr><td colspan="5">تعذر تحميل الإدراجات. تحقق من جلسة المدير واتصال واجهة الإدارة.</td></tr>';
    errors.push("قائمة الإدراجات");
  }

  if (auditResult.status === "fulfilled") {
    const events = auditResult.value.events || [];
    $("audit-body").innerHTML = events.length
      ? events.map((event) => '<tr><td>' + escapeHtml(event.action) + '</td><td>' + escapeHtml(event.actor_email) + '</td><td>' + escapeHtml(event.item_id || "—") + '</td><td>' + escapeHtml((event.occurred_at || "").replace("T"," ").slice(0,19)) + '</td></tr>').join("")
      : '<tr><td colspan="4">لا توجد عمليات مسجلة بعد.</td></tr>';
  } else {
    $("audit-body").innerHTML = '<tr><td colspan="4">تعذر تحميل سجل الإدارة.</td></tr>';
    errors.push("سجل الإدارة");
  }

  if (errors.length) {
    feedback("اكتمل الفحص مع تعذر بعض الخدمات: " + errors.join("، "), true);
  } else {
    feedback("تم تحديث بيانات الإدارة وفحص الخدمات.");
  }
}
$("new-item").addEventListener("click", () => { resetForm(); $("item-form").hidden = false; $("item-form").scrollIntoView({ behavior:"smooth" }); });
$("cancel").addEventListener("click", resetForm);
$("refresh").addEventListener("click", refresh);
$("status-filter").addEventListener("change", renderItems);
$("items-body").addEventListener("click", async (event) => {
  const editId = event.target.dataset.edit;
  const archiveId = event.target.dataset.archive;
  if (editId) { const item = items.find((entry) => entry.id === editId); if (item) editItem(item); }
  if (archiveId && confirm("هل تريد أرشفة هذا الإدراج؟")) {
    try { await api("/api/admin/items/" + archiveId, { method:"DELETE" }); await refresh(); feedback("تمت الأرشفة."); }
    catch (error) { feedback(error.message, true); }
  }
});
$("item-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = $("item-id").value;
  const payload = { category:$("category").value, title:$("title").value, description:$("description").value, source_url:$("source-url").value, verified_at:$("verified-at").value, expires_at:$("expires-at").value, status:$("status").value };
  try {
    await api(id ? "/api/admin/items/" + id : "/api/admin/items", { method:id ? "PUT" : "POST", body:JSON.stringify(payload) });
    resetForm(); await refresh(); feedback("تم حفظ الإدراج. لن يظهر للعامة إلا إذا كانت حالته منشورة وتاريخ التحقق موجوداً.");
  } catch (error) { feedback("لم يتم الحفظ: " + error.message, true); }
});
// Protected admin PWA install flow; never cache authenticated content or API responses.
const adminInstallButton = $("admin-install-app");
const adminInstallHelp = $("admin-install-help");
let deferredAdminInstallPrompt = null;
const adminIsStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
if (adminIsStandalone) adminInstallButton.hidden = true;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredAdminInstallPrompt = event;
  adminInstallButton.hidden = false;
});
window.addEventListener("appinstalled", () => {
  deferredAdminInstallPrompt = null;
  adminInstallButton.hidden = true;
  adminInstallHelp.hidden = true;
});
adminInstallButton.addEventListener("click", async () => {
  if (!deferredAdminInstallPrompt) {
    adminInstallHelp.textContent = "لتثبيت لوحة الإدارة: افتح قائمة المتصفح ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».";
    adminInstallHelp.hidden = false;
    return;
  }
  deferredAdminInstallPrompt.prompt();
  await deferredAdminInstallPrompt.userChoice;
  deferredAdminInstallPrompt = null;
});
if ("serviceWorker" in navigator && window.location.protocol === "https:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("/admin/service-worker.js", { scope: "/admin/" }).catch((error) => console.error("Admin PWA service worker registration failed:", error)));
}

refresh();

(() => {
  "use strict";
  document.getElementById("year").textContent = new Date().getFullYear();
  const planId = new URLSearchParams(window.location.search).get("plan");
  const catalog = window.RTS_BUILD_PLANS || {};
  // Only IDs in our own catalog are accepted; never trust a PDF URL from query parameters.
  const plan = Object.prototype.hasOwnProperty.call(catalog, planId) ? catalog[planId] : null;
  if (!plan) { document.getElementById("planNotFound").hidden = false; return; }

  document.getElementById("planContent").hidden = false;
  document.title = `${plan.title} - Free Plans | Reclaim to Sustain`;
  document.querySelector('meta[name="description"]').content = `Download free ${plan.title} woodworking build plans from Reclaim to Sustain.`;
  document.getElementById("planHeadline").textContent = plan.headline;
  document.getElementById("planDescription").textContent = plan.description;
  const image = document.getElementById("planImage");
  image.src = plan.image; image.alt = plan.imageAlt;
  const features = document.getElementById("planFeatures");
  for (const [heading, detail] of plan.features) {
    const cell = document.createElement("div");
    const strong = document.createElement("strong"); strong.textContent = heading;
    const span = document.createElement("span"); span.textContent = detail;
    cell.append(strong, span); features.append(cell);
  }
  const download = document.getElementById("planDownload");
  download.href = plan.pdf;
  download.setAttribute("download", plan.pdf.split("/").pop());
  const form = document.getElementById("plansLeadForm");
  const button = document.getElementById("plansLeadSubmit");
  const status = document.getElementById("plansLeadStatus");
  const success = document.getElementById("plansLeadSuccess");
  const storageKey = `rts_plans_unlocked_${planId}`;
  function unlock() {
    form.hidden = true; success.hidden = false;
    try { localStorage.setItem(storageKey, "1"); } catch (_) { /* private browsing */ }
  }
  try { if (localStorage.getItem(storageKey) === "1") unlock(); } catch (_) { /* storage blocked */ }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (form.elements.botcheck.checked) return;
    status.textContent = ""; status.classList.remove("error");
    const data = new FormData(form);
    const captcha = data.get("h-captcha-response");
    if (!captcha) { status.textContent = "Please complete the security check first."; status.classList.add("error"); return; }
    button.disabled = true; button.textContent = "Unlocking…";
    const payload = {
      access_key: "23e56279-a444-453d-9f1f-240cc7fe648c",
      subject: `Build plan request: ${plan.title}`,
      from_name: "Reclaim to Sustain Website",
      name: data.get("name"), email: data.get("email"),
      plan_id: planId, plan_title: plan.title,
      marketing_opt_in: data.get("marketing_opt_in") === "yes" ? "yes" : "no",
      message: `Requested free plans: ${plan.title}. Optional marketing consent: ${data.get("marketing_opt_in") === "yes" ? "yes" : "no"}.`,
      "h-captcha-response": captcha
    };
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) throw new Error(result.message || "Submission failed");
      unlock();
    } catch (error) {
      console.error("Build plans form submission failed:", error);
      status.textContent = "Couldn't send your request. Please try again."; status.classList.add("error");
      if (window.hcaptcha) window.hcaptcha.reset();
    } finally { button.disabled = false; button.textContent = "Unlock the free plans →"; }
  });
})();

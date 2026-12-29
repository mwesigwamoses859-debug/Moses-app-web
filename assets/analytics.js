(() => {
  // Preview traffic and privacy preferences must not become production results.
  const productionHosts = new Set(["mosestechfixsolution.com", "www.mosestechfixsolution.com"]);
  if (!productionHosts.has(window.location.hostname)) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === "1" || window.doNotTrack === "1") return;

  const measurementId = "G-KG6CEP3WVG";

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  const pageLocation = window.location.origin + window.location.pathname;
  let pageReferrer = "";
  try {
    const referrer = new URL(document.referrer);
    pageReferrer = referrer.origin + referrer.pathname;
  } catch { /* A direct visit has no referrer. */ }
  // Attribute this campaign with known labels only. Keep free-text URL parameters private.
  const campaignFields = {};
  const campaignParams = new URL(window.location.href).searchParams;
  const campaignSources = new Map([
    ["linkedin", "organic_social"], ["whatsapp", "status"],
    ["outreach", "email"], ["google", "business_profile"]
  ]);
  const source = campaignParams.get("utm_source");
  if (/^\/website-design-for-tour-operators-in-uganda(?:\.html)?\/?$/.test(window.location.pathname) &&
      campaignParams.get("utm_campaign") === "tour_operator_websites" &&
      campaignSources.has(source) && campaignSources.get(source) === campaignParams.get("utm_medium")) {
    campaignFields.campaign_name = "tour_operator_websites";
    campaignFields.campaign_source = source;
    campaignFields.campaign_medium = campaignSources.get(source);
  }

  window.gtag("config", measurementId, {
    ...campaignFields,
    send_page_view: true,
    page_location: pageLocation,
    page_referrer: pageReferrer,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  const track = (name, details = {}) => {
    window.gtag("event", name, {
      page_location: pageLocation,
      service_type: serviceForUrl(new URL(window.location.href)),
      ...details,
    });
  };

  // Only known service labels enter Analytics; enquiry text and contacts never do.
  function serviceForUrl(url) {
    const serviceNames = {
      "Website project": "website_development",
      "Computer repair or support": "computer_support",
      "Training course": "training",
      "IT procurement support": "it_procurement",
      "TIN or passport assistance": "application_assistance",
      web: "website_development", school: "school_management", repair: "computer_support", course: "training",
      sitecare: "website_maintenance", basic: "monthly_it_support", business: "monthly_it_support", pro: "monthly_it_support",
    };
    const chosenService = url.searchParams.get("service");
    if (Object.hasOwn(serviceNames, chosenService)) return serviceNames[chosenService];
    if (/\/school-management-systems(?:\.html)?$/.test(url.pathname)) return "school_management";
    if (/\/(?:website-development|website-design-for-tour-operators-uganda)(?:\.html)?$/.test(url.pathname)) return "website_development";
    if (/\/computer-repair(?:\.html)?$/.test(url.pathname)) return "computer_support";
    if (/\/computer-training(?:\.html)?$/.test(url.pathname)) return "training";
    return "general";
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;

    const rawHref = link.getAttribute("href") || "";
    let url;
    try {
      url = new URL(rawHref, window.location.href);
    } catch {
      return;
    }

    const linkLocation = link.dataset.trackLocation || link.closest("section[id]")?.id || "navigation";

    if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"].includes(url.hostname)) {
      track("youtube_click", {
        link_url: url.origin + url.pathname,
        link_location: linkLocation,
        video_id: link.dataset.videoId || "channel",
      });
      return;
    }

    if (url.hostname === "wa.me" || url.hostname === "api.whatsapp.com") {
      track("service_enquiry_click", { method: "WhatsApp", link_location: linkLocation, service_type: ["website_development", "school_management"].includes(link.dataset.trackService) ? link.dataset.trackService : serviceForUrl(new URL(window.location.href)) });
      return;
    }

    if (url.protocol === "tel:") {
      track("service_enquiry_click", { method: "Phone", link_location: linkLocation });
      return;
    }

    if (url.protocol === "mailto:") {
      track("service_enquiry_click", { method: "Email", link_location: linkLocation });
      return;
    }

    if (url.origin === window.location.origin && /\/service-request(?:\.html)?$/.test(url.pathname)) {
      track("service_request_click", { link_url: url.origin + url.pathname, link_location: linkLocation, service_type: serviceForUrl(url) });
    }

    if (link.dataset.trackForm === "enquiry" && url.hostname === "docs.google.com") {
      // Opening a Google Form is interest. Actual submissions are in Forms/Sheets.
      track("enquiry_form_open", { link_location: linkLocation });
    }

    if (["augur_travel", "pid_uganda"].includes(link.dataset.project)) {
      track("project_example_click", { project: link.dataset.project, link_location: linkLocation });
    }

    if (url.hostname === "g.page" && url.pathname.endsWith("/review")) {
      track("review_link_click", { link_url: url.origin + url.pathname });
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.matches?.("[data-whatsapp-form]") && event.target.checkValidity()) {
      // A prepared draft becomes a received enquiry only after the visitor sends it.
      const method = event.submitter?.value === "email" ? "Email form" : "WhatsApp form";
      track("service_enquiry_handoff", { method });
      if (event.target.id === "website-project-brief" &&
          new URL(window.location.href).searchParams.get("utm_source") === "mosestech_ai") {
        track("ai_website_quote_handoff", { method });
      }
    }
  }, true);

  // Only raised after an existing enquiry endpoint confirms the request.
  // Count a website acknowledgement, not a booking, customer payment or completed sale.
  document.addEventListener("mosestechfix:enquiry-received", (event) => {
    const origin = event.detail?.source;
    if (["appointments", "instant_quote"].includes(origin)) {
      track("service_enquiry_received", { method: "Website", link_location: origin });
    }
  });

  document.addEventListener("mosestechfix:video-load", (event) => {
    if (["9vKnevCFTds", "VLVjy__5Cdg", "eleoykpHfgI", "Yomg_GRNAYc"].includes(event.detail?.videoId)) {
      track("video_embed_open", { video_id: event.detail.videoId, link_location: "featured_videos" });
    }
  });
})();


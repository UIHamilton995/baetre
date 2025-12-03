function cleanUrl(url) {
  try {
    let u = new URL(url);

    const trackingParams = [
      "utm_source", "utm_medium", "utm_campaign",
      "utm_term", "utm_content",
      "fbclid", "gclid", "igshid"
    ];

    trackingParams.forEach(param => u.searchParams.delete(param));

    return u.toString();
  } catch (err) {
    return null;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const input = document.getElementById("urlInput");
  const result = document.getElementById("result");
  const cleanBtn = document.getElementById("cleanBtn");
  const copyBtn = document.getElementById("copyBtn");
  const status = document.getElementById("status");

  // Auto-fill active tab URL
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    input.value = tabs[0].url;
  });

  cleanBtn.addEventListener("click", async () => {
    const cleaned = cleanUrl(input.value);

    if (!cleaned) {
      status.textContent = "Invalid URL!";
      return;
    }

    status.textContent = "Checking safety...";

    const safety = await checkSafety(cleaned);

    if (safety === "unsafe") {
      status.textContent = "⚠️ Unsafe link!";
    } else {
      status.textContent = "✔️ Safe";
    }

    result.value = cleaned;
  });

  copyBtn.addEventListener("click", () => {
    result.select();
    document.execCommand("copy");
  });
});

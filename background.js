// Quick Linx — open a Linear issue straight from the address bar.
//
// Usage in the omnibox: type the keyword (default "lx"), a space, then an
// issue ID like "SHIP-234". Variations like "ship 234" or "ship234" also work.

const DEFAULT_ORG = "MyOrg";

async function getOrg() {
  const { org } = await chrome.storage.sync.get("org");
  return (org || DEFAULT_ORG).trim();
}

// Normalize loose input into a canonical Linear issue ID.
//   "ship 234"  -> "SHIP-234"
//   "ship-234"  -> "SHIP-234"
//   "SHIP234"   -> "SHIP-234"
// Returns null if the text doesn't look like an issue reference.
function parseIssue(text) {
  const match = text.trim().match(/^([A-Za-z]+)[\s_-]*(\d+)$/);
  if (!match) return null;
  return `${match[1].toUpperCase()}-${match[2]}`;
}

function issueUrl(org, id) {
  return `https://linear.app/${org}/issue/${id}`;
}

// Escape text for use inside an omnibox suggestion description (it's XML).
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

chrome.omnibox.setDefaultSuggestion({
  description: "Open a Linear issue — type an ID like <match>SHIP-234</match>",
});

chrome.omnibox.onInputChanged.addListener(async (text, suggest) => {
  const org = await getOrg();
  const id = parseIssue(text);
  if (!id) return;
  suggest([
    {
      content: id,
      description: `Open <match>${esc(id)}</match> &nbsp; <dim>linear.app/${esc(org)}</dim>`,
    },
  ]);
});

chrome.omnibox.onInputEntered.addListener(async (text, disposition) => {
  const org = await getOrg();
  const id = parseIssue(text);
  // If it doesn't parse as an issue, fall back to the org's home page.
  const url = id ? issueUrl(org, id) : `https://linear.app/${org}`;

  if (disposition === "currentTab") {
    chrome.tabs.update({ url });
  } else if (disposition === "newForegroundTab") {
    chrome.tabs.create({ url });
  } else {
    // newBackgroundTab
    chrome.tabs.create({ url, active: false });
  }
});

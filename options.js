const DEFAULT_ORG = "MyOrg";

const orgInput = document.getElementById("org");
const status = document.getElementById("status");
const example = document.getElementById("example");

function updateExample() {
  const org = (orgInput.value.trim() || DEFAULT_ORG).replace(/^\/+|\/+$/g, "");
  example.textContent = `https://linear.app/${org}/issue/SHIP-234`;
}

// Load the saved org slug.
chrome.storage.sync.get("org").then(({ org }) => {
  orgInput.value = org || DEFAULT_ORG;
  updateExample();
});

orgInput.addEventListener("input", updateExample);

document.getElementById("save").addEventListener("click", async () => {
  // Trim whitespace and any stray leading/trailing slashes.
  const org = orgInput.value.trim().replace(/^\/+|\/+$/g, "");
  await chrome.storage.sync.set({ org: org || DEFAULT_ORG });
  orgInput.value = org || DEFAULT_ORG;
  updateExample();

  status.classList.add("show");
  setTimeout(() => status.classList.remove("show"), 1500);
});

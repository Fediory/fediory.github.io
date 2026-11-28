async function configureLaunch() {
  const link = document.getElementById("launch-app");
  const status = document.getElementById("launch-status");
  try {
    const response = await fetch("./deployment.json", { cache: "no-cache" });
    if (!response.ok) return;
    const { appUrl } = await response.json();
    if (typeof appUrl !== "string" || !appUrl) return;
    const url = new URL(appUrl);
    if (url.protocol !== "https:" || url.username || url.password) return;
    link.href = url.href;
    link.hidden = false;
    status.hidden = true;
  } catch {
    // Keep the status text visible when the deployment URL cannot be loaded.
  }
}

configureLaunch();

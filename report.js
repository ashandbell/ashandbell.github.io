// Sends the form to the game's own small service (services/saves). Its address is in cloud.json, the same one the game reads.
const form = document.getElementById("bug"), said = document.getElementById("said"), send = form.querySelector("button");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  send.disabled = true;
  said.textContent = "Sending...";
  try {
    const at = (await (await fetch("cloud.json", { cache: "no-store" })).json()).saves;
    const r = await fetch(at + "/bug", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
    const a = await r.json();
    if (!r.ok) throw new Error(a.msg);
    form.reset();
    said.textContent = `Got it, thank you. It's report number ${a.id}.`;
  } catch (err) {
    said.textContent = err instanceof TypeError || err instanceof SyntaxError ? "It didn't send. Nothing you typed is lost, so try again in a minute." : err.message;
  }
  send.disabled = false;
});

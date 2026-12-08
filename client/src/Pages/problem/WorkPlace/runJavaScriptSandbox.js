const sandboxHtml = [
  "<!doctype html><html><head>",
  "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; connect-src 'none'; img-src 'none'; style-src 'none'; media-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'\">",
  "</head><body>",
  "<script>",
  "window.addEventListener('message', async function (event) {",
  "  const message = event.data;",
  "  if (event.source !== parent || !message || message.type !== 'coderoutine:run') return;",
  "  const id = message.id;",
  "  const logs = [];",
  "  const stringify = function (value) {",
  "    if (typeof value === 'string') return value;",
  "    try { const json = JSON.stringify(value); return json === undefined ? String(value) : json; }",
  "    catch { return String(value); }",
  "  };",
  "  const safeConsole = {",
  "    log: function () { logs.push(Array.from(arguments).map(stringify).join(' ')); },",
  "    info: function () { logs.push(Array.from(arguments).map(stringify).join(' ')); },",
  "    warn: function () { logs.push(Array.from(arguments).map(stringify).join(' ')); },",
  "    error: function () { logs.push(Array.from(arguments).map(stringify).join(' ')); }",
  "  };",
  "  try {",
  "    const append = \"\\n; if (typeof solve === 'function') return solve(input); if (typeof solution === 'function') return solution(input); if (typeof main === 'function') return main(input);\";",
  "    const runner = new Function('input', 'console', message.code + append);",
  "    let output = runner(String(message.input ?? ''), safeConsole);",
  "    if (output && typeof output.then === 'function') output = await output;",
  "    if (output === undefined) output = logs.length ? logs.join('\\n') : 'No output. Return a value from solve(input) or call console.log(...).';",
  "    parent.postMessage({ type: 'coderoutine:result', id: id, output: stringify(output) }, '*');",
  "  } catch (error) {",
  "    parent.postMessage({ type: 'coderoutine:result', id: id, error: String(error && error.message || error) }, '*');",
  "  }",
  "});",
  "<\\/script></body></html>"
].join("");

export const runJavaScriptSandbox = (code, input, timeoutMs = 1800) =>
  new Promise((resolve) => {
    const iframe = document.createElement("iframe");
    const id =
      Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
    let finished = false;

    iframe.setAttribute("sandbox", "allow-scripts");
    iframe.setAttribute("aria-hidden", "true");
    iframe.tabIndex = -1;
    iframe.title = "Isolated JavaScript runner";
    iframe.style.cssText =
      "position:fixed;left:-10000px;top:0;width:1px;height:1px;border:0;opacity:0;pointer-events:none";

    const finish = (result) => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timer);
      window.removeEventListener("message", handleMessage);
      iframe.remove();
      resolve(result);
    };

    const handleMessage = (event) => {
      if (
        event.source !== iframe.contentWindow ||
        event.data?.type !== "coderoutine:result" ||
        event.data?.id !== id
      ) {
        return;
      }
      finish(event.data);
    };

    const timer = window.setTimeout(
      () => finish({ error: "Execution timed out. Check for an infinite loop." }),
      timeoutMs
    );

    window.addEventListener("message", handleMessage);
    iframe.onload = () => {
      iframe.contentWindow?.postMessage(
        { type: "coderoutine:run", id, code: String(code), input: String(input) },
        "*"
      );
    };
    iframe.srcdoc = sandboxHtml;
    document.body.appendChild(iframe);
  });

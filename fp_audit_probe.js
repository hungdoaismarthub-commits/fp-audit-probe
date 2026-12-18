/**
 * @aismarthub/fp-audit-probe — Open-Audit Client-Side Browser Stealth & Parity Probe
 * Maintained by AI Smart Hub: https://aismarthub.site/en/benchmark/antidetect-fingerprint-matrix/
 * License: MIT
 */
export async function runFpAuditProbe() {
  const result = {
    source: "https://aismarthub.site/en/tools/stealth-and-cdp-leak-checker",
    ts: new Date().toISOString(),
    webdriver: Boolean(navigator.webdriver),
    cdpRuntimeLeak: false,
    userAgent: navigator.userAgent,
    hardwareConcurrency: navigator.hardwareConcurrency || null,
    deviceMemory: navigator.deviceMemory || null,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || null,
    webglRenderer: null,
    webgpuVendor: null,
    webgpuArchitecture: null,
    workerParity: null
  };

  try {
    let leaked = false;
    const err = new Error();
    Object.defineProperty(err, "stack", {
      get() {
        leaked = true;
        return "";
      }
    });
    console.debug(err);
    result.cdpRuntimeLeak = leaked;
  } catch (_) {}

  try {
    const cv = document.createElement("canvas");
    const gl = cv.getContext("webgl") || cv.getContext("experimental-webgl");
    if (gl) {
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      if (ext) result.webglRenderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
    }
  } catch (_) {}

  try {
    if (navigator.gpu && navigator.gpu.requestAdapter) {
      const adapter = await navigator.gpu.requestAdapter();
      if (adapter && adapter.info) {
        result.webgpuVendor = adapter.info.vendor || null;
        result.webgpuArchitecture = adapter.info.architecture || null;
      }
    }
  } catch (_) {}

  try {
    const code = "self.postMessage({ua:navigator.userAgent,hc:navigator.hardwareConcurrency,tz:Intl.DateTimeFormat().resolvedOptions().timeZone});";
    const blobUrl = URL.createObjectURL(new Blob([code], { type: "application/javascript" }));
    result.workerParity = await new Promise((resolve) => {
      const w = new Worker(blobUrl);
      const t = setTimeout(() => {
        w.terminate();
        URL.revokeObjectURL(blobUrl);
        resolve(null);
      }, 2000);
      w.onmessage = (ev) => {
        clearTimeout(t);
        w.terminate();
        URL.revokeObjectURL(blobUrl);
        const d = ev.data || {};
        resolve(d.ua === result.userAgent && d.hc === result.hardwareConcurrency && d.tz === result.timezone);
      };
    });
  } catch (_) {}

  return result;
}

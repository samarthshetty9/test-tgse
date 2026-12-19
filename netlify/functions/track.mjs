import { getStore } from "@netlify/blobs";
import { createHash } from "node:crypto";

// Visitor counter for tgse.org.in.
// Privacy-light: no cookies, no IP addresses stored. A visitor is counted as
// unique per day via a one-way hash of IP + browser + date, which cannot be
// reversed and rotates every day.

const istDay = () => {
  const ist = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
};

export default async (req, context) => {
  if (req.method !== "POST" && req.method !== "GET") {
    return new Response("method not allowed", { status: 405 });
  }
  try {
    const day = istDay();
    const ip = req.headers.get("x-nf-client-connection-ip") || context.ip || "";
    const ua = req.headers.get("user-agent") || "";
    const visitorHash = createHash("sha256")
      .update(ip + "|" + ua + "|" + day)
      .digest("hex")
      .slice(0, 24);

    const store = getStore("visitors");

    const totals = (await store.get("totals", { type: "json" })) || { views: 0, since: day };
    totals.views += 1;
    await store.setJSON("totals", totals);

    const key = "day-" + day;
    const d = (await store.get(key, { type: "json" })) || { views: 0, visitors: {} };
    d.views += 1;
    d.visitors[visitorHash] = 1;
    await store.setJSON(key, d);

    return new Response(null, { status: 204 });
  } catch (e) {
    // Never break the site because of counting.
    return new Response("ok", { status: 200 });
  }
};

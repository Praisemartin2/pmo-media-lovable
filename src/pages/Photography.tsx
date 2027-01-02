import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/shared/SEO";

const LEAD_EMAIL = "praise@pmo-media.com";
// FormSubmit endpoint: praise@pmo-media.com activation mail is unreachable (mailbox not connected), so leads route to the monitored PMO Gmail until praise@ is activated, then swap this one line.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/praisemartin2@gmail.com";

const css = `
.pmo{background:#fff;color:#111;font-family:Inter,system-ui,sans-serif}
.pmo h1,.pmo h2,.pmo h3{font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;line-height:1.05}
.pmo .wrap{max-width:72rem;margin:0 auto;padding:0 1.25rem}
.pmo .eyebrow{letter-spacing:.22em;text-transform:uppercase;font-size:.68rem;color:#8a6d2f;font-weight:600}
.pmo .rule{height:1px;background:#c9a45c;width:4rem;margin:1.25rem 0}
.pmo .btn{display:inline-block;background:#111;color:#fff;padding:.9rem 1.6rem;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;border:1px solid #111;cursor:pointer}
.pmo .btn:hover{background:#c9a45c;border-color:#c9a45c;color:#111}
.pmo .btn-ghost{background:transparent;color:#111}
.pmo .photo{position:relative;overflow:hidden;background:#eee}
.pmo .photo img{width:100%;height:100%;object-fit:cover;display:block}
.pmo .tag{position:absolute;left:.6rem;bottom:.6rem;background:rgba(255,255,255,.92);color:#111;font-size:.62rem;letter-spacing:.12em;text-transform:uppercase;padding:.3rem .55rem;border:1px solid #c9a45c}
.pmo .grid{display:grid;gap:1.25rem}
@media(min-width:768px){.pmo .g2{grid-template-columns:1fr 1fr}.pmo .g3{grid-template-columns:repeat(3,1fr)}}
.pmo .card{border:1px solid #e5ddcb;padding:1.5rem;background:#fff}
.pmo table{width:100%;border-collapse:collapse;font-size:.95rem}
.pmo th,.pmo td{border-bottom:1px solid #e5ddcb;padding:.8rem .6rem;text-align:left}
.pmo th{letter-spacing:.08em;text-transform:uppercase;font-size:.7rem;color:#8a6d2f}
.pmo input,.pmo select,.pmo textarea{width:100%;border:1px solid #d8d0bd;padding:.8rem;background:#fff;color:#111;margin-top:.35rem}
.pmo label{font-size:.72rem;letter-spacing:.12em;text-transform:uppercase;font-weight:600}
.pmo .muted{color:#555;line-height:1.7}
.pmo section{padding:4.5rem 0}
.pmo .band{background:#111;color:#fff}
.pmo .band .muted{color:#ccc}
`;

function Stock({ src, alt, h = "20rem" }: { src: string; alt: string; h?: string }) {
  return (
    <figure className="photo" style={{ height: h, margin: 0 }}>
      <img src={src} alt={`${alt} (stock photo, style sample, not PMO client work)`} loading="lazy" />
      <figcaption className="tag">Stock photo</figcaption>
    </figure>
  );
}

const houses: [string, string, string, string][] = [
  ["Listing Photos — 25–40 edited, MLS/Zillow-ready", "$225", "$275", "$350"],
  ["Photos + 360 Virtual Tour", "$350", "$425", "$525"],
  ["Complete Listing Kit — photos + 360 tour + walkthrough reel", "$475", "$550", "$650"],
];

const faqs: [string, string][] = [
  ["How fast is delivery?", "48 hours for houses and model units, unless a different window is agreed in writing at booking."],
  ["What deposit do you require?", "50% to reserve your slot, paid by Stripe payment link or invoice. Balance on delivery."],
  ["When do you shoot?", "Mondays, Wednesdays, and Fridays, limited slots each week. Tell us your preferred date and how flexible it is."],
  ["How do I prepare the property?", "We send a short checklist: declutter, lights on, blinds open, beds made, cars out of the driveway, pets secured, occupants notified."],
  ["Can you shoot an occupied property?", "Yes, with occupants notified and access arranged. We keep identifiable people and personal items out of frame unless you tell us otherwise."],
  ["What if I need to reschedule?", "Free with 48 hours' notice. If the property isn't accessible or shoot-ready on the day, we'll agree the new plan with you in writing before leaving."],
  ["What if you have an emergency?", "Priority rebooking within 7 days or a full deposit refund. Stated upfront, honored always."],
  ["Do I get raw files?", "Edited finals only — that's the product."],
  ["Do you guarantee Zillow placement or leads?", "No. We guarantee the media, the guided setup, and the turnaround. Your account, your password, your Zillow fees paid directly to Zillow."],
  ["Who is responsible for listing details?", "You provide and own the listing facts (price, beds/baths, fees, terms) and Fair Housing compliance; we flag anything that looks off, we don't silently change your listing."],
];

export default function Photography() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", property: "", zip: "", founding: "Yes — founding offer if a slot remains", size: "", pkg: "Listing Photos", date: "", notes: "" });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const mailto = `mailto:${LEAD_EMAIL}?subject=${encodeURIComponent("Photography availability — " + (form.property || "new inquiry"))}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nProperty area: ${form.property}\nZIP: ${form.zip}\nFounding: ${form.founding}\nSize: ${form.size}\nPackage: ${form.pkg}\nPreferred date (Mon/Wed/Fri): ${form.date}\nNotes: ${form.notes}`,
  )}`;

  const [formError, setFormError] = useState("");
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const d = form.date ? new Date(form.date + "T12:00:00") : null;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return setFormError("Enter a valid email.");
    if (form.phone.replace(/\D/g, "").length < 10) return setFormError("Enter a 10-digit phone number.");
    if (!/^\d{5}$/.test(form.zip)) return setFormError("Enter the property ZIP code (5 digits) so we can confirm the 25-mile service area.");
    if (!d || d < new Date(new Date().toDateString()) || ![1,3,5].includes(d.getDay())) return setFormError("Pick a future Monday, Wednesday, or Friday.");
    setFormError("");
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Photography lead (CRM intake) — ${form.name} — ${form.pkg}`,
          _template: "table",
          _captcha: "false", _honey: "",
          _replyto: form.email,
          Source: "pmo-media.com/photography",
          Name: form.name, Email: form.email, Phone: form.phone,
          "Property area": form.property, ZIP: form.zip, Founding: form.founding, Size: form.size, Package: form.pkg,
          "Preferred date": form.date, Notes: form.notes,
        }),
      });
      const json: { success?: boolean | string } = await res.json().catch(() => ({}));
      setStatus(res.ok && (json.success === true || json.success === "true") ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="pmo">
      <style>{css}</style>
      <SEO
        title="Real Estate Photography, 360 Tours & Zillow Setup | PMO Media (DMV)"
        description="Listing photos, 360 virtual tours, and guided Zillow setup for houses and apartment communities within 25 miles of Landover, MD. Shot personally by PMO Media's founder. 48-hour delivery."
        path="/photography"
      />

      <section style={{ paddingTop: "3rem" }}>
        <div className="wrap grid g2" style={{ alignItems: "center" }}>
          <div>
            <p className="eyebrow">PMO Media Photography</p>
            <div className="rule" />
            <h1 style={{ fontSize: "clamp(2.4rem,5vw,4rem)" }}>Photos, 360 tours &amp; Zillow setup for DMV houses and apartment communities</h1>
            <p className="muted" style={{ margin: "1.25rem 0" }}>
              One visit. Listing-ready photos, a 360 virtual tour buyers and renters can walk through, and your Zillow
              listing set up right — shot personally by Praise, founder of PMO Media.
            </p>
            <p className="muted">Shoots Mon/Wed/Fri · within 25 miles of Landover, MD · 48-hour delivery</p>
            <p style={{ marginTop: "1.5rem" }}><a className="btn" href="#check-availability">Check availability</a></p>
          </div>
          <Stock src="/images/home_dusk.jpg" alt="Home exterior at dusk" h="28rem" />
        </div>
      </section>

      <section className="band" style={{ padding: "2.5rem 0" }}>
        <div className="wrap">
          <p className="eyebrow">Founding offer</p>
          <h2 style={{ fontSize: "2rem", marginTop: ".5rem" }}>5 of 5 founding slots remaining</h2>
          <p className="muted" style={{ marginTop: ".75rem", maxWidth: "52rem" }}>
            Book listing photos at the regular rate and the 360 tour + Zillow setup are free ($204 value) while we
            build our portfolio. First apartment community: Community Launch Kit $649 instead of $849. Portfolio
            permission agreed in writing before the shoot; regular-rate booking without the offer is always available.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <p className="eyebrow">Services</p><div className="rule" />
          <div className="grid g3">
            {[
              ["/images/dc_rowhouses.jpg", "Listing Photos", "25–40 edited, MLS/Zillow-ready images. From $225."],
              ["/images/hero_neighborhood.jpg", "360 Virtual Tour", "A walk-through tour buyers and renters can explore. Add-on $149, free for founding clients."],
              ["/images/studio_camera.jpg", "Zillow Setup", "Guided account and listing setup, done with you. +$79 with any shoot."],
            ].map(([src, title, text]) => (
              <div className="card" key={title} style={{ padding: 0, overflow: "hidden" }}>
                <Stock src={src} alt={title} h="12rem" />
                <div style={{ padding: "1.5rem" }}><h3 style={{ fontSize: "1.6rem" }}>{title}</h3><p className="muted">{text}</p></div>
              </div>
            ))}
          </div>
          <p className="muted" style={{ marginTop: "1rem", fontSize: ".85rem" }}>
            Images on this page are labeled stock photos showing style and shot list — not PMO client work. Real
            founding-client work replaces them as shoots land.
          </p>
        </div>
      </section>

      <section style={{ background: "#faf7f0" }}>
        <div className="wrap">
          <p className="eyebrow">Houses — for sale or rent</p><div className="rule" />
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead><tr><th>Package</th><th>≤2,000 sq ft</th><th>2,001–3,500</th><th>3,501+</th></tr></thead>
              <tbody>{houses.map((r) => (<tr key={r[0]}>{r.map((c, i) => (<td key={i}>{c}</td>))}</tr>))}</tbody>
            </table>
          </div>
          <p className="muted" style={{ marginTop: "1rem" }}>
            Add-ons: 360 tour only $149 · agent headshots during your shoot +$99 (5 retouched finals) · extra
            retouched images $25 each.
          </p>

          <p className="eyebrow" style={{ marginTop: "3rem" }}>Apartment communities</p><div className="rule" />
          <div className="grid g3">
            {[
              ["Model Unit Shoot — $375", "Photos + 360 tour of one floor plan, 48-hour delivery."],
              ["Amenities & Community — +$250", "Clubhouse, gym, pool, leasing office, grounds. Additional floor plan/unit +$175 each, same visit."],
              ["Community Launch Kit — $849", "1 model unit + amenities + leasing-team headshots (up to 6) + community reel + Zillow setup included. Quarterly Refresh $425/quarter."],
            ].map(([t, d]) => (<div className="card" key={t}><h3 style={{ fontSize: "1.5rem" }}>{t}</h3><p className="muted">{d}</p></div>))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap grid g2">
          <div>
            <p className="eyebrow">Zillow setup, handled with you</p><div className="rule" />
            <p className="muted">
              Guided account setup, photos and 360 tour uploaded, amenities, fees, and lease terms entered, tour
              scheduling and lead alerts turned on, and a handover walkthrough so you can run it without us.
            </p>
            <p style={{ margin: "1rem 0" }}><strong>+$79 with any shoot · $149 standalone · included in the Community Launch Kit.</strong></p>
            <p className="muted">
              Your account stays yours — you enter your own password, payment, and any verification on your own
              device; any Zillow fees are paid by you directly to Zillow. We guarantee the media, the setup, and the
              turnaround. No one can honestly guarantee Zillow approval, placement, or leads, and we don't.
            </p>
          </div>
          <div>
            <p className="eyebrow">How it works</p><div className="rule" />
            <ol className="muted" style={{ paddingLeft: "1.2rem", display: "grid", gap: ".9rem" }}>
              <li><strong>Tell us about the property</strong> — 2-minute form below. We reply within 1 business hour in-hours (next business morning otherwise).</li>
              <li><strong>Confirm</strong> — short call to lock package, date, and prep; 50% deposit via Stripe reserves your slot, balance on delivery.</li>
              <li><strong>Praise shoots</strong> — most houses in 60–90 minutes, communities in a half day. Prep checklist sent before the day.</li>
              <li><strong>Delivered in 48 hours</strong> — edited gallery + tour link; Zillow listing set up with you where booked.</li>
            </ol>
            <p className="muted" style={{ marginTop: "1rem" }}>
              Shot personally by the founder. No dispatch crew, no bait-and-switch. Limited weekly slots so the
              48-hour turnaround stays real.
            </p>
          </div>
        </div>
      </section>

      <section style={{ background: "#faf7f0" }}>
        <div className="wrap">
          <p className="eyebrow">Service area</p><div className="rule" />
          <p className="muted" style={{ maxWidth: "52rem" }}>
            Within 25 miles of Landover, MD: Washington DC, Prince George's County, inner Montgomery County,
            Arlington, and Alexandria. Edge areas quoted case-by-case before booking — never a surprise travel fee.
          </p>
          <div className="grid g3" style={{ marginTop: "2rem" }}>
            <Stock src="/images/dc_rowhouses.jpg" alt="Rowhouses" h="14rem" />
            <Stock src="/images/home_dusk.jpg" alt="Home at dusk" h="14rem" />
            <Stock src="/images/hero_neighborhood.jpg" alt="Neighborhood street" h="14rem" />
          </div>
        </div>
      </section>

      <section>
        <div className="wrap" style={{ maxWidth: "52rem" }}>
          <p className="eyebrow">FAQ</p><div className="rule" />
          {faqs.map(([q, a]) => (
            <div key={q} style={{ borderBottom: "1px solid #e5ddcb", padding: "1.1rem 0" }}>
              <h3 style={{ fontSize: "1.35rem" }}>{q}</h3><p className="muted">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="check-availability" className="band">
        <div className="wrap grid g2">
          <div>
            <p className="eyebrow">Check availability</p><div className="rule" />
            <h2 style={{ fontSize: "2.4rem" }}>Have a listing or vacancy coming up?</h2>
            <p className="muted" style={{ marginTop: "1rem" }}>
              Tell us the property area, size, and preferred Mon/Wed/Fri date. We reply within 1 business hour
              in-hours, next business morning otherwise. Founding slots are capped at five so turnaround stays 48 hours.
            </p>
            <p className="muted" style={{ marginTop: "1rem" }}>
              Prefer email? <a href={`mailto:${LEAD_EMAIL}`} style={{ color: "#c9a45c" }}>{LEAD_EMAIL}</a> · (202) 709-4554
            </p>
            <p className="muted" style={{ fontSize: ".85rem" }}>
              By submitting, you agree we may contact you about this inquiry. See our <Link to="/privacy" style={{ color: "#c9a45c" }}>privacy policy</Link>.
            </p>
          </div>
          {formError ? <p role="alert">{formError}</p> : status === "sent" ? (
            <div className="card" role="status" style={{ color: "#111" }}>
              <h3 style={{ fontSize: "1.8rem" }}>Request received.</h3>
              <p className="muted">Thanks — we'll reply within 1 business hour in-hours (next business morning otherwise).</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="card" style={{ color: "#111", display: "grid", gap: "1rem" }}>
              <div><label htmlFor="ph-name">Name *</label><input id="ph-name" required value={form.name} onChange={set("name")} autoComplete="name" /></div>
              <div><label htmlFor="ph-email">Email *</label><input id="ph-email" required type="email" value={form.email} onChange={set("email")} autoComplete="email" /></div>
              <div><label htmlFor="ph-phone">Phone</label><input id="ph-phone" value={form.phone} onChange={set("phone")} autoComplete="tel" /></div>
              <div><label htmlFor="ph-property">Property area / address *</label><input id="ph-property" required value={form.property} onChange={set("property")} /></div>
              <div><label htmlFor="ph-zip">Property ZIP *</label><input id="ph-zip" required inputMode="numeric" maxLength={5} value={form.zip} onChange={set("zip")} placeholder="20785" /></div>
              <div><label htmlFor="ph-founding">Founding offer</label><select id="ph-founding" value={form.founding} onChange={set("founding")}><option>Yes — founding offer if a slot remains</option><option>No — regular booking</option></select></div>
              <div><label htmlFor="ph-size">Size (sq ft or units)</label><input id="ph-size" value={form.size} onChange={set("size")} /></div>
              <div>
                <label htmlFor="ph-pkg">Package</label>
                <select id="ph-pkg" value={form.pkg} onChange={set("pkg")}>
                  {["Listing Photos", "Photos + 360 Virtual Tour", "Complete Listing Kit", "360 Tour Only", "Model Unit Shoot", "Community Launch Kit", "Quarterly Refresh", "Zillow Setup", "Not sure yet"].map((o) => (<option key={o}>{o}</option>))}
                </select>
              </div>
              <div><label htmlFor="ph-date">Preferred date (Mon/Wed/Fri)</label><input id="ph-date" required type="date" min={new Date().toISOString().slice(0,10)} value={form.date} onChange={set("date")} /></div>
              <div><label htmlFor="ph-notes">Notes</label><textarea id="ph-notes" rows={4} value={form.notes} onChange={set("notes")} /></div>
              {status === "error" && (
                <p role="alert" className="muted">
                  That didn't send. <a href={mailto} style={{ textDecoration: "underline" }}>Tap here to email {LEAD_EMAIL}</a> with
                  your details pre-filled instead.
                </p>
              )}
              <button className="btn" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Check availability"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import { SEO } from "@/components/shared/SEO";

const css = `
.pmo{background:#fff;color:#111;font-family:Inter,system-ui,sans-serif}
.pmo h1,.pmo h2,.pmo h3{font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;line-height:1.05}
.pmo .wrap{max-width:72rem;margin:0 auto;padding:0 1.25rem}
.pmo .eyebrow{letter-spacing:.22em;text-transform:uppercase;font-size:.68rem;color:#8a6d2f;font-weight:600}
.pmo .rule{height:1px;background:#c9a45c;width:4rem;margin:1.25rem 0}
.pmo .btn{display:inline-block;background:#111;color:#fff;padding:.9rem 1.6rem;font-size:.78rem;letter-spacing:.14em;text-transform:uppercase;border:1px solid #111}
.pmo .btn:hover{background:#c9a45c;border-color:#c9a45c;color:#111}
.pmo .btn-ghost{background:transparent;color:#111}
.pmo .photo{position:relative;overflow:hidden;background:#eee;margin:0}
.pmo .photo img{width:100%;height:100%;object-fit:cover;display:block}
.pmo .tag{position:absolute;left:.6rem;bottom:.6rem;background:rgba(255,255,255,.92);color:#111;font-size:.62rem;letter-spacing:.12em;text-transform:uppercase;padding:.3rem .55rem;border:1px solid #c9a45c}
.pmo .grid{display:grid;gap:1.25rem}
@media(min-width:768px){.pmo .g2{grid-template-columns:1fr 1fr}.pmo .g3{grid-template-columns:repeat(3,1fr)}}
.pmo .card{border:1px solid #e5ddcb;padding:1.5rem;background:#fff}
.pmo .muted{color:#555;line-height:1.7}
.pmo section{padding:4.5rem 0}
.pmo .band{background:#111;color:#fff}.pmo .band .muted{color:#ccc}
`;
function Stock({src,alt,h="20rem"}:{src:string;alt:string;h?:string}){
  return <figure className="photo" style={{height:h}}><img src={src} alt={`${alt} (stock photo, style sample, not PMO client work)`} loading="lazy"/><figcaption className="tag">Stock photo</figcaption></figure>;
}
export default function Index(){
  return <div className="pmo"><style>{css}</style>
    <SEO title="PMO Media — Real Estate Photography & Marketing, Done Right" description="Listing photography, 360 tours, Zillow setup, and real estate marketing within 25 miles of Landover, MD. Shot personally by PMO Media's founder. 48-hour delivery." path="/"/>
    <section style={{paddingTop:"3rem"}}><div className="wrap grid g2" style={{alignItems:"center"}}>
      <div>
        <p className="eyebrow">PMO Media</p><div className="rule"/>
        <h1 style={{fontSize:"clamp(2.6rem,5vw,4.2rem)"}}>Real estate media, done right.</h1>
        <p className="muted" style={{margin:"1.25rem 0"}}>Listing photography, 360 virtual tours, and guided Zillow setup for houses and apartment communities — one visit, shot personally by our founder, delivered in 48 hours.</p>
        <p style={{display:"flex",gap:".75rem",flexWrap:"wrap"}}>
          <Link className="btn" to="/photography">Photography &amp; pricing</Link>
          <Link className="btn btn-ghost" to="/photography#check-availability">Check availability</Link>
        </p>
        <p className="muted" style={{marginTop:"1rem"}}>Shoots Mon/Wed/Fri · within 25 miles of Landover, MD · founding offer: first 5 bookings get the 360 tour + Zillow setup free with listing photos.</p>
      </div>
      <Stock src="/images/home_dusk.jpg" alt="Home exterior at dusk" h="28rem"/>
    </div></section>

    <section id="services" style={{background:"#faf7f0"}}><div className="wrap">
      <p className="eyebrow">What we do</p><div className="rule"/>
      <div className="grid g3">
        {[
          ["/images/dc_rowhouses.jpg","Listing Photography","25–40 edited, MLS/Zillow-ready images from $225, by home size."],
          ["/images/hero_neighborhood.jpg","360 Tours & Reels","Walk-through 360 tours and listing reels, captured in the same visit."],
          ["/images/studio_camera.jpg","Zillow Setup & Marketing","Guided Zillow setup done with you, plus content and marketing support for real estate teams."],
        ].map(([src,t,d])=>(<div className="card" key={t} style={{padding:0,overflow:"hidden"}}><Stock src={src} alt={t} h="12rem"/><div style={{padding:"1.5rem"}}><h3 style={{fontSize:"1.6rem"}}>{t}</h3><p className="muted">{d}</p></div></div>))}
      </div>
      <p className="muted" style={{marginTop:"1rem",fontSize:".85rem"}}>Images are labeled stock photos showing style — not PMO client work. Founding-client work replaces them as shoots land.</p>
    </div></section>

    <section id="approach"><div className="wrap grid g2">
      <div><p className="eyebrow">How it works</p><div className="rule"/>
        <ol className="muted" style={{paddingLeft:"1.2rem",display:"grid",gap:".9rem"}}>
          <li><strong>Tell us about the property</strong> — we reply within 1 business hour in-hours.</li>
          <li><strong>Confirm</strong> — 50% deposit via Stripe reserves your slot, balance on delivery.</li>
          <li><strong>We shoot</strong> — Mon/Wed/Fri, most houses in 60–90 minutes.</li>
          <li><strong>Delivered in 48 hours</strong> — edited gallery, tour link, Zillow set up with you.</li>
        </ol>
      </div>
      <div><p className="eyebrow">Shot personally by the founder</p><div className="rule"/>
        <p className="muted">No dispatch crew, no bait-and-switch. Praise shoots every property himself and edits every gallery — one accountable person with a property-management eye for what buyers and renters actually look at.</p>
        <p className="muted" style={{marginTop:"1rem"}}>Service area: Washington DC, Prince George's County, inner Montgomery County, Arlington, and Alexandria — within 25 miles of Landover, MD.</p>
      </div>
    </div></section>

    <section id="contact" className="band"><div className="wrap">
      <p className="eyebrow">Founding offer — 5 of 5 slots remaining</p>
      <h2 style={{fontSize:"2.4rem",marginTop:".5rem"}}>Book listing photos, get the 360 tour + Zillow setup free.</h2>
      <p className="muted" style={{margin:"1rem 0",maxWidth:"52rem"}}>About $200 in value, in exchange for portfolio permission agreed in writing before the shoot. Regular-rate booking without the offer is always available.</p>
      <p style={{display:"flex",gap:".75rem",flexWrap:"wrap"}}>
        <Link className="btn" to="/photography#check-availability" style={{background:"#c9a45c",borderColor:"#c9a45c",color:"#111"}}>Check availability</Link>
        <a className="btn" href="mailto:praise@pmo-media.com">praise@pmo-media.com</a>
      </p>
      <p className="muted" style={{marginTop:"1rem"}}>(202) 709-4554</p>
    </div></section>
  </div>;
}

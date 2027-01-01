import { Link } from "react-router-dom";
import { SEO } from "@/components/shared/SEO";

const EMAIL = "praise@pmo-media.com";
const css = `.pmo{background:#fff;color:#111;font-family:Inter,system-ui,sans-serif}.pmo h1,.pmo h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:500}.pmo .wrap{max-width:48rem;margin:0 auto;padding:4.5rem 1.25rem}.pmo .eyebrow{letter-spacing:.22em;text-transform:uppercase;font-size:.68rem;color:#8a6d2f;font-weight:600}.pmo .rule{height:1px;background:#c9a45c;width:4rem;margin:1.25rem 0}.pmo p,.pmo li{color:#444;line-height:1.75}.pmo h2{font-size:1.7rem;margin-top:2.2rem}.pmo a{text-decoration:underline}`;
function S({t,children}:{t:string;children:React.ReactNode}){return <section><h2>{t}</h2>{children}</section>;}
export default function Privacy(){
  return <div className="pmo"><style>{css}</style>
    <SEO title="Privacy Policy — PMO Media" description="What PMO Media collects through its website, photography inquiry form, lead ads, and payments, and how to reach us about it." path="/privacy"/>
    <div className="wrap">
      <p className="eyebrow">Privacy Policy</p><div className="rule"/>
      <h1 style={{fontSize:"3rem"}}>What we collect. What we don't.</h1>
      <p>PMO Media LLC · Last updated January 1, 2027</p>
      <S t="What we collect">
        <p>When you submit the photography availability form, a contact or brief form, or a Meta (Facebook/Instagram) lead form for PMO Media, we receive what you choose to provide: typically your name, email, phone number, property area or address, property size, package of interest, preferred date, and any notes. If you book a shoot, we also collect the details needed to schedule, shoot, deliver media, and invoice you.</p>
      </S>
      <S t="Where it goes">
        <p>Website form submissions are delivered by email to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> using FormSubmit (formsubmit.co), a third-party form-to-email relay governed by its own privacy policy, or through your own email client if you use the email fallback link. Inquiries are entered into PMO Media's customer relationship management (CRM) system so we can reply, quote, book, and follow up. Meta lead-form submissions reach us through Meta's platform under Meta's policies.</p>
      </S>
      <S t="Payments">
        <p>Deposits and balances are paid through Stripe payment links or invoices. Stripe processes your payment details under Stripe's privacy policy; PMO Media does not receive or store your full card number.</p>
      </S>
      <S t="How we use it">
        <p>To reply to your inquiry (within 1 business hour in-hours where promised), provide a quote, schedule and deliver your shoot, send invoices and receipts, and follow up about your booking. We do not sell your personal information. We do not add you to a marketing list without your consent.</p>
      </S>
      <S t="Cookies, analytics, and advertising">
        <p>Typefaces load from Google Fonts, so your browser requests font files from Google's servers. If we run advertising or analytics tools (such as Meta advertising measurement), those platforms may process data under their own policies; this page will be updated to describe material changes.</p>
      </S>
      <S t="Keeping it, and deleting it">
        <p>We keep inquiry and booking records for as long as they are useful to the conversation, our books, and legal obligations. Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> from the address you used to ask for a copy or deletion of what we hold on you.</p>
      </S>
      <S t="Questions">
        <p>Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call (202) 709-4554. PMO Media LLC, serving the Washington, DC area. See also <Link to="/photography">photography services</Link>.</p>
      </S>
    </div>
  </div>;
}

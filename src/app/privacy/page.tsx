import type { Metadata } from "next";

import { LegalPage } from "@/components/LegalPage";
import { business, mailHref, telHref } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
  description: `How ${business.legalName} handles the information you send through this website, including the free estimate form.`,
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="January 1, 2027">
      <p>
        This policy explains what information {business.legalName} (&ldquo;we&rdquo;) collects through this website and what we do with it. Effective date: January 1,
        2027.
      </p>
      <h2>What this site collects</h2>
      <p>
        The estimate form on the Contact page sends us what you type into it (your name, phone number, email, the address of the job and a description)
        and any photos you add. It&rsquo;s delivered to us by email through an email delivery service, which handles it only to deliver it. A copy, without the photos, is also kept
        in a secure online inbox run by our website provider, so requests don&rsquo;t get lost; only we can read it. If you call,
        text or email us using the links on this site, your phone carrier or email provider delivers that message to us directly, and we receive
        whatever you choose to send.
      </p>
      <p>
        The &ldquo;Match my wall&rdquo; tool runs entirely in your browser. It writes a draft text message for you; nothing is sent until you choose to send it from
        your own phone.
      </p>
      <p>
        Like any website, our hosting provider keeps short-lived technical logs (such as IP address, browser and the page requested) to run the site and
        keep it secure.
      </p>
      <p>
        We don&rsquo;t take payments on this website and never ask for card or bank details here. The payment logos show how you can pay us for a job.
      </p>
      <h2>How we use it</h2>
      <ul>
        <li>To answer your question, give an estimate and schedule work.</li>
        <li>To keep records of jobs and payments.</li>
      </ul>
      <p>We don&rsquo;t sell your information. We don&rsquo;t share it except with people who help us do the job you asked for, or when the law requires it.</p>
      <h2>Text messages</h2>
      <p>
        If you text us, we&rsquo;ll text you back about your job. Text messaging opt-in data and consent will not be shared with third parties or affiliates
        for marketing purposes. Reply STOP to any text from us to stop receiving texts.
      </p>
      <h2>Cookies and tracking</h2>
      <p>We use Google Analytics, through Google Tag Manager, to count visits and see which pages people find useful. It sets cookies and collects things like the pages you view, how you got here, your general location (city level) and your device and browser. We don&rsquo;t use it to identify you, and we don&rsquo;t sell this information. You can opt out with Google&rsquo;s browser add-on at tools.google.com/dlpage/gaoptout, or by blocking cookies in your browser. This site doesn&rsquo;t use advertising pixels, session recording or chat widgets.</p>
      <p>
        Links to Facebook, Google and BBB.org take you to those sites, which have their own privacy policies.
      </p>
      <h2>How long we keep it, and keeping it safe</h2>
      <p>
        We keep estimate requests and job records for as long as we need them for the work, warranty, tax and legal reasons, then delete them. Information
        is stored with reputable providers that protect it with encryption and access controls. No system is perfectly secure, so please don&rsquo;t send
        anything sensitive, like card or Social Security numbers, through the form.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask us what information we have about you, ask us to correct it, or ask us to delete it, and we&rsquo;ll do so unless we need to keep it for a
        job or the law. Just call or email us.
      </p>
      <h2>Children</h2>
      <p>This site is for adults arranging work on their property. We don&rsquo;t knowingly collect information from children under 13.</p>
      <h2>Changes to this policy</h2>
      <p>If we change this policy, we&rsquo;ll update it here and change the date at the top.</p>
      <h2>Contact</h2>
      <p>
        Questions about your information: <a href={telHref}>{business.phone}</a> or <a href={mailHref}>{business.email}</a>.
      </p>
    </LegalPage>
  );
}

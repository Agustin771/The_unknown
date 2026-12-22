type Page = { title: string; sections: [string, string][] };
export const pages: Record<string, Page> = {
  'about-us': { title: 'About us', sections: [['Who we are', 'The Unknown is a digital magazine about mysteries, hidden history and unanswered questions, published by Agustin Perez.'], ['Our approach', 'We separate documented facts from hypotheses and speculation, and we list our sources.']] },
  contact: { title: 'Contact', sections: [['Write to us', 'Email: agustinperez771@hotmail.com. Use this address for corrections, privacy requests and general questions.'], ['Phone', '+54 9 11 2883-2342']] },
  'privacy-policy': { title: 'Privacy policy', sections: [
    ['Who is responsible', 'Agustin Perez, Argentina. Contact: agustinperez771@hotmail.com. Last updated: December 22, 2026.'],
    ['What we process', 'Your cookie choice is stored in your browser. Our hosting provider may process technical data such as your IP address to deliver and protect the site. If you write to us, we process what you send.'],
    ['Analytics and advertising', 'When enabled and permitted, Google Analytics and Google AdSense may collect device identifiers and usage data. Third-party vendors, including Google, use cookies to serve ads based on visits to this and other websites. You can control personalised advertising in Google Ads Settings (adssettings.google.com). See how Google uses data at policies.google.com/technologies/partner-sites.'],
    ['Legal bases (EEA and UK)', 'Consent for optional cookies; legitimate interests for security and for answering your messages.'],
    ['Retention and transfers', 'Messages are kept for up to 12 months after the last contact, unless the law requires longer. Analytics and advertising data follow the retention settings of the providers. Providers may process data outside your country under applicable safeguards.'],
    ['Your rights', 'Depending on where you live, you may ask to access, correct, delete or move your data, object, withdraw consent, or opt out of targeted advertising. You may also complain to your data protection authority, including the Agencia de Acceso a la Información Pública in Argentina. Write to agustinperez771@hotmail.com.'],
    ['Children', 'This site is not directed at children under 13.'],
  ] },
  'cookie-policy': { title: 'Cookie policy', sections: [
    ['Necessary storage', 'consent-v2 (local storage): remembers your choices.'],
    ['Analytics (optional)', 'Google Analytics cookies such as _ga, used to measure visits.'],
    ['Advertising (optional)', 'Google AdSense and its partners may set cookies to deliver, limit and measure ads.'],
    ['Changing your choice', 'Use Cookie settings at the bottom of any page, or your browser controls.'],
  ] },
  'terms-and-conditions': { title: 'Terms and conditions', sections: [
    ['Use of the site', 'Content is for information and entertainment and is not professional advice.'],
    ['Intellectual property', 'Do not republish our content without written permission. Third-party material belongs to its owners.'],
    ['External links', 'We are not responsible for the content of other websites.'],
    ['Liability', 'The site is provided as is, to the extent the law allows.'],
    ['Operator and law', 'Agustin Perez. Governing law: Argentina. Contact: agustinperez771@hotmail.com.'],
  ] },
};
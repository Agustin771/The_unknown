# AdSense setup
1. Create an AdSense account and add your domain.
2. Copy your publisher ID (ca-pub-...) into NEXT_PUBLIC_ADSENSE_CLIENT_ID.
3. Verify ownership with the method AdSense offers, then request review.
4. Paste the line Google gives you into public/ads.txt.
5. After approval, create ad units and copy each ID into its NEXT_PUBLIC_AD_SLOT_* variable (see .env.example). Empty slots show nothing.
6. Set NEXT_PUBLIC_ADSENSE_ENABLED=true and redeploy.
7. EEA, UK and Switzerland: in AdSense > Privacy & messaging publish Google's consent message and set NEXT_PUBLIC_GOOGLE_CMP=true. This hides the built-in banner, which is not a certified CMP. Analytics is then not loaded until you connect it to the CMP's consent signals.
8. Never click your own ads.

# Analytics
Set NEXT_PUBLIC_GA_MEASUREMENT_ID (G-...). It loads only after the visitor allows Analytics.

# Review before publishing
Replace every [PLACEHOLDER] in src/lib/pages.ts and have the legal texts reviewed for your situation.

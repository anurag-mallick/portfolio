import Script from "next/script";

/** The demos were designed on a dark ground, so they keep their own palette. Ads load only in the lab. */
export default function AppsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="lab">
      {children}
      <Script
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9092007033496792"
        crossOrigin="anonymous"
        strategy="lazyOnload"
      />
    </div>
  );
}

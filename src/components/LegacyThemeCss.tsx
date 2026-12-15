"use client";

export default function LegacyThemeCss() {
  return (
    <>
      <link
        rel="stylesheet"
        href="/legacy-theme.css"
        media="print"
        onLoad={(e) => {
          e.currentTarget.media = "all";
        }}
      />
      <noscript>
        <link rel="stylesheet" href="/legacy-theme.css" />
      </noscript>
    </>
  );
}

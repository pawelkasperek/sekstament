const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// Strona główna tylko przekierowuje na /pl/ lub /en/ (zapamiętany wybór albo język przeglądarki).
const script = `try{var l=localStorage.getItem('lang');if(l!=='pl'&&l!=='en')l=(navigator.language||'pl').slice(0,2)==='pl'?'pl':'en';location.replace('${base}/'+l+'/')}catch(e){location.replace('${base}/pl/')}`;

export default function RootRedirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <p><a href={`${base}/pl/`} style={{ color: "#e0202e" }}>Polski</a> · <a href={`${base}/en/`} style={{ color: "#e0202e" }}>English</a></p>
      </noscript>
    </>
  );
}

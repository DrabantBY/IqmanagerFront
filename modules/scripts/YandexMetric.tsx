import Script from 'next/script';

const __html = `(function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=50062642', 'ym');
    ym(50062642, 'init', {ssr:true, webvisor:true, clickmap:true, accurateTrackBounce:true, trackLinks:true});`;

export const YandexMetric = () => (
  <>
    <Script id="yandexscript" strategy="afterInteractive">
      {__html}
    </Script>

    <noscript>
      <img
        src="https://mc.yandex.ru/watch/50062642"
        style={{ position: 'absolute', left: '-9999px' }}
        alt=""
      />
    </noscript>
  </>
);

import Script from 'next/script';

const __html = `var _tmr = window._tmr || (window._tmr = []);
          _tmr.push({id: "3685877", type: "pageView", start: (new Date()).getTime(), pid: "USER_ID"});
          (function (d, w, id) {
            if (d.getElementById(id)) return;
            var ts = d.createElement("script"); ts.type = "text/javascript"; ts.async = true; ts.id = id;
            ts.src = "https://top-fwz1.mail.ru/js/code.js";
            var f = function () {var s = d.getElementsByTagName("script")[0]; s.parentNode.insertBefore(ts, s);};
            if (w.opera == "[object Opera]") { d.addEventListener("DOMContentLoaded", f, false); } else { f(); }
          })(document, window, "tmr-code");`;

export const MailRuScript = () => (
  <>
    <Script id="mailruscript" strategy="afterInteractive">
      {__html}
    </Script>
    {/*<Script*/}
    {/*  id="mailruscript"*/}
    {/*  strategy="afterInteractive"*/}
    {/*  dangerouslySetInnerHTML={{ __html }}*/}
    {/*/>*/}

    <noscript>
      <img
        src="https://top-fwz1.mail.ru/counter?id=3685877;js=na"
        style={{ position: 'absolute', left: '-9999px' }}
        alt="Top.Mail.Ru"
      />
    </noscript>
  </>
);

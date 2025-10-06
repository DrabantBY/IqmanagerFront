(function (t, p) {
  window.Marquiz
    ? Marquiz.add([t, p])
    : document.addEventListener('marquizLoaded', function () {
        Marquiz.add([t, p]);
      });
})('Widget', {
  id: '68c3e65ccb49020019f48cb2',
  position: 'right',
  delay: 15,
  disableOnMobile: false,
  disableIfClosed: false,
  gradientEnabled: false,
  hiddenArrowOnMobile: false,
  autoOpen: 35,
});

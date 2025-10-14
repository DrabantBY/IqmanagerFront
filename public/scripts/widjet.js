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
  disableIfClosed: true,
  gradientEnabled: true,
  hiddenArrowOnMobile: true,
  autoOpen: 35,
});

(function (t, p) {
  window.Marquiz
    ? Marquiz.add([t, p])
    : document.addEventListener('marquizLoaded', function () {
        Marquiz.add([t, p]);
      });
})('Pop', {
  id: '68c3e65ccb49020019f48cb2',
  title: 'Получите свой подарок!',
  text: 'Ответьте всего на 3 вопроса',
  delay: 20,
  textColor: '#ffffff',
  bgColor: '#0f18a7',
  svgColor: '#ffffff',
  closeColor: '#ffffff',
  bonusCount: 1,
  bonusText: 'Вам доступен бонус',
  type: 'side',
  position: 'position_top-left',
  rounded: true,
  shadow: 'rgba(15, 24, 167, 0)',
  blicked: true,
  pulse: false,
  disableOnMobile: false,
});

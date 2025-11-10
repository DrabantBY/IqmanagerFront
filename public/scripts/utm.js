// Задаем посиковые системы
const serps = [
  { name: 'https://yandex.ru/' },
  { name: 'https://ya.ru/' },
  { name: 'https://www.google.ru/' },
  { name: 'https://www.google.com/' },
  { name: 'https://www.google.es/' },
  { name: 'https://yandex.by/' },
  { name: 'https://ya.by/' },
  { name: 'https://yandex.kz/' },
  { name: 'https://ya.kz/' },
  { name: 'https://yandex.ru/' },
  { name: 'https://ya.ru/' },
  { name: 'https://mail.ru/' },
  { name: 'https://go.mail.ru/' },
];

// Парсим все GET параметры в URL
function getParameterByName(name) {
  name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
  var regex = new RegExp('[\\?&]' + name + '=([^&#]*)'),
    results = regex.exec(location.search);
  return results === null
    ? ''
    : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Вычленяем UTM метки из GET параметров
var source = getParameterByName('utm_source');
var medium = getParameterByName('utm_medium');
var campaign = getParameterByName('utm_campaign');
var content = getParameterByName('utm_content');
var term = getParameterByName('utm_term');
var referrer = document.referrer;

// Задаем время жизни cookies
var date = new Date();
var now = new Date();
var time = now.getTime();
var expiryDays = 30;
var expiryMinutes = 40;
// Устанвливаем на дни
date.setTime(date.getTime() + expiryDays * 24 * 60 * 60 * 1000);
var expires = 'expires=' + date.toGMTString();
// Устанавливаем на сессию
var expireTime = time + expiryMinutes * 60 * 1000;
now.setTime(expireTime);
var expiresSession = 'expires=' + now.toGMTString();

// Читаем cookies
function getCookie(name) {
  var matches = document.cookie.match(
    new RegExp(
      '(?:^|; )' +
        name.replace(/([.$?*|{}()\[\]\\\/+^])/g, '\\$1') +
        '=([^;]*)',
    ),
  );
  return matches ? decodeURIComponent(matches[1]) : undefined;
}

// Первый источник визита
if (typeof getCookie('first_utm_gettotop') === 'undefined') {
  if (source === undefined || source === null || source === '') {
    if (referrer === undefined || referrer === null || referrer === '') {
      document.cookie = 'first_utm_source=direct; ' + expires + '; path=/';
      document.cookie = 'first_utm_medium=direct; ' + expires + '; path=/';
      document.cookie =
        'first_utm_refferal=Прямой заход; ' + expires + '; path=/';
    } else {
      const organic = serps.find(({ name }) => name === referrer);
      console.log(organic);
      if (organic != null) {
        document.cookie =
          'first_utm_source=' + referrer + ';' + expires + '; path=/';
        document.cookie = 'first_utm_medium=organic; ' + expires + '; path=/';
        document.cookie =
          'first_utm_refferal=' + referrer + ';' + expiresSession + '; path=/';
      } else {
        document.cookie =
          'first_utm_source=' + referrer + ';' + expires + '; path=/';
        document.cookie = 'first_utm_medium=referrer; ' + expires + '; path=/';
        document.cookie =
          'first_utm_refferal=' + referrer + ';' + expires + '; path=/';
      }
    }
  } else {
    document.cookie = 'first_utm_source=' + source + ';' + expires + '; path=/';
    document.cookie = 'first_utm_medium=' + medium + ';' + expires + '; path=/';
    document.cookie =
      'first_utm_campaign=' + campaign + ';' + expires + '; path=/';
    document.cookie =
      'first_utm_content=' + content + ';' + expires + '; path=/';
    document.cookie = 'first_utm_term=' + term + ';' + expires + '; path=/';
    document.cookie =
      'first_utm_refferal=' + referrer + ';' + expires + '; path=/';
  }
}
document.cookie = 'first_utm_gettotop=set on 30 days; ' + expires + '; path=/';

// Последний источник визита
if (typeof getCookie('utm_gettotop') === 'undefined') {
  if (source === undefined || source === null || source === '') {
    if (referrer === undefined || referrer === null || referrer === '') {
      document.cookie = 'utm_source=direct; ' + expiresSession + '; path=/';
      document.cookie = 'utm_medium=direct; ' + expiresSession + '; path=/';
      document.cookie =
        'utm_refferal=Прямой заход; ' + expiresSession + '; path=/';
    } else {
      const organic = serps.find(({ name }) => name === referrer);
      console.log(organic);
      if (organic != null) {
        document.cookie =
          'utm_source=' + referrer + ';' + expiresSession + '; path=/';
        document.cookie = 'utm_medium=organic; ' + expiresSession + '; path=/';
        document.cookie =
          'utm_refferal=' + referrer + ';' + expiresSession + '; path=/';
      } else {
        document.cookie =
          'utm_source=' + referrer + ';' + expiresSession + '; path=/';
        document.cookie = 'utm_medium=referrer; ' + expiresSession + '; path=/';
        document.cookie =
          'utm_refferal=' + referrer + ';' + expiresSession + '; path=/';
      }
    }
  } else {
    document.cookie =
      'utm_source=' + source + ';' + expiresSession + '; path=/';
    document.cookie =
      'utm_medium=' + medium + ';' + expiresSession + '; path=/';
    document.cookie =
      'utm_campaign=' + campaign + ';' + expiresSession + '; path=/';
    document.cookie =
      'utm_content=' + content + ';' + expiresSession + '; path=/';
    document.cookie = 'utm_term=' + term + ';' + expiresSession + '; path=/';
    document.cookie =
      'utm_refferal=' + referrer + ';' + expiresSession + '; path=/';
  }
}
document.cookie = 'utm_gettotop=set on 40 min; ' + expiresSession + '; path=/';

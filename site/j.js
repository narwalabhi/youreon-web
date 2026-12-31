// The page is the same file for every link: the code is read from the address. Nothing is sent anywhere.
const found = /^\/j\/([a-z0-9]{4})\/?$/i.exec(location.pathname);
const get = (id) => document.getElementById(id);
if (found) {
  const code = found[1].toUpperCase();
  get('code').textContent = code;
  get('code').hidden = false;
  if (/android/i.test(navigator.userAgent) && location.hash !== '#no-app') {
    // For browsers inside other apps, which do not hand the link over by themselves. Without the app, back to this page.
    const back = encodeURIComponent(`${location.origin}/j/${code}#no-app`);
    get('open').href = `intent://${location.host}/j/${code}#Intent;scheme=https;package=com.taprigames.youreon;S.browser_fallback_url=${back};end`;
    get('open').hidden = false;
    get('hand').hidden = true;
  }
  if (/iphone|ipad/i.test(navigator.userAgent)) {
    get('iphone').hidden = false;
    get('first').hidden = true;
    if (get('apk')) get('apk').hidden = true;
  }
} else {
  get('title').textContent = 'This link isn’t complete';
  get('get').hidden = true;
  get('how').textContent = 'Ask your friend to send it again.';
}

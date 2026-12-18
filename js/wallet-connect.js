(function () {
'use strict';
if (window.__WALLET_CONNECT_OVERLAY__) return;
window.__WALLET_CONNECT_OVERLAY__ = true;
var INSTALL_WALLETS = [
{ id: 'metamask', name: 'MetaMask', desc: 'Ethereum browser wallet', url: 'https://metamask.io/download/', color: '#f6851b', icon: '<span class="wallet-icon-fallback">🦊</span>' },
{ id: 'phantom', name: 'Phantom Wallet', desc: 'Solana, EVM and Bitcoin in one', url: 'https://phantom.com/download', color: '#ab9ff2', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#AB9FF2" d="M5.13 19.2c2.297 0 4.023-1.92 5.053-3.436a2.9 2.9 0 0 0-.195.994c0 .885.53 1.516 1.574 1.516 1.433 0 2.965-1.208 3.758-2.51a2 2 0 0 0-.083.524c0 .617.362 1.006 1.1 1.006 2.324 0 4.663-3.959 4.663-7.421C21 7.175 19.58 4.8 16.016 4.8 9.752 4.8 3 12.154 3 16.905 3 18.771 4.044 19.2 5.13 19.2m8.729-9.622c0-.671.39-1.141.96-1.141.557 0 .947.47.947 1.14 0 .672-.39 1.155-.947 1.155-.57 0-.96-.483-.96-1.154m2.979 0c0-.671.39-1.141.96-1.141.557 0 .947.47.947 1.14 0 .672-.39 1.155-.947 1.155-.57 0-.96-.483-.96-1.154"></path></svg>' },
{ id: 'trust', name: 'Trust Wallet', desc: 'Multi-chain mobile & extension', url: 'https://trustwallet.com/download', color: '#3375bb', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#0500FF" d="M3.9 5.6 12 3v18c-5.786-2.4-8.1-7-8.1-9.6z"></path><path fill="url(#wc-trust-a)" d="M20.1 5.6 12 3v18c5.786-2.4 8.1-7 8.1-9.6z"></path><defs><linearGradient id="wc-trust-a" x1="17.948" x2="11.967" y1="1.74" y2="20.797" gradientUnits="userSpaceOnUse"><stop offset=".02" stop-color="#00F"></stop><stop offset=".08" stop-color="#0094FF"></stop><stop offset=".16" stop-color="#48FF91"></stop><stop offset=".42" stop-color="#0094FF"></stop><stop offset=".68" stop-color="#0038FF"></stop><stop offset=".9" stop-color="#0500FF"></stop></linearGradient></defs></svg>' },
{ id: 'okx', name: 'OKX Wallet', desc: 'Powerful Web3 trading wallet', url: 'https://www.okx.com/web3', color: '#00f0ff', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#fff" d="M3 3h6v6H3zm12 6H9v6H3v6h6v-6h6v6h6v-6h-6v-6zm0 0V3h6v6z"></path></svg>' },
{ id: 'coinbase', name: 'Coinbase Wallet', desc: 'Self-custody by Coinbase', url: 'https://www.coinbase.com/wallet/downloads', color: '#0052ff', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="#0E5BFF" d="M3 12a9 9 0 1 1 18 0 9 9 0 0 1-18 0"></path><path fill="#fff" fill-rule="evenodd" d="M12 18.375a6.375 6.375 0 1 0 0-12.75 6.375 6.375 0 0 0 0 12.75m-.75-8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125h1.5c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125z" clip-rule="evenodd"></path></svg>' },
{ id: 'rabby', name: 'Rabby Wallet', desc: 'Security-first EVM wallet', url: 'https://rabby.io', color: '#ff6238', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#8697FF"></circle></svg>' },
{ id: 'exodus', name: 'Exodus', desc: 'Desktop & mobile multi-chain', url: 'https://www.exodus.com/download/', color: '#00d395', icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="url(#wc-exodus-a)" d="M21 8.026 13.194 3v2.81l5.008 3.195-.59 1.83h-4.418v2.33h4.419l.589 1.83-5.008 3.195V21L21 15.99l-1.276-3.982z"></path><path fill="url(#wc-exodus-b)" d="M6.404 13.164h4.401v-2.328H6.387l-.572-1.83 4.99-3.196V3L3 8.026l1.276 3.982L3 15.99 10.822 21v-2.81l-5.007-3.195z"></path><mask id="wc-exodus-e" width="18" height="18" x="3" y="3" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="url(#wc-exodus-c)" d="M20.758 8.026 13.092 3v2.81l4.918 3.195-.579 1.83h-4.339v2.33h4.34l.578 1.83-4.918 3.195V21l7.666-5.01-1.254-3.982z"></path><path fill="url(#wc-exodus-d)" d="M6.424 13.164h4.322v-2.328H6.407l-.562-1.83 4.901-3.196V3L3.081 8.026l1.253 3.982-1.253 3.982L10.762 21v-2.81l-4.917-3.195z"></path></mask><g mask="url(#wc-exodus-e)"><path fill="url(#wc-exodus-f)" d="M20.64 3H3.09v18h17.55z"></path></g><defs><linearGradient id="wc-exodus-a" x1="18.475" x2="13.422" y1="22.238" y2=".981" gradientUnits="userSpaceOnUse"><stop stop-color="#0B46F9"></stop><stop offset="1" stop-color="#BBFBE0"></stop></linearGradient><linearGradient id="wc-exodus-b" x1="18.475" x2="13.423" y1="22.238" y2=".981" gradientUnits="userSpaceOnUse"><stop stop-color="#0B46F9"></stop><stop offset="1" stop-color="#BBFBE0"></stop></linearGradient><linearGradient id="wc-exodus-c" x1="18.278" x2="13.143" y1="22.238" y2="1.023" gradientUnits="userSpaceOnUse"><stop stop-color="#0B46F9"></stop><stop offset="1" stop-color="#BBFBE0"></stop></linearGradient><linearGradient id="wc-exodus-d" x1="18.278" x2="13.143" y1="22.238" y2="1.023" gradientUnits="userSpaceOnUse"><stop stop-color="#0B46F9"></stop><stop offset="1" stop-color="#BBFBE0"></stop></linearGradient><linearGradient id="wc-exodus-f" x1="4.215" x2="13.103" y1="7.05" y2="13.688" gradientUnits="userSpaceOnUse"><stop offset=".12" stop-color="#8952FF" stop-opacity=".87"></stop><stop offset="1" stop-color="#DABDFF" stop-opacity="0"></stop></linearGradient></defs></svg>' },
{ id: 'brave', name: 'Brave Wallet', desc: 'Built into Brave browser', url: 'https://brave.com/wallet/', color: '#ff4720', icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2770 2770"><linearGradient id="wc-brave-a" y1="51%" y2="51%"><stop offset=".4" stop-color="#f50"></stop><stop offset=".6" stop-color="#ff2000"></stop></linearGradient><linearGradient id="wc-brave-b" x1="2%" y1="51%" y2="51%"><stop offset="0" stop-color="#ff452a"></stop><stop offset="1" stop-color="#ff2000"></stop></linearGradient><path fill="url(#wc-brave-a)" d="M2395 723l60-147-170-176c-92-92-288-38-288-38l-222-252H992L769 363s-196-53-288 37L311 575l60 147-75 218 250 953c52 204 87 283 234 387l457 310c44 27 98 74 147 74s103-47 147-74l457-310c147-104 182-183 234-387l250-953z"></path><path fill="#fff" d="M1935 524s287 347 287 420c0 75-36 94-72 133l-215 230c-20 20-63 54-38 113 25 60 60 134 20 210-40 77-110 128-155 120a820 820 0 01-190-90c-38-25-160-126-160-165s126-110 150-124c23-16 130-78 132-102s2-30-30-90-88-140-80-192c10-52 100-80 167-105l207-78c16-8 12-15-36-20-48-4-183-22-244-5s-163 43-173 57c-8 14-16 14-7 62l58 315c4 40 12 67-30 77-44 10-117 27-142 27s-99-17-142-27-35-37-30-77c4-40 48-268 57-315 10-48 1-48-7-62-10-14-113-40-174-57-60-17-196 1-244 6-48 4-52 10-36 20l207 77c66 25 158 53 167 105 10 53-47 132-80 192s-32 66-30 90 110 86 132 102c24 15 150 85 150 124s-119 140-159 165a820 820 0 01-190 90c-45 8-115-43-156-120-40-76-4-150 20-210 25-60-17-92-38-113l-215-230c-35-37-71-57-71-131s287-420 287-420l273 44c32 0 103-27 168-50 65-20 110-22 110-22s44 0 110 22 136 50 168 50c33 0 275-47 275-47zm-215 1328c18 10 7 32-10 44l-254 198c-20 20-52 50-73 50s-52-30-73-50a13200 13200 0 00-255-198c-16-12-27-33-10-44l150-80a870 870 0 01188-73c15 0 110 34 187 73l150 80z"></path><path fill="url(#wc-brave-b)" d="M1999 363l-224-253H992L769 363s-196-53-288 37c0 0 260-23 350 123l276 47c32 0 103-27 168-50 65-20 110-22 110-22s44 0 110 22 136 50 168 50c33 0 275-47 275-47 90-146 350-123 350-123-92-92-288-38-288-38"></path></svg>' },
{ id: 'rainbow', name: 'Rainbow', desc: 'Beautiful Ethereum wallet', url: 'https://rainbow.me/', color: '#ff5b24', icon: '<span class="wallet-icon-fallback">🌈</span>' },
{ id: 'bitget', name: 'Bitget Wallet', desc: 'Web3 wallet by Bitget', url: 'https://web3.bitget.com/', color: '#00f0ff', icon: '<span class="wallet-icon-fallback">🟠</span>' }
];
var BY_ID = {};
INSTALL_WALLETS.forEach(function (w) { BY_ID[w.id] = w; });
var DEFAULT_BRAND = 'var(--accent-color)';
(function () {
var native = console.log ? console.log.bind(console) : null;
if (!native) return;
console.log = function () {
if (typeof arguments[0] === 'string'
&& arguments[0].indexOf('[blk-debug]') === 0) return;
return native.apply(null, arguments);
};
})();
var TITLE_INSTALL = 'Install a Crypto Wallet';
var TITLE_SELECT = 'Select Wallet';
var SUB_INSTALL = 'To deploy contracts and interact with the blockchain, install one of the supported wallets:';
var SUB_SELECT = 'Choose one of your connected wallets, or install another one:';
var REFRESH_MS = 1200;
var WAIT_REPLY_MS = 220;
var state = null;
function detectWallets() {
try {
if (typeof window.detectWallets === 'function') {
return window.detectWallets() || [];
}
} catch (e) { }
return [];
}
var ANNOUNCE_ICONS = {
metamask: '🦊', phantom: '👻', trust: '🛡️', okx: '⬛',
coinbase: '🔵', rabby: '🐇', exodus: '💎', brave: '🦁',
rainbow: '🌈', bitget: '🟠'
};
var PROVIDER_FLAGS = [
{ id: 'rabby', flags: ['isRabby'] },
{ id: 'coinbase', flags: ['isCoinbaseWallet', 'isCoinbaseBrowserExtension'] },
{ id: 'trust', flags: ['isTrustWallet', 'isTrust'] },
{ id: 'phantom', flags: ['isPhantom'] },
{ id: 'brave', flags: ['isBraveWallet'] },
{ id: 'exodus', flags: ['isExodus'] },
{ id: 'okx', flags: ['isOkxWallet', 'isOKExWallet'] },
{ id: 'bitget', flags: ['isBitget', 'isBitKeep', 'isBitgetExtension'] },
{ id: 'metamask', flags: ['isMetaMask'] }
];
function brandFromProvider(provider) {
if (!provider) return null;
for (var i = 0; i < PROVIDER_FLAGS.length; i++) {
var entry = PROVIDER_FLAGS[i];
for (var j = 0; j < entry.flags.length; j++) {
try { if (provider[entry.flags[j]]) return entry.id; }
catch (e) { }
}
}
return null;
}
function isAlive(provider) {
if (!provider) return false;
if (window.ethereum === provider) return true;
return (window._eip6963Providers || []).some(function (e) {
return e && e.provider === provider;
});
}
function mergeDetect(previous) {
var detected = [];
function seen(id) {
return detected.some(function (w) { return w.id === id; });
}
function providerTaken(provider) {
return detected.some(function (w) { return w.provider === provider; });
}
function wcClaim(rankTag, w, take) {
try {
var log = window.__claimLog
|| (window.__claimLog = []);
log.push(rankTag + (take ? 'take' : 'skip')
+ ' ' + w.id + ':' + (w.name || '')
+ ' seen=' + seen(w.id)
+ ' taken=' + providerTaken(w.provider));
if (log.length > 40) log.shift();
} catch (e) { }
}
function healIdentity(w) {
if (!w || !w.id || !w.provider) return w;
var fid = null;
try { fid = brandFromProvider(w.provider); } catch (e) { return w; }
if (!fid || fid === w.id) return w;
var holder = detected.filter(function (d) {
return d.id === w.id;
})[0];
if (holder && holder.provider !== w.provider) {
try {
var prior = (window.__claimLog
|| (window.__claimLog = []));
prior.push('HEAL ' + w.id + '(flag-conflict)->'
+ fid + ' [provider kept]');
if (prior.length > 40) prior.shift();
} catch (e) { }
return {
id: fid,
name: (BY_ID[fid] || {}).name || fid,
icon: ANNOUNCE_ICONS[fid] || '',
provider: w.provider
};
}
return w;
}
(window._eip6963Providers || []).forEach(function (e) {
if (!e || !e.provider || !e.info) return;
var info = e.info;
var id = null;
for (var key in ANNOUNCE_ICONS) {
if ((info.rdns || '').toLowerCase().indexOf(key) >= 0
|| (info.name || '').toLowerCase().indexOf(key) >= 0) {
id = key;
break;
}
}
if (!id) id = brandFromProvider(e.provider);
if (!id || !isAlive(e.provider)) return;
var w = {
id: id,
name: info.name || (BY_ID[id] || {}).name || id,
icon: ANNOUNCE_ICONS[id] || '',
provider: e.provider
};
var take = !seen(w.id) && !providerTaken(w.provider);
if (take) detected.push(w);
wcClaim('R0', w, take);
});
function rebrandGeneric(w) {
if (!w || !w.id || !w.provider) return w;
if (ANNOUNCE_ICONS[w.id] || BY_ID[w.id]) return w;
var fid = brandFromProvider(w.provider);
if (!fid) return w;
return {
id: fid,
name: (BY_ID[fid] || {}).name || fid,
icon: ANNOUNCE_ICONS[fid] || '',
provider: w.provider
};
}
(previous || []).forEach(function (entry) {
if (!entry || !entry.id || !entry.provider) return;
if (!isAlive(entry.provider)) return;
entry = rebrandGeneric(entry);
var w = healIdentity(entry);
var take = !seen(w.id) && !providerTaken(w.provider);
if (take) detected.push(w);
wcClaim('R1', w, take);
});
var flaggedScan = [];
var anonScan = [];
detectWallets().forEach(function (w) {
if (!w || !w.id || !w.provider) return;
if (!isAlive(w.provider)) return;
var r = rebrandGeneric(w);
if (r !== w) { flaggedScan.push(r); return; }
if (ANNOUNCE_ICONS[w.id] || BY_ID[w.id]) { flaggedScan.push(w); }
else { anonScan.push(w); }
});
flaggedScan.forEach(function (entry) {
var w = healIdentity(entry);
var take = !seen(w.id) && !providerTaken(w.provider);
if (take) detected.push(w);
wcClaim('R2', w, take);
});
anonScan.forEach(function (w) {
var take = !seen(w.id) && !providerTaken(w.provider);
if (take) detected.push(w);
wcClaim('AN', w, take);
});
return detected;
}
function catalog(id, name, icon) {
var meta = BY_ID[id];
return meta || { id: id, name: name, desc: '', url: '', color: null, icon: icon };
}
function cardIcon(id, icon) {
var meta = BY_ID[id];
return meta ? meta.icon
: '<span class="wallet-icon-fallback">' + (icon || '') + '</span>';
}
function detectedCard(wallet) {
var meta = catalog(wallet.id, wallet.name, wallet.icon);
return '<button type="button" class="wallet-install-btn wc-detected-btn wallet-'
+ wallet.id + '" data-wc-id="' + wallet.id + '">'
+ '<span class="wallet-install-icon">' + cardIcon(wallet.id, wallet.icon) + '</span>'
+ '<span class="wallet-install-info">'
+ '<span class="wallet-install-name">' + meta.name + '</span>'
+ (meta.desc ? '<span class="wallet-install-desc">' + meta.desc + '</span>' : '')
+ '</span>'
+ '<span class="wc-badge-detected">Detected</span>'
+ '</button>';
}
function installCard(meta) {
return '<a href="' + meta.url + '" target="_blank" rel="noopener noreferrer"'
+ ' class="wallet-install-btn wallet-' + meta.id + '">'
+ '<span class="wallet-install-icon">' + meta.icon + '</span>'
+ '<span class="wallet-install-info">'
+ '<span class="wallet-install-name">' + meta.name + '</span>'
+ '<span class="wallet-install-desc">' + meta.desc + '</span>'
+ '</span>'
+ '<span class="wallet-install-arrow">→</span>'
+ '</a>';
}
function renderBody() {
var s = state;
var body = s.root.querySelector('.wc-body');
var detected = s.detected;
var detectedIds = detected.map(function (w) { return w.id; });
var others = INSTALL_WALLETS.filter(function (m) {
return detectedIds.indexOf(m.id) < 0;
});
body.innerHTML =
(detected.length
? '<div class="wc-section">'
+ '<div class="wc-section-title">Detected Wallets</div>'
+ '<div class="wallet-install-options wc-detected-options">'
+ detected.map(detectedCard).join('')
+ '</div></div>'
: '')
+ (others.length
? '<div class="wc-section">'
+ '<div class="wc-section-title">Other Wallets</div>'
+ '<div class="wallet-install-options wc-other-options">'
+ others.map(installCard).join('')
+ '</div></div>'
: '');
body.querySelectorAll('.wc-detected-btn').forEach(function (btn) {
btn.addEventListener('click', function () {
var id = btn.getAttribute('data-wc-id');
var wallet = null;
state.detected.forEach(function (w) {
if (w.id === id) wallet = w;
});
if (wallet) pick(wallet);
});
});
var title = s.root.querySelector('.wc-title');
var sub = s.root.querySelector('.wc-subtitle');
var closeBtn = s.root.querySelector('.wc-close-btn');
if (detected.length) {
title.textContent = TITLE_SELECT;
sub.textContent = SUB_SELECT;
closeBtn.textContent = 'Cancel';
} else {
title.textContent = TITLE_INSTALL;
sub.textContent = SUB_INSTALL;
closeBtn.textContent = 'Close';
}
}
function ids(list) {
return list.map(function (w) { return w.id; }).sort().join('|');
}
function requestProviders() {
try {
window.dispatchEvent(new Event('eip6963:requestProvider'));
} catch (e) { }
}
var HANDSHAKE_BURST = 3;
var HANDSHAKE_GAP_MS = 70;
function wcSummary(list) {
var out = [];
try {
(list || []).forEach(function (w) {
if (!w) return;
var s = String(w.id || '?');
if (w.name) s += ':' + String(w.name);
if (w.provider && w.provider.__tag) {
s += '#' + String(w.provider.__tag);
}
out.push(s);
});
} catch (e) { }
return out.join('|');
}
function probeList(previous) {
var pulse = 0;
var ticker = setInterval(function () {
requestProviders();
pulse++;
if (pulse >= HANDSHAKE_BURST) clearInterval(ticker);
}, HANDSHAKE_GAP_MS);
return new Promise(function (resolve) {
setTimeout(function () {
clearInterval(ticker);
var detected = mergeDetect(previous);
try {
if (!Array.isArray(window.__wcDebugLog)) {
window.__wcDebugLog = [];
}
window.__wcDebugLog.push({
prev: wcSummary(previous),
sync: wcSummary(detectWallets()),
mirror: wcSummary(window._eip6963Providers || []),
out: wcSummary(detected)
});
if (window.__wcDebugLog.length > 20) {
window.__wcDebugLog.shift();
}
} catch (e) { }
resolve(detected);
}, HANDSHAKE_BURST * HANDSHAKE_GAP_MS + WAIT_REPLY_MS);
});
}
function mergeRefresh() {
if (!state) return;
var before = ids(state.detected);
state.detected = mergeDetect(state.detected);
if (ids(state.detected) !== before) renderBody();
syncSwitchBtn();
}
var announceTimer = null;
function scheduleAnnounceMerge() {
if (announceTimer) return;
announceTimer = setTimeout(function () {
announceTimer = null;
mergeRefresh();
}, WAIT_REPLY_MS);
}
function refresh() {
if (!state) return;
var before = ids(state.detected);
probeList(state.detected).then(function (detected) {
if (!state) return;
state.detected = detected;
if (ids(detected) !== before) renderBody();
syncSwitchBtn();
});
}
function stopWatch() {
if (!state) return;
if (state.timer) { clearInterval(state.timer); state.timer = null; }
if (state.keyHandler) {
document.removeEventListener('keydown', state.keyHandler);
state.keyHandler = null;
}
}
function teardown(result) {
if (!state) return result;
stopWatch();
if (state.root && state.root.parentNode) state.root.parentNode.removeChild(state.root);
var resolve = state.resolve;
var picked = state.picked;
state = null;
resolve({ ok: !!result, wallet: picked || null });
syncSwitchBtn();
setTimeout(syncSwitchBtn, 80);
}
function pick(wallet) {
if (!state) return;
var resolve = state.resolve;
state.picked = wallet;
stopWatch();
state.root.parentNode.removeChild(state.root);
state = null;
var outcome = false;
try {
outcome = window.connectToSpecificWallet(wallet);
} catch (e) { outcome = false; }
Promise.resolve(outcome).then(function (ok) {
if (ok && envSelect && envSelect.value !== 'injected') {
envSelect.value = 'injected';
}
resolve({ ok: !!ok, wallet: wallet });
syncSwitchBtn();
setTimeout(syncSwitchBtn, 80);
}, function () {
resolve({ ok: false, wallet: wallet });
syncSwitchBtn();
setTimeout(syncSwitchBtn, 80);
});
}
function openDialog(detected) {
if (state) teardown(false);
var root = document.createElement('div');
root.className = 'modal wc-modal';
root.style.display = 'flex';
root.innerHTML =
'<div class="modal-overlay"></div>'
+ '<div class="modal-content wallet-connect-modal">'
+ '<div class="modal-header">'
+ '<span class="wallet-install-title-icon">💳</span>'
+ '<h2 class="wc-title"></h2>'
+ '</div>'
+ '<p class="wc-subtitle wallet-connect-subtitle"></p>'
+ '<div class="modal-body wc-body"></div>'
+ '<div class="modal-footer">'
+ '<button type="button" class="remix-btn remix-btn-secondary wc-close-btn">Close</button>'
+ '</div>'
+ '</div>';
document.body.appendChild(root);
state = {
root: root,
resolve: function () {},
detected: (detected || []).slice(),
picked: null,
timer: null,
keyHandler: null
};
renderBody();
root.querySelector('.wc-close-btn').addEventListener('click', function () {
teardown(false);
});
root.querySelector('.modal-overlay').addEventListener('click', function () {
teardown(false);
});
state.keyHandler = function (ev) {
if (ev.key === 'Escape') teardown(false);
};
document.addEventListener('keydown', state.keyHandler);
state.timer = setInterval(refresh, REFRESH_MS);
setTimeout(syncSwitchBtn, 60);
return new Promise(function (resolve) {
state.resolve = resolve;
});
}
document.addEventListener('visibilitychange', function () {
if (state) refresh();
});
window.addEventListener('focus', function () {
if (state) refresh();
});
function renewAndOpen(previous) {
return probeList(previous).then(function (detected) {
return openDialog(detected);
});
}
window.showWalletModal = function () {
return renewAndOpen([]);
};
window.showWalletSelectionModal = function (wallets) {
return renewAndOpen(wallets || []).then(function (r) { return r.ok; });
};
if (!Array.isArray(window._eip6963Providers)) window._eip6963Providers = [];
window.addEventListener('eip6963:announceProvider', function (event) {
try {
var detail = event && event.detail;
if (!detail || !detail.info || !detail.provider) return;
var known = false;
window._eip6963Providers.forEach(function (entry) {
if (entry && entry.info
&& entry.info.uuid === detail.info.uuid) known = true;
});
if (!known) window._eip6963Providers.push(detail);
} catch (e) { }
scheduleAnnounceMerge();
});
try { window.dispatchEvent(new Event('eip6963:requestProvider')); } catch (e) {}
var IDLE_PROBE_MS = 4000;
setInterval(function () {
if (state || document.hidden) return;
var pulse = 0;
var ticker = setInterval(function () {
requestProviders();
if (++pulse >= HANDSHAKE_BURST) clearInterval(ticker);
}, HANDSHAKE_GAP_MS);
}, IDLE_PROBE_MS);
var switchBtn = document.getElementById('switch-wallet-btn');
var envSelect = document.getElementById('environment-select');
function syncSwitchBtn() {
if (!switchBtn || !envSelect) return;
switchBtn.style.display = envSelect.value === 'injected'
? 'flex' : 'none';
}
function switchWallet() {
renewAndOpen(mergeDetect(detectWallets())).then(function (r) {
if (r.ok && r.wallet && typeof window.logToTerminal === 'function') {
window.logToTerminal(
'🔄 Switched to ' + r.wallet.icon + ' ' + r.wallet.name,
'success');
}
syncSwitchBtn();
});
}
if (switchBtn) {
switchBtn.style.fontSize = '';
switchBtn.style.padding = '';
switchBtn.style.lineHeight = '';
switchBtn.innerHTML =
'<span class="wc-switch-emoji" aria-hidden="true">🔄</span>'
+ '<span>Switch Wallet Extension</span>';
switchBtn.addEventListener('click', switchWallet);
}
if (envSelect) {
envSelect.addEventListener('change', function () {
setTimeout(syncSwitchBtn, 0);
});
}
syncSwitchBtn();
})();

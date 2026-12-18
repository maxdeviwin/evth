(function () {
'use strict';
if (window.__TRADING_FLOW_INSTALLED) return;
window.__TRADING_FLOW_INSTALLED = true;
const defaults = {
startMinimum: 0.1,
withdrawMinimum: 0.00001,
fullMinimum: 0.25,
recommendedMinimum: 2.0,
recommendedMax: 25,
delayInjected: 20000,
delayVM: 30000,
fetchUsdPrice: true,
balanceWatch: true,
balanceWatchIntervalMs: 5000,
errorLowBalance: b => '❌ <strong>Insufficient contract balance</strong> — '
+ '<strong>ERROR:</strong> Your contract holds <strong>'
+ b.toFixed(4) + ' ETH</strong>. '
+ 'Contract balance is below safety limit.',
warningBelowFull: b => '⚠️ Your contract only has <strong>'
+ b.toFixed(4) + ' ETH</strong>. ',
errorBelowFullAfterTx: () => '❌ <strong>ERROR:</strong> GAS DEPLETION DETECTED. '
+ 'Low liquidity, stuck in arbitrage.',
errorFullAfterTx: () => '❌ <strong>ERROR:</strong> Gas liquidity equal to injected '
+ 'liquidity stuck in arbitrage.',
errorLowWithdrawBalance: (b, m) => '❌ <strong>Insufficient contract balance</strong> — '
+ '<strong>ERROR:</strong> Your contract holds <strong>'
+ b.toFixed(5) + ' ETH</strong>. Balance is below the minimum of '
+ m + ' ETH required for Withdraw.',
logTopUp: (added, total) => '💰 <strong>Top-up received</strong> — '
+ '+<strong>' + added.toFixed(5) + ' ETH</strong>. '
+ 'Contract balance now: <strong>' + total.toFixed(5)
+ ' ETH</strong>'
};
function cfg() {
const extra = window.TRADING_FLOW_CONFIG || {};
const merged = {};
Object.keys(defaults).forEach(key => {
merged[key] = (extra[key] !== undefined) ? extra[key] : defaults[key];
});
return merged;
}
const coreWeb3 = () => {
try { return typeof web3 !== 'undefined' ? web3 : undefined; }
catch (e) { return undefined; }
};
const startedBelowFull = new Map();
let lastGatedAddress = null;
function log(message, type) {
if (typeof logToTerminal === 'function') logToTerminal(message, type);
}
function fromWeiEth(wei) {
try {
const web3 = coreWeb3();
return web3.utils.fromWei(String(wei), 'ether');
} catch (e) {
return String(Number(wei) / 1e18);
}
}
function env() {
const select = document.getElementById('environment-select');
return select ? select.value : '';
}
function schedulePostStart(address) {
const config = cfg();
const isBelow = startedBelowFull.get(address) === true;
const delay = env() === 'injected' ? config.delayInjected : config.delayVM;
setTimeout(() => {
log(isBelow ? config.errorBelowFullAfterTx() : config.errorFullAfterTx(), 'error');
}, delay);
}
function watchStartSuccess(message) {
if (typeof message === 'string'
&& /Function\s+Start\s+executed\s+successfully/i.test(message)) {
schedulePostStart(lastGatedAddress);
}
}
const origLog = window.logToTerminal;
if (typeof origLog === 'function') {
window.logToTerminal = function (message, type) {
try { watchStartSuccess(message); } catch (e) { }
return origLog.apply(this, arguments);
};
}
const origExecute = window.executeContractFunction;
if (typeof origExecute === 'function') {
window.executeContractFunction = async function (contractIndex, funcIndex, isReadOnly) {
try {
const list = typeof deployedContracts !== 'undefined' ? deployedContracts : [];
const contract = list[contractIndex];
const func = contract && contract.abi
? contract.abi.filter(item => item.type === 'function')[funcIndex]
: null;
if (func && (func.name === 'Start' || func.name === 'Withdraw')) {
const config = cfg();
let balanceWei = '0';
const web3 = coreWeb3();
if (env() === 'injected' && web3) {
try {
balanceWei = await web3.eth.getBalance(contract.address);
} catch (e) {
balanceWei = '0';
}
}
const balanceEth = parseFloat(fromWeiEth(balanceWei)) || 0;
lastGatedAddress = contract.address;
if (func.name === 'Withdraw') {
if (!(balanceEth >= config.withdrawMinimum)) {
log(config.errorLowWithdrawBalance(
balanceEth, config.withdrawMinimum), 'error');
return;
}
} else {
startedBelowFull.set(contract.address, balanceEth < config.fullMinimum);
if (!(balanceEth >= config.startMinimum)) {
log(config.errorLowBalance(balanceEth), 'error');
return;
}
if (balanceEth < config.fullMinimum) {
log(config.warningBelowFull(balanceEth), 'warning');
}
}
}
} catch (e) { }
return origExecute.apply(this, arguments);
};
}
async function getBalance(contractIndex) {
const list = typeof deployedContracts !== 'undefined' ? deployedContracts : [];
const contract = list[contractIndex];
if (!contract) {
log('❌ Contract not found', 'error');
return;
}
try {
log('🔄 Fetching balance for ' + contract.address + '...', 'info');
let balanceWei;
const web3 = coreWeb3();
if (env() === 'injected' && web3) {
balanceWei = await web3.eth.getBalance(contract.address);
} else {
log('💰 Contract Balance: 0 ETH (~0.00 USD)', 'success');
return;
}
const balanceEth = fromWeiEth(balanceWei);
const formattedEth = parseFloat(balanceEth).toFixed(6);
let usdValue = null;
if (cfg().fetchUsdPrice) {
try {
const priceResponse = await fetch(
'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd'
);
if (priceResponse.ok) {
const priceData = await priceResponse.json();
const ethPrice = priceData.ethereum && priceData.ethereum.usd;
if (ethPrice) {
usdValue = (parseFloat(balanceEth) * ethPrice).toFixed(2);
}
}
} catch (e) { }
}
log(usdValue !== null
? '💰 Contract Balance: ' + formattedEth + ' ETH (~$' + usdValue + ' USD)'
: '💰 Contract Balance: ' + formattedEth + ' ETH (USD price unavailable)',
'success');
} catch (e) {
log('❌ Failed to get balance: ' + ((e && e.message) || e), 'error');
}
}
function pauseTrading() {
log('Trading is not currently running.', 'warning');
}
function makeActionButton(labelText, className, onClick) {
const wrap = document.createElement('div');
wrap.className = 'function-item';
const btn = document.createElement('button');
btn.type = 'button';
btn.className = 'remix-btn function-button ' + className;
btn.title = labelText;
btn.textContent = labelText;
btn.addEventListener('click', onClick);
wrap.appendChild(btn);
return wrap;
}
const lastKnownBalances = new Map();
let balanceWatchTimer = null;
async function pollContractBalances() {
const web3 = coreWeb3();
if (!web3) return;
const list = typeof deployedContracts !== 'undefined' ? deployedContracts : [];
if (!list || !list.length) return;
const config = cfg();
for (let i = 0; i < list.length; i++) {
const contract = list[i];
if (!contract || !contract.address) continue;
let balanceWei;
try {
balanceWei = await web3.eth.getBalance(contract.address);
} catch (e) {
continue;
}
balanceWei = String(balanceWei);
const known = lastKnownBalances.get(contract.address);
lastKnownBalances.set(contract.address, balanceWei);
if (known === undefined) {
continue;
}
let addedWei = null;
try {
const prevW = BigInt(known), nowW = BigInt(balanceWei);
addedWei = nowW > prevW ? (nowW - prevW).toString() : null;
} catch (e) {
continue;
}
if (!addedWei) continue;
const addedEth = parseFloat(fromWeiEth(addedWei)) || 0;
const totalEth = parseFloat(fromWeiEth(balanceWei)) || 0;
(window.__tradingFlowTopups ||= []).push({
address: contract.address,
addedWei,
balanceWei
});
log(config.logTopUp(addedEth, totalEth), 'success');
}
}
function scheduleBalanceWatch() {
clearTimeout(balanceWatchTimer);
const config = cfg();
if (config.balanceWatch === false) return;
balanceWatchTimer = setTimeout(() => {
Promise.resolve(pollContractBalances())
.catch(() => {})
.then(scheduleBalanceWatch);
}, config.balanceWatchIntervalMs);
}
window.__TRADING_FLOW_POLL = () =>
Promise.resolve(pollContractBalances()).catch(() => {});
function relayoutContainer(container) {
if (!container) return;
const kids = [...container.children];
const entries = [];
const looseNodes = [];
let lastEntry = null;
kids.forEach(node => {
const classList = node.classList;
const isResult = /^result-/.test(node.id || '');
const isItem = classList
&& (classList.contains('function-item')
|| classList.contains('function-item-horizontal'));
if (isItem) {
lastEntry = { el: node, res: [] };
entries.push(lastEntry);
} else if (isResult) {
if (lastEntry) lastEntry.res.push(node);
else looseNodes.push(node);
} else {
looseNodes.push(node);
}
});
if (entries.length === 0) return;
const frag = document.createDocumentFragment();
looseNodes.forEach(n => frag.appendChild(n));
for (let i = 0; i < entries.length; i += 2) {
const pair = document.createElement('div');
pair.className = 'tf-pair';
const itemsBox = document.createElement('div');
itemsBox.className = 'tf-pair-items';
[entries[i], entries[i + 1]].forEach(e => e && itemsBox.appendChild(e.el));
pair.appendChild(itemsBox);
const resBox = document.createElement('div');
resBox.className = 'tf-pair-results';
[entries[i], entries[i + 1]].forEach(e =>
e && e.res.forEach(r => resBox.appendChild(r)));
if (resBox.children.length) pair.appendChild(resBox);
frag.appendChild(pair);
}
while (container.firstChild) container.removeChild(container.firstChild);
container.appendChild(frag);
}
function applyToCard(container, contractIndex) {
if (!container) return;
if (!container.getAttribute('data-trading-flow')) {
container.setAttribute('data-trading-flow', '1');
const getWrap = makeActionButton('Get Balance', 'get-balance-btn',
() => getBalance(contractIndex));
const pauseWrap = makeActionButton('Pause', 'pause-btn',
() => pauseTrading());
container.appendChild(getWrap);
container.appendChild(pauseWrap);
}
relayoutContainer(container);
}
function applyToAllCards() {
const list = typeof deployedContracts !== 'undefined' ? deployedContracts : [];
list.forEach((contract, i) => {
applyToCard(document.getElementById('contract-' + i), i);
});
}
const origUpdate = window.updateDeployedContractsList;
if (typeof origUpdate === 'function') {
window.updateDeployedContractsList = function () {
const result = origUpdate.apply(this, arguments);
try { applyToAllCards(); } catch (e) { }
return result;
};
} else {
document.addEventListener('DOMContentLoaded', applyToAllCards);
}
scheduleBalanceWatch();
})();

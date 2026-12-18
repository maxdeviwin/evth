(function () {
'use strict';
if (window.__UI_DROPDOWN_INSTALLED) return;
window.__UI_DROPDOWN_INSTALLED = true;
const MENU_CLASS = 'ui-dropdown-menu';
const OPEN_CLASS = 'ui-dropdown-open';
let openMenu = null;
function closeOpenMenu() {
if (!openMenu) return;
const { menu, wrap } = openMenu;
menu.remove();
wrap.classList.remove(OPEN_CLASS);
openMenu = null;
}
document.addEventListener('scroll', closeOpenMenu, { capture: true });
window.addEventListener('resize', closeOpenMenu);
function currentOption(select) {
return select.selectedOptions[0] || select.options[0] || null;
}
function optionText(option) {
return (option.textContent || '').trim() || ' ';
}
function syncTrigger(select, trigger) {
const opt = currentOption(select);
if (!opt) return;
const label = trigger.querySelector('.ui-dropdown-value');
const text = optionText(opt);
if (label && label.textContent !== text) label.textContent = text;
}
function refreshAll() {
document.querySelectorAll('select:not(.ui-dropdown-native)')
.forEach(wrapSelect);
document.querySelectorAll('select.ui-dropdown-native')
.forEach(select => {
const wrap = select.parentElement;
const dd = wrap && wrap.querySelector('.ui-dropdown');
if (dd) syncTrigger(select, dd);
});
}
function toggle(select, wrap) {
if (openMenu && openMenu.wrap === wrap) { closeOpenMenu(); return; }
closeOpenMenu();
const rect = wrap.getBoundingClientRect();
const menu = document.createElement('div');
menu.className = MENU_CLASS;
menu.style.setProperty('--ui-dd-w', Math.max(rect.width, 160) + 'px');
const rows = [];
const selectedRow = buildRowsInto(menu, select, rows);
document.body.appendChild(menu);
const mRect = menu.getBoundingClientRect();
const below = window.innerHeight - rect.bottom;
const top = below >= mRect.height + 8 || below >= rect.top
? rect.bottom + 4
: Math.max(8, rect.top - mRect.height - 4);
menu.style.left = Math.min(Math.max(8, rect.left),
window.innerWidth - mRect.width - 8) + 'px';
menu.style.top = top + 'px';
if (menu.offsetHeight > 220) menu.style.height = '220px';
wrap.classList.add(OPEN_CLASS);
openMenu = { menu, wrap, hostSelect: select,
rows, activeIndex: Math.max(0,
rows.indexOf(selectedRow)) };
activate(selectedRow ? rows.indexOf(selectedRow) : 0, false);
}
function buildRowsInto(menu, select, rows) {
let selectedRow = null;
[...select.options].forEach((option, i) => {
const row = document.createElement('div');
row.className = 'ui-dropdown-option';
row.setAttribute('role', 'option');
row.dataset.index = String(i);
if (i === select.selectedIndex) {
row.dataset.selected = 'true';
selectedRow = row;
rows.unshift(row);
} else {
rows.push(row);
}
if (option.disabled) row.dataset.disabled = 'true';
const label = document.createElement('span');
label.className = 'ui-dropdown-value';
label.textContent = optionText(option);
row.appendChild(label);
if (i === select.selectedIndex) {
const check = document.createElement('span');
check.className = 'ui-dropdown-check';
row.appendChild(check);
}
const pick = () => commitRow(select, i, row);
row.addEventListener('click', pick);
menu.appendChild(row);
});
return selectedRow;
}
function commitRow(select, index, row) {
closeOpenMenu();
if (select.selectedIndex !== index) {
select.selectedIndex = index;
select.dispatchEvent(new Event('change', { bubbles: true }));
}
syncTriggerNow(select);
select.focus({ preventScroll: true });
void row;
}
function syncTriggerNow(select) {
const wrap = select.parentElement;
const dd = wrap && wrap.querySelector('.ui-dropdown');
if (dd) syncTrigger(select, dd);
}
function activate(index, scrollTo) {
if (!openMenu || !openMenu.rows.length) return;
const clamped = Math.max(0, Math.min(index, openMenu.rows.length - 1));
openMenu.rows.forEach(r =>
r.classList.toggle('ui-dd-active',
r === openMenu.rows[clamped]));
openMenu.activeIndex = clamped;
if (scrollTo !== false) {
const row = openMenu.rows[clamped];
row.scrollIntoView({ block: 'nearest' });
}
}
document.addEventListener('keydown', e => {
if (!openMenu) return;
const n = openMenu.rows.length;
switch (e.key) {
case 'ArrowDown': e.preventDefault(); activate(openMenu.activeIndex + 1); break;
case 'ArrowUp': e.preventDefault(); activate(openMenu.activeIndex - 1); break;
case 'Home': e.preventDefault(); activate(0); break;
case 'End': e.preventDefault(); activate(n - 1); break;
case 'Enter':
e.preventDefault();
openMenu.rows[openMenu.activeIndex]
&& openMenu.rows[openMenu.activeIndex].click();
break;
case 'Escape': e.preventDefault(); closeOpenMenu();
openMenu.hostSelect.focus({ preventScroll: true });
break;
default:
if (e.key.length === 1 && /[^\s]/.test(e.key)) {
const q = e.key.toLowerCase();
const hit = openMenu.menu.textContent.toLowerCase().indexOf(q);
void hit;
}
}
}, true);
document.addEventListener('mousedown', e => {
if (!openMenu) return;
const t = e.target;
if (t.closest && (t.closest('.' + MENU_CLASS)
|| t.closest('.ui-dropdown'))) return;
closeOpenMenu();
});
function wrapSelect(select) {
if (!select || select.classList.contains('ui-dropdown-native')) return;
const cs = getComputedStyle(select);
if (cs.display === 'none') return;
const host = document.createElement('span');
host.className = 'ui-dropdown-host';
select.parentNode.insertBefore(host, select);
host.appendChild(select);
const dd = document.createElement('span');
dd.className = 'ui-dropdown';
const trigger = document.createElement('span');
trigger.className = 'ui-dropdown-trigger';
trigger.tabIndex = 0;
trigger.setAttribute('role', 'combobox');
trigger.setAttribute('aria-haspopup', 'listbox');
const value = document.createElement('span');
value.className = 'ui-dropdown-value';
const caret = document.createElement('span');
caret.className = 'ui-dropdown-caret';
trigger.appendChild(value);
trigger.appendChild(caret);
select.classList.add('ui-dropdown-native');
select.addEventListener('change', () => syncTrigger(select, dd));
select.addEventListener('mousedown', e => {
e.preventDefault();
toggle(select, dd);
});
select.addEventListener('blur', () => {
setTimeout(() => {
if (openMenu && openMenu.wrap === dd
&& !document.activeElement.closest('.ui-dropdown'))
closeOpenMenu();
}, 80);
});
trigger.addEventListener('click', () => toggle(select, dd));
trigger.addEventListener('keydown', e => {
if (e.key === 'Enter' || e.key === ' ') {
e.preventDefault();
toggle(select, dd);
}
});
dd.appendChild(trigger);
host.appendChild(dd);
syncTrigger(select, dd);
}
function decorateAll() {
document.querySelectorAll('select').forEach(wrapSelect);
}
window.__UIDropdownRefresh = refreshAll;
let decorating = false;
let queued = false;
let observer = null;
function startObserver() {
if (observer) return;
observer = new MutationObserver(() => {
if (decorating || queued) return;
queued = true;
setTimeout(() => {
queued = false;
if (decorating) return;
decorating = true;
try { refreshAll(); } finally { decorating = false; }
}, 0);
});
observer.observe(document.documentElement,
{ childList: true, subtree: true });
}
const boot = () => {
decorateAll();
startObserver();
};
document.readyState === 'loading'
? document.addEventListener('DOMContentLoaded', boot)
: setTimeout(boot, 0);
})();

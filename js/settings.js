let currentSettings = {
appearance: {
theme: 'midnight',
accentColor: '#007acc',
terminalFontSize: 13,
customColors: {
bg: '#0d1117',
panel: '#161b22',
sidebar: '#1c2128',
header: '#0a0e14',
text: '#c9d1d9',
textSecondary: '#8b949e',
border: '#30363d',
terminal: '#090d13'
}
},
editor: {
fontSize: 13,
lineNumbers: true,
wordWrap: false,
autocomplete: true
},
compiler: {
defaultVersion: '0.8.4',
autoSave: true,
optimizationDefault: true
},
network: {
customRpc: '',
defaultGasPrice: 20,
autoGasEstimation: true
}
};
let currentSettingsTab = 'appearance';
const THEME_PRESETS = {
'dark': { label: 'Dark', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1e1e1e', panel: '#252526', sidebar: '#2d2d2d', header: '#1a1a2e', text: '#cccccc', textSecondary: '#888888', border: '#3c3c3c', terminal: '#1a1a1a' } },
'light': { label: 'Light', editorTheme: 'default', colorScheme: 'light',
colors: { bg: '#ffffff', panel: '#f3f3f3', sidebar: '#e8e8e8', header: '#f0f0f5', text: '#1e1e1e', textSecondary: '#666666', border: '#d4d4d4', terminal: '#f8f8f8' } },
'midnight': { label: 'Midnight', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0d1117', panel: '#161b22', sidebar: '#1c2128', header: '#0a0e14', text: '#c9d1d9', textSecondary: '#8b949e', border: '#30363d', terminal: '#090d13' } },
'solarized-dark': { label: 'Solarized Dark', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#002b36', panel: '#073642', sidebar: '#073642', header: '#001f27', text: '#839496', textSecondary: '#657b83', border: '#586e75', terminal: '#001e26' } },
'solarized-light': { label: 'Solarized Light', editorTheme: 'default', colorScheme: 'light',
colors: { bg: '#fdf6e3', panel: '#eee8d5', sidebar: '#eee8d5', header: '#f5efdc', text: '#657b83', textSecondary: '#93a1a1', border: '#d3cbb7', terminal: '#faf3e0' } },
'nord': { label: 'Nord', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#2e3440', panel: '#3b4252', sidebar: '#434c5e', header: '#272d38', text: '#d8dee9', textSecondary: '#81a1c1', border: '#4c566a', terminal: '#242933' } },
'dracula': { label: 'Dracula', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#282a36', panel: '#343746', sidebar: '#3c3f58', header: '#21222c', text: '#f8f8f2', textSecondary: '#6272a4', border: '#44475a', terminal: '#1e1f29' } },
'monokai': { label: 'Monokai', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#272822', panel: '#2e2f2a', sidebar: '#353630', header: '#1e1f1b', text: '#f8f8f2', textSecondary: '#75715e', border: '#49483e', terminal: '#1b1c17' } },
'github-dark': { label: 'GitHub Dark', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0d1117', panel: '#161b22', sidebar: '#1c2128', header: '#010409', text: '#e6edf3', textSecondary: '#7d8590', border: '#30363d', terminal: '#090d13' } },
'tokyo-night': { label: 'Tokyo Night', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1a1b26', panel: '#1f2335', sidebar: '#24283b', header: '#16161e', text: '#c0caf5', textSecondary: '#7aa2f7', border: '#2f334d', terminal: '#16161e' } },
'cyberpunk': { label: 'Cyberpunk', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0a0014', panel: '#160029', sidebar: '#1f003d', header: '#05000a', text: '#fffc00', textSecondary: '#ff00ea', border: '#3a0066', terminal: '#05000a' } },
'ocean': { label: 'Ocean', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0f1c2e', panel: '#142841', sidebar: '#1b3554', header: '#0a1422', text: '#dbe9ff', textSecondary: '#82aaff', border: '#22436a', terminal: '#0a1422' } },
'forest': { label: 'Forest', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0f1a14', panel: '#162820', sidebar: '#1d3528', header: '#0a1410', text: '#d4e8db', textSecondary: '#8fbc8f', border: '#2a4a38', terminal: '#0a1410' } },
'sunset': { label: 'Sunset', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1f1419', panel: '#2a1c25', sidebar: '#352531', header: '#170d12', text: '#ffd9c4', textSecondary: '#ff9e7d', border: '#4a3340', terminal: '#170d12' } },
'rose-pine': { label: 'Rosé Pine', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#191724', panel: '#1f1d2e', sidebar: '#26233a', header: '#13111c', text: '#e0def4', textSecondary: '#c4a7e7', border: '#403d52', terminal: '#13111c' } },
'catppuccin-mocha': { label: 'Catppuccin', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1e1e2e', panel: '#181825', sidebar: '#11111b', header: '#181825', text: '#cdd6f4', textSecondary: '#a6adc8', border: '#313244', terminal: '#11111b' } },
'gruvbox': { label: 'Gruvbox', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#282828', panel: '#32302f', sidebar: '#3c3836', header: '#1d2021', text: '#ebdbb2', textSecondary: '#a89984', border: '#504945', terminal: '#1d2021' } },
'one-dark': { label: 'One Dark', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#282c34', panel: '#21252b', sidebar: '#2c313a', header: '#1b1f24', text: '#abb2bf', textSecondary: '#828997', border: '#3b4048', terminal: '#1b1f24' } },
'palenight': { label: 'Palenight', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#292d3e', panel: '#242837', sidebar: '#1f2331', header: '#1b1e2b', text: '#c8d3f5', textSecondary: '#8f93a2', border: '#3a3f58', terminal: '#1b1e2b' } },
'ayu-dark': { label: 'Ayu Dark', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0b0e14', panel: '#0f131a', sidebar: '#131721', header: '#080a0f', text: '#bfbdb6', textSecondary: '#565b66', border: '#1c212b', terminal: '#080a0f' } },
'material-ocean': { label: 'Material Ocean', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0f111a', panel: '#151720', sidebar: '#1a1c25', header: '#090b10', text: '#a6accd', textSecondary: '#717cb4', border: '#232635', terminal: '#090b10' } },
'espresso': { label: 'Espresso', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#231a17', panel: '#2c211d', sidebar: '#362824', header: '#1a1310', text: '#f0e5d8', textSecondary: '#b99d86', border: '#4a3830', terminal: '#1a1310' } },
'aurora': { label: 'Aurora', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0c1220', panel: '#111a2e', sidebar: '#16223b', header: '#080d17', text: '#d6e4ff', textSecondary: '#6ee7b7', border: '#1f2f4d', terminal: '#080d17' } },
'crimson': { label: 'Crimson', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1a0e12', panel: '#25141a', sidebar: '#301922', header: '#120a0d', text: '#f5d9e0', textSecondary: '#d98a9e', border: '#43252f', terminal: '#120a0d' } },
'matrix': { label: 'Matrix', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0a0f0a', panel: '#0f160f', sidebar: '#141d14', header: '#060a06', text: '#c8f7c5', textSecondary: '#5ea85e', border: '#1e2c1e', terminal: '#060a06' } },
'slate': { label: 'Slate', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#14171c', panel: '#1a1e24', sidebar: '#20252c', header: '#0f1216', text: '#e2e8f0', textSecondary: '#94a3b8', border: '#2a2f38', terminal: '#0f1216' } },
'latte': { label: 'Latte', editorTheme: 'default', colorScheme: 'light',
colors: { bg: '#eff1f5', panel: '#e6e9ef', sidebar: '#dce0e8', header: '#e6e9ef', text: '#4c4f69', textSecondary: '#6c6f85', border: '#ccd0da', terminal: '#e6e9ef' } },
'paper': { label: 'Paper', editorTheme: 'default', colorScheme: 'light',
colors: { bg: '#fbfbf8', panel: '#f3f3ee', sidebar: '#eceae2', header: '#f3f3ee', text: '#33322e', textSecondary: '#6b6a63', border: '#dcdad0', terminal: '#f3f3ee' } },
'abyss': { label: 'Abyss', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#000c18', panel: '#051336', sidebar: '#082050', header: '#00060f', text: '#c9d9ff', textSecondary: '#6688cc', border: '#0e2a5e', terminal: '#00060f' } },
'obsidian': { label: 'Obsidian', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0d1117', panel: '#131820', sidebar: '#181f29', header: '#090c11', text: '#dce3ec', textSecondary: '#8792a2', border: '#222a35', terminal: '#090c11' } },
'carbon': { label: 'Carbon', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#161616', panel: '#1e1e1e', sidebar: '#262626', header: '#0d0d0d', text: '#f4f4f4', textSecondary: '#a8a8a8', border: '#333333', terminal: '#0d0d0d' } },
'deep-sea': { label: 'Deep Sea', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#03191e', panel: '#06262d', sidebar: '#09323b', header: '#011115', text: '#c4eef2', textSecondary: '#5fa3ab', border: '#0e4550', terminal: '#011115' } },
'plum': { label: 'Plum', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1a1020', panel: '#24162e', sidebar: '#2f1d3c', header: '#120a17', text: '#ecd9f5', textSecondary: '#b18cc4', border: '#3f2a4e', terminal: '#120a17' } },
'midnight-blue': { label: 'Midnight Blue', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0a0e1a', panel: '#0f1526', sidebar: '#151d33', header: '#060912', text: '#d0d9f0', textSecondary: '#6d7ba6', border: '#1e2844', terminal: '#060912' } },
'moss': { label: 'Moss', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#12180f', panel: '#1a2216', sidebar: '#232d1d', header: '#0c110a', text: '#dde8d4', textSecondary: '#8fa583', border: '#334028', terminal: '#0c110a' } },
'volcano': { label: 'Volcano', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1a0f0a', panel: '#26160d', sidebar: '#331d11', header: '#120a06', text: '#ffe0cc', textSecondary: '#d99873', border: '#4a2c1a', terminal: '#120a06' } },
'steel': { label: 'Steel', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1c2027', panel: '#242932', sidebar: '#2d333e', header: '#151920', text: '#dfe4ec', textSecondary: '#9aa3b2', border: '#38404c', terminal: '#151920' } },
'wine': { label: 'Wine', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1c0d14', panel: '#28131d', sidebar: '#361a27', header: '#14090e', text: '#f2d6e0', textSecondary: '#c78ba0', border: '#4a2636', terminal: '#14090e' } },
'emerald': { label: 'Emerald', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#07150f', panel: '#0c2018', sidebar: '#112c21', header: '#040d09', text: '#c9f5e1', textSecondary: '#5fb894', border: '#183f30', terminal: '#040d09' } },
'amethyst': { label: 'Amethyst', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#140f1f', panel: '#1d152d', sidebar: '#271d3c', header: '#0d0917', text: '#e4d9f5', textSecondary: '#a98fd6', border: '#362a4e', terminal: '#0d0917' } },
'graphite': { label: 'Graphite', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#18191b', panel: '#202123', sidebar: '#28292c', header: '#111213', text: '#e6e7e9', textSecondary: '#9c9da1', border: '#343538', terminal: '#111213' } },
'teal-night': { label: 'Teal Night', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0a1a1c', panel: '#0f2528', sidebar: '#153135', header: '#061214', text: '#c9eef0', textSecondary: '#5ba8ac', border: '#1c4448', terminal: '#061214' } },
'sunrise': { label: 'Sunrise', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1f1512', panel: '#2b1d18', sidebar: '#382620', header: '#160e0b', text: '#ffe6d0', textSecondary: '#e0a978', border: '#4d342a', terminal: '#160e0b' } },
'blush': { label: 'Blush', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1e1418', panel: '#2a1c22', sidebar: '#37252d', header: '#150d10', text: '#f7dde5', textSecondary: '#d4959f', border: '#48303a', terminal: '#150d10' } },
'lagoon': { label: 'Lagoon', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#081820', panel: '#0d232e', sidebar: '#12303d', header: '#051017', text: '#c6e8f5', textSecondary: '#5b9dc0', border: '#194255', terminal: '#051017' } },
'onyx': { label: 'Onyx', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0c0c0e', panel: '#141416', sidebar: '#1c1c1f', header: '#070708', text: '#eaeaec', textSecondary: '#9a9a9e', border: '#28282c', terminal: '#070708' } },
'sapphire': { label: 'Sapphire', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0a1226', panel: '#0f1b38', sidebar: '#15254c', header: '#060b17', text: '#d2ddff', textSecondary: '#6a86cc', border: '#1e3466', terminal: '#060b17' } },
'rust': { label: 'Rust', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1a120d', panel: '#261a12', sidebar: '#332318', header: '#120c08', text: '#f0dcc9', textSecondary: '#c79877', border: '#48331f', terminal: '#120c08' } },
'jade': { label: 'Jade', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0a1613', panel: '#0f211c', sidebar: '#152d26', header: '#060f0d', text: '#cdeee2', textSecondary: '#66b09b', border: '#1d4238', terminal: '#060f0d' } },
'cocoa': { label: 'Cocoa', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1c1512', panel: '#271d18', sidebar: '#342821', header: '#140e0b', text: '#ece0d6', textSecondary: '#b39a88', border: '#453529', terminal: '#140e0b' } },
'ink': { label: 'Ink', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0e1013', panel: '#15181d', sidebar: '#1d2127', header: '#090a0d', text: '#dbe0e8', textSecondary: '#858c99', border: '#262b33', terminal: '#090a0d' } },
'orchid': { label: 'Orchid', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#180f1c', panel: '#231529', sidebar: '#301d38', header: '#100913', text: '#eddaf3', textSecondary: '#bd8fca', border: '#3e2947', terminal: '#100913' } },
'arctic': { label: 'Arctic', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#101820', panel: '#17222e', sidebar: '#1f2e3d', header: '#0b1017', text: '#dce8f2', textSecondary: '#8aa2b8', border: '#293848', terminal: '#0b1017' } },
'saffron': { label: 'Saffron', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1c160a', panel: '#28200e', sidebar: '#352b14', header: '#141007', text: '#f5e6c4', textSecondary: '#ceb072', border: '#493c1f', terminal: '#141007' } },
'nebula': { label: 'Nebula', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0f0c1e', panel: '#17122c', sidebar: '#1f193b', header: '#0a0815', text: '#dcd6f5', textSecondary: '#8f84c9', border: '#2c254d', terminal: '#0a0815' } },
'fern': { label: 'Fern', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0e150c', panel: '#151f11', sidebar: '#1d2a17', header: '#090f08', text: '#d8e8cf', textSecondary: '#89a67c', border: '#293c20', terminal: '#090f08' } },
'ruby': { label: 'Ruby', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1c0b10', panel: '#281018', sidebar: '#361721', header: '#14080b', text: '#f7d4dd', textSecondary: '#d2848f', border: '#4a222f', terminal: '#14080b' } },
'twilight': { label: 'Twilight', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#15131f', panel: '#1e1b2c', sidebar: '#27233a', header: '#0f0d17', text: '#dcd8ec', textSecondary: '#8f89ab', border: '#332f47', terminal: '#0f0d17' } },
'copper': { label: 'Copper', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1a1310', panel: '#261b16', sidebar: '#33251d', header: '#120d0a', text: '#f0dccf', textSecondary: '#cc9a80', border: '#483326', terminal: '#120d0a' } },
'seafoam': { label: 'Seafoam', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0b1a17', panel: '#102621', sidebar: '#16332c', header: '#071210', text: '#c9f0e4', textSecondary: '#63b39d', border: '#1d4740', terminal: '#071210' } },
'grape': { label: 'Grape', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#130f1e', panel: '#1c142c', sidebar: '#261b3b', header: '#0d0915', text: '#ddd2f2', textSecondary: '#9683c4', border: '#302447', terminal: '#0d0915' } },
'flamingo': { label: 'Flamingo', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#1f1216', panel: '#2c1a20', sidebar: '#3a232b', header: '#160c10', text: '#fadae1', textSecondary: '#e0929f', border: '#4d2f38', terminal: '#160c10' } },
'pine': { label: 'Pine', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#0a1512', panel: '#0f201b', sidebar: '#152b24', header: '#060e0c', text: '#cbe8dd', textSecondary: '#65a892', border: '#1c3f34', terminal: '#060e0c' } },
'dusk': { label: 'Dusk', editorTheme: 'material-darker', colorScheme: 'dark',
colors: { bg: '#16141a', panel: '#1f1c26', sidebar: '#282433', header: '#100e13', text: '#ddd9e4', textSecondary: '#8f8a9c', border: '#332e3e', terminal: '#100e13' } },
'cloud': { label: 'Cloud', editorTheme: 'default', colorScheme: 'light',
colors: { bg: '#f7f9fc', panel: '#eef2f8', sidebar: '#e4eaf3', header: '#eef2f8', text: '#2a3444', textSecondary: '#5e6b7e', border: '#d4dce8', terminal: '#eef2f8' } },
'sandstone': { label: 'Sandstone', editorTheme: 'default', colorScheme: 'light',
colors: { bg: '#faf6ef', panel: '#f2ece1', sidebar: '#eae2d3', header: '#f2ece1', text: '#3a3229', textSecondary: '#726858', border: '#ddd3c2', terminal: '#f2ece1' } },
'custom': { label: 'Custom', editorTheme: 'material-darker', colorScheme: 'dark',
colors: null }
};
function initializeSettingsPlugin() {
setupSettingsEventListeners();
loadSettings();
applySettings();
updateSettingsUI();
}
function setupSettingsEventListeners() {
const settingsTabs = document.querySelectorAll('.settings-tab');
const saveBtn = document.getElementById('save-settings');
const resetBtn = document.getElementById('reset-settings');
settingsTabs.forEach(tab => {
tab.addEventListener('click', () => {
switchSettingsTab(tab.getAttribute('data-tab'));
});
});
if (saveBtn) {
saveBtn.addEventListener('click', saveSettings);
}
if (resetBtn) {
resetBtn.addEventListener('click', resetSettings);
}
setupAppearanceListeners();
setupEditorListeners();
setupCompilerListeners();
setupNetworkListeners();
setupCustomColorListeners();
setupThemeManagementListeners();
}
function setupAppearanceListeners() {
const themeSelect = document.getElementById('theme-select');
const accentHue = document.getElementById('accent-hue');
const accentHex = document.getElementById('accent-hex');
const accentPreview = document.getElementById('accent-preview');
const terminalFontSize = document.getElementById('terminal-font-size');
const terminalFontDisplay = document.getElementById('terminal-font-display');
if (themeSelect) {
themeSelect.addEventListener('change', (e) => {
currentSettings.appearance.theme = e.target.value;
applyTheme(e.target.value);
updateCustomColorsVisibility();
updateCustomColorInputs();
});
}
if (accentHue) {
accentHue.addEventListener('input', (e) => {
const hue = clamp(parseInt(e.target.value, 10), 0, 360);
const hex = hslToHex(hue, 75, 55);
currentSettings.appearance.accentColor = hex;
if (accentHex) {
accentHex.value = hex;
accentHex.classList.remove('input-error');
}
if (accentPreview) {
accentPreview.style.background = hex;
}
applyAccentColor(hex);
updateRangeFill(e.target);
});
updateRangeFill(accentHue);
}
if (accentHex) {
const applyHexInput = (value, resetIfInvalid = false) => {
const normalized = normalizeHex(value);
if (normalized) {
currentSettings.appearance.accentColor = normalized;
accentHex.value = normalized;
accentHex.classList.remove('input-error');
if (accentPreview) {
accentPreview.style.background = normalized;
}
if (accentHue) {
const hue = Math.round(hexToHsl(normalized).h);
accentHue.value = hue;
updateRangeFill(accentHue);
}
applyAccentColor(normalized);
} else if (resetIfInvalid) {
accentHex.value = currentSettings.appearance.accentColor;
accentHex.classList.remove('input-error');
} else {
accentHex.classList.add('input-error');
}
};
accentHex.addEventListener('input', (e) => applyHexInput(e.target.value));
accentHex.addEventListener('blur', () => applyHexInput(accentHex.value, true));
}
if (terminalFontSize) {
updateRangeFill(terminalFontSize);
terminalFontSize.addEventListener('input', (e) => {
const size = parseInt(e.target.value);
currentSettings.appearance.terminalFontSize = size;
if (terminalFontDisplay) {
terminalFontDisplay.textContent = `${size}px`;
}
applyTerminalFontSize(size);
updateRangeFill(e.target);
});
}
}
function setupCustomColorListeners() {
const colorFields = [
{ id: 'custom-bg', key: 'bg' },
{ id: 'custom-panel', key: 'panel' },
{ id: 'custom-sidebar', key: 'sidebar' },
{ id: 'custom-header', key: 'header' },
{ id: 'custom-text', key: 'text' },
{ id: 'custom-text-secondary', key: 'textSecondary' },
{ id: 'custom-border', key: 'border' },
{ id: 'custom-terminal', key: 'terminal' }
];
colorFields.forEach(field => {
const colorInput = document.getElementById(field.id);
const hexInput = document.getElementById(field.id + '-hex');
if (colorInput) {
colorInput.addEventListener('input', (e) => {
const value = e.target.value;
currentSettings.appearance.customColors[field.key] = value;
if (hexInput) {
hexInput.value = value;
}
if (currentSettings.appearance.theme === 'custom') {
applyCustomColors();
}
});
}
if (hexInput) {
hexInput.addEventListener('input', (e) => {
const normalized = normalizeHex(e.target.value);
if (normalized) {
currentSettings.appearance.customColors[field.key] = normalized;
if (colorInput) {
colorInput.value = normalized;
}
hexInput.classList.remove('input-error');
if (currentSettings.appearance.theme === 'custom') {
applyCustomColors();
}
} else {
hexInput.classList.add('input-error');
}
});
hexInput.addEventListener('blur', () => {
const normalized = normalizeHex(hexInput.value);
if (normalized) {
hexInput.value = normalized;
hexInput.classList.remove('input-error');
} else {
hexInput.value = currentSettings.appearance.customColors[field.key];
hexInput.classList.remove('input-error');
}
});
}
});
updateCustomColorsVisibility();
}
function setupThemeManagementListeners() {
const exportBtn = document.getElementById('export-theme-btn');
const importBtn = document.getElementById('import-theme-btn');
const fileInput = document.getElementById('theme-file-input');
if (exportBtn) {
exportBtn.addEventListener('click', exportTheme);
}
if (importBtn) {
importBtn.addEventListener('click', () => {
if (fileInput) fileInput.click();
});
}
if (fileInput) {
fileInput.addEventListener('change', (e) => {
const file = e.target.files[0];
if (file) {
importTheme(file);
fileInput.value = '';
}
});
}
}
function updateCustomColorsVisibility() {
const section = document.getElementById('custom-colors-section');
if (!section) return;
section.style.display = 'block';
}
function updateCustomColorInputs() {
const theme = currentSettings.appearance.theme;
const preset = THEME_PRESETS[theme];
let colors;
if (preset && preset.colors) {
colors = preset.colors;
currentSettings.appearance.customColors = { ...colors };
} else {
colors = currentSettings.appearance.customColors;
}
const colorFields = [
{ id: 'custom-bg', key: 'bg' },
{ id: 'custom-panel', key: 'panel' },
{ id: 'custom-sidebar', key: 'sidebar' },
{ id: 'custom-header', key: 'header' },
{ id: 'custom-text', key: 'text' },
{ id: 'custom-text-secondary', key: 'textSecondary' },
{ id: 'custom-border', key: 'border' },
{ id: 'custom-terminal', key: 'terminal' }
];
colorFields.forEach(field => {
const colorInput = document.getElementById(field.id);
const hexInput = document.getElementById(field.id + '-hex');
const value = colors[field.key] || '#000000';
if (colorInput) colorInput.value = value;
if (hexInput) {
hexInput.value = value;
hexInput.classList.remove('input-error');
}
});
}
function setupEditorListeners() {
const editorFontSize = document.getElementById('editor-font-size');
const editorFontDisplay = document.getElementById('editor-font-display');
const lineNumbers = document.getElementById('line-numbers');
const wordWrap = document.getElementById('word-wrap');
const autocomplete = document.getElementById('autocomplete');
if (editorFontSize) {
updateRangeFill(editorFontSize);
editorFontSize.addEventListener('input', (e) => {
const size = parseInt(e.target.value);
currentSettings.editor.fontSize = size;
if (editorFontDisplay) {
editorFontDisplay.textContent = `${size}px`;
}
applyEditorFontSize(size);
updateRangeFill(e.target);
});
}
if (lineNumbers) {
lineNumbers.addEventListener('change', (e) => {
currentSettings.editor.lineNumbers = e.target.checked;
applyLineNumbers(e.target.checked);
});
}
if (wordWrap) {
wordWrap.addEventListener('change', (e) => {
currentSettings.editor.wordWrap = e.target.checked;
applyWordWrap(e.target.checked);
});
}
if (autocomplete) {
autocomplete.addEventListener('change', (e) => {
currentSettings.editor.autocomplete = e.target.checked;
applyAutocomplete(e.target.checked);
});
}
}
function setupCompilerListeners() {
const defaultCompiler = document.getElementById('default-compiler');
const autoSave = document.getElementById('auto-save');
const optimizationDefault = document.getElementById('optimization-default');
if (defaultCompiler) {
defaultCompiler.addEventListener('change', (e) => {
currentSettings.compiler.defaultVersion = e.target.value;
applyDefaultCompiler(e.target.value);
});
}
if (autoSave) {
autoSave.addEventListener('change', (e) => {
currentSettings.compiler.autoSave = e.target.checked;
});
}
if (optimizationDefault) {
optimizationDefault.addEventListener('change', (e) => {
currentSettings.compiler.optimizationDefault = e.target.checked;
applyOptimizationDefault(e.target.checked);
});
}
}
function setupNetworkListeners() {
const customRpc = document.getElementById('custom-rpc');
const defaultGasPrice = document.getElementById('default-gas-price');
const autoGasEstimation = document.getElementById('auto-gas-estimation');
if (customRpc) {
customRpc.addEventListener('change', (e) => {
currentSettings.network.customRpc = e.target.value;
});
}
if (defaultGasPrice) {
defaultGasPrice.addEventListener('change', (e) => {
currentSettings.network.defaultGasPrice = parseInt(e.target.value);
});
}
if (autoGasEstimation) {
autoGasEstimation.addEventListener('change', (e) => {
currentSettings.network.autoGasEstimation = e.target.checked;
});
}
}
function switchSettingsTab(tabName) {
currentSettingsTab = tabName;
document.querySelectorAll('.settings-tab').forEach(tab => {
tab.classList.remove('active');
});
document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
document.querySelectorAll('.settings-panel').forEach(panel => {
panel.classList.remove('active');
});
document.querySelector(`[data-panel="${tabName}"]`).classList.add('active');
}
function applySettings() {
applyTheme(currentSettings.appearance.theme);
applyAccentColor(currentSettings.appearance.accentColor);
applyTerminalFontSize(currentSettings.appearance.terminalFontSize);
applyEditorFontSize(currentSettings.editor.fontSize);
applyLineNumbers(currentSettings.editor.lineNumbers);
applyWordWrap(currentSettings.editor.wordWrap);
applyAutocomplete(currentSettings.editor.autocomplete);
applyDefaultCompiler(currentSettings.compiler.defaultVersion);
applyOptimizationDefault(currentSettings.compiler.optimizationDefault);
}
function applyTheme(theme) {
const body = document.body;
const preset = THEME_PRESETS[theme];
if (!preset) {
applyTheme('dark');
return;
}
body.className = body.className
.replace(/\b\w+-theme\b/g, '')
.trim();
const scheme = preset.colorScheme || 'dark';
if (scheme === 'light') {
body.classList.add('light-theme');
} else {
body.classList.add('dark-theme');
}
document.documentElement.setAttribute('data-theme', scheme);
document.documentElement.style.colorScheme = scheme;
if (window.codeEditor) {
window.codeEditor.setOption('theme',
preset.editorTheme || 'material-darker'
);
}
if (theme === 'custom') {
applyCustomColors();
} else if (preset.colors) {
applyColorSet(preset.colors);
currentSettings.appearance.customColors = {
...preset.colors
};
}
}
function applyColorSet(colors) {
const root = document.documentElement;
root.style.setProperty('--bg-primary', colors.bg);
root.style.setProperty('--bg-secondary', colors.panel);
root.style.setProperty('--bg-panel', colors.panel);
root.style.setProperty('--bg-elevated', colors.sidebar);
root.style.setProperty('--bg-contrast', colors.header);
root.style.setProperty('--text-primary', colors.text);
root.style.setProperty('--text-secondary', colors.textSecondary);
root.style.setProperty('--text-muted', colors.textSecondary);
root.style.setProperty('--input-border', colors.border);
root.style.setProperty('--border-color', colors.border);
const terminal = document.getElementById('terminal');
if (terminal) {
terminal.style.background = colors.terminal;
}
const header = document.querySelector('.remix-header');
if (header) {
header.style.background = colors.header;
}
const sidebar = document.querySelector('.remix-sidebar');
if (sidebar) {
sidebar.style.background = colors.panel;
}
const iconPanel = document.querySelector('.remix-icon-panel');
if (iconPanel) {
iconPanel.style.background = colors.sidebar;
}
const editor = document.querySelector('.remix-editor');
if (editor) {
editor.style.background = colors.bg;
}
const terminalSection = document.querySelector('.remix-terminal');
if (terminalSection) {
terminalSection.style.background = colors.terminal;
}
if (window.codeEditor) {
const wrapper = window.codeEditor.getWrapperElement();
if (wrapper) {
wrapper.style.background = colors.bg;
}
}
}
function applyCustomColors() {
const colors = currentSettings.appearance.customColors;
if (colors) {
applyColorSet(colors);
}
}
function applyAccentColor(color) {
const base = normalizeHex(color) || '#007acc';
const soft = adjustColor(base, 18);
const strong = adjustColor(base, -12);
const deep = adjustColor(base, -22);
const rgb = hexToRgb(base);
const softRgb = hexToRgb(soft);
const contrast = getContrastColor(base);
const root = document.documentElement;
root.style.setProperty('--accent-color', base);
root.style.setProperty('--accent-color-soft', soft);
root.style.setProperty('--accent-color-strong', strong);
root.style.setProperty('--accent-color-deep', deep);
root.style.setProperty('--accent-color-rgb', `${rgb.r}, ${rgb.g}, ${rgb.b}`);
root.style.setProperty('--accent-color-soft-rgb', `${softRgb.r}, ${softRgb.g}, ${softRgb.b}`);
root.style.setProperty('--accent-color-contrast', contrast);
if (currentSettings.appearance) {
currentSettings.appearance.accentColor = base;
}
}
function applyTerminalFontSize(size) {
const terminal = document.getElementById('terminal');
if (terminal) {
terminal.style.fontSize = `${size}px`;
}
}
function applyEditorFontSize(size) {
if (window.codeEditor) {
const wrapper = window.codeEditor.getWrapperElement();
if (wrapper && wrapper.style) {
wrapper.style.setProperty('font-size', `${size}px`, 'important');
}
window.codeEditor.refresh();
}
}
function applyLineNumbers(show) {
if (window.codeEditor) {
window.codeEditor.setOption('lineNumbers', show);
}
}
function applyWordWrap(wrap) {
if (window.codeEditor) {
window.codeEditor.setOption('lineWrapping', wrap);
}
}
function applyAutocomplete(enabled) {
if (window.codeEditor) {
const extraKeys = window.codeEditor.getOption('extraKeys') || {};
if (enabled) {
extraKeys['Ctrl-Space'] = 'autocomplete';
} else {
delete extraKeys['Ctrl-Space'];
}
window.codeEditor.setOption('extraKeys', extraKeys);
}
}
function applyDefaultCompiler(version) {
const compilerSelect = document.getElementById('compiler-version');
if (compilerSelect) {
compilerSelect.value = version;
}
}
function applyOptimizationDefault(enabled) {
const optimizationCheckbox = document.getElementById('enable-optimization');
if (optimizationCheckbox) {
optimizationCheckbox.checked = enabled;
}
}
function exportTheme() {
const themeData = {
name: currentSettings.appearance.theme === 'custom'
? 'My Custom Theme'
: THEME_PRESETS[currentSettings.appearance.theme]?.label
|| currentSettings.appearance.theme,
version: '1.0',
exportedAt: new Date().toISOString(),
appearance: {
theme: currentSettings.appearance.theme,
accentColor: currentSettings.appearance.accentColor,
customColors: { ...currentSettings.appearance.customColors }
}
};
const blob = new Blob(
[JSON.stringify(themeData, null, 2)],
{ type: 'application/json' }
);
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
a.href = url;
a.download = `theme-${themeData.name.toLowerCase()
        .replace(/\s+/g, '-')}-${Date.now()}.json`;
a.click();
URL.revokeObjectURL(url);
logToTerminal('📤 Theme exported successfully', 'success');
showSettingsNotification('Theme exported!', 'success');
}
function importTheme(file) {
const reader = new FileReader();
reader.onload = function(e) {
try {
const themeData = JSON.parse(e.target.result);
if (!themeData.appearance
|| !themeData.appearance.customColors) {
throw new Error('Invalid theme file format');
}
currentSettings.appearance.theme = 'custom';
currentSettings.appearance.accentColor =
themeData.appearance.accentColor
|| currentSettings.appearance.accentColor;
currentSettings.appearance.customColors = {
...currentSettings.appearance.customColors,
...themeData.appearance.customColors
};
const themeSelect = document.getElementById('theme-select');
if (themeSelect) {
themeSelect.value = 'custom';
}
updateCustomColorInputs();
updateCustomColorsVisibility();
applyTheme('custom');
applyAccentColor(currentSettings.appearance.accentColor);
updateSettingsUI();
saveSettings();
const themeName = themeData.name || 'Imported Theme';
logToTerminal(
`📥 Theme "${themeName}" imported successfully`,
'success'
);
showSettingsNotification(
`Theme "${themeName}" imported!`,
'success'
);
} catch (error) {
logToTerminal(
`❌ Failed to import theme: ${error.message}`,
'error'
);
showSettingsNotification(
'Invalid theme file!', 'error'
);
}
};
reader.readAsText(file);
}
function updateRangeFill(element) {
if (!element || element.type !== 'range') return;
const min = Number(element.min) || 0;
const max = Number(element.max) || 100;
const value = clamp(Number(element.value) || 0, min, max);
const percent = max === min ? 0 : ((value - min) / (max - min)) * 100;
element.style.setProperty('--range-fill', `${percent}%`);
}
function clamp(value, min, max) {
return Math.min(max, Math.max(min, value));
}
function normalizeHex(value) {
if (!value) return null;
let hex = value.trim().replace('#', '');
if (hex.length === 3) {
hex = hex.split('').map(char => `${char}${char}`).join('');
}
if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
return null;
}
return `#${hex.toLowerCase()}`;
}
function hexToRgb(hex) {
const normalized = normalizeHex(hex) || '#007acc';
const value = normalized.replace('#', '');
return {
r: parseInt(value.slice(0, 2), 16),
g: parseInt(value.slice(2, 4), 16),
b: parseInt(value.slice(4, 6), 16)
};
}
function rgbToHex(r, g, b) {
const toHex = (component) => {
const clamped = clamp(Math.round(component), 0, 255);
const str = clamped.toString(16);
return str.length === 1 ? `0${str}` : str;
};
return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
function hexToHsl(hex) {
const { r, g, b } = hexToRgb(hex);
const rNorm = r / 255;
const gNorm = g / 255;
const bNorm = b / 255;
const max = Math.max(rNorm, gNorm, bNorm);
const min = Math.min(rNorm, gNorm, bNorm);
const delta = max - min;
let h = 0;
let s = 0;
const l = (max + min) / 2;
if (delta !== 0) {
s = delta / (1 - Math.abs(2 * l - 1));
switch (max) {
case rNorm:
h = ((gNorm - bNorm) / delta) % 6;
break;
case gNorm:
h = (bNorm - rNorm) / delta + 2;
break;
default:
h = (rNorm - gNorm) / delta + 4;
}
}
h = Math.round(h * 60);
if (h < 0) h += 360;
return { h, s: s * 100, l: l * 100 };
}
function hslToHex(h, s, l) {
const sat = clamp(s, 0, 100) / 100;
const light = clamp(l, 0, 100) / 100;
const chroma = (1 - Math.abs(2 * light - 1)) * sat;
const x = chroma * (1 - Math.abs(((h / 60) % 2) - 1));
const m = light - chroma / 2;
let r = 0;
let g = 0;
let b = 0;
if (h >= 0 && h < 60) {
r = chroma; g = x; b = 0;
} else if (h < 120) {
r = x; g = chroma; b = 0;
} else if (h < 180) {
r = 0; g = chroma; b = x;
} else if (h < 240) {
r = 0; g = x; b = chroma;
} else if (h < 300) {
r = x; g = 0; b = chroma;
} else {
r = chroma; g = 0; b = x;
}
return rgbToHex(
(r + m) * 255,
(g + m) * 255,
(b + m) * 255
);
}
function adjustColor(hex, delta) {
const hsl = hexToHsl(hex);
const lightness = clamp(hsl.l + delta, 5, 95);
return hslToHex(hsl.h, hsl.s, lightness);
}
function getContrastColor(hex) {
const { r, g, b } = hexToRgb(hex);
const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
return luminance > 0.6 ? '#0f172a' : '#ffffff';
}
function updateSettingsUI() {
const accentHue = document.getElementById('accent-hue');
const accentHex = document.getElementById('accent-hex');
const accentPreview = document.getElementById('accent-preview');
const themeSelect = document.getElementById('theme-select');
const terminalFontSize = document.getElementById('terminal-font-size');
const terminalFontDisplay = document.getElementById('terminal-font-display');
const accentHsl = hexToHsl(currentSettings.appearance.accentColor);
if (accentHex) {
accentHex.value = currentSettings.appearance.accentColor;
accentHex.classList.remove('input-error');
}
if (accentHue) {
accentHue.value = Math.round(accentHsl.h);
updateRangeFill(accentHue);
}
if (accentPreview) {
accentPreview.style.background = currentSettings.appearance.accentColor;
}
if (themeSelect) themeSelect.value = currentSettings.appearance.theme;
if (terminalFontSize) terminalFontSize.value = currentSettings.appearance.terminalFontSize;
if (terminalFontDisplay) terminalFontDisplay.textContent = `${currentSettings.appearance.terminalFontSize}px`;
if (terminalFontSize) updateRangeFill(terminalFontSize);
updateCustomColorInputs();
updateCustomColorsVisibility();
const editorFontSize = document.getElementById('editor-font-size');
const editorFontDisplay = document.getElementById('editor-font-display');
const lineNumbers = document.getElementById('line-numbers');
const wordWrap = document.getElementById('word-wrap');
const autocomplete = document.getElementById('autocomplete');
if (editorFontSize) editorFontSize.value = currentSettings.editor.fontSize;
if (editorFontDisplay) editorFontDisplay.textContent = `${currentSettings.editor.fontSize}px`;
if (lineNumbers) lineNumbers.checked = currentSettings.editor.lineNumbers;
if (wordWrap) wordWrap.checked = currentSettings.editor.wordWrap;
if (autocomplete) autocomplete.checked = currentSettings.editor.autocomplete;
if (editorFontSize) updateRangeFill(editorFontSize);
const defaultCompiler = document.getElementById('default-compiler');
const autoSave = document.getElementById('auto-save');
const optimizationDefault = document.getElementById('optimization-default');
if (defaultCompiler) defaultCompiler.value = currentSettings.compiler.defaultVersion;
if (autoSave) autoSave.checked = currentSettings.compiler.autoSave;
if (optimizationDefault) optimizationDefault.checked = currentSettings.compiler.optimizationDefault;
const customRpc = document.getElementById('custom-rpc');
const defaultGasPrice = document.getElementById('default-gas-price');
const autoGasEstimation = document.getElementById('auto-gas-estimation');
if (customRpc) customRpc.value = currentSettings.network.customRpc;
if (defaultGasPrice) defaultGasPrice.value = currentSettings.network.defaultGasPrice;
if (autoGasEstimation) autoGasEstimation.checked = currentSettings.network.autoGasEstimation;
}
function saveSettings() {
try {
localStorage.setItem('remix-settings', JSON.stringify(currentSettings));
logToTerminal('💾 Settings saved successfully', 'success');
showSettingsNotification('Settings saved!', 'success');
} catch (error) {
console.error('Error saving settings:', error);
logToTerminal('❌ Failed to save settings', 'error');
showSettingsNotification('Failed to save settings!', 'error');
}
}
function loadSettings() {
try {
const saved = localStorage.getItem('remix-settings');
if (saved) {
const loadedSettings = JSON.parse(saved);
currentSettings = {
...currentSettings,
...loadedSettings,
appearance: {
...currentSettings.appearance,
...loadedSettings.appearance,
customColors: {
...currentSettings.appearance.customColors,
...(loadedSettings.appearance?.customColors || {})
}
},
editor: { ...currentSettings.editor, ...loadedSettings.editor },
compiler: { ...currentSettings.compiler, ...loadedSettings.compiler },
network: { ...currentSettings.network, ...loadedSettings.network }
};
}
} catch (error) {
console.error('Error loading settings:', error);
logToTerminal('⚠️ Failed to load settings, using defaults', 'warning');
}
}
function resetSettings() {
if (confirm('Are you sure you want to reset all settings to defaults?')) {
currentSettings = {
appearance: {
theme: 'midnight',
accentColor: '#007acc',
terminalFontSize: 13,
customColors: {
bg: '#0d1117',
panel: '#161b22',
sidebar: '#1c2128',
header: '#0a0e14',
text: '#c9d1d9',
textSecondary: '#8b949e',
border: '#30363d',
terminal: '#090d13'
}
},
editor: {
fontSize: 13,
lineNumbers: true,
wordWrap: false,
autocomplete: true
},
compiler: {
defaultVersion: '0.8.4',
autoSave: true,
optimizationDefault: true
},
network: {
customRpc: '',
defaultGasPrice: 20,
autoGasEstimation: true
}
};
const root = document.documentElement;
const cssProps = [
'--bg-primary', '--bg-secondary', '--bg-panel',
'--bg-elevated', '--bg-contrast',
'--text-primary', '--text-secondary', '--text-muted',
'--input-border', '--border-color'
];
cssProps.forEach(prop => root.style.removeProperty(prop));
const elements = [
document.getElementById('terminal'),
document.querySelector('.remix-header'),
document.querySelector('.remix-sidebar'),
document.querySelector('.remix-icon-panel'),
document.querySelector('.remix-editor'),
document.querySelector('.remix-terminal')
];
elements.forEach(el => {
if (el) el.style.background = '';
});
if (window.codeEditor) {
const wrapper = window.codeEditor.getWrapperElement();
if (wrapper) wrapper.style.background = '';
}
updateSettingsUI();
applySettings();
saveSettings();
logToTerminal('🔄 Settings reset to defaults', 'info');
showSettingsNotification('Settings reset to defaults!', 'info');
}
}
function showSettingsNotification(message, type = 'info') {
const notification = document.createElement('div');
notification.className = 'settings-notification';
notification.textContent = message;
const colors = {
success: '#51cf66',
error: '#ff6b6b',
info: '#74c0fc'
};
notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 8px 16px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        animation: slideInRight 0.3s ease-out forwards;
    `;
document.body.appendChild(notification);
setTimeout(() => {
notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
setTimeout(() => notification.remove(), 300);
}, 2000);
}
function getCurrentSettings() {
return { ...currentSettings };
}
function updateSetting(section, key, value) {
if (currentSettings[section]) {
currentSettings[section][key] = value;
saveSettings();
switch (section) {
case 'appearance':
if (key === 'theme') applyTheme(value);
if (key === 'accentColor') applyAccentColor(value);
if (key === 'terminalFontSize') applyTerminalFontSize(value);
break;
case 'editor':
if (key === 'fontSize') applyEditorFontSize(value);
if (key === 'lineNumbers') applyLineNumbers(value);
if (key === 'wordWrap') applyWordWrap(value);
if (key === 'autocomplete') applyAutocomplete(value);
break;
case 'compiler':
if (key === 'defaultVersion') applyDefaultCompiler(value);
if (key === 'optimizationDefault') applyOptimizationDefault(value);
break;
}
}
}
document.addEventListener('DOMContentLoaded', () => {
setTimeout(initializeSettingsPlugin, 1000);
});
window.settingsPlugin = {
getCurrentSettings,
updateSetting,
saveSettings,
resetSettings,
exportTheme,
importTheme
};
(function () {
const ACCENT_SWATCHES = [
'#4c8dff', '#7c5cff', '#22c55e', '#e0562f',
'#e11d74', '#14b8a6', '#eab308', '#f97316'
];
function autoSave() {
if (typeof saveSettings === 'function') saveSettings();
}
function buildThemeGrid() {
const grid = document.getElementById('theme-swatch-grid');
if (!grid || typeof THEME_PRESETS === 'undefined') return;
grid.innerHTML = '';
Object.keys(THEME_PRESETS).forEach((key) => {
const preset = THEME_PRESETS[key];
if (key === 'custom') return;
const c = preset.colors || {};
const card = document.createElement('button');
card.type = 'button';
card.className = 'theme-swatch';
card.dataset.theme = key;
card.innerHTML = `
                <span class="theme-swatch-preview"
                      style="background:${c.bg || '#111'};">
                    <span style="background:${c.panel || '#222'};"></span>
                    <span style="background:${c.textSecondary || '#888'};"></span>
                    <span style="background:${c.text || '#ccc'};"></span>
                </span>
                <span class="theme-swatch-label">${preset.label || key}</span>
            `;
card.addEventListener('click', () => selectTheme(key));
grid.appendChild(card);
});
markActiveTheme(currentSettings.appearance.theme);
}
function selectTheme(key) {
currentSettings.appearance.theme = key;
const select = document.getElementById('theme-select');
if (select) select.value = key;
applyTheme(key);
if (typeof updateCustomColorInputs === 'function') {
updateCustomColorInputs();
}
markActiveTheme(key);
autoSave();
}
function markActiveTheme(key) {
document.querySelectorAll('.theme-swatch').forEach((el) => {
el.classList.toggle('active', el.dataset.theme === key);
});
}
function buildAccentSwatches() {
const row = document.getElementById('accent-swatch-row');
if (!row) return;
row.innerHTML = '';
ACCENT_SWATCHES.forEach((hex) => {
const dot = document.createElement('button');
dot.type = 'button';
dot.className = 'accent-swatch';
dot.style.background = hex;
dot.dataset.hex = hex;
dot.addEventListener('click', () => {
applyAccentColor(hex);
const hexInput = document.getElementById('accent-hex');
const hue = document.getElementById('accent-hue');
const preview = document.getElementById('accent-preview');
if (hexInput) hexInput.value = hex;
if (preview) preview.style.background = hex;
if (hue && typeof hexToHsl === 'function'
&& typeof updateRangeFill === 'function') {
hue.value = Math.round(hexToHsl(hex).h);
updateRangeFill(hue);
}
markActiveAccent(hex);
autoSave();
});
row.appendChild(dot);
});
markActiveAccent(currentSettings.appearance.accentColor);
}
function markActiveAccent(hex) {
const norm = (hex || '').toLowerCase();
document.querySelectorAll('.accent-swatch').forEach((el) => {
el.classList.toggle('active',
el.dataset.hex.toLowerCase() === norm);
});
}
function setupAdvancedToggle() {
const btn = document.getElementById('advanced-colors-toggle');
const body = document.getElementById('advanced-colors-body');
if (!btn || !body) return;
btn.addEventListener('click', () => {
const open = body.style.display !== 'none';
body.style.display = open ? 'none' : 'block';
btn.querySelector('.advanced-chevron')
.textContent = open ? '▸' : '▾';
});
}
function bindAutoSave() {
['accent-hue', 'accent-hex', 'terminal-font-size'].forEach((id) => {
const el = document.getElementById(id);
if (el) el.addEventListener('change', autoSave);
});
document.querySelectorAll(
'#advanced-colors-body input'
).forEach((el) => el.addEventListener('change', autoSave));
}
function init() {
if (typeof currentSettings === 'undefined') {
return setTimeout(init, 300);
}
buildThemeGrid();
buildAccentSwatches();
setupAdvancedToggle();
bindAutoSave();
}
document.addEventListener('DOMContentLoaded', () => {
setTimeout(init, 1300);
});
})();
(function () {
const COLOR_FIELDS = [
{ id: 'custom-bg', key: 'bg' },
{ id: 'custom-panel', key: 'panel' },
{ id: 'custom-sidebar', key: 'sidebar' },
{ id: 'custom-header', key: 'header' },
{ id: 'custom-text', key: 'text' },
{ id: 'custom-text-secondary', key: 'textSecondary' },
{ id: 'custom-border', key: 'border' },
{ id: 'custom-terminal', key: 'terminal' }
];
function ensureCustomTheme() {
if (currentSettings.appearance.theme !== 'custom') {
const preset = THEME_PRESETS[currentSettings.appearance.theme];
if (preset && preset.colors) {
currentSettings.appearance.customColors = {
...currentSettings.appearance.customColors,
...preset.colors
};
}
currentSettings.appearance.theme = 'custom';
const select = document.getElementById('theme-select');
if (select) select.value = 'custom';
document.querySelectorAll('.theme-swatch').forEach((el) => {
el.classList.remove('active');
});
}
}
function applyOneColor(key, value) {
currentSettings.appearance.customColors[key] = value;
ensureCustomTheme();
applyCustomColors();
if (typeof saveSettings === 'function') saveSettings();
}
function rebind() {
COLOR_FIELDS.forEach((field) => {
const colorInput = document.getElementById(field.id);
const hexInput = document.getElementById(field.id + '-hex');
if (!colorInput && !hexInput) return;
if (colorInput) {
const fresh = colorInput.cloneNode(true);
colorInput.parentNode.replaceChild(fresh, colorInput);
fresh.addEventListener('input', (e) => {
const v = e.target.value;
if (hexInput) hexInput.value = v;
applyOneColor(field.key, v);
});
}
if (hexInput) {
const fresh = hexInput.cloneNode(true);
hexInput.parentNode.replaceChild(fresh, hexInput);
fresh.addEventListener('input', (e) => {
const norm = normalizeHex(e.target.value);
if (norm) {
fresh.classList.remove('input-error');
const picker = document.getElementById(field.id);
if (picker) picker.value = norm;
applyOneColor(field.key, norm);
} else {
fresh.classList.add('input-error');
}
});
}
});
}
function init() {
if (typeof currentSettings === 'undefined'
|| typeof applyCustomColors !== 'function') {
return setTimeout(init, 300);
}
rebind();
}
document.addEventListener('DOMContentLoaded', () => {
setTimeout(init, 1500);
});
})();
(function () {
if (typeof applyColorSet !== 'function') {
return void setTimeout(arguments.callee, 300);
}
const original = applyColorSet;
window.applyColorSet = function (colors) {
original(colors);
const root = document.documentElement;
root.style.setProperty('--terminal-bg', colors.terminal);
root.style.setProperty('--header-bg', colors.header);
root.style.setProperty('--sidebar-bg', colors.panel);
root.style.setProperty('--iconpanel-bg', colors.sidebar);
root.style.setProperty('--editor-bg', colors.bg);
};
try { applyColorSet = window.applyColorSet; } catch (e) {}
})();

function createNewFile(folderPath = 'contracts') {
showInputModal('Create New File', 'Enter file name (e.g., NewContract):', 'MyContract', (fileName) => {
if (!fileName) return;
if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(fileName.replace('.sol', ''))) {
showAlertModal('Invalid File Name', 'Use only letters, numbers, and underscores. Must start with a letter.');
return;
}
const fullFileName = fileName.endsWith('.sol') ? fileName : fileName + '.sol';
const fullPath = `${folderPath}/${fullFileName}`;
if (fileContents[fullPath]) {
showAlertModal('File Exists', 'A file with this name already exists.');
return;
}
const defaultContent = '';
fileContents[fullPath] = defaultContent;
saveFilesToStorage();
generateFileExplorerFromStorage();
currentFile = fullPath;
if (window.codeEditor) {
window.codeEditor.setValue("");
window.codeEditor.clearHistory();
}
document.getElementById('current-file-name').textContent = fullPath;
updateEditorTabs();
openFile(currentFile);
setTimeout(() => {
document.querySelectorAll('.file-item').forEach(item => {
item.classList.remove('active');
if (item.getAttribute('data-file') === fullPath) {
item.classList.add('active');
}
});
}, 50);
logToTerminal(`📁 Created new file: ${fullPath}`, 'success');
});
}
function createNewFolder(parentPath = 'contracts') {
showInputModal('Create New Folder', 'Enter folder name:', 'NewFolder', (folderName) => {
if (!folderName) return;
if (!/^[a-zA-Z0-9_-]+$/.test(folderName)) {
showAlertModal('Invalid Folder Name', 'Folder name can only contain letters, numbers, hyphens and underscores.');
return;
}
const folderPath = `${parentPath}/${folderName}`;
fileContents[`${folderPath}/.placeholder`] = '// This is a placeholder file to create the folder structure';
saveFilesToStorage();
generateFileExplorerFromStorage();
logToTerminal(`📂 Created new folder: ${folderPath}`, 'success');
});
}
function showInputModal(title, message, placeholder, onConfirm) {
const modal = document.createElement('div');
modal.className = 'modal';
modal.style.display = 'flex';
modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content" style="max-width:420px;">
            <div class="modal-header">
                <h2>${title}</h2>
            </div>
            <div class="modal-body">
                <p style="margin-bottom:12px;color:var(--text-secondary);font-size:13px;">
                    ${message}
                </p>
                <input type="text"
                       id="modal-input-field"
                       class="form-control"
                       placeholder="${placeholder}"
                       autocomplete="off"
                       spellcheck="false"
                       style="width:100%;
                              padding:10px 12px;
                              font-size:14px;
                              border-radius:6px;
                              border:1px solid var(--input-border);
                              background:var(--bg-primary);
                              color:var(--text-primary);
                              outline:none;">
                <div id="modal-input-error"
                     style="display:none;
                            margin-top:8px;
                            color:#ff6b6b;
                            font-size:12px;">
                </div>
            </div>
            <div class="modal-footer"
                 style="display:flex;gap:8px;
                        justify-content:flex-end;">
                <button class="remix-btn remix-btn-secondary"
                        id="modal-cancel-btn">
                    Cancel
                </button>
                <button class="remix-btn remix-btn-primary"
                        id="modal-confirm-btn">
                    Create
                </button>
            </div>
        </div>
    `;
document.body.appendChild(modal);
const inputField = modal.querySelector('#modal-input-field');
const confirmBtn = modal.querySelector('#modal-confirm-btn');
const cancelBtn = modal.querySelector('#modal-cancel-btn');
const overlay = modal.querySelector('.modal-overlay');
setTimeout(() => {
inputField.focus();
}, 50);
function closeModal() {
modal.querySelector('.modal-content').style.transform = 'scale(0.95)';
modal.querySelector('.modal-content').style.opacity = '0';
setTimeout(() => {
if (modal.parentNode) {
document.body.removeChild(modal);
}
}, 150);
}
function handleConfirm() {
const value = inputField.value.trim();
if (!value) {
const errorDiv = modal.querySelector('#modal-input-error');
errorDiv.textContent = 'Please enter a name.';
errorDiv.style.display = 'block';
inputField.style.borderColor = '#ff6b6b';
inputField.focus();
return;
}
closeModal();
onConfirm(value);
}
confirmBtn.addEventListener('click', handleConfirm);
cancelBtn.addEventListener('click', () => {
closeModal();
});
overlay.addEventListener('click', () => {
closeModal();
});
inputField.addEventListener('keydown', (e) => {
if (e.key === 'Enter') {
e.preventDefault();
handleConfirm();
}
if (e.key === 'Escape') {
e.preventDefault();
closeModal();
}
});
inputField.addEventListener('input', () => {
const errorDiv = modal.querySelector('#modal-input-error');
errorDiv.style.display = 'none';
inputField.style.borderColor = 'var(--input-border)';
});
setTimeout(() => {
const content = modal.querySelector('.modal-content');
content.style.transform = 'scale(1)';
content.style.opacity = '1';
}, 10);
}
function showAlertModal(title, message) {
const modal = document.createElement('div');
modal.className = 'modal';
modal.style.display = 'flex';
modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content" style="max-width:400px;">
            <div class="modal-header">
                <h2>${title}</h2>
            </div>
            <div class="modal-body">
                <p style="color:var(--text-secondary);font-size:13px;line-height:1.5;">
                    ${message}
                </p>
            </div>
            <div class="modal-footer"
                 style="display:flex;justify-content:flex-end;">
                <button class="remix-btn remix-btn-primary"
                        id="modal-ok-btn">
                    OK
                </button>
            </div>
        </div>
    `;
document.body.appendChild(modal);
const okBtn = modal.querySelector('#modal-ok-btn');
const overlay = modal.querySelector('.modal-overlay');
function closeModal() {
modal.querySelector('.modal-content').style.transform = 'scale(0.95)';
modal.querySelector('.modal-content').style.opacity = '0';
setTimeout(() => {
if (modal.parentNode) {
document.body.removeChild(modal);
}
}, 150);
}
okBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);
document.addEventListener('keydown', function handler(e) {
if (e.key === 'Enter' || e.key === 'Escape') {
e.preventDefault();
closeModal();
document.removeEventListener('keydown', handler);
}
});
setTimeout(() => {
const content = modal.querySelector('.modal-content');
content.style.transform = 'scale(1)';
content.style.opacity = '1';
}, 10);
}
function openFile(filePath) {
if (!(filePath in fileContents)) {
logToTerminal(`❌ File not found: ${filePath}`, 'error');
console.error('File not found in fileContents:', filePath);
const availableFiles = Object.keys(fileContents);
if (availableFiles.length > 0) {
const fallbackFile = availableFiles[0];
openFile(fallbackFile);
}
return;
}
if (currentFile && fileContents[currentFile] !== undefined && window.codeEditor) {
const currentContent = window.codeEditor.getValue();
if (currentContent !== fileContents[currentFile]) {
fileContents[currentFile] = currentContent;
saveFilesToStorage();
}
}
currentFile = filePath;
if (window.codeEditor) {
window.codeEditor.setValue(fileContents[filePath]);
window.codeEditor.clearHistory();
}
document.getElementById('current-file-name').textContent = filePath;
document.querySelectorAll('.file-item').forEach(item => {
item.classList.remove('active');
if (item.getAttribute('data-file') === filePath) {
item.classList.add('active');
}
});
updateEditorTabs();
updateCompilerVersion();
clearCompilationResults();
const compileBtn = document.getElementById('compile-btn');
const fileName = filePath.split('/').pop();
compileBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"/>
        </svg>
        Compile ${fileName}
    `;
}
function updateEditorTabs() {
const tabsContainer = document.querySelector('.editor-tabs');
const existingTabs = tabsContainer.querySelectorAll('.editor-tab');
existingTabs.forEach(tab => {
if (!tab.classList.contains('new-tab-btn')) {
tab.remove();
}
});
const fileName = currentFile.split('/').pop();
const tabElement = document.createElement('div');
tabElement.className = 'editor-tab active';
tabElement.setAttribute('data-file', currentFile);
tabElement.addEventListener('click', () => {
if (currentFile !== tabElement.getAttribute('data-file')) {
openFile(tabElement.getAttribute('data-file'));
}
});
tabElement.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
        </svg>
        <span>${fileName}</span>
        <button class="tab-close" onclick="event.stopPropagation(); closeFile('${currentFile}')">×</button>
    `;
const newTabBtn = tabsContainer.querySelector('.new-tab-btn');
tabsContainer.insertBefore(tabElement, newTabBtn);
}
function closeFile(filePath) {
if (Object.keys(fileContents).length <= 1) {
alert('Cannot close the last file');
return;
}
delete fileContents[filePath];
saveFilesToStorage();
const remainingFiles = Object.keys(fileContents);
if (remainingFiles.length > 0) {
openFile(remainingFiles[0]);
}
generateFileExplorerFromStorage();
logToTerminal(`❌ Closed file: ${filePath}`, 'info');
}
function renameFile() {
if (!contextMenuTarget) return;
const oldPath = contextMenuTarget;
const oldName = oldPath.split('/').pop();
showInputModal('Rename File', `Enter new name for "${oldName}":`, oldName, (newName) => {
if (!newName || newName === oldName) return;
if (!/^[a-zA-Z][a-zA-Z0-9_]*\.sol$/.test(newName)) {
showAlertModal('Invalid File Name', 'Use format: ContractName.sol');
return;
}
const newPath = oldPath.replace(oldName, newName);
if (fileContents[newPath]) {
showAlertModal('File Exists', 'A file with this name already exists.');
return;
}
fileContents[newPath] = fileContents[oldPath];
delete fileContents[oldPath];
if (currentFile === oldPath) {
currentFile = newPath;
}
saveFilesToStorage();
generateFileExplorerFromStorage();
updateEditorTabs();
logToTerminal(`✏️ Renamed: ${oldPath} → ${newPath}`, 'success');
});
hideContextMenu();
}
function duplicateFile() {
if (!contextMenuTarget) return;
const originalPath = contextMenuTarget;
const originalName = originalPath.split('/').pop();
const baseName = originalName.replace('.sol', '');
const extension = '.sol';
let counter = 1;
let newPath;
do {
const newName = `${baseName}_copy${counter}${extension}`;
newPath = originalPath.replace(originalName, newName);
counter++;
} while (fileContents[newPath]);
fileContents[newPath] = fileContents[originalPath];
saveFilesToStorage();
generateFileExplorerFromStorage();
openFile(newPath);
logToTerminal(`📋 Duplicated: ${originalPath} → ${newPath}`, 'success');
hideContextMenu();
}
function deleteFile() {
if (!contextMenuTarget) return;
const filePath = contextMenuTarget;
if (Object.keys(fileContents).length <= 1) {
showAlertModal('Cannot Delete', 'Cannot delete the last file.');
hideContextMenu();
return;
}
showConfirmModal(
'Delete File',
`Are you sure you want to delete <strong>${filePath}</strong>?`,
'Delete',
() => {
delete fileContents[filePath];
if (currentFile === filePath) {
const remainingFiles = Object.keys(fileContents);
if (remainingFiles.length > 0) {
openFile(remainingFiles[0]);
}
}
saveFilesToStorage();
generateFileExplorerFromStorage();
updateEditorTabs();
logToTerminal(`🗑️ Deleted: ${filePath}`, 'warning');
}
);
hideContextMenu();
}
function showConfirmModal(title, message, confirmText, onConfirm) {
const modal = document.createElement('div');
modal.className = 'modal';
modal.style.display = 'flex';
modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content" style="max-width:420px;">
            <div class="modal-header">
                <h2>${title}</h2>
            </div>
            <div class="modal-body">
                <p style="color:var(--text-secondary);font-size:13px;line-height:1.5;">
                    ${message}
                </p>
            </div>
            <div class="modal-footer"
                 style="display:flex;gap:8px;
                        justify-content:flex-end;">
                <button class="remix-btn remix-btn-secondary"
                        id="confirm-modal-cancel">
                    Cancel
                </button>
                <button class="remix-btn remix-btn-primary"
                        id="confirm-modal-ok"
                        style="background:#ff6b6b;">
                    ${confirmText}
                </button>
            </div>
        </div>
    `;
document.body.appendChild(modal);
const okBtn = modal.querySelector('#confirm-modal-ok');
const cancelBtn = modal.querySelector('#confirm-modal-cancel');
const overlay = modal.querySelector('.modal-overlay');
function closeModal() {
modal.querySelector('.modal-content').style.transform = 'scale(0.95)';
modal.querySelector('.modal-content').style.opacity = '0';
setTimeout(() => {
if (modal.parentNode) {
document.body.removeChild(modal);
}
}, 150);
}
okBtn.addEventListener('click', () => {
closeModal();
onConfirm();
});
cancelBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);
document.addEventListener('keydown', function handler(e) {
if (e.key === 'Escape') {
e.preventDefault();
closeModal();
document.removeEventListener('keydown', handler);
}
if (e.key === 'Enter') {
e.preventDefault();
closeModal();
onConfirm();
document.removeEventListener('keydown', handler);
}
});
setTimeout(() => {
const content = modal.querySelector('.modal-content');
content.style.transform = 'scale(1)';
content.style.opacity = '1';
}, 10);
}
document.addEventListener('DOMContentLoaded', () => {
const button = document.querySelector('.new-tab-btn');
if (button) button.addEventListener('click', () => createNewFile());
});

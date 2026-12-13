const input = document.querySelector("#file-input");
const dropzone = document.querySelector("#dropzone");
const status = document.querySelector("#file-status");
const details = document.querySelector("#file-details");
const nameNode = document.querySelector("#file-name");
const sizeNode = document.querySelector("#file-size");
const formatNode = document.querySelector("#file-format");
const downloadButton = document.querySelector("#download-copy");
let selectedFile = null;

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(2) + " MB";
}

function inspectFile(file) {
  if (!file) return;
  if (!file.name.toLowerCase().endsWith(".bepis")) {
    status.textContent = "Please select a file with the .bepis extension.";
    details.hidden = true;
    selectedFile = null;
    return;
  }
  selectedFile = file;
  nameNode.textContent = file.name;
  sizeNode.textContent = formatBytes(file.size);
  formatNode.textContent = "Header not parsed yet";
  details.hidden = false;
  status.textContent = "File loaded locally. This prototype can export an unchanged copy; save editing is not implemented yet.";
}

input.addEventListener("change", () => inspectFile(input.files[0]));
for (const eventName of ["dragenter", "dragover"]) {
  dropzone.addEventListener(eventName, event => {
    event.preventDefault();
    dropzone.classList.add("dragover");
  });
}
for (const eventName of ["dragleave", "drop"]) {
  dropzone.addEventListener(eventName, event => {
    event.preventDefault();
    dropzone.classList.remove("dragover");
  });
}
dropzone.addEventListener("drop", event => inspectFile(event.dataTransfer.files[0]));

downloadButton.addEventListener("click", () => {
  if (!selectedFile) return;
  const url = URL.createObjectURL(selectedFile);
  const link = document.createElement("a");
  link.href = url;
  link.download = selectedFile.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});
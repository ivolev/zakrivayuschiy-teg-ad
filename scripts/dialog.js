const saveButton = document.querySelector('#save-button');
const dialogElement = document.querySelector('#dialog');
const dialogCloseButton = document.querySelector('#dialog-close');

saveButton.addEventListener('click', () => {
  dialogElement.showModal();
});

dialogCloseButton.addEventListener('click', () => {
  dialogElement.close();
});

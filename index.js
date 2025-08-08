const modal = document.getElementById("modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const consentForm = document.getElementById("consent-form");
const modalText = document.getElementById("modal-text");
const declineBtn = document.getElementById("decline-btn");
const modalChoiceBtns = document.getElementById("modal-choice-btns");

setTimeout(function () {
  modal.style.display = "block";
}, 1500);

modalCloseBtn.addEventListener("click", function () {
  modal.style.display = "none";
});

consentForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const consentFormData = new FormData(consentForm);
  const fullName = consentFormData.get("userName");

  modalText.innerHTML = `<div class="modal-inner-loading">
  <img src="images/loading.svg" class="loading" />

  <p id="uploadText">Uploading your data to the dark web...</p>
</div> `;

  setTimeout(function () {
    document.getElementById("uploadText").textContent = "Making the sale...";
  }, 1500);

  setTimeout(function () {
    document.getElementById(
      "modal-inner"
    ).innerHTML = `<h2>Thank you <span class="modal-display-name">${fullName}</span> sucker!</h2>
<p>we just sold the rights to your eternal soul</p>
<div class="idiot-gif">
<img src="images/pirate.gif" alt="pirate laugh"/>
</div>
`;

    modalCloseBtn.disabled = false;
  }, 3000);
});

declineBtn.addEventListener("mouseenter", function () {
  modalChoiceBtns.classList.toggle("modal-choice-btns-reverse");
});

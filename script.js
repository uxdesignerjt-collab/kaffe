//Menyknappen: visar och döljer menyn i mobilen
const menuButton = document.querySelector(".mobilknapp");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  const isOpen = nav.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

//Bokiningsformulär för booking.html
const formular = document.querySelector("#bokningsformular");
if (formular) {
  formular.addEventListener("submit", function (event) {
    event.preventDefault();

    const namn = document.querySelector("#namn").value.trim();
    const epost = document.querySelector("#epost").value.trim();
    const datum = document.querySelector("#datum").value;
    const tid = document.querySelector("#tid").value;
    const antal = document.querySelector("#antal").value;

    const allOK =
      namn !== "" &&
      epost.includes("@") &&
      datum !== "" &&
      antal >= 1 &&
      antal <= 8;

    if (allOK) {
      const tack = document.querySelector("#tack");

      tack.textContent =
        "Tack " +
        namn +
        "! Vi har tagit emot din bokning för " +
        antal +
        " personer den " +
        datum +
        " kl " +
        tid +
        ". Du får en bekräftelse på " +
        epost +
        ".";

      tack.hidden = false;
      formular.hidden = true;
    }
  });
}

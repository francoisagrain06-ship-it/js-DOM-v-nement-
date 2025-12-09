Element.addEventListener("click", function () {
  console.log("clicked");
});

Btn.addEventListener("click", () => {
  console.log("clique détecté");
});

seach.addEventListener("input", (e) => {
  console.log(e.target.value);
});

Selection.addEventListener("change", () => {
  console.log("valeur validée");
});

FormData.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("formulaire intercepté");
});

document.addEventListener("keydown", (e) => {
  console.log(e.key);
});

BaseAudioContext.addEventListener("mouseover", () => {
  console.log("souris dessus");
});

windows.addEventListener("load", () => {
  console.log("page préte");
});

InputDeviceInfo.addEventListener("input", () => {
  console.log("clique détecté");
});

search.addEventListener("input", (e) => {
  console.log(e.target.value);
});

select.addEventListener("change", () => {
  console.log("Valeur validée");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Formulaire intercepté");
});

document.addEventListener("keydown", (e) => {
  console.log(e.key);
});

box.addEventListener("mouseover", () => {
  console.log("Souris dessus");
});

window.addEventListener("load", () => {
  console.log("Page prête");
});

input.addEventListener("input", (event) => {
  console.log(event.target.value);
});
document.body.addEventListener("click", () => {
  console.log("body clic");
});

btn.addEventListener("click", () => {
  console.log("btn clic");
});
// btn clic resulta
// body clic resulta

btn.addEventListener("click", (e) => {
  e.stopPropagation();
});

btn.onclick = function () {};

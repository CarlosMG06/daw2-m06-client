// Autocorrecció sessió 4 (consola, a index-jquery.html)
console.assert($(".targeta").length === document.querySelectorAll(".targeta").length,
  "$(selector) troba el mateix que querySelectorAll");
console.assert($("#no-existeix").length === 0, "un selector sense resultats NO dona error");
const $li = $("<li>", { class: "targeta", "data-id": 7, text: "<b>hola</b>" });
console.assert($li.find("b").length === 0 && $li.text() === "<b>hola</b>", "text: és segur");
console.assert($li.data("id") === 7, ".data() converteix a número");
console.assert($li.attr("data-id") === "7", ".attr() retorna l'string");
console.assert($li.addClass("a").addClass("b").hasClass("b"), "encadenament");
console.assert($li[0] instanceof HTMLLIElement, "[0] és l'element DOM");
console.log("Tests S4 acabats");

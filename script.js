$(function () {
  const $html = $("html");

  $("#btnClaro").on("click", function () {
    $html.attr("data-bs-theme", "light");
  });

  $("#btnOscuro").on("click", function () {
    $html.attr("data-bs-theme", "dark");
  });
});
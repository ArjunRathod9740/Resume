$(function () {
  $("#year").text(new Date().getFullYear());

  // Dark mode, remembered between pages
  try { $("body").toggleClass("dark", localStorage.getItem("theme") === "dark"); } catch (e) {}
  $("#theme").on("click", function () {
    $("body").toggleClass("dark");
    try { localStorage.setItem("theme", $("body").hasClass("dark") ? "dark" : "light"); } catch (e) {}
  });

  // Mobile menu
  $("#menu").on("click", function () {
    $("nav").toggleClass("open");
    $(this).attr("aria-expanded", $("nav").hasClass("open"));
  });

  // Click a resume heading to collapse or expand it
  $(".fold h2").on("click", function () { $(this).next().slideToggle(); });

  $(".card").hide().fadeIn(600);
  $("#print").on("click", function () { window.print(); });

  // Contact form: validate, then open the visitor's mail app
  $("#contact").on("submit", function (e) {
    e.preventDefault();
    var name = $("#name").val().trim(), email = $("#email").val().trim(), msg = $("#msg").val().trim();
    if (!name || !msg || !/^\S+@\S+\.\S+$/.test(email)) {
      $("#status").text("Please fill in all fields with a valid email.");
      return;
    }
    $("#status").text("Opening your mail app...");
    window.location.href = "mailto:arjunrathodrathod28@gmail.com?subject=" + encodeURIComponent("Message from " + name) +
      "&body=" + encodeURIComponent(msg + "\n\nReply to: " + email);
  });
});

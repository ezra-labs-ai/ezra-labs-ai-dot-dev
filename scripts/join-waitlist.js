/* Waitlist insert — public anon key + RLS insert-only. */
(function () {
  var ENDPOINT = "https://nuaxutegecrmkakndmwh.supabase.co/rest/v1/waitlist";
  var ANON =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im51YXh1dGVnZWNybWtha25kbXdoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODczNjE2MDcsImV4cCI6MjEwMjkzNzYwN30.fbb_PnAb0vkxdSuBEaFs9NJEaQ48bIU06cQUoOX3v40";

  var form = document.getElementById("joinForm");
  var email = document.getElementById("email");
  var who = document.getElementById("who");
  var tools = document.getElementById("tools");
  var work = document.getElementById("work");
  var button = document.getElementById("submitButton");
  var status = document.getElementById("formStatus");
  if (!form || !email || !button || !status) return;

  function setStatus(text, ok) {
    status.textContent = text;
    status.classList.toggle("is-ok", !!ok);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    email.removeAttribute("aria-invalid");
    setStatus("", false);

    if (!email.value.trim() || !email.validity.valid) {
      email.setAttribute("aria-invalid", "true");
      setStatus("Need a real email.", false);
      email.focus();
      return;
    }

    button.disabled = true;
    setStatus("", false);

    fetch(ENDPOINT, {
      method: "POST",
      headers: {
        apikey: ANON,
        Authorization: "Bearer " + ANON,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        email: email.value.trim(),
        who_joining: (who && who.value.trim()) || "",
        tools: (tools && tools.value.trim()) || "",
        agents_in_the_room: (work && work.value.trim()) || "",
        wished_agent_knew: "",
        public_sentence: "",
      }),
    })
      .then(function (res) {
        if (res.ok || res.status === 201) {
          form.reset();
          setStatus("You're on the list.", true);
          return;
        }
        if (res.status === 409) {
          setStatus("That email is already on the list.", false);
          return;
        }
        setStatus("Could not join. Try again.", false);
      })
      .catch(function () {
        setStatus("Could not join. Try again.", false);
      })
      .then(function () {
        button.disabled = false;
      });
  });
})();

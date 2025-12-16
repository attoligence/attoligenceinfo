// Smooth scroll handled by anchor; this adds pre-selection + mail submit

document.querySelectorAll(".select-type").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("type").value = btn.dataset.type;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".select-plan").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("plan").value = btn.dataset.plan;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
});

document.getElementById("mockForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const body =
`Name: ${name.value}
Email: ${email.value}
Phone: ${phone.value}
Interview Type: ${type.value}
Plan: ${plan.value}
Date: ${date.value}
Time: ${time.value}
Mode: ${mode.value}

Message:
${message.value}`;

  const mailto =
`mailto:infoteam@attoligence.com?cc=hrteam@attoligence.com
&subject=Mock Interview Booking
&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
});
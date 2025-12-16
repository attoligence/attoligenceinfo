document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const body =
`Name: ${cname.value}
Email: ${cemail.value}
Phone: ${cphone.value}
Purpose: ${cpurpose.value}

Message:
${cmessage.value}`;

  const mailto =
`mailto:infoteam@attoligence.com?cc=hrteam@attoligence.com
&subject=Website Enquiry
&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
});
function updateCertificate() {
  const name = document.getElementById("inputName").value || "Puspal Goswami";
  document.getElementById("candName").textContent = name;
  
  const org = document.getElementById("inputOrg").value || "Amity University";
  document.getElementById("orgName").textContent = "Organized by " + org;

  const event = document.getElementById("inputEvent").value || "Hackathon 2025";
  document.getElementById("eventName").textContent = event;

  const date = document.getElementById("inputDate").value || "September 20, 2025";
  document.getElementById("eventDate").textContent = date;

  const designation = document.getElementById("inputDesignation").value || "Head of Department";
  document.getElementById("designation").textContent = designation;

  const issued = document.getElementById("inputIssued").value || "24/09/2025";
  document.getElementById("issuedDate").textContent = issued;
}


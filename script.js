function updateCertificate() {
  // Candidate Name
  const name = document.getElementById("inputName").value || "John Doe";
  document.getElementById("candName").textContent = name;

  // Organizing Institute
  const org = document.getElementById("inputOrg").value || "ABC Institute";
  document.getElementById("orgName").textContent = "Organized by " + org;

  // Event Name
  const event = document.getElementById("inputEvent").value || "Hackathon 2025";
  document.getElementById("eventName").textContent = event;

  // Event Date
  const date = document.getElementById("inputDate").value || "September 20, 2025";
  document.getElementById("eventDate").textContent = date;

  // Designation
  const designation = document.getElementById("inputDesignation").value || "Head of Department";
  document.getElementById("designation").textContent = designation;

  // Issued Date
  const issued = document.getElementById("inputIssued").value || "24/09/2025";
  document.getElementById("issuedDate").textContent = issued;
}

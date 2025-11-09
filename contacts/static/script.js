// Show UI messages
function showMessage(type, message) {
  const alertBox = document.createElement("div");
  alertBox.className = `alert alert-${type} alert-dismissible fade show`;
  alertBox.style.position = "fixed";
  alertBox.style.bottom = "50px";
  alertBox.style.right = "20px";
  alertBox.style.zIndex = "1050";
  alertBox.style.width = "600px";
  alertBox.style.padding = "20px";
  alertBox.style.textAlign = "center";
  alertBox.style.fontSize = "18px";
  alertBox.innerHTML = `
    <strong>${type === "success" ? "Success!" : "Error:"}</strong><br>${message}
    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
  `;
  document.body.appendChild(alertBox);
  setTimeout(() => alertBox.remove(), 5000);
}

// Fetch and display contacts
async function fetchContacts() {
  try {
    const response = await fetch("http://127.0.0.1:8000/api/contacts/");
    if (!response.ok) throw new Error("Failed to load contacts.");
    const contacts = await response.json();
    const contactList = document.getElementById("contact-list");
    contactList.innerHTML = "";

    contacts.forEach((contact) => {
      const contactItem = `
            <div class="list-group-item d-flex align-items-center" style="cursor: pointer;" onclick="showContactDetails(${
              contact.id
            })">
                <div class="rounded-circle me-3" style="background-color: ${getColor(
                  contact.id
                )}; width: 50px; height: 50px; display: flex; justify-content: center; align-items: center;">
                    <span style="color: white; font-weight: bold;">${
                      contact.first_name[0]
                    }</span>
                </div>
                <div>
                    <h5>${contact.first_name} ${contact.last_name}</h5>
                    <small>${contact.email}</small>
                </div>
            </div>
        `;
      contactList.insertAdjacentHTML("beforeend", contactItem);
    });
  } catch (error) {
    showMessage("danger", error.message);
  }
}

function getColor(id) {
  const colors = ["#4CAF50", "#2196F3", "#F44336"];
  return colors[id % colors.length];
}

async function showContactDetails(contactId) {
  try {
    selectedContactId = contactId;
    const response = await fetch(
      `http://127.0.0.1:8000/api/contacts/${contactId}/`
    );
    if (!response.ok) throw new Error("Failed to load contact details.");
    const contact = await response.json();

    document.getElementById(
      "modalContactName"
    ).innerText = `${contact.first_name} ${contact.last_name}`;
    document.getElementById("modalContactDetails").innerHTML = `
        <p><strong>Email:</strong> ${contact.email}</p>
        <p><strong>Phone:</strong> ${contact.phone_number}</p>
        <p><strong>Company:</strong> ${contact.company_name}</p>
        <p><strong>DOB:</strong> ${contact.date_of_birth}</p> 
        <p><strong>Created Timestamp:</strong> ${contact.created_Timestamp}</p>
        <p><strong>Modified Timestamp:</strong> ${contact.modified_Timestamp}</p>
    `;

    const modal = new bootstrap.Modal(
      document.getElementById("contactDetailsModal")
    );
    modal.show();
  } catch (error) {
    showMessage("danger", error.message);
  }
}

// Edit Contact
async function openEditModal() {
  try {
    const response = await fetch(
      `http://127.0.0.1:8000/api/contacts/${selectedContactId}/`
    );
    if (!response.ok) throw new Error("Failed to load contact for editing.");
    const contact = await response.json();

    document.getElementById("editContactId").value = contact.id;
    document.getElementById("editFirstName").value = contact.first_name;
    document.getElementById("editLastName").value = contact.last_name;
    document.getElementById("editEmail").value = contact.email;
    document.getElementById("editPhoneNumber").value = contact.phone_number;
    document.getElementById("editCompanyName").value = contact.company_name;
    document.getElementById("editDateOfBirth").value = contact.date_of_birth;

    const editModal = new bootstrap.Modal(
      document.getElementById("editContactModal")
    );
    editModal.show();
  } catch (error) {
    showMessage("danger", error.message);
  }
}

document
  .getElementById("editContactForm")
  .addEventListener("submit", async function (event) {
    event.preventDefault();
    try {
      const contactId = document.getElementById("editContactId").value;

      const updatedData = {
        first_name: document.getElementById("editFirstName").value,
        last_name: document.getElementById("editLastName").value,
        email: document.getElementById("editEmail").value,
        phone_number: document.getElementById("editPhoneNumber").value,
        date_of_birth: document.getElementById("editDateOfBirth").value || null,
        company_name: document.getElementById("editCompanyName").value || null,
      };

      const response = await fetch(
        `http://127.0.0.1:8000/api/contacts/${contactId}/`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedData),
        }
      );
      if (!response.ok) throw new Error("Failed to update contact.");
      bootstrap.Modal.getInstance(
        document.getElementById("editContactModal")
      ).hide();
      showMessage("success", "Contact updated successfully.");
      fetchContacts();
    } catch (error) {
      showMessage("danger", error.message);
    }
  });

// Delete Contact
async function openDeleteModal() {
  if (confirm("Are you sure you want to delete this contact?")) {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/contacts/${selectedContactId}/`,
        { method: "DELETE" }
      );
      if (!response.ok) throw new Error("Failed to delete contact.");
      bootstrap.Modal.getInstance(
        document.getElementById("contactDetailsModal")
      ).hide();
      showMessage("success", "Contact deleted successfully.");
      fetchContacts();
    } catch (error) {
      showMessage("danger", error.message);
    }
  }
}

document
  .getElementById("contact-form")
  .addEventListener("submit", async function (event) {
    event.preventDefault();
    try {
      const contactData = {
        first_name: document.getElementById("first_name").value,
        last_name: document.getElementById("last_name").value,
        date_of_birth: document.getElementById("date_of_birth").value,
        email: document.getElementById("email").value,
        phone_number: document.getElementById("phone_number").value,
        company_name: document.getElementById("company_name").value,
      };

      const response = await fetch("http://127.0.0.1:8000/api/contacts/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });
      if (!response.ok) throw new Error("Failed to add contact.");
      showMessage("success", "Contact added successfully.");
      fetchContacts();
      document.getElementById("contact-form").reset();
    } catch (error) {
      showMessage("danger", error.message);
    }
  });

document.addEventListener("DOMContentLoaded", fetchContacts);

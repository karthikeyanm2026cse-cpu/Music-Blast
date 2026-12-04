(() => {
  "use strict";

  const ticketCard = document.getElementById("ticketCard");
  const missingCard = document.getElementById("missingCard");
  const printBtn = document.getElementById("printPassBtn");

  function loadRegistrationData() {
    const params = new URLSearchParams(window.location.search);
    if (params.has("ref") && params.has("name")) {
      return {
        ref: params.get("ref") || "",
        fullName: params.get("name") || "",
        email: params.get("email") || "",
        phone: params.get("phone") || "",
        age: params.get("age") || "",
        passType: params.get("pass") || "",
        quantity: params.get("qty") || "1",
        totalPrice: params.get("total") || "0",
        stagePreference: params.get("stage") || "",
        registeredAt: params.get("date") || "",
      };
    }

    try {
      const saved = sessionStorage.getItem("musicblast_registration");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (_err) {
      return null;
    }

    return null;
  }

  const data = loadRegistrationData();

  if (!data || !data.fullName || !data.ref) {
    if (ticketCard) {
      ticketCard.hidden = true;
    }
    if (missingCard) {
      missingCard.hidden = false;
    }
    return;
  }

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = text;
    }
  };

  setText("confRef", data.ref);
  setText("confName", data.fullName);
  setText("confEmail", data.email);
  setText("confPhone", data.phone);
  setText("confAge", `${data.age} years`);
  setText("confPass", data.passType);
  setText("confTotal", `${data.quantity} × Pass ($${data.totalPrice} total)`);
  setText("confStage", data.stagePreference);
  setText("confDate", data.registeredAt || "Just now");

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }
})();

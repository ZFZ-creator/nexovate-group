(() => {
  const burger = document.querySelector(".burger");
  const mobileMenu = document.getElementById("mobileMenu");

  const setMobileMenuOpen = (open) => {
    if (!mobileMenu) return;
    if (open) {
      mobileMenu.hidden = false;
      burger?.setAttribute("aria-expanded", "true");
    } else {
      mobileMenu.hidden = true;
      burger?.setAttribute("aria-expanded", "false");
    }
  };

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const isOpen = burger.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!isOpen);
    });

    // Fermer le menu quand on clique sur un lien
    mobileMenu.addEventListener("click", (e) => {
      const link = e.target.closest("a[href^='#']");
      if (!link) return;
      setMobileMenuOpen(false);
    });

    // Fermer avec Escape
    window.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      setMobileMenuOpen(false);
    });
  }

  // Scroll fluide (et fermeture menu si nécessaire)
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href^='#']");
    if (!link) return;

    const id = link.getAttribute("href");
    if (!id || id === "#") return;

    const target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    if (burger && mobileMenu) setMobileMenuOpen(false);
  });

  // Accordéon FAQ
  const accordion = document.querySelector("[data-accordion]");
  if (accordion) {
    const items = Array.from(accordion.querySelectorAll(".faq__item"));
    items.forEach((item) => {
      const btn = item.querySelector(".faq__q");
      const panel = item.querySelector(".faq__a");
      if (!btn || !panel) return;

      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";

        // Option : un seul panneau ouvert à la fois
        items.forEach((other) => {
          const otherBtn = other.querySelector(".faq__q");
          const otherPanel = other.querySelector(".faq__a");
          if (!otherBtn || !otherPanel) return;
          if (other === item) return;

          otherBtn.setAttribute("aria-expanded", "false");
          otherPanel.hidden = true;
          other.removeAttribute("data-open");
        });

        btn.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;

        if (!isOpen) item.setAttribute("data-open", "true");
        else item.removeAttribute("data-open");
      });
    });
  }

  // Validation formulaire
  const form = document.getElementById("contactForm");
  if (form) {
    const getField = (id) => document.getElementById(id);
    const setError = (errElId, msg) => {
      const el = document.getElementById(errElId);
      if (!el) return;
      el.textContent = msg || "";
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validate = () => {
      let ok = true;

      const lastName = getField("lastName").value.trim();
      const firstName = getField("firstName").value.trim();
      const email = getField("email").value.trim();
      const org = getField("org").value.trim();
      const topic = getField("topic").value;
      const teamSize = getField("teamSize").value.trim();
      const message = getField("message").value.trim();

      // Nom
      if (lastName.length < 2) {
        ok = false;
        setError("err-lastName", "Veuillez renseigner votre nom (min. 2 caractères).");
      } else setError("err-lastName", "");

      // Prénom
      if (firstName.length < 2) {
        ok = false;
        setError("err-firstName", "Veuillez renseigner votre prénom (min. 2 caractères).");
      } else setError("err-firstName", "");

      // Email
      if (!emailRegex.test(email)) {
        ok = false;
        setError("err-email", "Veuillez saisir une adresse email valide.");
      } else setError("err-email", "");

      // Organisation (optionnel)
      if (org && org.length < 2) {
        ok = false;
        setError("err-org", "Le nom d'entreprise est trop court.");
      } else setError("err-org", "");

      // Sujet
      if (!topic) {
        ok = false;
        setError("err-topic", "Veuillez choisir un sujet.");
      } else setError("err-topic", "");

      // Taille équipe (optionnel)
      if (teamSize) {
        const n = Number(teamSize);
        if (!Number.isFinite(n) || n < 1) {
          ok = false;
          setError("err-teamSize", "Veuillez saisir une taille d'équipe valide.");
        } else setError("err-teamSize", "");
      } else setError("err-teamSize", "");

      // Message
      if (message.length < 20) {
        ok = false;
        setError("err-message", "Votre message doit contenir au moins 20 caractères.");
      } else setError("err-message", "");

      return ok;
    };

    // Revalidation au changement
    ["lastName", "firstName", "email", "org", "topic", "teamSize", "message"].forEach((id) => {
      const el = getField(id);
      if (!el) return;
      el.addEventListener("input", () => validate());
      el.addEventListener("blur", () => validate());
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = document.getElementById("formStatus");

      // Nettoyage du statut
      if (status) status.textContent = "";

      const ok = validate();
      if (!ok) {
        if (status) status.textContent = "Veuillez corriger les champs en rouge.";
        return;
      }

      // Ici, aucune requête réseau : c'est une vitrine (page sans panier/achat).
      if (status) status.textContent = "Merci ! Votre demande a bien été validée. Nous vous recontacterons rapidement.";
      form.reset();

      // Nettoyer les erreurs
      setError("err-lastName", "");
      setError("err-firstName", "");
      setError("err-email", "");
      setError("err-org", "");
      setError("err-topic", "");
      setError("err-teamSize", "");
      setError("err-message", "");
    });
  }
})();


const media = document.querySelector(".contact-media");

// Updated with your actual contact details
const contactList = [
  {
    id: 1,
    icon: "ph ph-phone-call",
    name: "Phone",
    value: "+92 3054603426",
    href: "tel:+923054603426",
  },
  {
    id: 2,
    icon: "ph ph-envelope",
    name: "E-Mail",
    value: "umar.shahdadpur@gmail.com",
    href: "mailto:umar.shahdadpur@gmail.com",
  },
  {
    id: 3,
    icon: "ph ph-map-pin-area",
    name: "Country",
    value: "Pakistan",
    href: "#",
  },
];

const contactContent = contactList
  .map((ele) => {
    return `
    <div class="media" key="${ele?.id}">
        <span>
            <i class="${ele?.icon}"></i>
        </span>

        <div class="contact-value">
            <p>${ele?.name}</p>
            <a href="${ele?.href}">${ele?.value}</a>
        </div>
    </div>
    `;
  })
  .join("");

if (media) media.innerHTML = contactContent;

const sendBtn = document.querySelector("#send-msg");

const originalText = sendBtn ? sendBtn.innerHTML : "Send Message";
const originalStyles = sendBtn
  ? {
      backgroundColor: sendBtn.style.backgroundColor,
      color: sendBtn.style.color,
      border: sendBtn.style.border,
      boxShadow: sendBtn.style.boxShadow,
    }
  : {};

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (sendBtn) {
      sendBtn.innerHTML = "Sending...";
      sendBtn.style.backgroundColor = "gray";
      sendBtn.style.color = "white";
      sendBtn.style.border = "none";
      sendBtn.style.boxShadow = "none";
      sendBtn.disabled = true;
    }

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const message = document.getElementById("message").value;
    console.log("Form Data:", { name, email, phone, message });

    if (!name || !email || !phone || !message) {
      if (sendBtn) {
        sendBtn.innerHTML = originalText;
        Object.assign(sendBtn.style, originalStyles);
        sendBtn.disabled = false;
      }

      return Toastify({
        text: "All fields are required !",
        duration: 3000,
        gravity: "top",
        position: "center",
        close: true,
        style: {
          background: "rgb(206, 16, 16)",
        },
      }).showToast();
    }

    // Replace these two strings with your actual EmailJS Service ID & Template ID
    const serviceID = "service_u0iayfe";
    const templateID = "template_tgty9p8";

    emailjs
      .send(serviceID, templateID, {
        name,
        email,
        phone,
        message,
      })
      .then(
        () => {
          Toastify({
            text: "✓ Message Sent Successfully!",
  duration: 3000,
  gravity: "top",
  position: "center",
  close: true,
  style: {
    background: "linear-gradient(135deg, #10b981, #059669)",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "600",
    borderRadius: "8px",
    boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.4)",
            },
          }).showToast();

          contactForm.reset(); // Clears form inputs on success

          setTimeout(() => {
            if (sendBtn) {
              sendBtn.innerHTML = originalText;
              Object.assign(sendBtn.style, originalStyles);
              sendBtn.disabled = false;
            }
          }, 2000);
        },
        (error) => {
          console.log("FAILED...", error);

          Toastify({
            text: "✕ Message Failed. Try again.",
  duration: 3000,
  gravity: "top",
  position: "center",
  close: true,
  style: {
    background: "linear-gradient(135deg, #ef4444, #dc2626)",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: "600",
    borderRadius: "8px",
    boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.4)",
            },
          }).showToast();

          if (sendBtn) {
            sendBtn.innerHTML = originalText;
            Object.assign(sendBtn.style, originalStyles);
            sendBtn.disabled = false;
          }
        }
      );
  });
}
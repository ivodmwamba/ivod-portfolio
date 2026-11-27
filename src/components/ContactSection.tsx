
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useTranslation } from "react-i18next";

export const ContactSection = () => {
  const { i18n } = useTranslation();
  const isFrench = i18n.language.startsWith("fr");

  return (
    <section
      id="contact"
      className="relative bg-secondary/30 px-4 py-24"
    >
      <div className="container mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mb-14 text-center">
          <span className="mb-3 block font-mono text-sm uppercase tracking-[0.2em] text-primary">
            {isFrench ? "Restons en contact" : "Get in touch"}
          </span>

          <h2 className="mb-4 text-3xl font-bold md:text-5xl">
            {isFrench ? "Entrons en " : "Get In "}
            <span className="text-primary">
              {isFrench ? "contact" : "Touch"}
            </span>
          </h2>

          <p className="mx-auto max-w-2xl leading-relaxed text-muted-foreground">
            {isFrench
              ? "Une collaboration, une opportunité professionnelle ou un projet numérique ? Je serais ravi d'échanger avec vous."
              : "A collaboration, a professional opportunity, or a digital project? I would be glad to connect with you."}
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

          {/* CONTACT INFORMATION */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-7 shadow-sm backdrop-blur-sm md:p-9">

            <h3 className="mb-8 text-2xl font-semibold">
              {isFrench ? "Mes coordonnées" : "Contact Information"}
            </h3>

            <div className="space-y-8">

              {/* EMAIL */}
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-primary/10 p-3">
                  <Mail className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h4 className="mb-1 font-semibold">
                    Email
                  </h4>

                  <a
                    href="mailto:ivodmwamba2@gmail.com"
                    className="break-all text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    ivodmwamba2@gmail.com
                  </a>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-primary/10 p-3">
                  <Phone className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h4 className="mb-1 font-semibold">
                    {isFrench ? "Téléphone" : "Phone"}
                  </h4>

                  <a
                    href="tel:+243987781265"
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    +243 823 814 619
                  </a>
                </div>
              </div>

              {/* LOCATION */}
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-primary/10 p-3">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h4 className="mb-1 font-semibold">
                    {isFrench ? "Localisation" : "Location"}
                  </h4>

                  <p className="text-sm text-muted-foreground">
                    Kinshasa, République démocratique du Congo
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-10 border-t border-border pt-6">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {isFrench
                  ? "Disponible pour échanger autour du développement logiciel, des technologies numériques et des projets innovants."
                  : "Available to discuss software development, digital technologies, and innovative projects."}
              </p>
            </div>
          </div>

          {/* MESSAGE FORM */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-7 shadow-sm backdrop-blur-sm md:p-9">

            <h3 className="mb-8 text-2xl font-semibold">
              {isFrench ? "Envoyer un message" : "Send a Message"}
            </h3>

            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              className="space-y-6"
            >
              <input
                type="hidden"
                name="access_key"
                value="4a0b1e4b-63ef-498e-929f-f633ac84d6fb"
              />

              <input
                type="hidden"
                name="subject"
                value="New message from Ivod Mwamba portfolio"
              />

              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
                  {isFrench ? "Nom complet" : "Full Name"}
                </label>

                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder={isFrench ? "Votre nom..." : "Your name..."}
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium">
                  Email
                </label>

                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="name@example.com"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                  {isFrench ? "Votre message" : "Your Message"}
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={500}
                  required
                  placeholder={
                    isFrench
                      ? "Écrivez votre message ici..."
                      : "Write your message here..."
                  }
                  className="w-full resize-y rounded-lg border border-input bg-background px-4 py-3 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <button
                type="submit"
                className="cosmic-button flex w-full items-center justify-center gap-3 rounded-lg border border-primary/30 bg-primary/80 px-6 py-3 font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-primary"
              >
                {isFrench ? "Envoyer le message" : "Send Message"}
                <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

import type { Metadata } from "next";
import ContactForm from "../../components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Kairos Forge to discuss your website project.",
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">Contact Us</h1>

      <p className="text-lg text-muted-foreground mb-8">
        Ready to start your project? Fill out the form below or email us at{" "}
        <a href="mailto:contact@kairosforge.com" className="underline">
          contact@kairosforge.com
        </a>
      </p>

      <ContactForm />
    </div>
  );
}
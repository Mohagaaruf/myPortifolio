import SectionTitle from "../components/SectionTitle.jsx";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("Submit");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    const formData = new FormData(e.target);
    const response = await fetch("https://formspree.io/f/mwpzzlzp", {
      method: "POST",
      body: formData,
      headers: {
        Accept: "application/json"
      },
    });

    if (response.ok) {
      setStatus("Sent ✔");
      e.target.reset();
    } else {
      setStatus("Error ❌");
    }
  };

  return (
    <section id="contact" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle label="Contact" title="Send me a message" />

        <form onSubmit={handleSubmit} className="max-w-xl space-y-5">
          <input
            name="name"
            placeholder="Your Name"
            required
            className="w-full rounded-xl bg-slate-900 border border-slate-700 px-4 py-3 text-sm outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full rounded-xl bg-slate-900 border border-slate-700 px-4 py-3 text-sm outline-none"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            required
            className="w-full rounded-xl bg-slate-900 border border-slate-700 px-4 py-3 text-sm outline-none min-h-[130px]"
          ></textarea>

          <button
            type="submit"
            className="rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-blue-600 transition"
          >
            {status}
          </button>
        </form>
      </div>
    </section>
  );
}

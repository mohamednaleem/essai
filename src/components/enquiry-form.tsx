"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { project, whatsappHref } from "@/data/project";

export default function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  const submitEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const enquiry = [
      `Hello, I am interested in ${project.name}.`,
      `Name: ${name}`,
      `Contact: ${phone}`,
      `Enquiry: ${message}`,
    ].join("\n");
    const whatsappWindow = window.open(whatsappHref(enquiry), "_blank");

    if (whatsappWindow) {
      whatsappWindow.opener = null;
    } else {
      window.location.assign(whatsappHref(enquiry));
    }
    setSubmitted(true);
  };

  return (
    <div className="enquiry-panel">
      <div className="enquiry-panel-top">
        <span>Send an enquiry</span>
        <MessageCircle size={19} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <p className="enquiry-copy">
        Share a few details and continue the conversation on WhatsApp.
      </p>
      <form className="enquiry-form" onSubmit={submitEnquiry}>
        <label>
          <span>Your name</span>
          <input
            autoComplete="name"
            name="name"
            placeholder="Name"
            required
          />
        </label>
        <label>
          <span>Contact number</span>
          <input
            autoComplete="tel"
            name="phone"
            type="tel"
            placeholder="Phone number"
            required
          />
        </label>
        <label>
          <span>How can we help?</span>
          <textarea
            name="message"
            placeholder="Tell us what you would like to know"
            rows={3}
            required
          />
        </label>
        <button className="button button-dark enquiry-submit" type="submit">
          {submitted ? "Continue on WhatsApp" : "Send via WhatsApp"}
          <ArrowUpRight size={17} />
        </button>
      </form>
      <p className="enquiry-privacy">
        Your details are added to a WhatsApp message; this website does not
        store enquiries.
      </p>
    </div>
  );
}

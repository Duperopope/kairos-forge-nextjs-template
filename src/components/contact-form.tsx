"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";

const subscribe = () => () => {};

export default function ContactForm() {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)} className="max-w-xl">
      <noscript>Enable JavaScript to try the local form.</noscript>
      <fieldset disabled={!ready} className="space-y-6">
        <p role="note">Demo form. No message is sent or stored.</p>
        <p role="status">{submitted ? "Demo completed. No message was sent. Configure a contact service before receiving enquiries." : ""}</p>
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            required
            className="w-full px-4 py-2 border rounded-lg bg-background"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            required
            className="w-full px-4 py-2 border rounded-lg bg-background"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="w-full px-4 py-2 border rounded-lg bg-background"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-foreground text-background px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
        >
          Try the demo
        </button>
      </fieldset>
    </form>
  );
}
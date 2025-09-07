"use client";
import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState({ loading: false, ok: null, msg: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus({ loading: false, ok: false, msg: "Please fill required fields." });
      return;
    }
    try {
      setStatus({ loading: true, ok: null, msg: "" });
      await new Promise((r) => setTimeout(r, 900));
      setStatus({ loading: false, ok: true, msg: "Thanks, your message was sent." });
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setStatus({ loading: false, ok: false, msg: "Something went wrong. Try again." });
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-indigo-600 to-blue-500 text-white">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h1 className="text-4xl font-bold tracking-tight">Contact Us</h1>
          <p className="mt-3 text-white/90">We’d love to hear from you. Send us a message and we’ll respond soon.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 -mt-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="text-xl font-semibold">Get in touch</h2>
            <p className="mt-2 text-gray-600">Fill the form and we’ll get back to you.</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none ring-indigo-500 focus:ring-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none ring-indigo-500 focus:ring-2" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Phone</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="+8801..." className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none ring-indigo-500 focus:ring-2" />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">Subject</label>
                  <input name="subject" value={form.subject} onChange={handleChange} placeholder="How can we help?" className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none ring-indigo-500 focus:ring-2" />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows="5" placeholder="Write your message..." className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none ring-indigo-500 focus:ring-2"></textarea>
              </div>

              <button type="submit" disabled={status.loading} className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60">
                {status.loading ? "Sending..." : "Send message"}
              </button>

              {status.msg ? <p className={`text-sm ${status.ok ? "text-green-600" : "text-red-600"}`}>{status.msg}</p> : null}
            </form>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-lg">
            <h2 className="text-xl font-semibold">Contact information</h2>
            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/></svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Dhaka, Bangladesh</p>
                  <p className="text-gray-600">Road 12, Sector 4</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M2 4.5A2.5 2.5 0 014.5 2h15A2.5 2.5 0 0122 4.5v15a2.5 2.5 0 01-2.5 2.5h-15A2.5 2.5 0 012 19.5v-15zm3 .5v.379l7 4.375 7-4.375V5H5zm14 2.309l-7 4.375-7-4.375V19h14V7.309z"/></svg>
                </div>
                <div>
                  <a href="mailto:hello@example.com" className="font-medium text-indigo-600 hover:underline">hello@example.com</a>
                  <p className="text-gray-600">We reply within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.054 15.054 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.3 21 3 13.7 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58.12.35.04.74-.24 1.01l-2.2 2.2z"/></svg>
                </div>
                <div>
                  <a href="tel:+8801000000000" className="font-medium text-gray-900 hover:underline">+880 10 0000 0000</a>
                  <p className="text-gray-600">Sat–Thu, 10:00–18:00</p>
                </div>
              </div>

              <div className="pt-4">
                <iframe title="map" className="h-72 w-full rounded-xl border border-gray-200" loading="lazy" allowFullScreen src="https://www.google.com/maps?q=Dhaka%2C%20Bangladesh&output=embed"></iframe>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-5xl px-6">
          <div className="rounded-2xl bg-white p-6 text-center shadow-lg">
            <p className="text-sm text-gray-600">Prefer email? Write to <a href="mailto:hello@example.com" className="text-indigo-600 hover:underline">hello@example.com</a></p>
          </div>
        </div>
      </section>
    </main>
  );
}

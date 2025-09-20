"use client";
import { useState } from "react";
import { MdEmail, MdPhone } from "react-icons/md";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "",subject:"", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("✅ Message sent successfully!");
        setForm({ name: "", email: "",subject:"", message: "" });
      } else {
        setStatus(`❌ ${data.error}`);
      }
    } catch {
      setStatus("❌ Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full sm:max-w-7xl flex flex-col gap-12 mx-auto sm:px-16 px-6 py-12  rounded-xl">
  {/* Top Heading */}
  <h1 className="text-3xl sm:text-4xl font-extrabold text-center dark:text-white text-black">
    Let&apos;s <span className="dark:text-[#0496ff] text-blue-600">Build</span> Together
  </h1>

  {/* Content - Two Column Layout */}
  <div className="mt-3 flex flex-col sm:flex-row justify-center items-center sm:items-start gap-8">
    {/* Left Side - Contact Info */}
    <div className="flex flex-col gap-6 max-w-sm dark:text-white text-black flex-shrink-0">
      <h2 className="text-2xl font-extrabold dark:text-[#0496ff] text-blue-600">Get in Touch</h2>
      <p className="dark:text-gray-300 text-gray-800 text-sm leading-relaxed">
        Feel free to reach out to me through email or phone. I’ll get back to
        you as soon as possible.
      </p>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 dark:bg-[#1b1b2f] bg-gray-300 p-3 rounded-lg shadow-md transform transition hover:cursor-pointer hover:scale-105">
          <MdEmail className="dark:text-[#0496ff] text-black text-xl" />
          <div>
            <p className="dark:text-gray-400 text-gray-600 text-sm">Email</p>
            <p className="font-semibold">varunkumarsunkaraboina@gmail.com</p>
          </div>
        </div>
        <div className="flex items-center gap-3 dark:bg-[#1b1b2f] bg-gray-300 p-3 rounded-lg shadow-md transform transition hover:cursor-pointer hover:scale-105">
          <MdPhone className="dark:text-[#0496ff] text-black text-xl" />
          <div className="">
            <p className="dark:text-gray-400 text-gray-600 text-sm">Phone</p>
            <p className="font-semibold">+91 6300815971</p>
          </div>
        </div>
      </div>
    </div>

    {/* Right Side - Form */}
    <div className="flex-1 sm:max-w-lg w-full sm:p-6 p-2 bg-transparent shadow-xl rounded-2xl">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          className="p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0496ff] dark:placeholder:text-gray-300 placeholder:text-gray-600 border-2 dark:border-gray-200 border-gray-600 dark:text-white text-black focus:border-none"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          className="p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0496ff] dark:placeholder:text-gray-300 placeholder:text-gray-600 border-2 dark:border-gray-200 border-gray-600 dark:text-white text-black focus:border-none"
        />
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          required
          className="p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0496ff] dark:placeholder:text-gray-300 placeholder:text-gray-600 border-2 dark:border-gray-200 border-gray-600 dark:text-white text-black focus:border-none"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          className="p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0496ff] dark:placeholder:text-gray-300 placeholder:text-gray-600 border-2 dark:border-gray-200 border-gray-600 dark:text-white text-black focus:border-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="p-3 bg-[#0496ff] text-white font-semibold rounded-lg hover:bg-blue-600 hover:cursor-pointer disabled:opacity-60 transition"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
      {status && (
        <p
          className={`mt-4 text-sm ${
            status.startsWith("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {status}
        </p>
      )}
    </div>
  </div>
</div>

  );
};

export default Contact;

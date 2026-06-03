"use client"

import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const [loading, setLoading] = useState(false)

  const [status, setStatus] = useState("")

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setLoading(true)

    const response = await fetch("/api/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })

    if (response.ok) {
      setStatus("Inquiry sent successfully!")

      setFormData({
        name: "",
        email: "",
        company: "",
        message: "",
      })

      setLoading(false)

    } else {
      setStatus("Something went wrong.")

      setLoading(false)
    }
  }
  return (
    <main className="bg-black text-white min-h-screen">

      {/* Hero Section */}
      <section className="px-6 py-32 text-center border-b border-white/10">

        <p className="text-blue-500 uppercase tracking-[0.3em] mb-4">
          Contact Flowell
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-8">
          Let’s Build Your
          <br />
          Cleaning Brand
        </h1>

        <p className="text-gray-400 max-w-3xl mx-auto text-xl leading-9">
          Contact us for OEM pumice stone solutions,
          wholesale pricing, custom packaging and
          global shipping support.
        </p>

      </section>

      {/* Contact Info */}
      <section className="px-6 py-24">

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          {/* Email */}
          <div className="border border-white/10 rounded-3xl p-10 bg-white/5">

            <div className="text-5xl mb-6">
              📧
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              Email
            </h2>

            <p className="text-gray-400">
              info@flowellclean.com
            </p>

          </div>

          {/* WhatsApp */}
          <div className="border border-white/10 rounded-3xl p-10 bg-white/5">

            <div className="text-5xl mb-6">
              💬
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              WhatsApp
            </h2>

            <p className="text-gray-400">
              +86 138 0000 0000
            </p>

          </div>

          {/* Address */}
          <div className="border border-white/10 rounded-3xl p-10 bg-white/5">

            <div className="text-5xl mb-6">
              🌍
            </div>

            <h2 className="text-2xl font-semibold mb-4">
              Location
            </h2>

            <p className="text-gray-400">
              China OEM Manufacturing Center
            </p>

          </div>

        </div>

      </section>

      {/* Contact Form */}
      <section className="px-6 pb-32">

        <div className="max-w-4xl mx-auto border border-white/10 rounded-3xl p-10 bg-white/5">

          <h2 className="text-4xl font-bold mb-10 text-center">
            Send Us An Inquiry
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6 mb-6">

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="bg-black border border-white/10 rounded-xl px-5 py-4 outline-none"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="bg-black border border-white/10 rounded-xl px-5 py-4 outline-none"
              />

            </div>

            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              placeholder="Company Name"
              className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 outline-none mb-6"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your project..."
              rows={6}
              className="w-full bg-black border border-white/10 rounded-xl px-5 py-4 outline-none mb-8"
            />

            {status && (
              <p className="mb-6 text-center text-green-400">
                {status}
              </p>
            )}

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 transition duration-300 px-10 py-4 rounded-full"
            >
              {loading ? "Sending..." : "Send Inquiry"}
            </button>
          </form>
        </div>

      </section>

    </main>
  )
}
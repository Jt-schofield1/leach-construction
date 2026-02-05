"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

const serviceOptions = [
  "Home Remodeling",
  "Additions",
  "New Home Construction",
  "Kitchen Remodel",
  "Bathroom Remodel",
  "Basement Renovation",
  "Roofing",
  "Siding",
  "Concrete Work",
  "Garage Construction",
  "Commercial Project",
  "Emergency Service",
  "Other",
];

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="w-16 h-16 text-amber mx-auto mb-6" />
        <h3 className="font-heading text-3xl text-white tracking-wider mb-3">
          MESSAGE SENT
        </h3>
        <p className="text-sandstone/70">
          Thank you for your inquiry. We&apos;ll get back to you within 24
          hours.
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full bg-charcoal-mid border border-charcoal-mid focus:border-amber text-sandstone px-4 py-3.5 outline-none transition-all duration-300 font-body text-sm placeholder:text-sandstone/30";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-sandstone/70 uppercase tracking-wider mb-2 font-body"
          >
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className={inputClasses}
            placeholder="John Smith"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-sandstone/70 uppercase tracking-wider mb-2 font-body"
          >
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className={inputClasses}
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-sandstone/70 uppercase tracking-wider mb-2 font-body"
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={inputClasses}
            placeholder="(814) 555-0123"
          />
        </div>
        <div>
          <label
            htmlFor="service"
            className="block text-sm font-semibold text-sandstone/70 uppercase tracking-wider mb-2 font-body"
          >
            Service Needed
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className={`${inputClasses} appearance-none`}
          >
            <option value="">Select a service...</option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-semibold text-sandstone/70 uppercase tracking-wider mb-2 font-body"
        >
          Project Details *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={`${inputClasses} resize-none`}
          placeholder="Tell us about your project — scope, timeline, budget, etc."
        />
      </div>

      <button
        type="submit"
        className="group flex items-center gap-2 bg-amber hover:bg-amber-light text-charcoal font-bold uppercase tracking-wider text-sm px-8 py-4 transition-all duration-300 w-full md:w-auto justify-center hover:shadow-[0_4px_20px_rgba(212,160,23,0.3)]"
      >
        <Send className="w-4 h-4" />
        Send Message
      </button>
    </form>
  );
}

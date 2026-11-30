"use client";

import { useState } from "react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { FormGroup, Input, Textarea, Select } from "@/components/ui/form";

/* ─────────────────────────────────────────────────────────────
   CONTACT / INQUIRY SECTION — Split: info left, form right
   ───────────────────────────────────────────────────────────── */

const contactDetails = [
  {
    label: "Export Office",
    value: "Office 14, Plaza 2, Saddar\nRawalpindi, Punjab 46000\nPakistan",
  },
  {
    label: "Phone",
    value: "+92 51 1234 567",
    href: "tel:+925111234567",
  },
  {
    label: "Email",
    value: "export@highhealthglobal.com",
    href: "mailto:export@highhealthglobal.com",
  },
  {
    label: "Business Hours",
    value: "Mon – Fri: 09:00 – 18:00 PKT\nSat: 09:00 – 14:00 PKT",
  },
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-[clamp(5rem,10vw,9rem)] bg-forest" id="contact">
      <Container>
        <div className="grid grid-cols-12 gap-6 lg:gap-16">

          {/* Left — info panel */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-10">
            <div>
              <p className="font-sans text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-sage mb-5">
                Get in Touch
              </p>
              <h2
                className="font-serif font-normal text-parchment leading-[1.12] tracking-[-0.02em] mb-6"
                style={{ fontSize: "clamp(1.875rem,3vw,2.75rem)" }}
              >
                Start your<br />
                <em className="text-champagne">export partnership.</em>
              </h2>
              <p className="font-sans text-[0.9375rem] text-parchment/60 leading-relaxed">
                Whether you&apos;re a hospital procurement officer, a ministry of health
                or an independent distributor — we respond to every inquiry within
                one business day.
              </p>
            </div>

            {/* Contact details */}
            <div className="flex flex-col gap-6 border-t border-white/10 pt-8">
              {contactDetails.map((d) => (
                <div key={d.label}>
                  <p className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-sage mb-1.5">
                    {d.label}
                  </p>
                  {d.href ? (
                    <a
                      href={d.href}
                      className="font-sans text-[0.9375rem] text-parchment hover:text-champagne transition-colors whitespace-pre-line"
                    >
                      {d.value}
                    </a>
                  ) : (
                    <p className="font-sans text-[0.9375rem] text-parchment/80 whitespace-pre-line">
                      {d.value}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right — inquiry form */}
          <div className="col-span-12 lg:col-span-8">
            <div className="bg-parchment border border-border p-8 md:p-12">
              {submitted ? (
                /* Success state */
                <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
                  <div className="w-14 h-14 border border-champagne flex items-center justify-center">
                    <span className="text-champagne-dark text-2xl">✓</span>
                  </div>
                  <h3 className="font-serif text-[1.75rem] text-charcoal font-normal">
                    Inquiry Received
                  </h3>
                  <p className="font-sans text-[0.9375rem] text-muted max-w-sm leading-relaxed">
                    Thank you for reaching out. Our export team will respond
                    to your inquiry within one business day.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="font-sans text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-forest underline underline-offset-4 mt-2"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                /* Form */
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormGroup label="Full Name" htmlFor="name" required>
                      <Input id="name" placeholder="Dr. Ahmed Al-Rashid" required />
                    </FormGroup>
                    <FormGroup label="Organisation" htmlFor="org" required>
                      <Input id="org" placeholder="Ministry of Health" required />
                    </FormGroup>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormGroup label="Email Address" htmlFor="email" required>
                      <Input id="email" type="email" placeholder="procurement@example.com" required />
                    </FormGroup>
                    <FormGroup label="Phone / WhatsApp" htmlFor="phone">
                      <Input id="phone" type="tel" placeholder="+1 234 567 8900" />
                    </FormGroup>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormGroup label="Country" htmlFor="country" required>
                      <Select id="country" required>
                        <option value="">Select your country…</option>
                        <optgroup label="Middle East">
                          <option>United Arab Emirates</option>
                          <option>Saudi Arabia</option>
                          <option>Qatar</option>
                          <option>Kuwait</option>
                          <option>Bahrain</option>
                          <option>Oman</option>
                          <option>Iraq</option>
                          <option>Jordan</option>
                        </optgroup>
                        <optgroup label="Africa">
                          <option>Nigeria</option>
                          <option>Kenya</option>
                          <option>Ghana</option>
                          <option>Ethiopia</option>
                          <option>South Africa</option>
                          <option>Tanzania</option>
                        </optgroup>
                        <optgroup label="Asia">
                          <option>Bangladesh</option>
                          <option>Sri Lanka</option>
                          <option>Nepal</option>
                          <option>Kazakhstan</option>
                        </optgroup>
                        <optgroup label="Europe & Americas">
                          <option>Germany</option>
                          <option>Poland</option>
                          <option>United States</option>
                          <option>Canada</option>
                          <option>Brazil</option>
                        </optgroup>
                        <option value="other">Other</option>
                      </Select>
                    </FormGroup>
                    <FormGroup label="Product Category" htmlFor="category">
                      <Select id="category">
                        <option value="">Select category…</option>
                        <option>Surgical Instruments</option>
                        <option>Diagnostic Equipment</option>
                        <option>Hospital Furniture</option>
                        <option>Sterilization Systems</option>
                        <option>Orthopaedic Implants</option>
                        <option>Medical Consumables</option>
                        <option>Multiple / General Inquiry</option>
                      </Select>
                    </FormGroup>
                  </div>

                  <FormGroup
                    label="Inquiry Details"
                    htmlFor="message"
                    required
                    hint="Include product names, quantities, delivery timeline and any certification requirements."
                  >
                    <Textarea
                      id="message"
                      rows={5}
                      placeholder="Please describe the medical equipment you require, estimated quantities, and your target delivery timeline…"
                      required
                    />
                  </FormGroup>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pt-2 border-t border-border">
                    <p className="font-sans text-[0.6875rem] text-muted">
                      By submitting you agree to our Privacy Policy. We respond within 1 business day.
                    </p>
                    <Button type="submit" variant="primary" size="lg" className="sm:flex-shrink-0">
                      Send Inquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

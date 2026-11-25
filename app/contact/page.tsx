"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <main className="w-full bg-[#071d18]">
      <section className="px-6 md:px-12 pt-16 md:pt-24 pb-14 md:pb-20 border-b border-[#b6a45d]/15">
        <p className="text-[9px] tracking-[0.3em] text-[#b6a45d] mb-6">CONTACT</p>

        <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] text-[#f1eee5]">
          Every journey starts<br />with a conversation.</h1>

        <p className="text-xs text-[#9aa39c] mt-6 max-w-md">
          Whether you&apos;re ready to buy or simply curious, we&apos;d love to hear from you.</p>

      </section>

      <section className="px-6 md:px-12 py-14 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

        <div className="bg-[#061d18] border border-[#b6a45d]/15 p-8 md:p-12 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-[#f1eee5] leading-[1.1]">
              Good conversations.<br />Great possibilities.</h2>

            <p className="text-[11px] leading-5 text-[#9aa39c] mt-6 max-w-xs">
              Tell us a little about yourself and the car you have in mind.We&apos;ll take it from there.</p></div>

          <div className="mt-12 space-y-6">
            <div>
              <p className="text-[8px] tracking-[0.25em] text-[#b6a45d] mb-2">CALL US</p>
              <p className="text-sm text-[#d0d0c8]">+44 (0)20 7946 0000</p>
            </div>

            <div>
              <p className="text-[8px] tracking-[0.25em] text-[#b6a45d] mb-2">EMAIL US</p>
              <p className="text-sm text-[#d0d0c8]">hello@aurelautomotive.com</p>
            </div>

            <div>
              <p className="text-[8px] tracking-[0.25em] text-[#b6a45d] mb-2">VISIT US</p>
              <p className="text-sm text-[#d0d0c8] leading-6">12 Mount Street, Mayfair<br />London, W1K 2RD</p>
            </div>

            <div>
              <p className="text-[8px] tracking-[0.25em] text-[#b6a45d] mb-2">OPENING HOURS</p>
              <p className="text-sm text-[#d0d0c8] leading-6">Monday – Saturday: 10:00 – 18:00<br />Sunday: By appointment</p>
            </div>

          </div>
        </div>

     
        <div className="bg-[#f4f1e8] text-[#173b32] p-8 md:p-12">

          <h2 className="font-serif text-3xl md:text-4xl">How can we help?</h2>

          <p className="text-[11px] text-[#85877e] mt-3">
            We usually respond within one working day.</p>
          {sent ? (
            <div className="mt-12 border border-[#dcd8ca] p-8 text-center">
              <p className="font-serif text-2xl">Thank you.</p>
              <p className="text-[11px] text-[#85877e] mt-3">
                Your enquiry has been received. We&apos;ll be in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[8px] tracking-[0.2em] text-[#929487] mb-2">
                    FIRST NAME</label>
                   <input
                    type="text"
                    required
                    className="w-full bg-white border border-[#dcd8ca] px-4 py-3 text-xs outline-none focus:border-[#b69a56] transition"/>
                </div>

                <div>
                  <label className="block text-[8px] tracking-[0.2em] text-[#929487] mb-2">LAST NAME</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white border border-[#dcd8ca] px-4 py-3 text-xs outline-none focus:border-[#b69a56] transition"/>
                </div>
              </div>

              <div>
                <label className="block text-[8px] tracking-[0.2em] text-[#929487] mb-2">EMAIL ADDRESS</label>
                <input
                  type="email"
                  required
                  className="w-full bg-white border border-[#dcd8ca] px-4 py-3 text-xs outline-none focus:border-[#b69a56] transition"/>
              </div>

              <div>
                <label className="block text-[8px] tracking-[0.2em] text-[#929487] mb-2">PHONE NUMBER</label>
                <input
                  type="tel"
                  className="w-full bg-white border border-[#dcd8ca] px-4 py-3 text-xs outline-none focus:border-[#b69a56] transition"
                />
              </div>

              <div>
                <label className="block text-[8px] tracking-[0.2em] text-[#929487] mb-2">I&apos;M INTERESTED IN</label>
                <select
                  className="w-full bg-white border border-[#dcd8ca] px-4 py-3 text-xs outline-none focus:border-[#b69a56] transition"defaultValue="">
                  <option value="" disabled>Select a car</option>
                  <option>Aston Martin Vantage</option>
                  <option>Porsche 911 Carrera</option>
                  <option>Mercedes-Benz S-Class</option>
                  <option>Something else</option>
                </select>
              </div>

              <div>
                <label className="block text-[8px] tracking-[0.2em] text-[#929487] mb-2">MESSAGE</label>
                <textarea rows={4}
                  className="w-full bg-white border border-[#dcd8ca] px-4 py-3 text-xs outline-none focus:border-[#b69a56] transition resize-none"/>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-4 bg-[#c5a65d] hover:bg-[#d5b96f] text-[#10201a] px-8 py-4 text-[10px] tracking-[0.15em] transition duration-300"
              >
                Send enquiry <span>→</span></button>

              <p className="text-[8px] text-[#929487]">
                By submitting, you agree to our privacy policy.
              </p>

            </form>
          )}

        </div>
      </section>

      <section className="px-6 md:px-12 pb-14 md:pb-20 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">

        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <Image
            src="/app/cars1.png"
            alt="Aurel showroom"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="text-[9px] tracking-[0.3em] text-[#b6a45d] mb-6">
            THE SHOWROOM
          </p>

          <h2 className="font-serif text-3xl md:text-4xl text-[#f1eee5] leading-[1.1]">
            Worth the visit.
          </h2>

          <p className="text-[11px] leading-6 text-[#9aa39c] mt-6 max-w-sm">
            Our Mayfair showroom is a quiet space to take your time.
            Every viewing is private, every conversation unhurried.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <p className="text-[8px] tracking-[0.25em] text-[#b6a45d] mb-2">ADDRESS</p>
              <p className="text-sm text-[#d0d0c8] leading-6">
                12 Mount Street, Mayfair
                <br />
                London, W1K 2RD
              </p>
            </div>
            <div>
              <p className="text-[8px] tracking-[0.25em] text-[#b6a45d] mb-2">BY APPOINTMENT</p>
              <p className="text-sm text-[#d0d0c8]">
                Private viewings, seven days a week.
              </p>
            </div>
          </div>
        </div>

      </section>

      <section className="bg-[#f4f1e8] text-[#173b32] px-6 md:px-12 py-14 md:py-20">

        <p className="text-[9px] tracking-[0.3em] text-[#8c927f] mb-5">
          GOOD TO KNOW</p>

        <h2 className="font-serif text-3xl md:text-4xl mb-10">
          Before you get in touch.</h2>

        <div className="max-w-3xl space-y-0 divide-y divide-[#dcd8ca] border-t border-b border-[#dcd8ca]">

          <details className="group py-6">
            <summary className="flex justify-between items-center cursor-pointer list-none font-serif text-lg">
              Can I arrange a test drive?
              <span className="text-[#b69a56] group-open:rotate-45 transition duration-300 text-xl leading-none">+</span>
            </summary>
            <p className="text-[11px] leading-5 text-[#85877e] mt-4 max-w-xl">
              Absolutely. Every test drive is private and unhurried. Just let us know
              which car you&apos;d like to experience and a day that suits you.
            </p>
          </details>

          <details className="group py-6">
            <summary className="flex justify-between items-center cursor-pointer list-none font-serif text-lg">
              Can you help me find a specific car?
              <span className="text-[#b69a56] group-open:rotate-45 transition duration-300 text-xl leading-none">+</span>
            </summary>
            <p className="text-[11px] leading-5 text-[#85877e] mt-4 max-w-xl">
              Yes — sourcing is at the heart of what we do. Tell us the make, model,
              specification and budget, and we&apos;ll search on your behalf.
            </p>
          </details>

          <details className="group py-6">
            <summary className="flex justify-between items-center cursor-pointer list-none font-serif text-lg">
              Do you accept part-exchange?
              <span className="text-[#b69a56] group-open:rotate-45 transition duration-300 text-xl leading-none">+</span>
            </summary>
            <p className="text-[11px] leading-5 text-[#85877e] mt-4 max-w-xl">
              We do. Your current car can be valued as part of the conversation,
              making your next one all the simpler.
            </p>
          </details>

        </div>
      </section>

      <footer className="bg-[#061d18] px-6 md:px-12 pt-16 pb-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-[#b6a45d]/15">

          <div>
            <p className="font-serif text-2xl text-[#f1eee5]">AUREL</p>
            <p className="text-[10px] text-[#9aa39c] mt-3">
              Exceptional cars. A personal journey.</p>
          </div>

          <div>
            <p className="text-[8px] tracking-[0.25em] text-[#b6a45d] mb-5">EXPLORE</p>
            <ul className="space-y-3 text-[11px] text-[#d0d0c8]">
              <li><Link href="/" className="hover:text-[#b6a45d] transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#b6a45d] transition">About</Link></li>
              <li><Link href="/collection" className="hover:text-[#b6a45d] transition">Collection</Link></li>
              <li><Link href="/contact" className="hover:text-[#b6a45d] transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[8px] tracking-[0.25em] text-[#b6a45d] mb-5">GET IN TOUCH</p>
            <p className="text-[11px] text-[#d0d0c8] leading-6">hello@aurelautomotive.com<br />+44 (0)20 7946 0000</p>
            <p className="text-[9px] text-[#9aa39c] mt-3">
              By appointment only.
            </p>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between gap-3 pt-6">
          <p className="text-[8px] tracking-[0.15em] text-[#9aa39c]">
            © 2024 AUREL AUTOMOTIVE COMPANY. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-6 text-[8px] tracking-[0.15em] text-[#9aa39c]">
            <Link href="/privacy" className="hover:text-[#b6a45d] transition">PRIVACY</Link>
            <a href="#" className="hover:text-[#b6a45d] transition">INSTAGRAM</a>
          </div>
        </div>

      </footer>

    </main>
  );
}
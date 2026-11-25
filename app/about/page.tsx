export default function AboutPage() {
  return (
    <main className="bg-white">
      <section className="bg-[#0d2b1d] text-white px-8 md:px-16 py-16 md:py-24">
        <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-8">
          About Aurel
        </p>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-light leading-tight">A shared passion.<br />A higher standard.</h1>
          </div>
          <div className="md:mt-4">
            <p className="text-xl md:text-2xl italic text-[#c9a84c] font-light">For the love<br />of the drive.</p>
          </div>
        </div>
        <div className="border-t border-gray-600 mt-12 pt-8 max-w-2xl">
          <p className="text-sm text-gray-300 leading-relaxed">
            Aurel is built on a simple belief: the right car is more than a purchase.
            It is a reflection of who you are, and where you want to go.</p>
        </div>
      </section>
      <section className="px-8 md:px-16 py-16 md:py-24">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          <div className="md:w-1/2">
            <div className="relative overflow-hidden bg-gray-100 aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80"
                alt="Luxury cars in showroom"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs tracking-[0.15em] uppercase text-gray-500 mt-4">
              A space to slow down. A car to fall in love with.
            </p>
          </div>
          <div className="md:w-1/2 flex flex-col justify-center">
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-4">
              Our Story   </p>
            <h2 className="text-3xl md:text-5xl font-light leading-tight mb-8">
              Enthusiasts first.<br />
              Always.</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              There is a particular feeling that only a truly special car can give you.
              The first glance. The sound of the engine. The road opening up ahead.</p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Aurel exists to bring that feeling closer. We bring together distinctive cars
              and thoughtful, one-to-one service — making the search every bit as
              rewarding as the drive.</p>
            <p className="text-sm text-gray-500 italic">No rush. No hard sell. Just a shared appreciation<br />for something exceptional.</p>
          </div>
        </div>
      </section>

      <section className="px-8 md:px-16 py-16 md:py-24 border-t border-gray-200">
        <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-4">What we stand for</p>
        <h2 className="text-3xl md:text-5xl font-light mb-16">Character, in every detail.  </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="border-t border-gray-300 pt-6">
            <p className="text-xs text-gray-400 mb-4">01</p>
            <h3 className="text-xl font-light mb-4">Cars with character</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              We look beyond a badge. Design, provenance and the way a car makes you
              feel all have a place in our collection.</p>
          </div>
          <div className="border-t border-gray-300 pt-6">
            <p className="text-xs text-gray-400 mb-4">02</p>
            <h3 className="text-xl font-light mb-4">Clarity at every turn</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Open conversations. Thoughtful guidance. The information you need to
              choose with confidence, at your own pace.  </p>
          </div>
          <div className="border-t border-gray-300 pt-6">
            <p className="text-xs text-gray-400 mb-4">03</p>
            <h3 className="text-xl font-light mb-4">People before transactions</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              We take the time to understand what matters to you. Because a lasting
              relationship is worth more than a single handover.</p>
          </div>
        </div>
      </section>

     
      <section className="bg-[#0d2b1d] text-white px-8 md:px-16 py-16 md:py-24">
        <p className="text-xs tracking-[0.2em] uppercase text-[#c9a84c] mb-6">The Aurel Experience</p>
        <h2 className="text-3xl md:text-5xl font-light mb-16">Every detail. Considered.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="border-t border-gray-600 pt-6">
            <p className="text-xs text-[#c9a84c] mb-4">01</p>
            <h3 className="text-xl font-light mb-4">Discover</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Tell us what moves you. We'll help you find the car that
              feels unmistakably yours.</p>
          </div>
          <div className="border-t border-gray-600 pt-6">
            <p className="text-xs text-[#c9a84c] mb-4">02</p>
            <h3 className="text-xl font-light mb-4">Experience</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Take your time. Enjoy a private viewing and a drive,
              without the pressure.</p>
          </div>
          <div className="border-t border-gray-600 pt-6">
            <p className="text-xs text-[#c9a84c] mb-4">03</p>
            <h3 className="text-xl font-light mb-4">Make it yours</h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              From the first conversation to the final handover, we take
              care of the details.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f0e8] px-8 md:px-16 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12">
          <div className="md:w-1/2">
            <p className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-6">Your next chapter</p>
            <h2 className="text-4xl md:text-6xl font-light leading-tight text-[#0d2b1d]">Let's find something<br />exceptional.</h2>
          </div>
          <div className="md:w-1/2 flex flex-col justify-center md:items-end">
            <p className="text-gray-600 mb-8">A conversation is the perfect place to start.</p>
            <a href="/contact"
              className="inline-flex items-center gap-2 bg-[#c9a84c] text-[#0d2b1d] px-8 py-4 text-sm tracking-wide hover:bg-[#b8973f] transition-colors">Get in touch<span>→</span></a>
            <p className="text-xs text-gray-400 mt-4">Private viewings. Personal attention. Always.</p>
          </div>
        </div>
      </section>

      <footer className="bg-[#0a1f15] text-white px-8 md:px-16 py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 mb-16">
          <div>
            <h3 className="text-3xl tracking-[0.3em] font-light mb-2">AUREL</h3>
            <p className="text-sm text-gray-400">
              Exceptional cars. A personal journey.</p>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gray-500 mb-4">Browse</p>
            <div className="flex gap-6 text-sm text-gray-300">
              <a href="/" className="hover:text-white transition-colors">Home</a>
              <a href="/about" className="hover:text-white transition-colors">About</a>
              <a href="/contact" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-gray-500 mb-4">Let's talk</p>
            <a href="mailto:hello@aurel.example"
              className="text-sm text-gray-300 hover:text-white transition-colors">hello@aurel.example</a>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs text-gray-500">
            © 2026 Aurel Motor Company. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="/privacy" className="hover:text-gray-300 transition-colors">
              Privacy policy
            </a>
            <a href="/instagram" className="hover:text-gray-300 transition-colors">
              Instagram →
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
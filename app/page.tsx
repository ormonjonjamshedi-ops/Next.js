"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const initialCars = [
  {
    id: 1,
    category: "PERFORMANCE",
    name: "Aston Martin Vantage",
    details: "2023 · 8,400 miles · 4.0L V8",
    price: "£112,950",
    image: "/app/car1.png",
  },
  {
    id: 2,
    category: "ICONIC DESIGN",
    name: "Porsche 911 Carrera",
    details: "2024 · 4,200 miles · 3.0L Twin-Turbo",
    price: "£98,500",
    image: "/app/tesla.png",
  },
  {
    id: 3,
    category: "REFINED LUXURY",
    name: "Mercedes-Benz S-Class",
    details: "2023 · 12,600 miles · 3.0L Hybrid",
    price: "£79,950",
    image: "/app/mercedes.png",
  },
];

export default function Home() {

  const [cars, setCars] = useState(initialCars);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    details: "",
    price: "",
    image: "/app/car1.png",
  });

  
  const filteredCars = cars.filter((car) =>
    car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    car.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  
  const handleAddClick = () => {
    setEditingCar(null);
    setFormData({ category: "", name: "", details: "", price: "", image: "/app/car1.png" });
    setIsModalOpen(true);
  }

  const handleEditClick = (car) => {
    setEditingCar(car);
    setFormData({ ...car });
    setIsModalOpen(true);
  };


  const handleSave = () => {
    if (editingCar) {
      
      setCars(cars.map((car) => (car.id === editingCar.id ? { ...formData, id: car.id } : car)));
    } else {
    
      const newCar = { ...formData, id: Date.now() };
      setCars([...cars, newCar]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    if (confirm("Оё шумо мутмаин ҳастед, ки ин мошинро нест мекунед?")) {
      setCars(cars.filter((car) => car.id !== id));
    }
  };

  
  const handleBuy = (carName) => {
    alert(`You buy car: ${carName}!`);
  };

  return (
    <main className="w-full bg-[#071d18]">

      <section className="relative min-h-[520px] md:min-h-[620px] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/app/car1.png" alt="Luxury sports car" fill priority sizes="100vw" className="object-cover object-center" />
        </div>
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#061d18] via-[#061d18]/75 to-transparent" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/70 via-transparent to-black/10" />
        <div className="relative z-10 flex min-h-[520px] md:min-h-[620px] flex-col justify-between px-6 md:px-12 py-12">
          <div className="max-w-xl mt-2 md:mt-6">
            <p className="text-[9px] tracking-[0.3em] text-[#b6a45d] mb-6">THE ART OF THE EXCEPTIONAL</p>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] text-[#f1eee5]">Not just driven.<br />Deeply felt.</h1>
            <p className="text-xs leading-6 text-[#d0d0c8] mt-6">
              Extraordinary cars for those who see the journey differently.<br />Discover a collection defined by character, not convention.
            </p>
            <Link href="/collection" className="inline-flex items-center gap-4 mt-7 bg-[#c5a65d] hover:bg-[#d5b96f] text-[#10201a] px-5 py-3 text-[10px] transition duration-300">
              Explore the collection<span>→</span>
            </Link>
            <p className="text-[9px] text-white/50 mt-4">A more personal way to find your next car.</p>
          </div>
          <div className="w-full">
            <div className="border-t border-[#b6a45d]/40 pt-4 flex justify-between items-center">
              <p className="text-[8px] tracking-[0.2em] text-[#d0d0c8]">CURATED WITH PURPOSE. DRIVEN BY PASSION.</p>
              <p className="text-[8px] tracking-wider text-[#b6a45d]">01 / THE GRAND TOUR</p>
            </div>
          </div>
        </div>
      </section>


      <section className="min-h-[65px] bg-[#061d18] px-6 md:px-12 flex flex-wrap items-center justify-between gap-5 py-5">
        <p className="text-[8px] tracking-[0.2em] text-[#b6a45d]">EXCEPTIONAL BY ASSOCIATION</p>
        <span className="font-serif text-sm text-[#bdbbb1]">ASTON MARTIN</span>
        <span className="font-serif text-sm text-[#bdbbb1]">PORSCHE</span>
        <span className="font-serif text-sm text-[#bdbbb1]">MERCEDES-BENZ</span>
        <span className="font-serif text-sm text-[#bdbbb1]">BENTLEY</span>
      </section>

      <section className="bg-[#f4f1e8] text-[#173b32] px-6 md:px-12 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <p className="text-[9px] tracking-[0.3em] text-[#8c927f] mb-3">THE COLLECTION</p>
            <h2 className="font-serif text-4xl md:text-5xl">Extraordinary, by selection.</h2>
            <p className="text-xs text-[#85877e] mt-3">A considered collection. An uncompromising standard.</p>
          </div>
          <div className="flex flex-col md:flex-row gap-4 items-end">
          
            <input
              type="text"
              placeholder="Search car ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border border-[#dcd8ca] bg-white px-4 py-2 text-[10px] w-full md:w-64 focus:outline-none focus:border-[#b69a56]"
            />
         
            <button
              onClick={handleAddClick}
              className="bg-[#173b32] text-[#f4f1e8] px-4 py-2 text-[10px] hover:bg-[#0d2b1d] transition"
            >
              Add
            </button>
          </div>
        </div>

       
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-5 mt-8">
          {filteredCars.length === 0 ? (
            <p className="col-span-3 text-center text-[#85877e] py-10">Ягон мошин ёфт нашуд.</p>
          ) : (
            filteredCars.map((car) => (
              <div key={car.id} className="flex flex-col group">
                <div className="relative w-full aspect-[1.55/1] overflow-hidden bg-[#e9e5da]">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                
                  <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition">
                    <button
                      onClick={() => handleEditClick(car)}
                      className="bg-white/90 text-[#173b32] px-2 py-1 text-[9px] font-bold hover:bg-[#b69a56]"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(car.id)}
                      className="bg-red-500/90 text-white px-2 py-1 text-[9px] font-bold hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <p className="text-[8px] tracking-[0.2em] text-[#929487] mt-4">{car.category}</p>
                <h3 className="font-serif text-xl mt-2">{car.name}</h3>
                <p className="text-[9px] text-[#85877e] mt-2">{car.details}</p>
                
                <div className="border-t border-[#dcd8ca] mt-4 pt-4 flex justify-between items-center">
                  <span className="text-sm font-medium">{car.price}</span>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleBuy(car.name)}
                      className="text-[9px] text-[#173b32] font-bold hover:text-[#b69a56] border border-[#173b32] px-2 py-1 hover:border-[#b69a56] transition"
                    >
                      Buy
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <p className="text-[9px] text-[#929487] mt-8">A glimpse of what’s possible. Availability confirmed with your personal advisor.</p>
      </section>

      <section className="bg-[#061d18] px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="relative w-full aspect-[4/3] overflow-hidden">
            <Image src="/app/tesla.png" alt="Aurel — evening drive" fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div>
            <p className="text-[9px] tracking-[0.3em] text-[#b6a45d] mb-6">THE AUREL PHILOSOPHY</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.1] text-[#f1eee5]">Some cars move you.<br />Others stay with you.</h2>
            <p className="text-xs leading-6 text-[#d0d0c8] mt-6 max-w-md">
              We believe finding your next car should feel as remarkable as driving it.
              That&apos;s why every car we select has a story, and every conversation starts with yours.
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-4">
                <span className="w-6 h-px bg-[#b6a45d]" /><span className="font-serif text-lg text-[#f1eee5]">Considered selection</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="w-6 h-px bg-[#b6a45d]" /><span className="font-serif text-lg text-[#f1eee5]">A genuinely personal service</span>
              </li>
            </ul>
            <Link href="/about" className="inline-flex items-center gap-3 mt-8 text-[10px] tracking-[0.15em] text-[#b6a45d] hover:text-[#d5b96f] transition">
              Get to know Aurel <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#071d18] border-t border-[#b6a45d]/15 px-6 md:px-12 py-16 md:py-20">
        <p className="text-[9px] tracking-[0.3em] text-[#b6a45d] mb-6">THE AUREL EXPERIENCE</p>
        <h2 className="font-serif text-3xl md:text-4xl text-[#f1eee5]">Every detail. Considered.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
          <div>
            <p className="text-[9px] tracking-[0.25em] text-[#b6a45d] mb-4">01</p>
            <h3 className="font-serif text-lg text-[#f1eee5] mb-3">Discover</h3>
            <p className="text-[11px] leading-5 text-[#9aa39c] max-w-xs">Tell us how you drive. We&apos;ll help you find the car that feels unmistakably yours.</p>
          </div>
          <div>
            <p className="text-[9px] tracking-[0.25em] text-[#b6a45d] mb-4">02</p>
            <h3 className="font-serif text-lg text-[#f1eee5] mb-3">Experience</h3>
            <p className="text-[11px] leading-5 text-[#9aa39c] max-w-xs">Take your time. Enjoy private viewings and a drive without any pressure.</p>
          </div>
          <div>
            <p className="text-[9px] tracking-[0.25em] text-[#b6a45d] mb-4">03</p>
            <h3 className="font-serif text-lg text-[#f1eee5] mb-3">Make it yours</h3>
            <p className="text-[11px] leading-5 text-[#9aa39c] max-w-xs">From first conversation to aftercare, we take care of the details.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1e8] text-[#173b32] px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[9px] tracking-[0.3em] text-[#8c927f] mb-5">YOUR NEXT CHAPTER</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-[1.05]">Let&apos;s find something<br />exceptional.</h2>
          </div>
          <div className="md:pl-10">
            <p className="text-xs text-[#85877e] mb-8">A conversation is the perfect place to start.</p>
            <Link href="/contact" className="inline-flex items-center gap-4 bg-[#c5a65d] hover:bg-[#d5b96f] text-[#10201a] px-8 py-4 text-[10px] tracking-[0.15em] transition duration-300">
              Get in touch <span>→</span>
            </Link>
            <p className="text-[9px] text-[#929487] mt-5">Private viewings. Personal conversations. Always.</p>
          </div>
        </div>
      </section>

      <footer className="bg-[#061d18] px-6 md:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-[#b6a45d]/15">
          <div>
            <p className="font-serif text-2xl text-[#f1eee5]">AUREL</p>
            <p className="text-[10px] text-[#9aa39c] mt-3">Exceptional cars. A personal journey.</p>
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
            <p className="text-[9px] text-[#9aa39c] mt-3">By appointment only.</p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between gap-3 pt-6">
          <p className="text-[8px] tracking-[0.15em] text-[#9aa39c]">© 2024 AUREL AUTOMOTIVE COMPANY. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6 text-[8px] tracking-[0.15em] text-[#9aa39c]">
            <Link href="/privacy" className="hover:text-[#b6a45d] transition">PRIVACY</Link>
            <a href="#" className="hover:text-[#b6a45d] transition">INSTAGRAM</a>
          </div>
        </div>
      </footer>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-[#f4f1e8] w-full max-w-md p-6 rounded-sm shadow-2xl">
            <h3 className="font-serif text-2xl text-[#173b32] mb-6">
              {editingCar ? "Таҳрири мошин" : "Иловаи мошини нав"}
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-[9px] tracking-[0.2em] text-[#8c927f] block mb-1">CATEGORY</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full border border-[#dcd8ca] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#b69a56]"
                  placeholder="масалан: PERFORMANCE"
                />
              </div>
              <div>
                <label className="text-[9px] tracking-[0.2em] text-[#8c927f] block mb-1">NAME</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-[#dcd8ca] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#b69a56]"
                  placeholder="масалан: Porsche 911"
                />
              </div>
              <div>
                <label className="text-[9px] tracking-[0.2em] text-[#8c927f] block mb-1">DETAILS</label>
                <input
                  type="text"
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  className="w-full border border-[#dcd8ca] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#b69a56]"
                  placeholder="2024 · 4,200 miles · 3.0L"
                />
              </div>
              <div>
                <label className="text-[9px] tracking-[0.2em] text-[#8c927f] block mb-1">PRICE</label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full border border-[#dcd8ca] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#b69a56]"
                  placeholder="£98,500"
                />
              </div>
              <div>
                <label className="text-[9px] tracking-[0.2em] text-[#8c927f] block mb-1">IMAGE PATH</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full border border-[#dcd8ca] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#b69a56]"
                  placeholder="/app/car1.png"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={handleSave}
                className="flex-1 bg-[#173b32] text-[#f4f1e8] py-3 text-[10px] tracking-[0.15em] hover:bg-[#0d2b1d] transition"
              >
                САБТ КАРДАН
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 border border-[#173b32] text-[#173b32] py-3 text-[10px] tracking-[0.15em] hover:bg-[#173b32] hover:text-[#f4f1e8] transition"
              >
                БЕКОР КАРДАН
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
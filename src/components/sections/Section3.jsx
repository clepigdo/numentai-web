"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SocialIcon } from "../ui";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    name: "Dimsum Mentai isi 16",
    img: "/images/mentai3.jpeg",
    tag: "Best Seller",
  },
  { name: "Dimsum Mentai isi 6", img: "/images/mentai1.jpeg", tag: "Favorit" },
  { name: "Dimsum Mentai isi 4", img: "/images/dimsum4.jpg", tag: "Hemat" },
  {
    name: "Dimsum Mentai Keju isi 16",
    img: "/images/mentai2.jpeg",
    tag: "New",
  },
  {
    name: "Dimsum Mentai Nori + Keju isi 6",
    img: "/images/dimsumnori.jpeg",
    tag: "Combo",
  },
];

export default function Section3() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      // 1. ANIMASI HEADER (Judul)
      gsap.from(".product-header", {
        scrollTrigger: {
          trigger: ".product-header",
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
      });

      // 2. ANIMASI GRID PRODUK (Stagger)
      // Menggunakan batch agar animasi lebih responsif saat scroll cepat
      ScrollTrigger.batch(".product-card", {
        onEnter: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, overwrite: true }),
        onLeave: (batch) =>
          gsap.set(batch, { opacity: 0, y: -50, overwrite: true }),
        onEnterBack: (batch) =>
          gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, overwrite: true }),
        onLeaveBack: (batch) =>
          gsap.set(batch, { opacity: 0, y: 50, overwrite: true }),
        start: "top 90%",
        end: "bottom 10%",
      });

      // 3. ANIMASI REVIEW
      gsap.from(".review-card", {
        scrollTrigger: {
          trigger: ".review-container",
          start: "top 85%",
          toggleActions: "play reverse play reverse",
        },
        scale: 0.5,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "back.out(1.7)",
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="product"
      className="py-24 px-4 bg-white rounded-t-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.05)] relative z-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* ===== HEADER PRODUK ===== */}
        <div className="product-header mb-16 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Produk Unggulan
          </h2>
          <p className="mx-auto max-w-xl text-gray-500">
            Dari mentah hingga siap saji, nikmati kerenyahan asli Nusantara.
          </p>
        </div>

        {/* ===== GRID PRODUK ===== */}
        <div className="product-grid grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5 mb-32 px-4">
          {products.map((product, index) => (
            <div
              key={index}
              // UBAH: Card dengan shadow pink lembut, border tipis, dan efek hover naik
              className="product-card group relative flex flex-col overflow-hidden rounded-[2rem] bg-white border border-pink-100 shadow-[0_8px_30px_rgba(255,192,203,0.3)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255,105,180,0.25)]"
            >
              {/* 1. IMAGE CONTAINER (Full Width / Edge-to-Edge) */}
              {/* Menghilangkan padding agar gambar terlihat penuh dan lezat */}
              <div className="relative aspect-square w-full overflow-hidden bg-rose-50">
                <Image
                  src={product.img}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay Gradient Halus di bawah gambar agar teks tidak terlalu 'nabrak' jika ada */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Tag Floating dengan efek Glass (Kaca) */}
                <span className="absolute top-3 left-3 rounded-full bg-white/80 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-rose-500 backdrop-blur-md shadow-sm">
                  {product.tag}
                </span>
              </div>

              {/* 2. INFO SECTION */}
              <div className="flex flex-1 flex-col p-5">
                {/* Nama Produk */}
                <h3 className="mb-4 text-base font-black text-gray-800 line-clamp-2 leading-snug group-hover:text-rose-500 transition-colors">
                  {product.name}
                </h3>

                {/* Tombol Action */}
                <a
                  href={`https://wa.me/6281226391579?text=Halo%20Numentai,%20saya%20mau%20pesan:%20${encodeURIComponent(
                    product.name
                  )}`}
                  target="_blank"
                  // UBAH: Tombol Soft Pink -> Solid Pink saat Hover
                  className="mt-auto relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-pink-50 py-3 text-sm font-bold text-rose-500 transition-all duration-300 hover:bg-rose-500 hover:text-white hover:shadow-lg hover:shadow-pink-200"
                >
                  <span className="relative z-10">Pesan</span>
                  {/* Icon WA */}
                  <svg
                    className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:rotate-12"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* ===== REVIEW & SOCIAL ===== */}
        <div className="flex flex-col items-center border-t border-pink-100 pt-20 pb-10 bg-white relative overflow-hidden">
          {/* Dekorasi Background (Opsional - agar lebih manis) */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-20 bg-gradient-to-b from-pink-50 to-transparent opacity-60 -z-10"></div>

          {/* Heading dengan aksen Pink */}
          <h2 className="text-4xl font-black mb-12 text-gray-900 text-center leading-tight">
            Kata Mereka Tentang <br />
            <span className="text-pink-500 relative">
              Numentai
              {/* Garis bawah wavy kecil */}
              <svg
                className="absolute -bottom-2 left-0 w-full h-2 text-pink-300 opacity-60"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 5 Q 25 0, 50 5 T 100 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>
            </span>
          </h2>

          {/* ===== REVIEW & SOCIAL ===== */}

          {/* Container Review */}
          <div className="w-full max-w-6xl px-4 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  text: "Saus mentainya beneran lumer! Ayamnya padet banget, bukan kebanyakan tepung. Fix langganan!",
                  name: "Gigin",
                  role: "Mahasiswa UDINUS",
                },
                {
                  text: "Anak-anak suka banget, creamy tapi nggak bikin eneg. Solusi praktis kalau lagi malas masak snack.",
                  name: "Ibu NandaWati",
                  role: "Ibu Rumah Tangga",
                },
                {
                  text: "Jujur ini dimsum mentai paling worth it. Rasanya premium, sausnya smoky-nya dapet banget.",
                  name: "Igdo",
                  role: "Foodie Semarang",
                },
              ].map((review, i) => (
                <div
                  key={i}
                  // FIX: Menghapus z-index aneh, memastikan background putih bersih & shadow pink
                  className="flex flex-col items-center text-center p-8 bg-white rounded-[2rem] border-2 border-pink-50 shadow-[0_10px_40px_-10px_rgba(255,192,203,0.4)] transition-transform duration-300 hover:-translate-y-2 hover:border-pink-200 hover:shadow-[0_20px_40px_-10px_rgba(255,105,180,0.3)]"
                >
                  <div className="text-yellow-400 text-2xl mb-4 drop-shadow-sm">
                    ★★★★★
                  </div>

                  <p className="italic text-gray-600 mb-6 text-base leading-relaxed">
                    "{review.text}"
                  </p>

                  <div className="mt-auto">
                    <div className="font-black text-gray-900 text-lg">
                      {review.name}
                    </div>
                    <div className="text-xs font-bold text-rose-500 uppercase tracking-widest mt-1">
                      {review.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Icons - Menggunakan Layout Sederhana agar tidak hilang */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-gray-400 font-medium text-sm tracking-wide uppercase">
              Temukan kami di sosial media
            </p>
            <div className="flex gap-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/numentai.id/?hl=id"
                target="_blank"
                className="flex items-center justify-center w-14 h-14 bg-pink-50 rounded-full text-rose-500 transition-all hover:bg-rose-500 hover:text-white hover:scale-110 hover:shadow-lg hover:shadow-pink-200"
              >
                {/* Fallback jika image svg tidak ada, akan muncul kotak pink */}
                <img
                  src="/images/instagram.svg"
                  alt="IG"
                  className="w-6 h-6 brightness-0 opacity-80 hover:invert"
                />
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@numentai.id?_r=1&_t=ZS-92bNr0bAeZu"
                target="_blank"
                className="flex items-center justify-center w-14 h-14 bg-pink-50 rounded-full text-rose-500 transition-all hover:bg-black hover:text-white hover:scale-110 hover:shadow-lg hover:shadow-gray-300"
              >
                <img
                  src="/images/tiktok.svg"
                  alt="TT"
                  className="w-6 h-6 brightness-0 opacity-80 hover:invert"
                />
              </a>
            </div>
            <p className="text-pink-400 font-bold">@numentai.id</p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import GalleryModal from "@/components/GalleryModal";

export default function RT63Page() {
  const [selected, setSelected] = useState(null);

  const items = [
    {
      title: "KB 'Aisyiyah PELITA HATI",
      desc: "KB 'Aisyiyah Pelita Hati yang berlokasi di kawasan ramah anak RT 83, Brontokusuman, Yogyakarta, hadir sebagai tempat belajar dan bermain yang aman, nyaman, serta kental dengan nilai-nilai Islami untuk anak usia dini. Didukung oleh lingkungan yang kondusif, lembaga ini dilengkapi dengan area bermain indoor dan outdoor, ruang kelas interaktif, serta tempat pembiasaan ibadah yang dirancang khusus untuk mengoptimalkan tumbuh kembang, kreativitas, dan karakter mulia buah hati sejak dini.",
      images: [
        "/images/RT-63-TK-Paud.jpeg",
        "/images/RT 63/RT-63-TK-Paud-1.jpeg",
        "/images/RT 63/RT-63-TK-Paud-2.jpeg",
      ],
    },
    {
      title: "TPU Makam",
      desc: "Makam yang berada di wilayah RT 63 RW 17 Brontokusuman, Kecamatan Mergangsan, Kota Yogyakarta secara resmi dikenal sebagai TPU Makam Karanganyar Brontokusuman. Tempat pemakaman umum ini berfungsi sebagai fasilitas pemakaman lokal bagi warga sekitar Karanganyar dan wilayah Brontokusuman.",
      images: [
        "/images/RT 63/RT-63-TPU-Makam.jpg",
        "/images/RT 63/RT-63-TPU-Makam-1.jpeg",
        "/images/RT 63/RT-63-TPU-Makam-2.jpeg",
      ],
    },
    {
      title: "Pos Kamling",
      desc: "Pos Kamling adalah fasilitas yang berfungsi sebagai tempat pengawasan dan pelayanan bagi warga di lingkungan RT 63  . Fasilitas ini membantu dalam menjaga keamanan dan kenyamanan lingkungan.",
      images: [
        "/images/RT 63/RT-63-Pos Kamling.jpeg"
      ],
    },
    {
      title: "Gamelan",
      desc: "Merupakan wadah pelestarian seni budaya Jawa yang digerakkan secara swadaya oleh warga setempat melalui kegiatan latihan menabuh gamelan secara rutin. Selain berfungsi sebagai sarana silaturahmi dan hiburan untuk mempererat kebersamaan antarwarga, kelompok karawitan ini juga berperan aktif dalam mengiringi berbagai agenda penting di lingkungan kampung.",
      images: [
        "/images/RT 63/RT-63-Gamelan.jpeg",
        "/images/RT 63/RT-63-Gamelan-1.jpeg",
        "/images/RT 63/RT-63-Gamelan-2.jpeg",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white text-slate-800">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b bg-white/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
            RT 63
          </h1>

          <Link
            href="/"
            className="text-sm text-slate-600 hover:text-black transition"
          >
            ← Kembali
          </Link>
        </div>
      </nav>

      <div className="pt-10 md:pt-16">
        {/* PETA */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16 md:pb-20">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight">
              Peta RT 63
            </h2>
            <p className="mt-2 text-sm md:text-base text-slate-500">
              Batas wilayah
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl md:rounded-[28px] border shadow-lg bg-white">
            <img
              src="/images/PETA-63.png"
              alt="Peta RT 63"
              className="w-full h-auto max-h-[650px] object-contain"
            />
          </div>
        </section>

        {/* FASILITAS UMUM */}
        <section className="mx-auto max-w-7xl px-4 md:px-6 pb-24">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
              Fasilitas Umum
            </h3>

            <span className="text-xs md:text-sm text-slate-400">
              Klik card untuk lihat foto
            </span>
          </div>

          <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide touch-pan-x pb-2">
            {items.map((item, i) => (
              <div
                key={i}
                onClick={() => setSelected(item)}
                className="snap-center flex-shrink-0 w-[85%] sm:w-[70%] md:w-[380px] bg-white border rounded-3xl shadow-md overflow-hidden cursor-pointer group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* IMAGE */}
                <div className="h-52 md:h-60 overflow-hidden">
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="
                      h-full w-full object-cover
                      transition-transform duration-700
                      group-hover:scale-105
                    "
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5">
                  <h4 className="text-lg md:text-xl font-semibold text-slate-900">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    {item.images.length} foto
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* KEGIATAN RT */}
        <section className="mx-auto max-w-7xl px-6 pb-24">
          <div className="mb-14 text-center">
            <h3 className="mt-5 text-4xl font-bold tracking-tight text-slate-900">
              Kegiatan Warga RT 63
            </h3>

            <p className="mx-auto mt-4 max-w-3xl text-slate-500 leading-relaxed">
              Berbagai kegiatan masyarakat yang menunjukkan semangat gotong
              royong, kebersamaan, serta kepedulian warga dalam menjaga
              lingkungan dan mempererat hubungan sosial di RT 63.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3 auto-rows-[320px]">
            {[
              {
                title: "Rapat Rutinan",
                desc: "Rapat rutin yang diadakan untuk membahas berbagai hal terkait kegiatan warga, perencanaan program, dan evaluasi kegiatan sebelumnya.",
                size: "large",
                images: [
                  "/images/RT 63/RT-63-Rapat-Rutinan.jpeg",
                ],
              },

            ].map((item, index) => (
              <div
                key={index}
                onClick={() => setSelected(item)}
                className={`
              relative
              cursor-pointer
              overflow-hidden
              rounded-[34px]
              group
              border
              border-white/40
              shadow-lg
              transition-all
              duration-500
              hover:-translate-y-2
              hover:shadow-[0_35px_70px_rgba(0,0,0,.25)]
          ${
            item.size === "large"
              ? "md:col-span-2 md:row-span-2"
              : item.size === "medium"
                ? "md:row-span-2"
                : ""
          }
        `}
              >
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="
            absolute
            inset-0
            h-full
            w-full
            object-cover
            transition-all
            duration-700
            group-hover:scale-110
            group-hover:rotate-1
          "
                />

                <div
                  className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/90
            via-black/30
            to-transparent
          "
                />

                <div className="absolute left-5 top-5 flex gap-2">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur">
                    {item.date}
                  </span>

                  <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white">
                    {item.images.length} Foto
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                  <h4 className="text-2xl font-bold tracking-tight">
                    {item.title}
                  </h4>

                  <p className="mt-3 max-w-xl text-sm leading-7 text-slate-200 line-clamp-3">
                    {item.desc}
                  </p>
                  <div className="mt-7 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-slate-200">
                      <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      Klik untuk melihat dokumentasi
                    </div>

                    <button
                      className="
                rounded-full
                bg-white/90
                px-5
                py-2.5
                text-sm
                font-semibold
                text-slate-900
                backdrop-blu
                transition-all
                duration-300
                hover:bg-emerald-500
                hover:text-white
                hover:scale-105
              "
                    >
                      Lihat →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* MODAL PREVIEW */}
      <GalleryModal item={selected} onClose={() => setSelected(null)} />
    </main>
  );
}

"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import GalleryCard from "@/components/GalleryCard";
import GalleryModal from "@/components/GalleryModal";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  const photos = [
    {
      title: "CKG (Cek Kesehatan Gratis)",
      desc: "Kegiatan cek kesehatan gratis untuk warga RW 17",
      images: ["/images/gallery/CKG-1.jpg", "/images/gallery/CKG-2.jpg"],
    },
    {
      title: "Senam Lansia",
      desc: "Kegiatan senam lansia",
      images: ["/images/gallery/Senam-1.jpg", "/images/gallery/Senam-2.jpg", "/images/gallery/Senam-3.jpg"],
    },
    {
      title: "Posyandu balita",
      desc: "Kegiatan pemeriksaan kesehatan anak",
      images: ["/images/gallery/Posyandu-1.jpg", "/images/gallery/Posyandu-2.jpg", "/images/gallery/Posyandu-3.jpg", "/images/gallery/Posyandu-4.jpg"],
    },
    {
      title: "Posyandu lansia",
      desc: "Kegiatan pemeriksaan kesehatan lansia",
      images: ["/images/gallery/Posyandu-Lansia-1.jpg", "/images/gallery/Posyandu-Lansia-2.jpg"],
    },
    {
      title: "Takbiran Keliling",
      desc: "Kegiatan takbiran keliling meperingati hari raya idul adha",
      images: ["/images/gallery/Takbiran-Keliling-1.jpg", "/images/gallery/Takbiran-Keliling-2.jpg"],
    },
    {
      title: "Ecoprint",
      desc: "Kegiatan Karya seni Ecoprint bersama anak-anak RW 17",
      images: ["/images/gallery/Ecoprint-1.jpg", "/images/gallery/Ecoprint-2.jpg", "/images/gallery/Ecoprint-3.jpg", "/images/gallery/Ecoprint-4.jpg"],
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-white">
        {/* HERO */}
        <section className="mx-auto max-w-full px-6 pt-10 pb-14 text-center">
          <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-900 md:text-7xl">
            Gallery Kegiatan
          </h1>
        </section>

        {/* GALLERY GRID (FIXED 3 COLUMNS) */}
        <section className="mx-auto max-w-full px-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((item, index) => (
              <GalleryCard
                key={index}
                item={item}
                onClick={() => setSelected(item)}
              />
            ))}
          </div>
        </section>

        {/* MODAL */}
        <GalleryModal item={selected} onClose={() => setSelected(null)} />
      </main>
    </>
  );
}

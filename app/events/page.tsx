"use client";

import { League_Spartan, Montserrat } from "next/font/google";
import Image from "next/image";
import { useState } from "react";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
});

const PROPOSAL_URL =
  "https://drive.google.com/file/d/1tj8MHYpSomBInaj2HNGOH03AkeJNTQU5/view?usp=drive_link";

const headingClass = `${montserrat.className} text-2xl md:text-[32px] font-bold uppercase leading-none tracking-[-0.02em]`;

const eventInfo = [
  {
    icon: "school",
    width: 20.5,
    height: 20.5,
    text: "Min. 40 Siswa/Sekolah (Kolektif)",
  },
  {
    icon: "location",
    width: 18.5,
    height: 22,
    text: "Online & Offline Jakarta",
  },
  { icon: "date", width: 19.5, height: 21.5, text: "25 Mar – 25 Apr 2027" },
];

const requirements = [
  {
    icon: "student",
    width: 24,
    height: 24,
    title: "Peserta Aktif SMK",
    text: "Siswa aktif SMK Negeri & Swasta lintas tingkatan kelas se-Indonesia.",
  },
  {
    icon: "register",
    width: 19.5,
    height: 20,
    title: "Pendaftaran Kolektif",
    text: "Didaftarkan melalui Guru Pembimbing resmi sekolah (minimal 40 siswa/sekolah).",
  },
  {
    icon: "tire",
    width: 20,
    height: 20,
    title: "Terbuka Lintas Jurusan",
    text: "Otomotif, TKR, TBSM, Teknik Mesin, dan Teknik Alat Berat (termasuk siswa PKL/Magang).",
  },
  {
    icon: "selection",
    width: 21.5,
    height: 21.5,
    title: "3 Tahap Seleksi",
    text: "Penyisihan Daring, Semifinal Praktik, hingga Grand Final di Jakarta.",
  },
];

const sponsorRows = [
  [
    { src: "atmi", alt: "Politeknik Industri ATMI", width: 222, height: 80 },
    { src: "bquik", alt: "B-Quik", width: 232, height: 118 },
    { src: "lsp", alt: "LSP Global Otomotif", width: 236, height: 74 },
    { src: "knz", alt: "KNZ", width: 199, height: 118 },
    { src: "planetban", alt: "Planet Ban", width: 197, height: 118 },
    {
      src: "polines",
      alt: "Politeknik Negeri Semarang",
      width: 146,
      height: 146,
    },
  ],
  [
    {
      src: "its",
      alt: "Institut Teknologi Sepuluh Nopember",
      width: 196,
      height: 128,
    },
    { src: "seiken", alt: "Seiken", width: 212, height: 118 },
    { src: "altama", alt: "Altama Goes to School", width: 233, height: 70 },
    { src: "rexco", alt: "Rexco", width: 212, height: 90 },
    { src: "ryu", alt: "RYU", width: 208, height: 76 },
  ],
];

const contacts = [
  { icon: "email", title: "Email:", text: "tekirotools.indonesia@gmail.com" },
  { icon: "phone", title: "Contact:", text: "0821-1320-5162" },
  {
    icon: "instagram",
    title: "Instagram:",
    text: "@tekiro_tools",
    href: "https://www.instagram.com/tekiro_tools/",
  },
];

const faqs = [
  {
    question: "Kelas berapa yang boleh ikut perlombaan?",
    answer:
      "Seluruh siswa aktif Sekolah Menengah Kejuruan (SMK) baik dari sekolah negeri maupun swasta (lintas tingkatan kelas selama masih berstatus sebagai siswa aktif di sekolah tersebut) dengan syarat pendaftaran didaftarkan secara kolektif melalui guru pembimbing yang ditunjuk oleh pihak sekolah (minimal 40 siswa per sekolah untuk babak penyisihan).",
  },
  {
    question: "Materi apa saja yang diuji di perlombaan ini?",
    answer: "Untuk materi lomba akan diberikan kisi-kisi di setiap tahapannya.",
  },
  {
    question: "Apa boleh siswa yang sedang PKL/Magang mengikuti perlombaan ini?",
    answer: "Boleh, selama mendapatkan izin resmi dari tempat PKL/Industri.",
  },
  {
    question: "Apakah bisa selain Jurusan Otomotif TKR & TBSM boleh mengikuti?",
    answer: "Bisa mengikuti selagi masih relevan dengan bidang otomotif.",
  },
  {
    question: "Kapan dan di mana perlombaan akan dilaksanakan?",
    answer:
      "Babak penyisihan dilaksanakan di sekolah masing-masing, Semifinal - Final di kantor PT Altama Surya Anugerah di Jakarta Utara.",
  },
];

function Icon({
  name,
  width,
  height,
}: {
  name: string;
  width: number;
  height: number;
}) {
  return (
    <span className="flex size-6 shrink-0 items-center justify-center">
      <Image
        src={`/tmc2027/${name}.svg`}
        alt=""
        width={width}
        height={height}
        style={{ width, height }}
      />
    </span>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full max-w-[1117px]">
      <h2
        className={`${headingClass} mx-auto mb-11 w-fit border-b-2 border-[#85E408] pb-4 text-center`}
      >
        Frequently Asked Questions
      </h2>

      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={faq.question} className="bg-[#E0E0E0]">
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={`faq-${index}`}
                className="flex w-full cursor-pointer items-center justify-between gap-4 bg-[#121212] py-3 pl-4 pr-3 text-left text-white md:pl-7 md:pr-5"
              >
                <span className="text-lg font-medium leading-none tracking-[-0.02em] md:text-2xl md:leading-none">
                  {faq.question}
                </span>
                <span className="flex size-11 shrink-0 items-center justify-center bg-[#85E408]">
                  <Image
                    src={`/tmc2027/${isOpen ? "minus" : "plus"}.svg`}
                    alt=""
                    width={32}
                    height={32}
                  />
                </span>
              </button>
              <div
                id={`faq-${index}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <p className="px-4 py-4 text-lg font-medium leading-tight tracking-[-0.02em] text-[#4F4F4F] md:pl-8 md:pr-5 md:text-xl md:leading-[0.945]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function EventsPage() {
  return (
    <div className={`${leagueSpartan.className} bg-white text-[#121212]`}>
      <div className="min-h-[500px] w-full bg-black relative overflow-hidden">
        <iframe
          className="absolute top-0 left-0 w-full h-full"
          src="https://www.youtube.com/embed/lie3sWILxhU?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&loop=1&playlist=lie3sWILxhU,Xus8Y36WClA"
          title="Tekiro Competition Mechanic 2026 Se-Indonesia"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      <div className="flex flex-col items-center gap-20 px-4 pb-20 pt-16 md:px-6 lg:gap-[150px] lg:pb-[150px] lg:pt-24">
        <section className="flex w-full flex-col items-center gap-9 text-center">
          <div className="w-full max-w-[395px]">
            <Image
              src="/tmc2027/logo.webp"
              alt="Tekiro Mechanic Competition"
              width={395}
              height={85}
              className="h-auto w-full"
            />
            <p
              className={`${montserrat.className} mt-3 text-lg font-semibold uppercase leading-none tracking-[0.1em] sm:whitespace-nowrap sm:text-[24.867px] sm:leading-none`}
            >
              SMK Se - Indonesia 2027
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div>
              <h1 className={headingClass}>Tekiro Mechanic Competition 2027</h1>
              <p className="mt-4 leading-[1.1] tracking-[-0.02em]">
                Kompetisi Keahlian Teknik Sepeda Motor untuk
                <br />
                Siswa SMK se-Indonesia
              </p>
            </div>
            <ul
              className={`${montserrat.className} flex flex-col flex-wrap justify-center gap-4 font-semibold tracking-[-0.04em] md:flex-row md:gap-6`}
            >
              {eventInfo.map(({ text, icon, width, height }) => (
                <li
                  key={icon}
                  className="flex items-center justify-center gap-4 border border-[#121212]/24 px-6 py-[15px]"
                >
                  <Icon name={icon} width={width} height={height} />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={PROPOSAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${montserrat.className} inline-flex items-center gap-4 bg-[#85E408] py-3.5 pl-8 pr-6 font-bold tracking-[-0.04em] transition-colors hover:bg-[#6BC206]`}
          >
            Download Panduan
            <Icon name="arrow" width={17.5} height={17} />
          </a>
        </section>

        <section className="grid w-full max-w-[1404px] grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-8 xl:grid-cols-4">
          {requirements.map(({ title, text, icon, width, height }) => (
            <div key={icon} className="bg-[#F2F2F2] p-6 tracking-[-0.02em]">
              <div className="flex size-9 items-center justify-center bg-[#85E408]">
                <Icon name={icon} width={width} height={height} />
              </div>
              <h2 className="mt-[22px] text-2xl font-semibold leading-[0.945]">
                {title}
              </h2>
              <p className="mb-2.5 mt-3 text-xl leading-[0.945]">{text}</p>
            </div>
          ))}
        </section>

        <section className="flex w-full max-w-[1452px] flex-col items-start justify-between gap-8 bg-[#85E408] px-6 py-10 lg:min-h-[230px] lg:flex-row lg:items-center lg:px-14">
          <div className="tracking-[-0.02em] lg:pt-[18px]">
            <h2 className={headingClass}>
              Siapkan Tim SMK Terbaik Anda Sekarang
            </h2>
            <p className="mt-5 max-w-[513px] leading-[1.1]">
              Unduh dokumen resmi Proposal & Panduan{" "}
              <strong className="font-semibold">
                TEKIRO Mechanic Competition 2027
              </strong>{" "}
              yang memuat tata cara pendaftaran kolektif, silabus materi
              lengkap, dan ketentuan perlombaan.
            </p>
          </div>
          <a
            href={PROPOSAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${montserrat.className} inline-flex shrink-0 items-center gap-4 bg-[#121212] py-4 pl-6 pr-6 text-sm font-bold uppercase tracking-[-0.04em] text-white transition-colors hover:bg-black sm:pl-8 sm:text-base`}
          >
            <Icon name="document" width={19.5} height={21.5} />
            Download Proposal TMC 2027
          </a>
        </section>

        <section className="w-full max-w-[1694px]">
          <h2
            className={`${headingClass} mb-10 border-b border-[#121212] pb-5 text-center`}
          >
            Didukung Oleh
          </h2>
          <div className="flex flex-col gap-5">
            {sponsorRows.map((row, index) => (
              <div
                key={index}
                className={`flex flex-wrap items-center justify-center gap-x-8 gap-y-5 lg:flex-nowrap ${index === 0 ? "lg:justify-between" : "2xl:gap-x-[72px]"}`}
              >
                {row.map(({ src, alt, width, height }) => (
                  <Image
                    key={src}
                    src={`/tmc2027/${src}.webp`}
                    alt={alt}
                    width={width}
                    height={height}
                    className="h-auto min-w-0 max-w-[40%] lg:max-w-none"
                  />
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="w-full max-w-[1084px] tracking-[-0.02em]">
          <div className="mb-11 flex flex-col items-center gap-3 text-center">
            <h2 className={headingClass}>Kontak Panitia</h2>
            <p className="max-w-[464px] leading-[1.1]">
              Untuk pertanyaan lebih lanjut terkait pendaftaran kolektif, teknis
              lomba, maupun kemitraan:
            </p>
            <div className="h-0.5 w-[292px] max-w-full bg-[#85E408]" />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8">
            {contacts.map(({ icon, title, text, href }) => (
              <div key={icon} className="border border-[#EBEBEB] p-[23px]">
                <Image
                  src={`/tmc2027/${icon}.svg`}
                  alt=""
                  width={36}
                  height={36}
                />
                <h3 className="mt-[22px] text-2xl font-semibold leading-[0.945]">
                  {title}
                </h3>
                <p className="mt-3 break-words text-xl leading-[0.945]">
                  {text}
                </p>
                {href && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${montserrat.className} mt-[22px] flex items-center justify-center gap-4 bg-[#121212] py-3 pl-8 pr-6 font-medium tracking-[-0.04em] text-white transition-colors hover:bg-black`}
                  >
                    Kunjungi Instagram
                    <Icon name="external" width={24} height={24} />
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        <FAQSection />
      </div>
    </div>
  );
}

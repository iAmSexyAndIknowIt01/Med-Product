"use client";

import Image from "next/image";

const steps = [
  "/step1.jpg",
  "/step2.jpg",
  "/step3.jpg",
  "/step4.jpg",
  "/step5.jpg",
];

export default function InstructionGallery() {
  return (
    <section id="instructions" className="py-20 bg-white">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-800">
        Хэрэглэх Заавар
      </h2>

      <p className="text-center text-gray-500 mt-2 mb-10">
        Та доорх алхмуудыг дагаж бүтээгдэхүүнийг зөв ашиглаарай.
      </p>

      <ul className="max-w-3xl mx-auto space-y-6 px-4">
        {steps.map((img, index) => (
          <li
            key={index}
            className="flex flex-col md:flex-row items-center rounded-2xl shadow-lg border border-gray-100 bg-white
                       p-4 hover:shadow-2xl transition group"
          >
            {/* Step Image */}
            <div className="w-full md:w-1/3 mb-4 md:mb-0 md:mr-6 shrink-0">
              <Image
                src={img}
                alt={`Step ${index + 1}`}
                width={400}
                height={300}
                className="rounded-xl object-cover group-hover:scale-105 transition"
              />
            </div>

            {/* Step Text */}
            <div className="flex-1 text-center md:text-left">
              <p className="text-lg font-medium text-gray-700">
                Алхам {index + 1}
              </p>
              <p className="mt-1 text-gray-500">
                Энэ алхмаар бүтээгдэхүүнийг зөв ашиглах заавар.
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

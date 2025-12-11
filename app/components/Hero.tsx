import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="pt-32 pb-20 text-center bg-linear-to-b from-white to-blue-50/40"
    >
      <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
        Танай Бүтээгдэхүүний <br />
        <span className="text-blue-600">Онцгой Танилцуулга</span>
      </h1>

      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
        Энэхүү бүтээгдэхүүн нь хамгийн сүүлийн үеийн технологиор хийгдсэн бөгөөд
        хэрэглэгчдэд өндөр чанар, тав тухыг мэдрүүлэх болно.
      </p>

      <div className="max-w-3xl mx-auto shadow-xl rounded-3xl overflow-hidden border border-gray-200">
        <Image
          src="/product.jpg"
          alt="Product"
          width={900}
          height={600}
          className="object-cover"
        />
      </div>
    </section>
  );
}

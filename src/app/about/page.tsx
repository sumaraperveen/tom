import Image from "next/image";

export default function About() {
  return (
    <div>
      <main className="p-8 text-center bg-pink-50 min-h-screen">
        <h1 className="text-3xl font-semibold text-pink-800 mb-4">About Us</h1>
        <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
          Aroma Essence is a luxury perfume brand blending art and science to create timeless fragrances. 
          Each bottle is a reflection of beauty, elegance, and individuality.
        </p>
        <Image
          src="/prfm.jpeg"
          alt="Perfume Studio"
          width={300}
          height={100}
          className="mx-auto rounded-lg shadow-lg"
        />
      </main>
    </div>
  );
}

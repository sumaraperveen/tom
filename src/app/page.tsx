import Image from "next/image";


export default function Home() {
  return (
    <div>
      
      <main className="p-8 text-center bg-pink-50 min-h-screen">
        <h1 className="text-4xl font-bold text-pink-800 mb-4">Welcome to Aroma Essence</h1>
        <p className="text-gray-700 mb-6">
          Luxury perfumes crafted to awaken your senses.
        </p>
        <Image
          src="/pfm.jpeg"
          alt="Perfume Bottles"
          width={100}
          height={50}
          className="mx-auto rounded-lg shadow-lg"
        />
      </main>
    </div>
  );
}

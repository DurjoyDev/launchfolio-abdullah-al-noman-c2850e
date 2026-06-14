"use client";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-bold" style={{color:"var(--color-heading)"}}>Gallery</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          
    <div key={0} className="p-4 rounded border shadow-xl bg-white -rotate-2 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781398825/launchfolio/user-pic/q0fgzoc1w1ieicr6isfx.png" alt="lsfj lsdfj" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">lsfj lsdfj</p>
    </div>

    <div key={1} className="p-4 rounded border shadow-xl bg-white -rotate-1 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781398913/launchfolio/user-pic/ncpzotdp6zt8bzky3itm.png" alt="sdfsf" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">sdfsf</p>
    </div>

    <div key={2} className="p-4 rounded border shadow-xl bg-white rotate-3 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781398915/launchfolio/user-pic/srzedocs3phok3iyk2t7.png" alt="sdfasadf" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">sdfasadf</p>
    </div>

    <div key={3} className="p-4 rounded border shadow-xl bg-white -rotate-2 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781398914/launchfolio/user-pic/lkruujem60kck8i8qmoe.png" alt="sfdsf" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">sfdsf</p>
    </div>

    <div key={4} className="p-4 rounded border shadow-xl bg-white rotate-3 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781398914/launchfolio/user-pic/ylc232j3mrlhra2eyhry.png" alt="sfdsdf" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">sfdsdf</p>
    </div>
        </div>
      </div>
    </section>
  );
}
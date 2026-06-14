"use client";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-5xl mx-auto border-t-4" style={{borderColor:"#f97316"}}>
        <div className="py-8 border-b" style={{borderColor:"var(--color-border)"}}>
          <h2 className="text-4xl font-black uppercase tracking-tight" style={{color:"var(--color-heading)"}}>Achievements & Awards</h2>
        </div>
        <div>
          
        <div key={0} className="py-8 border-b border-dashed last:border-0" style={{borderColor:"var(--color-border)"}}>
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-3">
            <h3 className="text-2xl font-bold" style={{color:"var(--color-heading)"}}>fghghd rh </h3>
            <span className="font-mono text-lg" style={{color:"#f97316"}}>3030</span>
          </div>
          
        </div>
        </div>
      </div>
    </section>
  );
}
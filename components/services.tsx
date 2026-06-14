"use client";

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-opacity-5" style={{backgroundColor:"var(--color-primary)10"}}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-sm font-bold tracking-widest uppercase mb-4 block" style={{ color: "#f97316" }}>What I Do</span>
          <h2 className="text-4xl md:text-5xl font-black" style={{color:"var(--color-heading)"}}>My Services</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
        <div key={0} className="group p-8 rounded-3xl border transition-all hover:-translate-y-2 hover:shadow-2xl" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-3xl transition-transform group-hover:scale-110" style={{ background: "#f9731620" }}>
             ⚡
          </div>
          <h3 className="text-2xl font-bold mb-4" style={{color:"var(--color-heading)"}}>something</h3>
          <p className="leading-relaxed mb-6" style={{color:"var(--color-body)"}}>ljlsdfla lsdfj asldfkj owiref jlsdfsodifj</p>
          <p className="font-bold text-lg" style={{ color: "#f97316" }}>21</p>
        </div>

        <div key={1} className="group p-8 rounded-3xl border transition-all hover:-translate-y-2 hover:shadow-2xl" style={{ borderColor: "var(--color-border)", background: "var(--color-card-bg)" }}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-3xl transition-transform group-hover:scale-110" style={{ background: "#f9731620" }}>
             ⚡
          </div>
          <h3 className="text-2xl font-bold mb-4" style={{color:"var(--color-heading)"}}>sdfij opj</h3>
          <p className="leading-relaxed mb-6" style={{color:"var(--color-body)"}}>sldifjqowieldfjl jifjoiwj sdkfjo</p>
          <p className="font-bold text-lg" style={{ color: "#f97316" }}>lsdfkj</p>
        </div>
        </div>
      </div>
    </section>
  );
}
"use client";

"use client";
export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 border-t" style={{borderColor:"var(--color-border)"}}>
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-mono mb-8 uppercase tracking-widest" style={{ color: "#f97316" }}>[ Contact ]</h2>
        <p className="text-2xl md:text-3xl leading-relaxed font-medium mb-16" style={{color:"var(--color-heading)"}}>
          Have a question or want to work together? Send me a message.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center text-lg">
          <a href="mailto:nightfuryno9@gmail.com" className="hover:underline" style={{color:"var(--color-heading)"}}>nightfuryno9@gmail.com</a>
          <span className="hidden sm:inline" style={{color:"var(--color-border)"}}>|</span><span style={{color:"var(--color-heading)"}}>+8801839743638</span>
        </div>
      </div>
    </section>
  );
}
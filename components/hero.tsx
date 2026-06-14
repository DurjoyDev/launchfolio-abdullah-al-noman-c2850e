"use client";

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center pt-20 px-6">
      <div className="w-32 h-32 rounded-full overflow-hidden border-4 flex-shrink-0" style={{borderColor:"var(--color-primary)"}}>
          <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781398299/launchfolio/user-pic/zi5hgp1qtb0ewrmvuvrm.jpg" alt="Abdullah AL Noman" className="w-full h-full object-cover" />
        </div>
      <div className="mt-8 max-w-4xl anim-fadeUp">
        <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{color:"var(--color-heading)"}}>Abdullah AL Noman</h1>
        <p className="text-xl md:text-2xl mb-6 font-medium" style={{color:"#f97316"}}>FullStack Developer</p>
        <p className="mx-auto mb-10 text-lg md:text-xl leading-relaxed" style={{color:"var(--color-text-muted)"}}>Crafting Digital Experiences with Code & Creativity</p>
        <div className="flex gap-4 flex-wrap justify-center">
          <a href="#gallery" className="px-8 py-4 rounded-full font-bold btn-primary shadow-lg hover:shadow-xl transition-shadow">
            Explore My Work
          </a>
          <a href="#contact" className="px-8 py-4 rounded-full font-bold border-2 transition-colors hover:bg-white/5" style={{borderColor:"var(--color-border)", color:"var(--color-heading)"}}>
            Let's Connect
          </a>
        </div>
        <div className="flex gap-6 mt-12 justify-center flex-wrap">
          <a href="https://linkedin.com/in/nomanstine" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:opacity-80 scale-125"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452H16.89v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.476-.9 1.636-1.85 3.366-1.85 3.6 0 4.267 2.368 4.267 5.455v6.286zM5.337 7.433A2.065 2.065 0 1 1 5.337 3.3a2.065 2.065 0 0 1 0 4.133zM6.882 20.452H3.79V9h3.092v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.727v20.545C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.273V1.727C24 .774 23.2 0 22.222 0h.003z"/></svg><span>LinkedIn</span></a>
            <a href="https://facebook.com/nomanstine" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:opacity-80 scale-125"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg><span>Facebook</span></a>
        </div>
      </div>
    </section>
  );
}
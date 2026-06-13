

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--bg-alt)] border-t border-[var(--border-color)] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h2 className="text-3xl font-extrabold mb-4">
              ACM<span className="text-[var(--color-primary)]">AJCE</span>
            </h2>
            <p className="text-[var(--text-muted)]">
              Empowering the next generation of technologists.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-2 text-[var(--text-muted)]">
              <p>Email: acm@ajce.in</p>
              <p>Phone: +91 98765 43210</p>
              <p>Amal Jyothi College of Engineering, Kanjirappally, Kerala.</p>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a 
                href="https://www.linkedin.com/company/acm-ajce-student-chapter/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] flex items-center justify-center transition-colors hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)]"
                aria-label="LinkedIn"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a 
                href="https://www.instagram.com/acm_ajce?igsh=NmJsYXFkaW4ydzR2" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-[var(--card-bg)] border border-[var(--border-color)] flex items-center justify-center transition-colors hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)]"
                aria-label="Instagram"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="text-center pt-8 border-t border-[var(--border-color)] text-[var(--text-muted)] text-sm">
          <p>&copy; 2026 ACM AJCE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

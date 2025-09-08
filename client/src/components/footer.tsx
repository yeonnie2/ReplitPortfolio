export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h3 className="text-2xl font-paperlogy font-bold mb-4" data-testid="footer-title">
            Let's Work Together
          </h3>
          <p className="text-gray-400 mb-8" data-testid="footer-subtitle">
            Ready to create something amazing?
          </p>
          <div className="flex justify-center space-x-6 mb-8">
            <a 
              href="#" 
              className="hover:text-primary transition-colors" 
              data-testid="link-instagram"
            >
              Instagram
            </a>
            <a 
              href="#" 
              className="hover:text-primary transition-colors" 
              data-testid="link-behance"
            >
              Behance
            </a>
            <a 
              href="#" 
              className="hover:text-primary transition-colors" 
              data-testid="link-dribbble"
            >
              Dribbble
            </a>
            <a 
              href="#" 
              className="hover:text-primary transition-colors" 
              data-testid="link-linkedin"
            >
              LinkedIn
            </a>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-sm text-gray-400">
            <p data-testid="copyright">
              &copy; 2024 OBRN. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">PureClean</h3>
            <p className="opacity-90">Premium cleaning solutions for modern living.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="opacity-90">Email: info@pureclean.com</p>
            <p className="opacity-90">Phone: 1-800-CLEAN-99</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <p className="opacity-90">Facebook • Instagram • Twitter</p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center opacity-75">
          <p>&copy; 2025 PureClean. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

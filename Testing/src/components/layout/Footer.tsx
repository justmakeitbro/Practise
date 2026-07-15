export default function Footer() {
  return (
    <footer className="border-t border-text-muted/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-text-secondary text-sm">
          Building scalable data solutions one pipeline at a time.
        </p>
        <p className="text-text-muted text-xs mt-2">
          &copy; {new Date().getFullYear()} Owethu Moyo. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

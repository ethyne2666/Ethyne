export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="px-16 py-12 grid grid-cols-4 gap-12 text-sm text-gray-400">
        <div>
          <h3 className="text-white text-base mb-4">Ethyne</h3>
          <p className="leading-6">
            A space-focused knowledge platform. Exploration, missions, and
            technology explained with clarity.
          </p>
        </div>

        <div>
          <h4 className="text-white mb-4">Sections</h4>
          <ul className="space-y-2">
            <li>Home</li>
            <li>About</li>
            <li>Missions</li>
            <li>Gallery</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white mb-4">Resources</h4>
          <ul className="space-y-2">
            <li>Articles</li>
            <li>Launches</li>
            <li>Satellites</li>
            <li>Research</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white mb-4">Contact</h4>
          <ul className="space-y-2">
            <li>Email</li>
            <li>Community</li>
            <li>Contribute</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-16 py-6 text-xs text-gray-500 flex justify-between">
        <span>© {new Date().getFullYear()} Ethyne</span>
        <span>All rights reserved</span>
      </div>
    </footer>
  );
}
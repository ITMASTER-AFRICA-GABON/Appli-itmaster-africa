import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom mx-auto px-4 py-16 animate-fade-in">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/images/Logo-It-Master-Africa.png"
                alt="ITMASTER AFRICA"
                className="w-28 h-auto object-contain"
              />
            </div>
            <p className="text-gray-400 mb-4 text-sm">
              Innovation et excellence digitale en Afrique. Développement, formations et accompagnement scolaire.
            </p>
            <div className="flex space-x-4">
              <SocialLink href="#" label="f" />
              <SocialLink href="#" label="X" />
              <SocialLink href="#" label="in" />
              <SocialLink href="#" label="ig" />
              <SocialLink href="#" label="▶" />
            </div>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-4 text-white">Liens rapides</h4>
            <ul className="space-y-2">
              {['À propos', 'Services', 'Réalisations', 'Boutique', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-gray-400 hover:text-accent-300 transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-4 text-white">Nos services</h4>
            <ul className="space-y-2">
              <li><Link href="/services/developpement" className="text-gray-400 hover:text-accent-300 transition-colors text-sm">Développement</Link></li>
              <li><Link href="/services/formations" className="text-gray-400 hover:text-accent-300 transition-colors text-sm">Formations</Link></li>
              <li><Link href="/services/accompagnement" className="text-gray-400 hover:text-accent-300 transition-colors text-sm">Accompagnement scolaire</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-heading font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>

                <span className="text-gray-400 text-sm">Libreville, Gabon</span>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
              </svg>

                <a href="tel:065518776" className="text-gray-400 hover:text-white transition-colors text-sm">
                  065518776
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 9v.906a2.25 2.25 0 0 1-1.183 1.981l-6.478 3.488M2.25 9v.906a2.25 2.25 0 0 0 1.183 1.981l6.478 3.488m8.839 2.51-4.66-2.51m0 0-1.023-.55a2.25 2.25 0 0 0-2.134 0l-1.022.55m0 0-4.661 2.51m16.5 1.615a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V8.844a2.25 2.25 0 0 1 1.183-1.981l7.5-4.039a2.25 2.25 0 0 1 2.134 0l7.5 4.039a2.25 2.25 0 0 1 1.183 1.98V19.5Z" />
                </svg>

                <a href="mailto:contact@itmaster-africa.com" className="text-gray-400 hover:text-white transition-colors text-sm">
                  contact@itmaster-africa.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} ITMASTER AFRICA. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ href, label }: { href: string; label: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 rounded-full bg-gray-800 hover:bg-accent-500 transition-colors flex items-center justify-center text-gray-400 hover:text-white font-bold text-sm"
  >
    {label}
  </a>
);

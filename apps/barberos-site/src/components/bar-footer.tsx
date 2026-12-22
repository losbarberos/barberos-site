import React, { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';

// Fixed fallback for the pre-rendered HTML, until the browser sets the current year. Computing the year during
// render would cause a hydration mismatch once it changes after a build.
const FALLBACK_YEAR = 2026;

const BarFooter = () => {
  const [year, setYear] = useState(FALLBACK_YEAR);

  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="bar-footer text-on-footer bg-footer flex-shrink-0 py-4">
      <div className="text-footer-title text-footer-heading text-center">Barberos SARL</div>

      <ul className="list-none list-outside p-0 mt-4">
        <li className="w-full my-2 text-center">
          <Link to="/about" className="undecorated">
            À propos
          </Link>
        </li>
        <li className="w-full my-2 text-center">
          <Link to="/legal-mentions" className="undecorated">
            Mentions légales
          </Link>
        </li>
        <li className="w-full my-2 text-center">
          <Link to="/contact" className="undecorated">
            Contact
          </Link>
        </li>
        <li className="w-full my-2 text-center">
          <a className="undecorated" href="https://github.com/losbarberos" target="_blank" rel="noreferrer">
            Github
          </a>
        </li>
      </ul>

      <div className="text-small text-center mt-2">Copyright © 2021-{year} – Tous droits réservés</div>
    </footer>
  );
};

export default BarFooter;

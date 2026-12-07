import { pageHead } from '@/services/seo';
import { createFileRoute } from '@tanstack/react-router';
import { BsApple, BsGooglePlay } from 'react-icons/bs';
import { MdOutlineDesktopMac } from 'react-icons/md';
import React from 'react';

export const Route = createFileRoute('/portfolio')({
  head: () =>
    pageHead({
      path: '/portfolio',
      title: 'Barberos — Portfolio',
      description:
        'Les applications conçues par Barberos : BARberos (le bar à la maison), Suivi Croissance, Geo Quiz et Kwitteo (notes de frais des associations).',
    }),
  component: Page,
});

function Page() {
  return (
    <>
      <h1>Portfolio</h1>

      <h2>BARberos — Mon bar à la maison 🍹</h2>
      <div>
        <p>
          BARberos permet de gérer son stock de boissons et d’offrir à ses amis un accueil digne d’un bar, avec le confort de la maison.{' '}
        </p>
        <p>
          Tu ajoutes les différentes boissons que tu as chez toi. Tu mets à jour tes stocks. Invite ensuite tes proches en leur partageant
          le lien de ton bar ou en leur faisant scanner le QR code présent dans l’application. Ton bar est protégé par un code à 6 chiffres,
          il suffit de le partager à tes invités. Tes proches ont alors accès à la carte des boissons et voient en temps réel les boissons
          qu’ils peuvent commander (c’est-à-dire si le stock est suffisant). Ils commandent en quelques clics et tu visualises toutes les
          commandes. Une fois une commande validée, le stock est automatiquement mis à jour.{' '}
        </p>
      </div>

      <div className="flex flex-col font-bold gap-2.5">
        <a className="undecorated flex items-center gap-2" href="https://bar.barberos.fr" target="_blank" rel="noreferrer">
          Présentation plus en détails de BARberos
        </a>
        <div className="flex items-center gap-5">
          <a className="undecorated flex items-center gap-2" href="https://app.bar.barberos.fr" target="_blank" rel="noreferrer">
            <MdOutlineDesktopMac /> Version navigateur
          </a>{' '}
          <a
            className="undecorated flex items-center gap-2"
            href="https://apps.apple.com/us/app/barberos/id6451378965"
            target="_blank"
            rel="noreferrer"
          >
            <BsApple /> App Store
          </a>{' '}
          <a
            className="undecorated flex items-center gap-2"
            href="https://play.google.com/store/apps/details?id=com.barberos.mobileApp"
            target="_blank"
            rel="noreferrer"
          >
            <BsGooglePlay /> Google Play
          </a>
        </div>
      </div>

      <h2 className="mt-12">Suivi Croissance — Suivi de croissance en toute simplicité 📈</h2>
      <p>
        Suivi Croissance est une application gratuite permettant de suivre facilement et rapidement la croissance de ses proches.
        L’application se base sur les mêmes courbes que celles présentes dans les carnets de santé. Les mesures suivies sont : le poids, la
        taille et le périmètre crânien. Suivi Croissance se charge de mesurer l’IMC pour le rapporter sur la courbe correspondante.
      </p>

      <div className="flex flex-col font-bold gap-2.5">
        <div className="flex items-center gap-5">
          <a className="undecorated flex items-center gap-2" href="https://suivi-croissance.barberos.fr" target="_blank" rel="noreferrer">
            <MdOutlineDesktopMac /> Version navigateur
          </a>
          <a
            className="undecorated flex items-center gap-2"
            href="https://apps.apple.com/us/app/suivi-croissance/id6464590208"
            target="_blank"
            rel="noreferrer"
          >
            <BsApple /> App Store
          </a>
          <a
            className="undecorated flex items-center gap-2"
            href="https://play.google.com/store/apps/details?id=com.growthtracker.mobileApp"
            target="_blank"
            rel="noreferrer"
          >
            <BsGooglePlay /> Google Play
          </a>
        </div>
      </div>

      <h2 className="mt-12">Geo Quiz — Deviens un expert en géographie 🌍</h2>
      <p>Geo Quiz est une application gratuite permettant de travailler sa géographie.</p>
      <p>L’application fonctionne sous forme de partie de 10 questions.</p>
      <p>Vous avez plusieurs modes de jeux :</p>
      <ul className="bar-list">
        <li>trouver la capitale à partir du nom du pays</li>
        <li>trouver le nom du pays à partir de sa capitale</li>
        <li>trouver le nom du pays à partir de son emplacement dans le monde</li>
        <li>trouver le drapeau à partir du nom du pays</li>
        <li>trouver le nom du pays à partir de son drapeau</li>
      </ul>

      <p>Plusieurs niveaux de difficulté sont possibles :</p>
      <ul className="bar-list">
        <li>facile : trouver la bonne réponse parmi quatre propositions</li>
        <li>difficile : écrire la réponse à l’aide du clavier</li>
      </ul>

      <p>Vous pouvez filtrer selon le continent que vous souhaitez travailler.</p>
      <ul className="bar-list">
        <li>choisir parmi Afrique, Amérique, Asie, Europe, Océanie</li>
        <li>choisir de travailler tous les continents en même temps</li>
      </ul>

      <p>
        Vous pouvez également réviser la géographie avec la liste des différents pays, avec leur capitale, leur drapeau et leur emplacement
        dans le monde.
      </p>

      <div className="flex flex-col font-bold gap-2.5">
        <div className="flex items-center gap-5">
          <a
            className="undecorated flex items-center gap-2"
            href="https://apps.apple.com/fr/app/geo-quiz/id6479363432"
            target="_blank"
            rel="noreferrer"
          >
            <BsApple /> App Store
          </a>
          <a
            className="undecorated flex items-center gap-2"
            href="https://play.google.com/store/apps/details?id=com.schooltrainer.mobileApp"
            target="_blank"
            rel="noreferrer"
          >
            <BsGooglePlay /> Google Play
          </a>
        </div>
      </div>

      <h2 className="mt-12">Kwitteo — Les notes de frais et factures des associations 🧾</h2>
      <p>
        Kwitteo aide les trésoriers d’associations loi 1901 à rembourser les notes de frais des adhérents et à payer les factures des
        fournisseurs, du justificatif jusqu’au virement.
      </p>
      <p>
        Les adhérents déposent leurs justificatifs depuis leur téléphone et suivent l’avancement de leurs demandes. Les trésoriers les
        contrôlent, font les virements sur le site de leur banque, puis marquent les demandes comme payées.
      </p>
      <p>Les points forts de Kwitteo :</p>
      <ul className="bar-list">
        <li>plusieurs trésoriers peuvent travailler en même temps, sans payer deux fois la même demande</li>
        <li>les frais de déplacement se déclarent avec une attestation kilométrique, remplie selon le barème officiel</li>
        <li>les adhérents peuvent renoncer à leur remboursement pour en faire don à l’association</li>
        <li>les écritures s’exportent dans un fichier Excel à importer dans le logiciel de comptabilité</li>
        <li>les RIB saisis sont effacés dès que la demande est payée</li>
      </ul>

      <div className="flex flex-col font-bold gap-2.5">
        <a className="undecorated flex items-center gap-2" href="https://kwitteo.fr" target="_blank" rel="noreferrer">
          Présentation plus en détails de Kwitteo
        </a>
      </div>
    </>
  );
}

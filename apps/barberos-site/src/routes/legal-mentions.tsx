import { pageHead } from '@/services/seo';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/legal-mentions')({
  head: () =>
    pageHead({
      path: '/legal-mentions',
      title: 'Barberos — Mentions légales',
      description: 'Mentions légales du site barberos.fr, édité par la société Barberos SARL.',
    }),
  component: Page,
});

function Page() {
  return (
    <>
      <h1>Mentions légales</h1>
      <p className="notice">En vigueur au 27/03/2023</p>
      <p>
        Conformément aux dispositions des Articles 6-III et 19 de la Loi n°2004-575 du 21 juin 2004 pour la Confiance dans l’économie
        numérique, dite L.C.E.N., il est porté à la connaissance des Utilisateurs du site <a href="https://barberos.fr">barberos.fr</a> les
        présentes mentions légales. La connexion et la navigation sur le site Barberos par l’Utilisateur implique acceptation intégrale et
        sans réserve des présentes mentions légales.
      </p>
      <p>Ces dernières sont accessibles sur le site à la rubrique « Mentions légales ».</p>
      <h2 className="article-title">ARTICLE 1 : L’éditeur</h2>
      <p>
        L’édition du site <a href="https://barberos.fr">barberos.fr</a> est assurée par la Société BARBEROS SARL au capital de 2000 euros,
        immatriculée au RCS de Nancy sous le numéro 902 205 202 dont le siège social est situé au 21 rue Charles Martel 54250
        CHAMPIGNEULLES, numéro de téléphone 07 80 98 40 00, adresse e-mail : contact@barberos.fr.
      </p>
      <p>N° de TVA intracommunautaire : FR77902205202</p>
      <p>Le Directeur de la publication est Loïc Barbier.</p>
      <h2 className="article-title">ARTICLE 2 : L’hébergeur</h2>
      <p>
        L’hébergeur du site <a href="https://barberos.fr">barberos.fr</a> est la Société Google, dont le siège social est situé à :
      </p>
      <blockquote>
        <p>
          Mountain View
          <br />
          1600 Amphitheatre Parkway
          <br />
          Mountain View, CA 94043
          <br />
          États-Unis
        </p>
      </blockquote>
      <h2 className="article-title">ARTICLE 3 : Accès au site</h2>
      <p>
        Le site est accessible par tout endroit, 7j/7, 24h/24 sauf cas de force majeure, interruption programmée ou non et pouvant découler
        d’une nécessité de maintenance. En cas de modification, interruption ou suspension des services le site{' '}
        <a href="https://barberos.fr">barberos.fr</a> ne saurait être tenu responsable.
      </p>
      <h2 className="article-title">ARTICLE 4 : Collecte des données</h2>
      <p>
        Le site est exempté de déclaration à la Commission Nationale Informatique et Libertés (CNIL) dans la mesure où il ne collecte aucune
        donnée concernant les utilisateurs.
      </p>
      <h2 className="article-title">ARTICLE 5 : Cookies</h2>
      <p>
        L’Utilisateur est informé que lors de ses visites sur le site, un cookie peut s’installer automatiquement sur son logiciel de
        navigation. Ce cookie a une finalité analytique.
      </p>
      <p>En naviguant sur le site, il l’accepte.</p>
      <p>
        Un cookie est un élément qui ne permet pas d’identifier l’Utilisateur mais sert à enregistrer des informations relatives à la
        navigation de celui-ci sur le site Internet. L’Utilisateur pourra désactiver ce cookie par l’intermédiaire des paramètres figurant
        au sein de son logiciel de navigation.
      </p>
      <h2 className="article-title">ARTICLE 6 : Propriété intellectuelle</h2>
      <p>
        Toute utilisation, reproduction, diffusion, commercialisation, modification de toute ou partie du site{' '}
        <a href="https://barberos.fr">barberos.fr</a>, sans autorisation de l’Éditeur est prohibée et pourra entraînée des actions et
        poursuites judiciaires telles que notamment prévues par le Code de la propriété intellectuelle et le Code civil.
      </p>
    </>
  );
}

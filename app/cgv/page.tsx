import StructuredData from "@/app/_components/structured-data";
import ServiceLink from "@/app/_components/ServiceLink";
import { pageStructuredData } from "@/app/_lib/page-structured-data";

export { metadata } from "./metadata";

const structuredData = pageStructuredData({ path: "/cgv", name: "CGV et Mentions Légales" });

export default function LegalPage() {
  return (
    <main>
      <StructuredData data={structuredData} />
      <LegalContent />
    </main>
  );
}

function LegalContent() {
  return (
    <section className="section-inner">
      <div className="wrap reveal">
        <div className="legal-card">
          <h1 id="cgv">CGV — Conditions Générales de Vente et Travaux</h1>
          <h2>Comment ça marche ?</h2>
          <h3>Valeur</h3>
          <p>
            Nos conditions générales sont contractuelles et forment un tout contractuel avec la
            commande / devis. Toute commande / devis implique de la part du client
            l&apos;acceptation sans réserve des présentes conditions générales - que le client
            déclare parfaitement connaître - et la renonciation à ses propres conditions, sauf
            stipulation contraire dans le devis.
          </p>
          <h3>Durée de validité du devis</h3>
          <p>Le devis est valable pour une durée de 30 jours.</p>
          <h3>Prise d&apos;effet : cas général</h3>
          <p>
            Le contrat est formé à la signature du devis par le client et après le versement de
            l&apos;acompte.
          </p>
          <h3>Cas particulier : crédit</h3>
          <p>
            Si le client est un particulier, avant la signature du devis, le client doit indiquer
            par courrier recommandé avec accusé de réception s&apos;il entend demander un prêt pour
            payer tout ou partie des prestations. A défaut, il est réputé ne pas avoir emprunté, et
            ne pourra pas se prévaloir des articles L.312-44 et suivants du code de la consommation.
          </p>
          <h2>Prestations incluses</h2>
          <h3>Devis</h3>
          <p>
            Le devis liste l&apos;ensemble des prestations incluses. Le prestataire est libre
            d&apos;en sous-traiter l&apos;exécution. Pour une{" "}
            <ServiceLink service="renovation-electrique">
              rénovation de l’installation électrique
            </ServiceLink>
            , le devis précise les circuits et les équipements concernés.
          </p>
          <h3>Mise à disposition</h3>
          <p>
            Le client met à disposition du prestataire l&apos;eau, l&apos;électricité, les aires de
            stockage et d&apos;installation nécessaire pour la réalisation des prestations
            gratuitement.
          </p>
          <h2>Délai</h2>
          <h3>Démarrage</h3>
          <p>
            Les délais indiqués dans le devis sont indicatifs. Ils ne commencent à courir
            qu&apos;après la prise d&apos;effet, et à partir du moment où le prestataire est en
            possession de toutes les autorisations administratives, documents techniques et pièces
            prévues dans le devis à fournir par le client. Avant la pose des cloisons, les plans
            aident à définir le passage des gaines pour{" "}
            <ServiceLink service="installations-electriques-neuves-extensions">
              l’installation électrique d’une construction neuve
            </ServiceLink>
            .
          </p>
          <h3>Suspension</h3>
          <p>
            Les délais sont automatiquement suspendus en cas de force majeure ou d&apos;imprévision
            et en cas d&apos;événement indépendant de la volonté du prestataire ayant pour effet
            d&apos;empêcher ou de retarder l&apos;exécution des travaux. N&apos;étant pas de la
            faute du prestataire, ils ne peuvent donner lieu à aucune pénalité ou indemnisation.
          </p>
          <h3>Retard</h3>
          <p>
            En cas de retard de la faute du prestataire, des pénalités de retard pourront lui être
            imputées par le client pour un montant maximum de 5 % du montant hors taxes des
            prestations réalisées dans le cadre du devis. Les pénalités de retard sont libératoires.
          </p>
          <h2>Propriété intellectuelle</h2>
          <h3>Propriété exclusive du prestataire</h3>
          <p>
            Les devis, dessins, plans, maquettes, descriptifs et documents de travail transmis au
            client sont confidentiels et restent la propriété exclusive du prestataire.
          </p>
          <h3>Interdictions</h3>
          <p>
            La communication de ces documents à d&apos;autres entreprises ou tiers est interdite et
            pourra donner lieu au versement de dommages et intérêts au prestataire par le client.
          </p>
          <h2>Prix</h2>
          <h3>Contenu du prix</h3>
          <p>
            Le prix indiqué dans le devis est établi sur la foi des informations fournies par le
            client :
          </p>
          <ul>
            <li>Pour les prestations prévues.</li>
            <li>Aux quantités prévues.</li>
            <li>Dans le délai de réalisation prévu dans les jours et heures légaux de travaux.</li>
          </ul>
          <h3>Supplément de prix</h3>
          <p>
            En cas de modification ou d&apos;ajout de prestations, des conditions d&apos;exécution,
            de décalage dans le démarrage de la prestation / modification du planning contractuel
            s&apos;il n&apos;est pas du fait du prestataire, imprévision, un supplément de prix sera
            dû. Si vous souhaitez ajouter un{" "}
            <ServiceLink service="eclairage-led-interieur-exterieur">
              éclairage de terrasse ou d’allée
            </ServiceLink>{" "}
            en cours de chantier, vous pouvez demander au prestataire d’en préciser le coût.
          </p>
          <h3>Paiement</h3>
          <p>
            Le prix est payable par le client sous 30 jours à compter de la date d’émission de la
            facture. Il sera facturé en incluant la TVA applicable comme suit :
          </p>
          <ul>
            <li>30% à la signature du devis.</li>
            <li>
              Mensuellement, en fonction de l&apos;avancement des travaux et livraison de
              fournitures.
            </li>
            <li>A la fin des prestations concernant le solde.</li>
          </ul>
          <h3>Défaut de paiement dans les délais</h3>
          <p>
            Tout retard de paiement sera considéré comme un défaut de paiement, et le règlement de
            l&apos;ensemble des factures, même non échues, deviendra immédiatement exigible. Le
            prestataire sera en droit, sans mise en demeure préalable :
          </p>
          <ul>
            <li>
              D&apos;obtenir le paiement d&apos;intérêt moratoires par jour calendaire de retard,
              sur la base de trois (3) fois le taux d&apos;intérêt légal en vigueur.
            </li>
            <li>
              D&apos;obtenir une indemnité forfaitaire pour frais de recouvrement d&apos;un montant
              de 40 euros, majorée des frais réels de recouvrement si le client est un
              professionnel.
            </li>
            <li>
              A compter de l&apos;arrêt des prestations, les risques afférents aux matériaux et
              matériels restant sur le chantier et aux travaux déjà effectués ainsi que la garde du
              chantier sont transférés au client jusqu&apos;à la reprise des prestations. Toute
              reprise des prestations sera subordonnée à la reprise des paiements.
            </li>
            <li>
              De récupérer tout matériau livré sur le chantier et non incorporé à l&apos;ouvrage,
              ces matériaux appartenant au prestataire jusqu&apos;au paiement intégral du prix,
              intérêts et frais.
            </li>
          </ul>
          <p>
            En cas de multiplicité de contrats entre le client et le prestataire, il ne pourra y
            avoir aucune compensation de créances.
          </p>
          <h2>Réserve de propriété</h2>
          <h3>Propriété des matériaux</h3>
          <p>
            Avant leur incorporation à l&apos;ouvrage, les matériaux livrés sur le chantier
            demeurent la propriété du prestataire jusqu&apos;au paiement intégral du prix, intérêts,
            frais et tout autre accessoires découlant des conditions générales et du devis.
          </p>
          <h3>Interdiction de gage ou cession par le client</h3>
          <p>
            Le client s&apos;interdit de donner en gage ou de céder la propriété des ouvrages soumis
            à la réserve de propriété. Ces dispositions ne font pas obstacle au transfert au client,
            dès la livraison, des risques de perte et de détérioration des matériaux et ouvrages
            exécutés ainsi que des responsabilités liées aux dommages qu&apos;ils pourraient causer.
          </p>
          <h2>Réception</h2>
          <h3>Cas général : achèvement des travaux</h3>
          <p>
            La réception des travaux intervient dès leur achèvement, à la demande du prestataire, et
            une réunion de réception doit être organisée par le client dans un délai de sept (7)
            jours suivant l&apos;émission de la demande du prestataire. La prise de possession de
            l&apos;ouvrage par le client, même sans complet paiement du prix, a la valeur d&apos;une
            réception sans réserves. Si la réception doit intervenir judiciairement, les frais
            correspondants seront à la charge exclusive du client. Après la{" "}
            <ServiceLink service="mise-en-conformite-electrique">
              mise en sécurité d’un tableau électrique
            </ServiceLink>
            , la visite de fin de travaux permet de passer en revue les protections installées et
            les contrôles effectués.
          </p>
          <h3>Cas particulier : réception partielle</h3>
          <p>
            La réception partielle des travaux exécutés pourra être demandée par le prestataire, en
            particulier en cas de travaux comportant plusieurs lots ou faisant intervenir plusieurs
            entreprises.
          </p>
          <h3>Réserves</h3>
          <p>
            Le client devra impérativement noter sur un procès-verbal de réception établi avec le
            prestataire lors de la réunion de réception toutes réserves dont il souhaiterait se
            prévaloir. A défaut de les avoir inscrites, le client ne pourra émettre aucune
            réclamation ultérieure.
          </p>
          <h2>Dommages sur les prestations</h2>
          <h3>Responsabilité</h3>
          <p>
            Avant la réception, toute action du client ou d&apos;un tiers sans autorisation écrite
            du prestataire et détériorant les travaux et livraison de fournitures dégagent toute
            responsabilité du prestataire.
          </p>
          <h2>Données personnelles</h2>
          <h3>Accès par le prestataire</h3>
          <p>
            Le prestataire traite des données personnelles strictement nécessaires à
            l&apos;exécution du devis et des prestations prévues et nécessaires à
            l&apos;accomplissement par le prestataire de ses obligations légales et réglementaires.
            L&apos;accès à ces données est strictement limité aux employés et préposés du
            prestataire qui y sont habilités. Les données sont conservées au sein de
            l&apos;entreprise le temps nécessaire à la réalisation des prestations.
          </p>
          <h3>Droits du client</h3>
          <p>
            Le client dispose d&apos;un droit d&apos;accès, de rectification, de portabilité et
            d&apos;effacement de ses données ou encore de limitation de traitement. Il peut
            également, pour des motifs légitimes, s&apos;opposer au traitement de ses données. Dans
            ce cas il doit contacter le prestataire :{" "}
            <a href="mailto:contact@fredelec.pro">contact@fredelec.pro</a>.
          </p>
          <h2>Garanties</h2>
          <h3>Exclusions</h3>
          <p>La garantie est exclue :</p>
          <ul>
            <li>
              Si les travaux réalisés qui satisfont à une utilisation normale ne conviennent pas à
              l&apos;utilisation spécifique qui en est faite et que cette utilisation n&apos;a pas
              été portée à la connaissance du prestataire au moment du devis.
            </li>
            <li>
              Si le résultat défectueux provient de l&apos;usure normale, ou d&apos;une négligence /
              défaut d&apos;entretien de la part du client, ou du fait de tiers.
            </li>
          </ul>
          <h2>Résiliation</h2>
          <p>
            Hormis le cas d&apos;une rétractation, en cas de résiliation unilatérale du fait du
            client avant le démarrage des travaux, le montant des acomptes versés sera conservé par
            le prestataire à titre d&apos;indemnisation, sans préjudice des frais supplémentaires
            qui pourraient être dus, sur justificatif, tels que coût des matériaux et matériels
            commandés ou fabriqués.
          </p>
          <h2>En cas de problème</h2>
          <h3>Amiable</h3>
          <p>
            En cas de différend, le client et le prestataire feront leurs meilleurs efforts pour le
            résoudre à l&apos;amiable.
          </p>
          <h3>Médiateur</h3>
          <p>
            Si le client est un particulier, en cas d&apos;échec d&apos;une résolution amiable, le
            client doit réaliser une réclamation auprès du prestataire, et peut ensuite saisir un
            médiateur : <a href="mailto:declarer-un-litige@cm2c.net">declarer-un-litige@cm2c.net</a>
            .
          </p>
          <h3>Tribunal</h3>
          <p>
            Tout litige relatif au devis, aux conditions générales et aux prestations prévues
            n&apos;ayant pas pu être résolu à l&apos;amiable sera porté auprès du Tribunal
            judiciaire de Brive-la-Gaillarde.
          </p>
          <h3>Droit applicable</h3>
          <p>Droit français.</p>
          <h2>Rétractation</h2>
          <h3>Principe</h3>
          <p>
            Si le client est un particulier, il bénéficie d&apos;un droit de rétractation durant 14
            jours à compter de la signature du devis joint aux présentes conditions. Il doit dans ce
            cas envoyer un courrier au prestataire dans les termes ci-dessous.
          </p>
          <h3>Contenu du courrier de rétractation</h3>
          <p>
            « Madame, Monsieur, j&apos;ai passé commande le même jour auprès de votre société (…)
            selon devis (…), pour un montant de (…). Je déclare utiliser mon droit de rétractation.
            En conséquence, je vous prie de me rembourser sans délai les sommes que je vous ai déjà
            versées ou de détruire le chèque que je vous ai adressé et / ou de ne pas prélever le
            montant de cette commande annulée, ainsi que de ne pas procéder à la livraison
            éventuellement prévue ».
          </p>
          <hr className="rule" style={{ margin: "4rem 0 2.5rem" }} />
          <h2 id="mentions">Mentions Légales</h2>
          <h3>1. Édition du site</h3>
          <p>
            Le présent site internet, accessible à l&apos;adresse{" "}
            <a href="https://fredelec.pro/">www.fredelec.pro</a>, est édité par l&apos;entreprise{" "}
            <strong>FRED ELEC</strong>, SASU au capital de 1 000 €, immatriculée au Registre du
            Commerce et des Sociétés de Brive sous le numéro SIREN 104 045 182, dont le siège social
            est sis 12 rue Abbé Charles LAIR, 19100 Brive-la-Gaillarde.
          </p>
          <h3>2. Responsable de publication</h3>
          <p>
            Le directeur de la publication et responsable du contenu éditorial est Frédéric Silva.
          </p>
          <h3>3. Hébergement du site</h3>
          <p>
            Ce site internet est hébergé par la société <strong>o2switch</strong>, SAS au capital de
            100 000 €, immatriculée au Registre du Commerce et des Sociétés de Clermont-Ferrand sous
            le numéro SIRET 510 906 707, dont le siège social est situé 222-224 Boulevard Gustave
            Flaubert, 63000 Clermont-Ferrand. Téléphone : 04 44 44 60 40.
          </p>
          <hr className="rule" style={{ margin: "4rem 0 2.5rem" }} />
          <h2 id="confidentialite">Politique de Confidentialité</h2>
          <h3>1. Collecte des données personnelles</h3>
          <p>
            Nous collectons uniquement les informations personnelles que vous nous fournissez
            volontairement via le formulaire de contact (nom, adresse email, téléphone). Ces
            informations sont nécessaires pour traiter vos demandes d&apos;études, de devis ou de
            rendez-vous.
          </p>
          <h3>2. Utilisation et transmission des données</h3>
          <p>
            Vos données personnelles sont uniquement destinées aux services administratifs et
            opérationnels de FRED ELEC. Elles ne sont en aucun cas vendues, cédées, louées ou
            divulguées à des tiers.
          </p>
          <h3>3. Vos droits</h3>
          <p>
            Conformément à la réglementation RGPD, vous disposez d&apos;un droit d&apos;accès, de
            rectification, de portabilité et de suppression de vos données personnelles. Vous pouvez
            exercer ce droit à tout moment en nous envoyant un e-mail à{" "}
            <a href="mailto:contact@fredelec.pro">contact@fredelec.pro</a>.
          </p>
        </div>
      </div>
    </section>
  );
}

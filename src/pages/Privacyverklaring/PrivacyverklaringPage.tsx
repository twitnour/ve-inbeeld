import { PageHero } from '../../components/content/PageHero/PageHero'
import { Section } from '../../components/Section/Section'
import { usePageMeta } from '../../hooks/usePageMeta'
import { businessInfo } from '../../lib/businessInfo'
import { paths } from '../../routes/paths'
import styles from './PrivacyverklaringPage.module.css'

/**
 * Full privacy statement, sourced from the site owner's official PDF
 * version (dated 3 december 2026) and reproduced here verbatim as the
 * canonical, linkable web page — rather than linking out to the PDF
 * itself. Every mention of the contact email/KvK number in the source
 * text is replaced with businessInfo.contactEmail/kvkNumber so this
 * page stays in sync with the values used everywhere else on the
 * site; everything else (section numbers, headings, wording) matches
 * the source document as closely as web formatting allows.
 */
export function PrivacyverklaringPage() {
  usePageMeta({
    title: 'Privacyverklaring | VE in Beeld',
    description:
      'VE in Beeld gaat zorgvuldig om met persoonsgegevens. Lees welke gegevens worden verwerkt, waarom dat gebeurt en welke rechten je hebt.',
  })

  return (
    <>
      <PageHero
        eyebrow="Privacyverklaring"
        title="Privacyverklaring"
        lead="VE in Beeld gaat zorgvuldig om met persoonsgegevens. In deze privacyverklaring lees je welke gegevens kunnen worden verwerkt, waarom dat gebeurt en welke rechten je hebt."
        breadcrumbs={[{ label: 'Home', to: paths.home }, { label: 'Privacyverklaring' }]}
        width="wide"
      />

      <Section tone="default" width="wide">
        <div className={styles.body}>
        <h2>1. Wie is verantwoordelijk?</h2>
        <p>
          VE in Beeld is de handelsnaam waaronder Marsha Lispet zelfstandig diensten
          aanbiedt op het gebied van trainingen, pedagogisch coach, beeldcoaching,
          workshops en advies.
        </p>
        <dl className={styles.companyInfo}>
          <dt>Bedrijfsnaam</dt>
          <dd>VE in Beeld</dd>
          <dt>Eigenaar</dt>
          <dd>Marsha Lispet</dd>
          <dt>Website</dt>
          <dd>www.veinbeeld.nl</dd>
          <dt>E-mailadres</dt>
          <dd>
            <a href={`mailto:${businessInfo.contactEmail}`}>{businessInfo.contactEmail}</a>
          </dd>
          <dt>KvK-nummer</dt>
          <dd>{businessInfo.kvkNumber}</dd>
        </dl>
        <p>
          Voor de persoonsgegevens die VE in Beeld voor de eigen bedrijfsvoering
          verwerkt, is VE in Beeld verwerkingsverantwoordelijke. Bij opdrachten voor een
          kinderopvangorganisatie of andere opdrachtgever kan VE in Beeld, afhankelijk
          van de gemaakte afspraken en de feitelijke werkzaamheden, optreden als
          verwerker. In dat geval worden de verantwoordelijkheden vastgelegd in een
          verwerkersovereenkomst.
        </p>

        <h2>2. Van wie verwerken wij persoonsgegevens?</h2>
        <p>
          VE in Beeld kan persoonsgegevens verwerken van (potentiële) opdrachtgevers,
          contactpersonen bij organisaties, pedagogisch professionals, gastouders,
          deelnemers aan trainingen en workshops, websitebezoekers en andere personen
          die contact opnemen.
        </p>
        <p>
          Bij beeldcoaching of observaties kunnen ook persoonsgegevens van kinderen en
          andere aanwezigen worden verwerkt, bijvoorbeeld wanneer zij herkenbaar in
          beeld of hoorbaar zijn. Dit gebeurt uitsluitend voor zover dit noodzakelijk is
          voor de afgesproken opdracht en volgens de afspraken met de opdrachtgever.
        </p>

        <h2>3. Welke persoonsgegevens kunnen wij verwerken?</h2>
        <p>Afhankelijk van de dienst en het contact kan het gaan om:</p>
        <ul>
          <li>naam, functie en organisatie;</li>
          <li>adres-, factuur- en contactgegevens, zoals e-mailadres en telefoonnummer;</li>
          <li>
            gegevens die nodig zijn voor offertes, opdrachten, planning, administratie en
            betalingen;
          </li>
          <li>
            informatie die je zelf verstrekt in e-mails, gesprekken, intakeformulieren of
            evaluaties;
          </li>
          <li>deelname- en voortgangsgegevens bij trainingen, coaching en workshops;</li>
          <li>observatieverslagen, coachingsnotities en feedback;</li>
          <li>
            foto-, video- en geluidsopnamen die in het kader van beeldcoaching worden
            gemaakt;
          </li>
          <li>
            technische gegevens die de website automatisch kan verwerken, zoals
            IP-adres en browsergegevens, voor zover de website deze registreert.
          </li>
        </ul>
        <p>
          VE in Beeld vraagt niet bewust om bijzondere persoonsgegevens, zoals medische
          gegevens. Als dergelijke informatie toch noodzakelijk blijkt voor een
          opdracht, worden hierover vooraf passende afspraken gemaakt en wordt
          beoordeeld of verwerking wettelijk is toegestaan.
        </p>

        <h2>4. Waarom verwerken wij persoonsgegevens en op welke grondslag?</h2>
        <p>
          Wij verwerken persoonsgegevens alleen voor een duidelijk omschreven doel en
          wanneer daarvoor een wettelijke grondslag bestaat. Dat kan zijn:
        </p>
        <ul>
          <li>
            <strong>Offertes, opdrachten en dienstverlening:</strong> om contact te
            onderhouden, een offerte op te stellen, afspraken uit te voeren en vragen te
            beantwoorden. Grondslag: uitvoering van een overeenkomst of voorbereidende
            stappen op verzoek van de betrokkene.
          </li>
          <li>
            <strong>Facturatie en administratie:</strong> om betalingen te verwerken en
            aan wettelijke administratieverplichtingen te voldoen. Grondslag: uitvoering
            van de overeenkomst en wettelijke verplichting.
          </li>
          <li>
            <strong>Coaching, training en evaluatie:</strong> om coaching, trainingen,
            workshops en advies zorgvuldig uit te voeren en de afgesproken voortgang te
            bespreken. Grondslag: uitvoering van de overeenkomst; waar nodig een andere
            passende grondslag die vooraf met de opdrachtgever wordt vastgesteld.
          </li>
          <li>
            <strong>Beeldcoaching:</strong> om afgesproken observaties en
            coachingsmomenten vast te leggen en deze met de bevoegde betrokkenen te
            bespreken. De grondslag en verantwoordelijkheidsverdeling worden vooraf met
            de opdrachtgever vastgelegd. Als toestemming de grondslag is, wordt die
            vooraf, specifiek en aantoonbaar geregeld.
          </li>
          <li>
            <strong>Website en beveiliging:</strong> om de website technisch te laten
            functioneren en te beveiligen. Voor niet-noodzakelijke cookies of
            vergelijkbare technieken wordt, indien wettelijk vereist, vooraf
            toestemming gevraagd.
          </li>
        </ul>

        <h2>5. Beeldcoaching en beeldmateriaal</h2>
        <p>
          Bij beeldcoaching kunnen video- en/of geluidsopnamen worden gemaakt van
          pedagogisch professionals en, afhankelijk van de opdracht, kinderen.
          Herkenbare beelden en stemmen zijn persoonsgegevens. Daarom gelden hiervoor
          extra zorgvuldige afspraken.
        </p>
        <p>
          Voorafgaand aan een opname worden met de opdrachtgever afspraken gemaakt over
          het doel, de betrokken personen, de grondslag, wie de beelden mag bekijken,
          hoe de beelden worden beveiligd, hoe lang ze worden bewaard en wanneer ze
          worden verwijderd. De opdrachtgever informeert betrokken medewerkers en
          ouders/verzorgers waar dat nodig is en regelt de vereiste rechtsgeldige
          grondslag. VE in Beeld maakt geen opnamen voor andere doeleinden dan de
          afgesproken opdracht.
        </p>
        <p>
          Beeldmateriaal wordt uitsluitend gebruikt voor de afgesproken coaching of
          evaluatie. VE in Beeld publiceert of gebruikt opnamen niet voor marketing,
          sociale media, voorbeelden, opleidingen of andere externe doeleinden, tenzij
          daarvoor vooraf afzonderlijk een geldige grondslag is geregeld.
        </p>
        <p>
          Als VE in Beeld voor een organisatie beelden verwerkt in opdracht van die
          organisatie, worden de afspraken vastgelegd in een verwerkersovereenkomst. De
          opdrachtgever blijft dan verantwoordelijk voor onder meer het bepalen van het
          doel en het informeren van betrokkenen, voor zover de wet die
          verantwoordelijkheid bij de opdrachtgever legt.
        </p>

        <h2>6. Delen van persoonsgegevens met anderen</h2>
        <p>
          VE in Beeld verkoopt persoonsgegevens niet aan derden. Gegevens kunnen alleen
          worden gedeeld wanneer dat noodzakelijk is voor de dienstverlening, wanneer
          dit wettelijk verplicht is of wanneer daarvoor een geldige grondslag bestaat.
        </p>
        <p>
          Voorbeelden van ontvangers of categorieën van ontvangers zijn de boekhouder of
          accountant, bank- en betaaldienstverleners, hosting- en
          e-maildienstverleners, softwareleveranciers en overheidsinstanties wanneer de
          wet dit vereist. Met partijen die namens VE in Beeld persoonsgegevens
          verwerken, worden waar nodig passende afspraken gemaakt, waaronder een
          verwerkersovereenkomst.
        </p>
        <p>
          Bij opdrachten waarbij VE in Beeld als verwerker optreedt, worden
          persoonsgegevens alleen verwerkt volgens de schriftelijke instructies van de
          opdrachtgever, behoudens wettelijke verplichtingen.
        </p>

        <h2>7. Doorgifte buiten de Europese Economische Ruimte</h2>
        <p>
          VE in Beeld streeft ernaar persoonsgegevens binnen de Europese Economische
          Ruimte (EER) te verwerken. Als een gebruikte dienstverlener gegevens buiten de
          EER verwerkt of daar toegang toe heeft, gebeurt dit alleen wanneer aan de
          wettelijke voorwaarden voor internationale doorgifte is voldaan, bijvoorbeeld
          door een adequaatheidsbesluit of passende waarborgen. De gebruikte
          dienstverleners en hun voorwaarden moeten hiervoor worden gecontroleerd.
        </p>

        <h2>8. Hoe lang bewaren wij persoonsgegevens?</h2>
        <p>
          VE in Beeld bewaart persoonsgegevens niet langer dan noodzakelijk voor het
          doel waarvoor ze zijn verzameld, tenzij een wettelijke bewaarplicht geldt of
          een langere termijn noodzakelijk is voor een geschil.
        </p>
        <ul>
          <li>
            <strong>Administratie en facturen:</strong> de fiscale bewaartermijn is in
            beginsel 7 jaar.
          </li>
          <li>
            <strong>Offertes en klantcommunicatie:</strong> zolang dit nodig is voor de
            afhandeling van de aanvraag, opdracht en eventuele vervolgvragen of
            geschillen.
          </li>
          <li>
            <strong>Coachingsverslagen en evaluaties:</strong> zolang dit noodzakelijk
            is voor de afgesproken dienstverlening en volgens de afspraken met de
            opdrachtgever.
          </li>
          <li>
            <strong>Beeld- en geluidsopnamen:</strong> volgens de vooraf schriftelijk
            vastgelegde bewaartermijn in de opdracht- of verwerkersovereenkomst. Na
            afloop worden de opnamen verwijderd, tenzij een wettelijke verplichting of
            een rechtmatig vastgelegde noodzaak anders vereist.
          </li>
        </ul>
        <p>
          De concrete bewaartermijnen voor coachingdossiers en beeldmateriaal worden per
          opdracht vastgesteld. Deze termijnen moeten aansluiten op de daadwerkelijke
          werkwijze van VE in Beeld en de afspraken met de opdrachtgever.
        </p>

        <h2>9. Beveiliging van persoonsgegevens</h2>
        <p>
          VE in Beeld neemt passende technische en organisatorische maatregelen om
          persoonsgegevens te beschermen tegen verlies, onbevoegde toegang, misbruik of
          onrechtmatige verwerking. Denk aan het beperken van toegang tot gegevens, het
          zorgvuldig omgaan met apparatuur en bestanden en het gebruik van passende
          beveiligingsmaatregelen bij opslag en verzending.
        </p>
        <p>
          Toegang tot beeldmateriaal wordt beperkt tot personen die dit voor de
          afgesproken coaching nodig hebben. Beeldmateriaal wordt niet via openbare
          kanalen gedeeld. De concrete beveiligingsmaatregelen worden afgestemd op de
          gebruikte apparatuur, opslagdiensten en afspraken met de opdrachtgever.
        </p>

        <h2>10. Cookies en websitebezoek</h2>
        <p>
          De website www.veinbeeld.nl kan functionele cookies of vergelijkbare
          technieken gebruiken die nodig zijn voor het goed functioneren en beveiligen
          van de website. Als analytische of marketingcookies worden gebruikt die niet
          strikt noodzakelijk zijn, wordt daarvoor vooraf toestemming gevraagd wanneer
          dat wettelijk verplicht is.
        </p>
        <p>
          Welke cookies daadwerkelijk worden geplaatst, hangt af van de inrichting van
          de website en de gebruikte plug-ins of diensten. De actuele
          cookie-instellingen en eventuele cookiebanner moeten hiermee overeenkomen.
        </p>

        <h2>11. Jouw privacyrechten</h2>
        <p>Je hebt, binnen de voorwaarden van de AVG, het recht om:</p>
        <ul>
          <li>inzage te vragen in de persoonsgegevens die wij van je verwerken;</li>
          <li>onjuiste gegevens te laten corrigeren;</li>
          <li>gegevens te laten verwijderen wanneer dat wettelijk mogelijk is;</li>
          <li>de verwerking te laten beperken;</li>
          <li>bezwaar te maken tegen een verwerking die is gebaseerd op een gerechtvaardigd belang;</li>
          <li>
            gegevens die je zelf hebt verstrekt, in bepaalde gevallen over te laten
            dragen (dataportabiliteit);
          </li>
          <li>
            toestemming in te trekken wanneer de verwerking op toestemming is
            gebaseerd. Het intrekken van toestemming heeft geen terugwerkende kracht.
          </li>
        </ul>
        <p>
          Je kunt een verzoek indienen via{' '}
          <a href={`mailto:${businessInfo.contactEmail}`}>{businessInfo.contactEmail}</a>.
          Om zeker te weten dat het verzoek van jou afkomstig is, kan VE in Beeld
          aanvullende informatie vragen. Stuur geen kopie van je identiteitsbewijs mee,
          tenzij dit echt noodzakelijk is; als identificatie nodig is, worden onnodige
          gegevens afgeschermd. Wij reageren binnen de wettelijke termijn.
        </p>

        <h2>12. Klachten</h2>
        <p>
          Heb je een vraag of klacht over de manier waarop VE in Beeld met
          persoonsgegevens omgaat? Neem dan contact op via{' '}
          <a href={`mailto:${businessInfo.contactEmail}`}>{businessInfo.contactEmail}</a>.
          Je hebt daarnaast het recht om een klacht in te dienen bij de Autoriteit
          Persoonsgegevens via{' '}
          <a href="https://www.autoriteitpersoonsgegevens.nl" target="_blank" rel="noreferrer noopener">
            www.autoriteitpersoonsgegevens.nl
          </a>
          .
        </p>

        <h2>13. Geautomatiseerde besluitvorming</h2>
        <p>
          VE in Beeld neemt geen besluiten op basis van uitsluitend geautomatiseerde
          verwerkingen, waaronder profilering, die rechtsgevolgen hebben voor personen
          of hen anderszins aanzienlijk treffen.
        </p>

        <h2>14. Wijzigingen in deze privacyverklaring</h2>
        <p>
          VE in Beeld kan deze privacyverklaring aanpassen wanneer de dienstverlening,
          werkwijze of wetgeving verandert. De meest actuele versie wordt gepubliceerd
          op www.veinbeeld.nl.
        </p>
        <p>
          <strong>Laatste wijziging:</strong> 3 december 2026
        </p>
        </div>
      </Section>
    </>
  )
}

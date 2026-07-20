import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, FileText, UserCheck, Database, Eye, Scale, Share2, Server,
  Globe, Lock, Clock, Cookie, Users, AlertTriangle, Bell, ArrowLeft
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';

const PrivacyPolicyPage = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const content = language === 'fr' ? {
    title: 'Politique de confidentialité',
    lastUpdate: 'Protection des renseignements personnels · Version 1.0 — En vigueur le 20 juillet 2026',
    backHome: 'Retour à l\'accueil',
    footer: '© 2026 ProFireManager inc. — Gestion intelligente des services incendie.',
    sections: [
      {
        icon: Shield,
        title: 'Engagement et cadre légal',
        content: 'ProFireManager inc. (« ProFireManager », « nous ») accorde une grande importance à la protection des renseignements personnels. La présente politique explique, en termes clairs, quels renseignements sont recueillis dans le cadre de l\'utilisation de la solution ProFireManager, à quelles fins, comment ils sont protégés, avec qui ils peuvent être partagés, où ils sont hébergés et quels sont les droits des personnes concernées. Elle est établie conformément à la Loi 25 et à la Loi sur la protection des renseignements personnels dans le secteur privé (RLRQ, c. P-39.1).'
      },
      {
        icon: FileText,
        title: '1. Champ d\'application et rôle de ProFireManager',
        intro: 'ProFireManager édite et exploite une solution logicielle de gestion des services de sécurité incendie, offerte en mode logiciel-service (SaaS) et accessible en versions Web, iOS et Android. La présente politique s\'applique :',
        items: [
          { label: 'À l\'application ProFireManager', text: ': accessible à l\'adresse www.profiremanager.ca (espace client), au moyen de laquelle sont recueillies et traitées les données du client, y compris les renseignements personnels et confidentiels;' },
          { label: 'Au site vitrine', text: ': www.profiremanager.com, site de présentation de l\'entreprise, par l\'entremise duquel peuvent être recueillis des renseignements limités (par exemple au moyen d\'un formulaire de contact).' }
        ],
        note: 'Dans le cadre de la prestation de ses services à un organisme client (municipalité, régie ou service de sécurité incendie), ProFireManager agit à titre de fournisseur de services qui traite les renseignements personnels pour le compte du client. Les données demeurent en tout temps la propriété du client, qui en conserve la maîtrise et détermine les finalités du traitement. ProFireManager ne les utilise que pour fournir, sécuriser et faire évoluer la solution, ainsi que pour fournir le soutien, et jamais à ses propres fins.'
      },
      {
        icon: UserCheck,
        title: '2. Responsable de la protection des renseignements personnels',
        content: 'La personne responsable de la protection des renseignements personnels chez ProFireManager veille au respect de la présente politique et traite les demandes et les questions relatives aux renseignements personnels :',
        company: {
          name: 'Guillaume Dubeau, administrateur',
          address: 'Responsable de la protection des renseignements personnels',
          city: 'ProFireManager inc., 351, rue Jean-Louis Boudreau, Granby (Québec) J2H 0A3',
          email: 'guillaume.dubeau@profiremanager.ca',
          phone: '450 330-3648'
        }
      },
      {
        icon: Database,
        title: '3. Renseignements personnels recueillis',
        intro: 'Selon les modules retenus par le client, la solution peut traiter les catégories de renseignements suivantes :',
        items: [
          { label: 'Identification et coordonnées', text: '— nom, prénom, adresse, numéro de téléphone, adresse courriel;' },
          { label: 'Renseignements d\'emploi', text: '— dossier du personnel, fonction et grade, disponibilités, présences, formations, certifications et qualifications;' },
          { label: 'Interventions', text: '— participation du personnel aux interventions et activités du service;' },
          { label: 'Rémunération', text: '— le cas échéant, renseignements nécessaires au calcul de la paie;' },
          { label: 'Prévention', text: '— le cas échéant, renseignements liés aux inspections et activités de prévention;' },
          { label: 'Données de compte et de connexion', text: '— identifiants, journaux d\'accès et d\'opérations, à des fins de sécurité et de traçabilité.' }
        ],
        note: 'Certains de ces renseignements peuvent être de nature sensible. Ils font l\'objet de mesures de protection renforcées et d\'un accès restreint.'
      },
      {
        icon: Eye,
        title: '4. Finalités de la collecte et de l\'utilisation',
        intro: 'Les renseignements personnels sont utilisés uniquement aux fins suivantes :',
        items: [
          'fournir les fonctionnalités de la solution (gestion du personnel, interventions, paie, prévention et autres modules retenus);',
          'gérer l\'authentification, les accès et les droits des utilisateurs;',
          'assurer la sécurité, l\'intégrité, la traçabilité et la continuité du service;',
          'fournir le soutien technique et répondre aux demandes;',
          'respecter les obligations légales et réglementaires applicables.'
        ]
      },
      {
        icon: FileText,
        title: '5. Moyens de collecte',
        items: [
          { label: 'Saisie dans l\'application', text: '— par le client et ses utilisateurs autorisés dans l\'application ProFireManager (www.profiremanager.ca);' },
          { label: 'Migration de données', text: '— à la demande du client, importation des données d\'un système antérieur (par exemple le logiciel Première Ligne);' },
          { label: 'Journaux techniques', text: '— générés automatiquement lors de l\'utilisation de la solution;' },
          { label: 'Site vitrine', text: '— formulaires de contact et témoins de connexion sur www.profiremanager.com (voir la section 12).' }
        ]
      },
      {
        icon: Scale,
        title: '6. Fondement du traitement et consentement',
        content: 'Les renseignements traités au moyen de la solution le sont pour le compte du client, dans le cadre du contrat de service. Le client demeure responsable d\'obtenir, lorsque requis, le consentement des personnes concernées et de les informer du traitement. Pour les renseignements recueillis par le site Web, le traitement repose sur le consentement de la personne ou sur l\'intérêt légitime de répondre à sa demande.'
      },
      {
        icon: Share2,
        title: '7. Communication à des tiers et fournisseurs',
        intro: 'ProFireManager ne vend pas de renseignements personnels et ne les communique pas à des fins de marketing. Les renseignements ne sont communiqués que lorsque cela est nécessaire aux finalités décrites, avec le consentement requis, ou lorsque la loi l\'exige. ProFireManager fait appel à des fournisseurs qui traitent des renseignements en son nom, notamment :',
        items: [
          { label: 'Microsoft Azure', text: '— hébergement de l\'infrastructure infonuagique (centres de données au Canada);' },
          { label: 'MongoDB Atlas', text: '— service de base de données (centres de données au Canada);' },
          'le cas échéant, des fournisseurs techniques (par exemple pour l\'envoi de courriels transactionnels).'
        ],
        note: 'Lorsque le client active des intégrations avec des systèmes tiers (par exemple Nethris ou Employeur D), les échanges de données s\'effectuent à sa demande et sous sa responsabilité. Tous les fournisseurs de ProFireManager sont liés par des engagements de confidentialité et doivent offrir une protection équivalente à celle prévue par la présente politique.'
      },
      {
        icon: Server,
        title: '8. Hébergement et résidence des données',
        content: 'L\'ensemble de la solution (application et données) est hébergé sur une infrastructure infonuagique gérée par ProFireManager, reposant sur Microsoft Azure et MongoDB Atlas, dans des centres de données situés au Canada. L\'infrastructure est redondante et surveillée en continu.'
      },
      {
        icon: Globe,
        title: '9. Communication à l\'extérieur du Québec',
        content: 'Les renseignements sont hébergés au Canada. ProFireManager ne communique pas de renseignements personnels à l\'extérieur du Québec sans avoir préalablement réalisé une évaluation des facteurs relatifs à la vie privée (EFVP) confirmant que les renseignements bénéficieront d\'une protection adéquate, conformément à la Loi 25.'
      },
      {
        icon: Lock,
        title: '10. Sécurité des renseignements',
        intro: 'ProFireManager met en œuvre des mesures de sécurité physiques, techniques et organisationnelles adaptées à la sensibilité des renseignements :',
        items: [
          { label: 'Chiffrement', text: '— des communications en transit (HTTPS/TLS) et des données au repos;' },
          { label: 'Authentification renforcée', text: '— accès protégé par une authentification à deux facteurs (2FA);' },
          { label: 'Accès par rôles', text: '— droits attribués selon le principe du moindre privilège;' },
          { label: 'Gestion des comptes', text: '— création, modification et désactivation contrôlées;' },
          { label: 'Journalisation', text: '— enregistrement des accès et des opérations à des fins de traçabilité;' },
          { label: 'Sauvegardes', text: '— copies de sécurité chiffrées quotidiennes;' },
          { label: 'Correctifs', text: '— mises à jour de sécurité appliquées en continu, sans intervention du client.' }
        ]
      },
      {
        icon: Clock,
        title: '11. Conservation et destruction',
        content: 'Les renseignements personnels sont conservés le temps nécessaire à la réalisation des finalités et pendant la durée du contrat de service, puis pendant la période requise par les obligations légales applicables. À la fin du contrat, les données sont, selon l\'entente convenue avec le client, restituées dans un format structuré puis détruites de façon sécuritaire, ou anonymisées lorsque leur conservation à des fins compatibles est requise.'
      },
      {
        icon: Cookie,
        title: '12. Témoins de connexion (cookies) du site Web',
        content: 'Le site vitrine www.profiremanager.com peut utiliser des témoins nécessaires à son bon fonctionnement ainsi que, le cas échéant, des témoins de mesure d\'audience. La personne peut configurer son navigateur pour être avisée de la présence de témoins, les refuser ou les supprimer. Le refus des témoins non essentiels n\'empêche pas la consultation du site. L\'accès à l\'application ProFireManager (www.profiremanager.ca) requiert pour sa part les témoins strictement nécessaires à l\'authentification et à la sécurité de la session.'
      },
      {
        icon: Users,
        title: '13. Droits des personnes concernées',
        intro: 'Sous réserve des conditions prévues par la loi, toute personne concernée peut exercer les droits suivants à l\'égard des renseignements qui la concernent :',
        items: [
          { label: 'Accès', text: 'et information sur les renseignements détenus;' },
          { label: 'Rectification', text: 'd\'un renseignement inexact, incomplet ou équivoque;' },
          { label: 'Retrait du consentement', text: ', lorsque le traitement repose sur celui-ci;' },
          { label: 'Portabilité', text: '— obtenir, dans un format technologique structuré et couramment utilisé, les renseignements informatisés fournis;' },
          { label: 'Cessation de la diffusion / désindexation', text: ', dans les cas prévus par la loi.' }
        ],
        note: 'Lorsque les renseignements sont traités pour le compte d\'un organisme client, les demandes sont normalement adressées à ce dernier, qui en est responsable; ProFireManager l\'assiste et achemine sans délai toute demande reçue. Une demande peut aussi être transmise au responsable indiqué à la section 2.'
      },
      {
        icon: AlertTriangle,
        title: '14. Incidents de confidentialité',
        content: 'ProFireManager a mis en place une procédure de détection, d\'endiguement et de consignation des incidents de confidentialité et tient un registre à cet effet. En cas d\'incident présentant un risque de préjudice sérieux, ProFireManager en informe le client dans les meilleurs délais et prête assistance aux notifications requises à la Commission d\'accès à l\'information et aux personnes concernées, conformément à la Loi 25.'
      },
      {
        icon: Scale,
        title: '15. Évaluation des facteurs relatifs à la vie privée',
        content: 'Une évaluation des facteurs relatifs à la vie privée (EFVP) est réalisée dans le cadre de l\'implantation de la solution, ainsi que pour tout projet le requérant (notamment en cas de communication de renseignements à l\'extérieur du Québec), conformément à la Loi 25.'
      },
      {
        icon: FileText,
        title: '16. Modifications de la politique',
        content: 'La présente politique peut être modifiée pour tenir compte de l\'évolution de la solution ou du cadre légal. La version à jour est publiée sur le site www.profiremanager.com, avec la date de dernière mise à jour. Les modifications importantes sont communiquées aux clients.'
      },
      {
        icon: Bell,
        title: '17. Questions et plaintes',
        content: 'Pour toute question, demande d\'accès ou plainte relative à la protection des renseignements personnels, communiquez avec le responsable indiqué à la section 2. Une personne insatisfaite du traitement de sa demande peut porter plainte auprès de la Commission d\'accès à l\'information du Québec (www.cai.gouv.qc.ca).',
        company: {
          name: 'Guillaume Dubeau, administrateur',
          address: 'ProFireManager inc., 351, rue Jean-Louis Boudreau',
          city: 'Granby (Québec) J2H 0A3',
          email: 'guillaume.dubeau@profiremanager.ca',
          phone: '450 330-3648'
        }
      }
    ]
  } : {
    title: 'Privacy Policy',
    lastUpdate: 'Personal information protection · Version 1.0 — Effective July 20, 2026',
    backHome: 'Back to Home',
    footer: '© 2026 ProFireManager Inc. — Smart management for fire services.',
    sections: [
      {
        icon: Shield,
        title: 'Our commitment and legal framework',
        content: 'ProFireManager Inc. ("ProFireManager", "we") places great importance on the protection of personal information. This policy explains, in clear terms, what information is collected in connection with the use of the ProFireManager solution, for what purposes, how it is protected, with whom it may be shared, where it is hosted and what rights the individuals concerned have. It is established in accordance with Quebec\'s Law 25 and the Act respecting the protection of personal information in the private sector (CQLR, c. P-39.1).'
      },
      {
        icon: FileText,
        title: '1. Scope and role of ProFireManager',
        intro: 'ProFireManager develops and operates a management software solution for fire and rescue services, offered as software-as-a-service (SaaS) and available in Web, iOS and Android versions. This policy applies:',
        items: [
          { label: 'To the ProFireManager application', text: ': accessible at www.profiremanager.ca (client space), through which client data is collected and processed, including personal and confidential information;' },
          { label: 'To the marketing website', text: ': www.profiremanager.com, the company\'s presentation site, through which limited information may be collected (for example via a contact form).' }
        ],
        note: 'In providing its services to a client organization (municipality, board or fire service), ProFireManager acts as a service provider that processes personal information on the client\'s behalf. The data remains at all times the property of the client, who retains control over it and determines the purposes of the processing. ProFireManager uses it only to provide, secure and improve the solution, and to provide support, never for its own purposes.'
      },
      {
        icon: UserCheck,
        title: '2. Person responsible for the protection of personal information',
        content: 'The person responsible for the protection of personal information at ProFireManager ensures compliance with this policy and handles requests and questions relating to personal information:',
        company: {
          name: 'Guillaume Dubeau, Administrator',
          address: 'Person responsible for the protection of personal information',
          city: 'ProFireManager Inc., 351 Jean-Louis Boudreau Street, Granby (Quebec) J2H 0A3',
          email: 'guillaume.dubeau@profiremanager.ca',
          phone: '450 330-3648'
        }
      },
      {
        icon: Database,
        title: '3. Personal information collected',
        intro: 'Depending on the modules selected by the client, the solution may process the following categories of information:',
        items: [
          { label: 'Identification and contact details', text: '— last name, first name, address, phone number, email address;' },
          { label: 'Employment information', text: '— personnel file, position and rank, availability, attendance, training, certifications and qualifications;' },
          { label: 'Incidents', text: '— staff participation in the service\'s incidents and activities;' },
          { label: 'Compensation', text: '— where applicable, information necessary to calculate payroll;' },
          { label: 'Prevention', text: '— where applicable, information related to inspections and prevention activities;' },
          { label: 'Account and login data', text: '— identifiers, access and operation logs, for security and traceability purposes.' }
        ],
        note: 'Some of this information may be sensitive. It is subject to enhanced protection measures and restricted access.'
      },
      {
        icon: Eye,
        title: '4. Purposes of collection and use',
        intro: 'Personal information is used solely for the following purposes:',
        items: [
          'provide the features of the solution (personnel management, incidents, payroll, prevention and other selected modules);',
          'manage user authentication, access and rights;',
          'ensure the security, integrity, traceability and continuity of the service;',
          'provide technical support and respond to requests;',
          'comply with applicable legal and regulatory obligations.'
        ]
      },
      {
        icon: FileText,
        title: '5. Means of collection',
        items: [
          { label: 'Entry in the application', text: '— by the client and its authorized users in the ProFireManager application (www.profiremanager.ca);' },
          { label: 'Data migration', text: '— at the client\'s request, importing data from a previous system (for example the Première Ligne software);' },
          { label: 'Technical logs', text: '— automatically generated when using the solution;' },
          { label: 'Marketing website', text: '— contact forms and cookies on www.profiremanager.com (see section 12).' }
        ]
      },
      {
        icon: Scale,
        title: '6. Basis for processing and consent',
        content: 'Information processed through the solution is processed on the client\'s behalf, under the service contract. The client remains responsible for obtaining, where required, the consent of the individuals concerned and informing them of the processing. For information collected through the website, processing is based on the person\'s consent or on the legitimate interest of responding to their request.'
      },
      {
        icon: Share2,
        title: '7. Sharing with third parties and providers',
        intro: 'ProFireManager does not sell personal information and does not share it for marketing purposes. Information is shared only when necessary for the purposes described, with the required consent, or when required by law. ProFireManager relies on providers that process information on its behalf, including:',
        items: [
          { label: 'Microsoft Azure', text: '— cloud infrastructure hosting (data centres in Canada);' },
          { label: 'MongoDB Atlas', text: '— database service (data centres in Canada);' },
          'where applicable, technical providers (for example for sending transactional emails).'
        ],
        note: 'When the client activates integrations with third-party systems (for example Nethris or Employeur D), data exchanges take place at the client\'s request and under its responsibility. All ProFireManager providers are bound by confidentiality commitments and must offer protection equivalent to that provided for in this policy.'
      },
      {
        icon: Server,
        title: '8. Hosting and data residency',
        content: 'The entire solution (application and data) is hosted on cloud infrastructure managed by ProFireManager, based on Microsoft Azure and MongoDB Atlas, in data centres located in Canada. The infrastructure is redundant and continuously monitored.'
      },
      {
        icon: Globe,
        title: '9. Disclosure outside Quebec',
        content: 'Information is hosted in Canada. ProFireManager does not disclose personal information outside Quebec without first carrying out a privacy impact assessment (PIA) confirming that the information will receive adequate protection, in accordance with Law 25.'
      },
      {
        icon: Lock,
        title: '10. Security of information',
        intro: 'ProFireManager implements physical, technical and organizational security measures appropriate to the sensitivity of the information:',
        items: [
          { label: 'Encryption', text: '— of communications in transit (HTTPS/TLS) and data at rest;' },
          { label: 'Strong authentication', text: '— access protected by two-factor authentication (2FA);' },
          { label: 'Role-based access', text: '— rights granted according to the principle of least privilege;' },
          { label: 'Account management', text: '— controlled creation, modification and deactivation;' },
          { label: 'Logging', text: '— recording of access and operations for traceability;' },
          { label: 'Backups', text: '— daily encrypted backups;' },
          { label: 'Patching', text: '— security updates applied continuously, without client intervention.' }
        ]
      },
      {
        icon: Clock,
        title: '11. Retention and destruction',
        content: 'Personal information is retained for as long as necessary to fulfill the purposes and for the duration of the service contract, then for the period required by applicable legal obligations. At the end of the contract, the data is, according to the agreement reached with the client, returned in a structured format then securely destroyed, or anonymized where its retention for compatible purposes is required.'
      },
      {
        icon: Cookie,
        title: '12. Website cookies',
        content: 'The marketing website www.profiremanager.com may use cookies necessary for its proper operation as well as, where applicable, audience-measurement cookies. Individuals can configure their browser to be notified of cookies, refuse them or delete them. Refusing non-essential cookies does not prevent browsing the site. Access to the ProFireManager application (www.profiremanager.ca) requires the cookies strictly necessary for authentication and session security.'
      },
      {
        icon: Users,
        title: '13. Rights of the individuals concerned',
        intro: 'Subject to the conditions provided by law, any individual concerned may exercise the following rights with respect to the information concerning them:',
        items: [
          { label: 'Access', text: 'and information about the information held;' },
          { label: 'Correction', text: 'of inaccurate, incomplete or ambiguous information;' },
          { label: 'Withdrawal of consent', text: ', where the processing is based on it;' },
          { label: 'Portability', text: '— obtain, in a structured and commonly used technological format, the computerized information provided;' },
          { label: 'Cessation of dissemination / de-indexing', text: ', in the cases provided by law.' }
        ],
        note: 'When information is processed on behalf of a client organization, requests are normally addressed to that organization, which is responsible for it; ProFireManager assists it and forwards without delay any request received. A request may also be sent to the person in charge indicated in section 2.'
      },
      {
        icon: AlertTriangle,
        title: '14. Confidentiality incidents',
        content: 'ProFireManager has established a procedure for detecting, containing and recording confidentiality incidents and maintains a register for this purpose. In the event of an incident presenting a risk of serious harm, ProFireManager informs the client as soon as possible and assists with the notifications required to the Commission d\'accès à l\'information and to the individuals concerned, in accordance with Law 25.'
      },
      {
        icon: Scale,
        title: '15. Privacy impact assessment',
        content: 'A privacy impact assessment (PIA) is carried out as part of the implementation of the solution, as well as for any project requiring it (in particular in the event of disclosure of information outside Quebec), in accordance with Law 25.'
      },
      {
        icon: FileText,
        title: '16. Changes to the policy',
        content: 'This policy may be amended to reflect changes in the solution or the legal framework. The current version is published on www.profiremanager.com, with the date of the last update. Significant changes are communicated to clients.'
      },
      {
        icon: Bell,
        title: '17. Questions and complaints',
        content: 'For any question, access request or complaint regarding the protection of personal information, contact the person in charge indicated in section 2. A person dissatisfied with the handling of their request may file a complaint with the Commission d\'accès à l\'information du Québec (www.cai.gouv.qc.ca).',
        company: {
          name: 'Guillaume Dubeau, Administrator',
          address: 'ProFireManager Inc., 351 Jean-Louis Boudreau Street',
          city: 'Granby (Quebec) J2H 0A3',
          email: 'guillaume.dubeau@profiremanager.ca',
          phone: '450 330-3648'
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header Spacer */}
      <div className="h-20"></div>

      {/* Back Button */}
      <div className="container mx-auto px-6 py-6">
        <Button
          onClick={() => navigate('/')}
          variant="outline"
          className="flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          {content.backHome}
        </Button>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pb-20">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden">
          {/* Title Section */}
          <div className="bg-gradient-to-r from-[#D9072B] to-[#B00623] text-white p-8">
            <h1 className="text-4xl font-bold mb-2">{content.title}</h1>
            <p className="text-white/80">{content.lastUpdate}</p>
          </div>

          {/* Body */}
          <div className="p-8 space-y-8">
            {content.sections.map((section, idx) => {
              const Icon = section.icon;
              return (
                <section key={idx}>
                  <div className="flex items-center gap-3 mb-4">
                    {Icon && <Icon className="w-6 h-6 text-[#D9072B]" />}
                    <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                  </div>

                  {section.content && (
                    <p className="text-gray-700 leading-relaxed mb-4">{section.content}</p>
                  )}

                  {section.company && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">
                        <strong>{section.company.name}</strong><br />
                        {section.company.address}<br />
                        {section.company.city}<br />
                        Courriel : <a href={`mailto:${section.company.email}`} className="text-[#D9072B] hover:underline">{section.company.email}</a><br />
                        {section.company.phone && <>Téléphone : {section.company.phone}</>}
                      </p>
                    </div>
                  )}

                  {section.intro && (
                    <p className="text-gray-700 mb-4">{section.intro}</p>
                  )}

                  {section.items && (
                    <ul className="space-y-3 text-gray-700">
                      {section.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#D9072B] mt-1">•</span>
                          {typeof item === 'string' ? (
                            <span>{item}</span>
                          ) : (
                            <span>
                              <strong>{item.label}</strong> {item.text}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.note && (
                    <p className="text-gray-700 leading-relaxed mt-4">{section.note}</p>
                  )}
                </section>
              );
            })}

            {content.footer && (
              <p className="text-center text-sm text-gray-500 pt-6 border-t border-gray-200">
                {content.footer}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;

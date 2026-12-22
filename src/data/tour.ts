import properties from '../assets/tour/properties.png';
import leases from '../assets/tour/leases.png';
import work from '../assets/tour/work.png';
import repairs from '../assets/tour/repairs.png';
import inspections from '../assets/tour/inspections.png';
import reports from '../assets/tour/reports.png';

export const tour = [
  {
    id: 'properties', image: properties,
    en: ['Properties', 'Which units are vacant?', 'Filter by city, property type or occupancy. Brookfield Terraces has 16 units and no vacancies. Cedar Point Mall has two vacancies in a building of 20 units.', 'The property list shows each building’s unit count and vacancies.'],
    fr: ['Biens', 'Quels locaux sont libres ?', 'Filtrez les biens par ville, par type ou par taux d’occupation. Les 16 logements de Brookfield Terraces sont occupés. À Cedar Point Mall, 2 locaux sur 20 sont libres.', 'La liste indique le nombre total de locaux et le nombre de locaux libres par immeuble.']
  },
  {
    id: 'payments', image: work,
    en: ['Payments', 'Which payments need checking?', 'Five proofs of payment are waiting for review. Open a submission to check the amount and payment method against your records. The next two columns show statements and payments to owners awaiting action.', 'The command centre shows five payment submissions and two empty landlord queues.'],
    fr: ['Paiements', 'Quels paiements faut-il vérifier ?', 'Cinq justificatifs attendent une vérification. Ouvrez chaque envoi pour comparer le montant et le mode de paiement à vos relevés. Les deux colonnes suivantes concernent les décomptes et les versements aux propriétaires.', 'Le tableau de bord affiche cinq justificatifs à vérifier et deux listes vides.']
  },
  {
    id: 'leases', image: leases,
    en: ['Leases', 'Whose lease is ending soon?', 'Find the tenant, unit and end date together. The threshold tells you how far ahead the reminder was raised. Here, the team can start renewal calls 60 days before the December deadline.', 'The expiry queue lists units with leases ending on 31 December and shows the reminder period.'],
    fr: ['Baux', 'Quels baux arrivent à échéance ?', 'Repérez le locataire, le local et la date de fin du bail. Le délai indique quand le rappel a été déclenché. Ici, l’équipe peut entamer les discussions 60 jours avant l’échéance de décembre.', 'La liste des baux qui expirent le 31 décembre précise le délai de rappel.']
  },
  {
    id: 'maintenance', image: repairs,
    en: ['Repairs', 'Which repair needs attention first?', 'A damp patch at Brookfield Terraces still needs assessment. A cooker repair at Cedar Point Mall is already under way. Open a request to see the work behind its status.', 'Urgent repairs appear alongside their property, unit and current status.'],
    fr: ['Entretien', 'Quelle réparation traiter en premier ?', 'À Brookfield Terraces, une trace d’humidité reste à examiner. À Cedar Point Mall, la réparation d’une cuisinière est en cours. Ouvrez la demande pour consulter le détail de l’intervention.', 'Les demandes urgentes indiquent le bien, le local et l’état des travaux.']
  },
  {
    id: 'inspections', image: inspections,
    en: ['Inspections', 'Which visits still need a review?', 'Check the upcoming inspection at Maple Heights, then find the disputed move-out inspection at Brookfield Terraces. Open the record to review the findings before closing it.', 'Scheduled visits and move-out inspections appear with their review status.'],
    fr: ['Inspections', 'Quelles visites restent à examiner ?', 'Consultez la prochaine visite à Maple Heights, puis retrouvez l’état des lieux de sortie contesté à Brookfield Terraces. Examinez les observations avant de clôturer le dossier.', 'Le calendrier indique les visites prévues et le statut des états des lieux de sortie.']
  },
  {
    id: 'reports', image: reports,
    en: ['Reports', 'How long has rent been overdue?', 'The arrears report groups unpaid balances by tenant. Choose aged arrears to see how long each balance has been outstanding, or collections to check payments over a date range.', 'The report catalogue includes arrears, collections, commission, deposits and occupancy.'],
    fr: ['Rapports', 'Depuis quand les loyers sont-ils impayés ?', 'Le rapport des impayés regroupe les soldes par locataire. La balance âgée les classe par ancienneté. Pour vérifier les paiements reçus sur une période, consultez le rapport des encaissements.', 'Le catalogue propose des rapports sur les impayés, les encaissements, les commissions, les dépôts et l’occupation.']
  }
];

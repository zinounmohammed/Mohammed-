import { FileText, Award, Heart, Clock, Users, ShieldCheck } from 'lucide-react';

export const PROFILE_DATA = {
  name: "Mohammed Zinoun",
  title: "Candidat à l'Ausbildung en Soins Infirmiers",
  // Note: The prompt provided a Canva View link. For the img src, we use a placeholder as Canva links aren't direct image sources.
  // In a real scenario, this would be a direct path to a .jpg/.png
  imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", 
  canvaProfileLink: "https://www.canva.com/design/DAFIQFsEK78/15Ad3_rRCXNa_Dr2_jtwoQ/view?utm_content=DAFIQFsEK78&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h5f3171aba4",
  description: "Infirmier avec 3 mois d'expérience en accueil (réception) et 3 mois en urgences. Motivé à intégrer le système de santé allemand pour l'Ausbildung, ayant déjà atteint le niveau de langue B2.",
  email: "zinounmohammed19990930@gmail.com",
  whatsapp: "https://wa.me/212641367654",
  youtubeVideo: "https://www.youtube.com/embed/wa6iAIMauLM"
};

export const SOFT_SKILLS = [
  {
    id: 1,
    title: "Empathie",
    description: "Soutien psychologique des patients",
    icon: Heart
  },
  {
    id: 2,
    title: "Résilience",
    description: "Gestion efficace des situations d'urgence",
    icon: ShieldCheck
  },
  {
    id: 3,
    title: "Travail en Équipe",
    description: "Communication interculturelle",
    icon: Users
  },
  {
    id: 4,
    title: "Fiabilité",
    description: "Respect strict des protocoles (Pünktlichkeit)",
    icon: Clock
  }
];

export const DOCUMENTS = [
  {
    id: 1,
    title: "CV Europass",
    icon: FileText,
    viewLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4",
    downloadLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4"
  },
  {
    id: 2,
    title: "Diplôme d'Infirmier",
    icon: Award,
    viewLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4",
    downloadLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4"
  },
  {
    id: 3,
    title: "Certificat Allemand B2",
    icon: Award,
    viewLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4",
    downloadLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4"
  },
  {
    id: 4,
    title: "Certificat de Travail",
    icon: FileText,
    viewLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4",
    downloadLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4"
  },
  {
    id: 5,
    title: "Recommandation",
    icon: FileText,
    viewLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4",
    downloadLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4"
  },
  {
    id: 6,
    title: "Carte d'Identité",
    icon: FileText,
    viewLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4",
    downloadLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4"
  },
  {
    id: 7,
    title: "Attestation de Stage",
    icon: FileText,
    viewLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4",
    downloadLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4"
  },
  {
    id: 8,
    title: "Formulaire de Demande",
    icon: FileText,
    viewLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4",
    downloadLink: "https://www.canva.com/design/DAGWYDt_-IA/NneV-77yGCt3EUhHFJ6gXw/view?utm_content=DAGWYDt_-IA&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h9783c1cfe4"
  }
];
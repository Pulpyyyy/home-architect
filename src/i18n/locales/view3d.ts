/**
 * Traductions de la vue 3D WebGL (`view3d.*`) : barre de la visite virtuelle et description du plan
 * pour les lecteurs d'écran. Chargées à la demande avec la vue 3D, jamais par la carte seule.
 * Importé pour son effet de bord. Le dictionnaire anglais est typé sur le français.
 */
import { registerTranslations } from '../index';

const fr = {
  'view3d.renderer_error': 'Vue 3D indisponible sur cet appareil (WebGL).',
  'view3d.walkthrough_drag': 'Déplacer la barre de navigation',
  'view3d.walkthrough': 'Visite virtuelle',
  'view3d.walkthrough_keys': 'ZQSD',
  'view3d.walkthrough_walk': '/ Flèches pour marcher',
  'view3d.walkthrough_look': 'Glisser pour pivoter à 360°',
  'view3d.summary.rooms_one': '{count} pièce',
  'view3d.summary.rooms_other': '{count} pièces',
  'view3d.summary.walls_one': '{count} mur',
  'view3d.summary.walls_other': '{count} murs',
  'view3d.summary.openings_one': '{count} ouverture',
  'view3d.summary.openings_other': '{count} ouvertures',
  'view3d.summary.furniture_one': '{count} meuble',
  'view3d.summary.furniture_other': '{count} meubles',
  'view3d.summary.bindings_one': '{count} équipement',
  'view3d.summary.bindings_other': '{count} équipements',
  'view3d.summary.title': 'Vue 3D du plan « {name} » : {content}',
  'view3d.summary.read_only': 'Vue 3D (lecture seule) du plan « {name} » : {content}',
} as const;

const en: Record<keyof typeof fr, string> = {
  'view3d.renderer_error': 'The 3D view is not available on this device (WebGL).',
  'view3d.walkthrough_drag': 'Move the navigation bar',
  'view3d.walkthrough': 'Virtual tour',
  'view3d.walkthrough_keys': 'WASD',
  'view3d.walkthrough_walk': '/ arrow keys to walk',
  'view3d.walkthrough_look': 'Drag to look around 360°',
  'view3d.summary.rooms_one': '{count} room',
  'view3d.summary.rooms_other': '{count} rooms',
  'view3d.summary.walls_one': '{count} wall',
  'view3d.summary.walls_other': '{count} walls',
  'view3d.summary.openings_one': '{count} opening',
  'view3d.summary.openings_other': '{count} openings',
  'view3d.summary.furniture_one': '{count} furniture item',
  'view3d.summary.furniture_other': '{count} furniture items',
  'view3d.summary.bindings_one': '{count} device',
  'view3d.summary.bindings_other': '{count} devices',
  'view3d.summary.title': '3D view of the plan "{name}": {content}',
  'view3d.summary.read_only': '3D view (read-only) of the plan "{name}": {content}',
};

registerTranslations('fr', fr);
registerTranslations('en', en);

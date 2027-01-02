import{r as st,j as o,m as R,v as it,w as He,i as ke,L as $e,u as Se,a as le,A as _,k as u,G as Vo,n as j,o as $,p as Ce,x as Yo,y as Qn,z as eo,B as gt,E as qt,F as to,C as Ci,c as Ge,b as Fr,H as Ri,I as yr,J as Ko,K as ha,M as io,N as ro,O as Xo,Q as We,R as de,S as Zo,T as bt,D as we,U as Jo,V as ao,W as ni,X as be,Y as wr,Z as _r,$ as Oi,a0 as Ue,a1 as Qo,a2 as Mt,a3 as es,a4 as Mi,a5 as qe,a6 as ma,a7 as Kt,a8 as Nr,a9 as ts,aa as is,ab as rs,ac as as,ad as kr,P as no,ae as $r,af as Ti,ag as Jt,ah as Et,l as Sr,ai as ns,aj as os,ak as ss,al as ga,am as fa,an as ls,ao as Gi,ap as cs,aq as ba,ar as ds,as as us,at as ps,au as hs,f as ms,h as gs,av as fs,aw as bs,ax as xi,ay as vs,az as xs,aA as Xt,aB as oi,aC as ys,g as Dt,aD as ws,aE as _s,d as ks,aF as $s,aG as Ss,aH as Cs,e as Ms,aI as at,aJ as Ts,s as Is,_ as Es,aK as Ds,aL as va,aM as zs,aN as xa,aO as ya,aP as wa,aQ as _a,aR as As,aS as Ps,aT as Rs,aU as ka,aV as Os,q as js}from"./chunks/version-Dtn7s0w6.js";import{F as oo,m as yi,W as Ls,a as Fs}from"./chunks/materials-DeZdMtCn.js";const Ns=(n,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(n,e,t),t);function Bs(n,e){return(t,i,r)=>{const a=s=>s.renderRoot?.querySelector(n)??null;return Ns(t,i,{get(){return a(this)}})}}st("fr",{"ui.common.close":"Fermer","ui.common.cancel":"Annuler","ui.unit.cm":"{value} cm","ui.unit.m":"{value} m","ui.unit.m2":"{value} m²","ui.toolbar.label":"Outils de dessin","ui.toolbar.drag":"Glisser pour déplacer la boîte à outils (double-clic : position par défaut)","ui.toolbar.drag_label":"Déplacer la boîte à outils (flèches du clavier ; Début : position par défaut)","ui.toolbar.read_only":"Lecture seule : l'édition est réservée aux administrateurs Home Assistant","ui.toolbar.wizard":"Assistant Débutant : Créer une pièce guidée","ui.toolbar.wizard_tooltip":"Assistant Débutant : Créer une pièce guidée (🪄)","ui.toolbar.undo":"Annuler","ui.toolbar.undo_tooltip":"Annuler (Ctrl+Z / Cmd+Z)","ui.toolbar.redo":"Rétablir","ui.toolbar.redo_tooltip":"Rétablir (Ctrl+Y / Cmd+Shift+Z)","ui.toolbar.select":"Sélectionner & Déplacer","ui.toolbar.wall":"Tracer un mur","ui.toolbar.wall_tooltip_suffix":" - Cliquez pour choisir l'épaisseur (Fin 10cm, Moyen 20cm, Gros 30cm)","ui.toolbar.room":"Tracer une pièce","ui.toolbar.room_tooltip":"Tracer une pièce - Cliquez pour choisir : pièce libre (polygone) ou rectangulaire","ui.toolbar.door":"Insérer une porte","ui.toolbar.door_tooltip_suffix":" - Cliquez pour choisir le sens d'ouverture (Droite/Gauche, Intérieur/Extérieur)","ui.toolbar.window":"Insérer une fenêtre","ui.toolbar.window_tooltip_suffix":" - Cliquez pour choisir 1 ouvrant ou 2 battants","ui.toolbar.french_window":"Insérer une baie coulissante","ui.toolbar.garage_door":"Insérer une porte de garage","ui.toolbar.import":"Importer un plan","ui.toolbar.import_tooltip":"Importer un plan (PNG, JPG, WebP, SVG) ou coller une image (Ctrl+V / Cmd+V)","ui.toolbar.calibrate":"Étalonnage d'échelle","ui.toolbar.calibrate_tooltip":"Étalonnage d'échelle : tracer un mur mesuré sur l'image","ui.toolbar.rescale":"Mettre à l'échelle","ui.toolbar.rescale_tooltip":"Mettre à l'échelle : mesurer un mur pour recalculer toutes les cotes","ui.toolbar.grid_tooltip":"Grille et accrochages (grille {size}, accrochage {state} ; Alt : sans accrochage)","ui.toolbar.snap_on":"activé","ui.toolbar.snap_off":"désactivé","ui.toolbar.active_badge":"Actif","ui.toolbar.door.title":"Sens d'ouverture de porte","ui.toolbar.door.right_in":"Ouverture droite intérieure","ui.toolbar.door.right_in_sub":"Poussant droit • Gonds à droite, s'ouvre vers l'intérieur","ui.toolbar.door.left_in":"Ouverture gauche intérieure","ui.toolbar.door.left_in_sub":"Poussant gauche • Gonds à gauche, s'ouvre vers l'intérieur","ui.toolbar.door.left_out":"Ouverture gauche extérieure","ui.toolbar.door.left_out_sub":"Tirant gauche • Gonds à gauche, s'ouvre vers l'extérieur","ui.toolbar.door.right_out":"Ouverture droite extérieure","ui.toolbar.door.right_out_sub":"Tirant droit • Gonds à droite, s'ouvre vers l'extérieur","ui.toolbar.window.title":"Type de fenêtre","ui.toolbar.window.single":"1 ouvrant (Battant simple)","ui.toolbar.window.single_sub":"Fenêtre standard 1 vantail ({width})","ui.toolbar.window.double":"2 battants (Double vantaux)","ui.toolbar.window.double_sub":"Fenêtre large avec meneau ({width})","ui.toolbar.window.sliding":"Baie vitrée coulissante","ui.toolbar.window.sliding_sub":"Porte-fenêtre 2 vantaux ({width})","ui.toolbar.wall.title":"Épaisseur du mur","ui.toolbar.wall.thin":"Fin (Cloison)","ui.toolbar.wall.thin_sub":"Cloisons intérieures séparatives ({thickness})","ui.toolbar.wall.medium":"Moyen (Standard)","ui.toolbar.wall.medium_sub":"Murs intérieurs porteurs ou standards ({thickness})","ui.toolbar.wall.thick":"Gros (Porteur / Extérieur)","ui.toolbar.wall.thick_sub":"Murs de façade et gros porteurs ({thickness})","ui.toolbar.room.title":"Tracer une pièce","ui.toolbar.room.polygon":"Pièce libre (polygone)","ui.toolbar.room.polygon_sub":"Cliquez chaque angle ; double-cliquez ou revenez au premier point pour fermer","ui.toolbar.room.rect":"Pièce rectangulaire","ui.toolbar.room.rect_sub":"Glissez d'un angle à l'angle opposé","ui.toolbar.grid.title":"Grille et accrochages","ui.toolbar.grid.size":"Taille de la grille","ui.toolbar.grid.snapping":"Accrochages","ui.toolbar.grid.snapToGrid":"Accrocher à la grille","ui.toolbar.grid.snapToGrid_sub":"Les points tombent sur les intersections de la grille","ui.toolbar.grid.snapToAngles":"Accrocher aux angles","ui.toolbar.grid.snapToAngles_sub":"Murs guidés à 0°, 45° et 90°","ui.toolbar.grid.snapToElements":"Accrocher aux murs et points","ui.toolbar.grid.snapToElements_sub":"Alignement sur les extrémités et murs existants","ui.toolbar.grid.hint":"Maintenez Alt pendant un tracé ou un glisser pour désactiver temporairement l'accrochage.","ui.drawer.title_entities":"Objets & Domotique","ui.drawer.title_furniture":"Meubles & Déco","ui.drawer.collapse":"Masquer / Réduire le volet","ui.drawer.tabs":"Contenu du volet","ui.drawer.tab.entities":"Entités HA","ui.drawer.tab.entities_count":"Nombre total d'entités","ui.drawer.tab.furniture":"Meubles","ui.drawer.tab.furniture_count":"Nombre total de meubles","ui.drawer.filter.all":"Tous","ui.drawer.filter.lights":"Lumières","ui.drawer.filter.switches":"Prises & interrupteurs","ui.drawer.filter.sensors":"Capteurs","ui.drawer.filter.climate":"Climat","ui.drawer.filter.covers":"Volets & vannes","ui.drawer.filter.fans":"Ventilation","ui.drawer.filter.media":"Médias","ui.drawer.filter.security":"Serrures & alarmes","ui.drawer.filter.cameras":"Caméras","ui.drawer.filter.actions":"Scènes & scripts","ui.drawer.search_entities":"Rechercher une entité","ui.drawer.search_entities_placeholder":"Rechercher une entité...","ui.drawer.filter_by_type":"Filtrer par type","ui.drawer.filter_by_area":"Filtrer par zone","ui.drawer.all_areas":"Toutes les zones","ui.drawer.show_hidden":"Masquées","ui.drawer.show_hidden_tooltip":"Afficher aussi les entités masquées, de diagnostic ou de configuration","ui.drawer.hide_placed":"Non placées","ui.drawer.hide_placed_tooltip":"Masquer les entités déjà associées ou placées sur ce plan","ui.drawer.connecting":"Connexion à Home Assistant…","ui.drawer.no_entities":"Aucune entité trouvée","ui.drawer.results_one":"{count} entité","ui.drawer.results_other":"{count} entités","ui.drawer.results_shown":"({count} affichées)","ui.drawer.place_entity":"Placer {name} ({state}) sur le plan","ui.drawer.drag_entity_tooltip":"Glissez et déposez sur une pièce du plan","ui.drawer.show_more_one":"Afficher {batch} de plus ({count} restante)","ui.drawer.show_more_other":"Afficher {batch} de plus ({count} restantes)","ui.drawer.drag_entity_hint":"Glissez une entité sur une pièce du plan","ui.drawer.search_furniture":"Rechercher un meuble","ui.drawer.search_furniture_placeholder":"Rechercher un meuble...","ui.drawer.filter_by_category":"Filtrer par catégorie","ui.drawer.no_furniture":"Aucun meuble trouvé","ui.drawer.dimensions":"{width} × {length} m","ui.drawer.place_furniture":"Placer {name} ({dimensions}) sur le plan","ui.drawer.drag_furniture_tooltip":"Glissez et déposez sur le plan ({dimensions})","ui.drawer.drag_furniture_hint":"Glissez un meuble sur le plan (R pour pivoter)","ui.drawer.filter.custom_svg":"Mes SVG","ui.drawer.import_svg_btn":"+ Importer SVG / Biblio","ui.drawer.export_library_btn":"Exporter biblio","ui.drawer.import_svg_title":"Importer un meuble SVG","ui.drawer.import_svg_name":"Nom du meuble","ui.drawer.import_svg_category":"Catégorie","ui.drawer.import_svg_width":"Largeur (m)","ui.drawer.import_svg_length":"Profondeur (m)","ui.drawer.import_svg_add":"Ajouter à la bibliothèque","ui.drawer.import_svg_cancel":"Annuler","ui.drawer.import_svg_added_one":"{count} meuble importé dans votre bibliothèque.","ui.drawer.import_svg_added_other":"{count} meubles importés dans votre bibliothèque.","ui.drawer.remove_custom_furniture":"Supprimer {name} de la bibliothèque","ui.wizard.title":"Assistant Création de Pièce","ui.wizard.templates":"Gabarits de pièce","ui.wizard.template.living":"Salon / Séjour","ui.wizard.template.bedroom":"Chambre","ui.wizard.template.kitchen":"Cuisine","ui.wizard.template.bathroom":"Salle de Bains","ui.wizard.template.office":"Bureau","ui.wizard.template.custom":"Sur Mesure","ui.wizard.template_dims":"{width} m × {length} m","ui.wizard.room_name":"Nom de la pièce :","ui.wizard.dimensions":"Dimensions (Largeur × Longueur) :","ui.wizard.unit_times":"m ×","ui.wizard.unit_m":"m","ui.wizard.area":"Superficie calculée :","ui.wizard.height":"Hauteur sous plafond (3D) :","ui.wizard.thickness":"Épaisseur des murs :","ui.wizard.thickness.partition":"Cloison 10 cm","ui.wizard.thickness.wall":"Mur 15 cm","ui.wizard.thickness.load_bearing":"Porteur 20 cm","ui.wizard.thickness.exterior":"Extérieur 30 cm","ui.wizard.field.width":"Largeur","ui.wizard.field.length":"Longueur","ui.wizard.field.height":"Hauteur sous plafond","ui.wizard.field_range":"{field} ({min} à {max} m)","ui.wizard.error.required":"Valeur requise","ui.wizard.error.invalid":"Nombre invalide","ui.wizard.error.range":"Entre {min} et {max} m","ui.wizard.add_door":"Porte standard ({width})","ui.wizard.add_window":"Fenêtre ({width})","ui.wizard.create":"Générer la pièce sur le plan","ui.wizard.fix_dimensions":"Corrigez les dimensions pour continuer","ui.saveload.title_save":"Enregistrer le plan","ui.saveload.title_load":"Ouvrir / Recharger un plan","ui.saveload.subtitle_save":"Définissez le nom et la catégorie de votre plan pour le retrouver facilement","ui.saveload.subtitle_load":"Sélectionnez un plan sauvegardé pour le charger dans l'éditeur","ui.saveload.tab_save":"Enregistrer le plan","ui.saveload.tab_load":"Ouvrir un plan","ui.saveload.tab_load_count":"Ouvrir un plan ({count})","ui.saveload.save":"Enregistrer le plan","ui.saveload.save_as":"Enregistrer sous…","ui.saveload.save_as_tooltip":"Crée un nouveau plan (nouvel identifiant) sans modifier le plan enregistré","ui.saveload.default_plan_name":"Plan de Maison","ui.saveload.untitled":"Plan sans nom","ui.saveload.quoted":"« {name} »","ui.saveload.warn_reload_current":"{name} est ouvert et contient des modifications non sauvegardées : elles seront remplacées par la version enregistrée.","ui.saveload.warn_lose_current":"{current} contient des modifications non sauvegardées qui seront perdues si vous ouvrez {name} sans enregistrer.","ui.saveload.warn_replace_memory":"{name} contient des modifications non sauvegardées en mémoire : la version enregistrée les remplacera.","ui.saveload.delete_failed":"Suppression de {name} impossible : {error}","ui.saveload.unknown_date":"date inconnue","ui.saveload.draft.outdated":"Copie locale du {date} (antérieure à la version du serveur)","ui.saveload.draft.outdated_tooltip":"Brouillon commencé sur une version plus ancienne : le plan a été enregistré depuis, ailleurs ou sur cet appareil","ui.saveload.draft.unsent":"Copie locale du {date} (modifications non envoyées)","ui.saveload.draft.unsent_tooltip":"Brouillon enregistré sur cet appareil et pas encore envoyé au serveur","ui.saveload.draft.unreachable":"Copie locale du {date} (serveur injoignable)","ui.saveload.draft.unreachable_tooltip":"La liste du serveur n'a pas pu être lue : ce plan y existe peut-être aussi","ui.saveload.draft.deleted":"Copie locale du {date} (plan absent du serveur)","ui.saveload.draft.deleted_tooltip":"Ce plan a été enregistré puis supprimé du serveur : ouvrez-le et enregistrez-le pour le recréer","ui.saveload.draft.local_only":"Copie locale uniquement (jamais enregistrée sur le serveur)","ui.saveload.draft.local_only_tooltip":"Ce plan n'existe que sur cet appareil : ouvrez-le puis enregistrez-le pour l'envoyer au serveur","ui.saveload.read_only":"Lecture seule : seul un administrateur Home Assistant peut enregistrer des plans.","ui.saveload.name_label":"Nom du plan :","ui.saveload.name_placeholder":"Ex: Plan RDC Maison, Plan Jardin Été...","ui.saveload.category_label":"Catégorie du plan (Niveau / Zone) :","ui.saveload.custom_category":"Catégorie personnalisée","ui.saveload.custom_category_placeholder":"Précisez la catégorie (ex: Combles, Terrasse, Garage...)","ui.saveload.already_saved":"Ce plan est déjà enregistré (modifié le {date}) : « Enregistrer » le met à jour, « Enregistrer sous… » crée une copie indépendante sans le modifier.","ui.saveload.siblings":"La catégorie {category} contient déjà {plans} : les plans restent distincts, aucun ne sera écrasé.","ui.saveload.contents_label":"Contenu du plan à enregistrer :","ui.saveload.noun.walls_one":"mur","ui.saveload.noun.walls_other":"murs","ui.saveload.noun.rooms_one":"pièce","ui.saveload.noun.rooms_other":"pièces","ui.saveload.noun.openings_one":"ouvrant","ui.saveload.noun.openings_other":"ouvrants","ui.saveload.noun.ha_entities_one":"entité HA","ui.saveload.noun.ha_entities_other":"entités HA","ui.saveload.noun.entities_one":"entité","ui.saveload.noun.entities_other":"entités","ui.saveload.noun.furniture_one":"meuble","ui.saveload.noun.furniture_other":"meubles","ui.saveload.quantity":"{count} {noun}","ui.saveload.modified":"Modifié le {date}","ui.saveload.open_badge":"(Ouvert)","ui.saveload.load":"Charger","ui.saveload.reload":"Recharger","ui.saveload.load_tooltip":"Charger ce plan","ui.saveload.reload_tooltip":"Recharger la version enregistrée de ce plan","ui.saveload.load_plan":"Charger le plan {name}","ui.saveload.reload_plan":"Recharger le plan {name}","ui.saveload.delete_tooltip":"Supprimer ce plan","ui.saveload.delete_local_tooltip":"Supprimer cette copie locale","ui.saveload.delete_plan":"Supprimer le plan {name}","ui.saveload.delete_local_plan":"Supprimer la copie locale de {name}","ui.saveload.open_anyway":"Ouvrir quand même","ui.saveload.confirm_delete_server":"Supprimer définitivement {name} du serveur ? Cette action est irréversible.","ui.saveload.confirm_delete_local_unreachable":"Supprimer la copie locale de {name} de cet appareil ? La liste du serveur étant indisponible, le plan y existe peut-être encore : il n'y sera pas supprimé.","ui.saveload.confirm_delete_local":"Supprimer la copie locale de {name} ? Ce plan n'existe nulle part ailleurs.","ui.saveload.confirm_delete_open":"Ce plan est actuellement ouvert dans l'éditeur.","ui.saveload.deleting":"Suppression…","ui.saveload.delete":"Supprimer","ui.saveload.search":"Rechercher un plan","ui.saveload.search_placeholder":"🔍 Rechercher un plan par nom ou catégorie...","ui.saveload.refresh":"Actualiser la liste","ui.saveload.list_error":"Liste des plans du serveur indisponible : {error}","ui.saveload.retry":"Réessayer","ui.saveload.loading":"Chargement des plans sauvegardés...","ui.saveload.no_match":"Aucun plan ne correspond à la recherche.","ui.saveload.no_plans":"Aucun plan sauvegardé trouvé.","ui.saveload.save_current":"Enregistrer le plan actuel","ui.saveload.results_one":"{count} plan affiché","ui.saveload.results_other":"{count} plans affichés","ui.saveload.list_label":"Plans enregistrés"});st("en",{"ui.common.close":"Close","ui.common.cancel":"Cancel","ui.unit.cm":"{value} cm","ui.unit.m":"{value} m","ui.unit.m2":"{value} m²","ui.toolbar.label":"Drawing tools","ui.toolbar.drag":"Drag to move the toolbox (double-click: default position)","ui.toolbar.drag_label":"Move the toolbox (arrow keys; Home: default position)","ui.toolbar.read_only":"Read-only: editing is restricted to Home Assistant administrators","ui.toolbar.wizard":"Beginner wizard: create a guided room","ui.toolbar.wizard_tooltip":"Beginner wizard: create a guided room (🪄)","ui.toolbar.undo":"Undo","ui.toolbar.undo_tooltip":"Undo (Ctrl+Z / Cmd+Z)","ui.toolbar.redo":"Redo","ui.toolbar.redo_tooltip":"Redo (Ctrl+Y / Cmd+Shift+Z)","ui.toolbar.select":"Select & move","ui.toolbar.wall":"Draw a wall","ui.toolbar.wall_tooltip_suffix":" - Click to choose the thickness (thin 10 cm, medium 20 cm, thick 30 cm)","ui.toolbar.room":"Draw a room","ui.toolbar.room_tooltip":"Draw a room - Click to choose: freeform (polygon) or rectangular room","ui.toolbar.door":"Insert a door","ui.toolbar.door_tooltip_suffix":" - Click to choose the opening direction (right/left, inward/outward)","ui.toolbar.window":"Insert a window","ui.toolbar.window_tooltip_suffix":" - Click to choose a single or double casement","ui.toolbar.french_window":"Insert a sliding glass door","ui.toolbar.garage_door":"Insert a garage door","ui.toolbar.import":"Import a floor plan","ui.toolbar.import_tooltip":"Import a floor plan (PNG, JPG, WebP, SVG) or paste an image (Ctrl+V / Cmd+V)","ui.toolbar.calibrate":"Scale calibration","ui.toolbar.calibrate_tooltip":"Scale calibration: trace a measured wall on the image","ui.toolbar.rescale":"Rescale the plan","ui.toolbar.rescale_tooltip":"Rescale: measure a wall to recalculate all dimensions","ui.toolbar.grid_tooltip":"Grid and snapping (grid {size}, snapping {state}; Alt: no snapping)","ui.toolbar.snap_on":"on","ui.toolbar.snap_off":"off","ui.toolbar.active_badge":"Active","ui.toolbar.door.title":"Door opening direction","ui.toolbar.door.right_in":"Right-hand, opens inward","ui.toolbar.door.right_in_sub":"Right-hand push • Hinges on the right, opens inward","ui.toolbar.door.left_in":"Left-hand, opens inward","ui.toolbar.door.left_in_sub":"Left-hand push • Hinges on the left, opens inward","ui.toolbar.door.left_out":"Left-hand, opens outward","ui.toolbar.door.left_out_sub":"Left-hand pull • Hinges on the left, opens outward","ui.toolbar.door.right_out":"Right-hand, opens outward","ui.toolbar.door.right_out_sub":"Right-hand pull • Hinges on the right, opens outward","ui.toolbar.window.title":"Window type","ui.toolbar.window.single":"Single casement","ui.toolbar.window.single_sub":"Standard single-sash window ({width})","ui.toolbar.window.double":"Double casement","ui.toolbar.window.double_sub":"Wide window with a mullion ({width})","ui.toolbar.window.sliding":"Sliding glass door","ui.toolbar.window.sliding_sub":"Two-panel patio door ({width})","ui.toolbar.wall.title":"Wall thickness","ui.toolbar.wall.thin":"Thin (partition)","ui.toolbar.wall.thin_sub":"Interior partition walls ({thickness})","ui.toolbar.wall.medium":"Medium (standard)","ui.toolbar.wall.medium_sub":"Standard or load-bearing interior walls ({thickness})","ui.toolbar.wall.thick":"Thick (load-bearing / exterior)","ui.toolbar.wall.thick_sub":"Exterior and main load-bearing walls ({thickness})","ui.toolbar.room.title":"Draw a room","ui.toolbar.room.polygon":"Freeform room (polygon)","ui.toolbar.room.polygon_sub":"Click each corner; double-click or return to the first point to close","ui.toolbar.room.rect":"Rectangular room","ui.toolbar.room.rect_sub":"Drag from one corner to the opposite corner","ui.toolbar.grid.title":"Grid and snapping","ui.toolbar.grid.size":"Grid size","ui.toolbar.grid.snapping":"Snapping","ui.toolbar.grid.snapToGrid":"Snap to grid","ui.toolbar.grid.snapToGrid_sub":"Points land on grid intersections","ui.toolbar.grid.snapToAngles":"Snap to angles","ui.toolbar.grid.snapToAngles_sub":"Walls guided at 0°, 45° and 90°","ui.toolbar.grid.snapToElements":"Snap to walls and points","ui.toolbar.grid.snapToElements_sub":"Align with existing endpoints and walls","ui.toolbar.grid.hint":"Hold Alt while drawing or dragging to temporarily disable snapping.","ui.drawer.title_entities":"Smart home entities","ui.drawer.title_furniture":"Furniture & decor","ui.drawer.collapse":"Hide / collapse the side panel","ui.drawer.tabs":"Side panel content","ui.drawer.tab.entities":"HA entities","ui.drawer.tab.entities_count":"Total number of entities","ui.drawer.tab.furniture":"Furniture","ui.drawer.tab.furniture_count":"Total number of furniture items","ui.drawer.filter.all":"All","ui.drawer.filter.lights":"Lights","ui.drawer.filter.switches":"Plugs & switches","ui.drawer.filter.sensors":"Sensors","ui.drawer.filter.climate":"Climate","ui.drawer.filter.covers":"Covers & valves","ui.drawer.filter.fans":"Fans","ui.drawer.filter.media":"Media","ui.drawer.filter.security":"Locks & alarms","ui.drawer.filter.cameras":"Cameras","ui.drawer.filter.actions":"Scenes & scripts","ui.drawer.search_entities":"Search entities","ui.drawer.search_entities_placeholder":"Search entities…","ui.drawer.filter_by_type":"Filter by type","ui.drawer.filter_by_area":"Filter by area","ui.drawer.all_areas":"All areas","ui.drawer.show_hidden":"Hidden","ui.drawer.show_hidden_tooltip":"Also show hidden, diagnostic and configuration entities","ui.drawer.hide_placed":"Unplaced only","ui.drawer.hide_placed_tooltip":"Hide entities already bound or placed on this floor plan","ui.drawer.connecting":"Connecting to Home Assistant…","ui.drawer.no_entities":"No entities found","ui.drawer.results_one":"{count} entity","ui.drawer.results_other":"{count} entities","ui.drawer.results_shown":"({count} shown)","ui.drawer.place_entity":"Place {name} ({state}) on the plan","ui.drawer.drag_entity_tooltip":"Drag and drop onto a room of the plan","ui.drawer.show_more_one":"Show {batch} more ({count} remaining)","ui.drawer.show_more_other":"Show {batch} more ({count} remaining)","ui.drawer.drag_entity_hint":"Drag an entity onto a room of the plan","ui.drawer.search_furniture":"Search furniture","ui.drawer.search_furniture_placeholder":"Search furniture…","ui.drawer.filter_by_category":"Filter by category","ui.drawer.no_furniture":"No furniture found","ui.drawer.dimensions":"{width} × {length} m","ui.drawer.place_furniture":"Place {name} ({dimensions}) on the plan","ui.drawer.drag_furniture_tooltip":"Drag and drop onto the plan ({dimensions})","ui.drawer.drag_furniture_hint":"Drag a piece of furniture onto the plan (R to rotate)","ui.drawer.filter.custom_svg":"My SVGs","ui.drawer.import_svg_btn":"+ Import SVG / Library","ui.drawer.export_library_btn":"Export library","ui.drawer.import_svg_title":"Import SVG furniture","ui.drawer.import_svg_name":"Furniture name","ui.drawer.import_svg_category":"Category","ui.drawer.import_svg_width":"Width (m)","ui.drawer.import_svg_length":"Depth (m)","ui.drawer.import_svg_add":"Add to library","ui.drawer.import_svg_cancel":"Cancel","ui.drawer.import_svg_added_one":"{count} item imported into your library.","ui.drawer.import_svg_added_other":"{count} items imported into your library.","ui.drawer.remove_custom_furniture":"Remove {name} from library","ui.wizard.title":"Room creation wizard","ui.wizard.templates":"Room templates","ui.wizard.template.living":"Living room","ui.wizard.template.bedroom":"Bedroom","ui.wizard.template.kitchen":"Kitchen","ui.wizard.template.bathroom":"Bathroom","ui.wizard.template.office":"Office","ui.wizard.template.custom":"Custom","ui.wizard.template_dims":"{width} m × {length} m","ui.wizard.room_name":"Room name:","ui.wizard.dimensions":"Dimensions (width × length):","ui.wizard.unit_times":"m ×","ui.wizard.unit_m":"m","ui.wizard.area":"Calculated area:","ui.wizard.height":"Ceiling height (3D):","ui.wizard.thickness":"Wall thickness:","ui.wizard.thickness.partition":"Partition 10 cm","ui.wizard.thickness.wall":"Wall 15 cm","ui.wizard.thickness.load_bearing":"Load-bearing 20 cm","ui.wizard.thickness.exterior":"Exterior 30 cm","ui.wizard.field.width":"Width","ui.wizard.field.length":"Length","ui.wizard.field.height":"Ceiling height","ui.wizard.field_range":"{field} ({min} to {max} m)","ui.wizard.error.required":"Value required","ui.wizard.error.invalid":"Invalid number","ui.wizard.error.range":"Between {min} and {max} m","ui.wizard.add_door":"Standard door ({width})","ui.wizard.add_window":"Window ({width})","ui.wizard.create":"Create the room on the plan","ui.wizard.fix_dimensions":"Fix the dimensions to continue","ui.saveload.title_save":"Save plan","ui.saveload.title_load":"Open / reload a plan","ui.saveload.subtitle_save":"Set the name and category of your plan so you can find it easily","ui.saveload.subtitle_load":"Select a saved plan to load it into the editor","ui.saveload.tab_save":"Save plan","ui.saveload.tab_load":"Open a plan","ui.saveload.tab_load_count":"Open a plan ({count})","ui.saveload.save":"Save plan","ui.saveload.save_as":"Save as…","ui.saveload.save_as_tooltip":"Creates a new plan (new identifier) without changing the saved plan","ui.saveload.default_plan_name":"Home plan","ui.saveload.untitled":"Untitled plan","ui.saveload.quoted":"“{name}”","ui.saveload.warn_reload_current":"{name} is open and has unsaved changes: they will be replaced by the saved version.","ui.saveload.warn_lose_current":"{current} has unsaved changes that will be lost if you open {name} without saving.","ui.saveload.warn_replace_memory":"{name} has unsaved changes in memory: the saved version will replace them.","ui.saveload.delete_failed":"Could not delete {name}: {error}","ui.saveload.unknown_date":"unknown date","ui.saveload.draft.outdated":"Local copy from {date} (older than the server version)","ui.saveload.draft.outdated_tooltip":"Draft started from an older version: the plan has been saved since, elsewhere or on this device","ui.saveload.draft.unsent":"Local copy from {date} (unsent changes)","ui.saveload.draft.unsent_tooltip":"Draft stored on this device and not yet sent to the server","ui.saveload.draft.unreachable":"Local copy from {date} (server unreachable)","ui.saveload.draft.unreachable_tooltip":"The server list could not be read: this plan may exist there too","ui.saveload.draft.deleted":"Local copy from {date} (plan no longer on the server)","ui.saveload.draft.deleted_tooltip":"This plan was saved and then deleted from the server: open and save it to recreate it","ui.saveload.draft.local_only":"Local copy only (never saved to the server)","ui.saveload.draft.local_only_tooltip":"This plan only exists on this device: open it, then save it to send it to the server","ui.saveload.read_only":"Read-only: only a Home Assistant administrator can save plans.","ui.saveload.name_label":"Plan name:","ui.saveload.name_placeholder":"E.g. House ground floor, Summer garden…","ui.saveload.category_label":"Plan category (floor / area):","ui.saveload.custom_category":"Custom category","ui.saveload.custom_category_placeholder":"Specify the category (e.g. Attic, Terrace, Garage…)","ui.saveload.already_saved":"This plan is already saved (modified {date}): “Save plan” updates it, “Save as…” creates an independent copy without changing it.","ui.saveload.siblings":"The {category} category already contains {plans}: plans remain separate and none will be overwritten.","ui.saveload.contents_label":"Plan contents to save:","ui.saveload.noun.walls_one":"wall","ui.saveload.noun.walls_other":"walls","ui.saveload.noun.rooms_one":"room","ui.saveload.noun.rooms_other":"rooms","ui.saveload.noun.openings_one":"opening","ui.saveload.noun.openings_other":"openings","ui.saveload.noun.ha_entities_one":"HA entity","ui.saveload.noun.ha_entities_other":"HA entities","ui.saveload.noun.entities_one":"entity","ui.saveload.noun.entities_other":"entities","ui.saveload.noun.furniture_one":"furniture item","ui.saveload.noun.furniture_other":"furniture items","ui.saveload.quantity":"{count} {noun}","ui.saveload.modified":"Modified {date}","ui.saveload.open_badge":"(Open)","ui.saveload.load":"Load","ui.saveload.reload":"Reload","ui.saveload.load_tooltip":"Load this plan","ui.saveload.reload_tooltip":"Reload the saved version of this plan","ui.saveload.load_plan":"Load plan {name}","ui.saveload.reload_plan":"Reload plan {name}","ui.saveload.delete_tooltip":"Delete this plan","ui.saveload.delete_local_tooltip":"Delete this local copy","ui.saveload.delete_plan":"Delete plan {name}","ui.saveload.delete_local_plan":"Delete the local copy of {name}","ui.saveload.open_anyway":"Open anyway","ui.saveload.confirm_delete_server":"Permanently delete {name} from the server? This cannot be undone.","ui.saveload.confirm_delete_local_unreachable":"Delete the local copy of {name} from this device? The server list is unavailable, so the plan may still exist there: it will not be deleted from the server.","ui.saveload.confirm_delete_local":"Delete the local copy of {name}? This plan does not exist anywhere else.","ui.saveload.confirm_delete_open":"This plan is currently open in the editor.","ui.saveload.deleting":"Deleting…","ui.saveload.delete":"Delete","ui.saveload.search":"Search plans","ui.saveload.search_placeholder":"🔍 Search plans by name or category…","ui.saveload.refresh":"Refresh the list","ui.saveload.list_error":"Server plan list unavailable: {error}","ui.saveload.retry":"Retry","ui.saveload.loading":"Loading saved plans…","ui.saveload.no_match":"No plans match your search.","ui.saveload.no_plans":"No saved plans found.","ui.saveload.save_current":"Save the current plan","ui.saveload.results_one":"{count} plan shown","ui.saveload.results_other":"{count} plans shown","ui.saveload.list_label":"Saved plans"});const si=new Map;function Us(n){const e=it();if(!si.has(e))try{si.set(e,new Intl.PluralRules(e==="fr"?"fr-FR":"en-US"))}catch{si.set(e,null)}const t=si.get(e);return t?t.select(n)==="one"?"one":"other":n===1||e==="fr"&&n===0?"one":"other"}function ft(n,e,t={}){return o(`${n}_${Us(e)}`,{...t,count:R(e)})}const Hs=["a[href]","button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])",'[tabindex]:not([tabindex="-1"])'].join(", ");function Tt(){let n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;return n instanceof HTMLElement?n:null}function ji(n){return Array.from(n.querySelectorAll(Hs)).filter(e=>e.getClientRects().length>0&&!e.closest("[inert]"))}function li(n,e){let t=e;for(;t;){if(t===n)return!0;t=t.parentNode??(t instanceof ShadowRoot?t.host:null)}return!1}function Vi(n){const e=n.querySelector("[data-initial-focus]")??ji(n)[0];if(e){e.focus({preventScroll:!0}),e instanceof HTMLInputElement&&e.type==="text"&&e.select();return}n.hasAttribute("tabindex")||n.setAttribute("tabindex","-1"),n.focus({preventScroll:!0})}class qs{constructor(e){this.host=e,this.open=[],this.onKeyDown=t=>{if(t.key!=="Tab"||t.defaultPrevented)return;const i=this.topLocalDialog();if(!i)return;const r=ji(i);if(r.length===0){t.preventDefault();return}const a=Tt(),s=r[0],l=r[r.length-1];!a||!li(i,a)?(t.preventDefault(),s.focus()):t.shiftKey&&a===s?(t.preventDefault(),l.focus()):!t.shiftKey&&a===l&&(t.preventDefault(),s.focus())},this.onFocusIn=t=>{const i=this.topLocalDialog();if(!i)return;const r=t.composedPath()[0];r instanceof Node&&!li(i,r)&&Vi(i)},e.addController(this)}hostConnected(){this.host.addEventListener("keydown",this.onKeyDown),this.host.addEventListener("focusin",this.onFocusIn)}hostDisconnected(){this.host.removeEventListener("keydown",this.onKeyDown),this.host.removeEventListener("focusin",this.onFocusIn),this.open=[]}hostUpdated(){const e=this.host.shadowRoot;if(!e)return;const t=Array.from(e.querySelectorAll("[data-modal]")),i=this.open.filter(c=>!t.includes(c.el)),r=this.open.filter(c=>t.includes(c.el)),a=i.length>0?i[0].returnTo:null,s=[];for(const c of t){if(r.some(h=>h.el===c))continue;const d=Tt(),p=d!==null&&d.isConnected&&d!==document.body&&!li(c,d);s.push({el:c,returnTo:p?d:a})}this.open=[...r,...s];const l=this.open[this.open.length-1];s.length>0&&l&&Yi(l.el)?Vi(l.el):i.length>0&&this.focusLost()&&(a?.isConnected&&(!l||li(l.el,a))?a.focus({preventScroll:!0}):l&&Yi(l.el)&&Vi(l.el))}topLocalDialog(){const e=this.open[this.open.length-1];return e&&e.el.isConnected&&Yi(e.el)?e.el:null}focusLost(){const e=Tt();return!e||!e.isConnected||e===document.body||e===this.host}}function Yi(n){const e=n.getAttribute("role");return e==="dialog"||e==="alertdialog"}function so(n){return Array.from(n.querySelectorAll('[role^="menuitem"]:not([disabled])'))}function Ii(n,e){const t=so(n);(e==="last"?t[t.length-1]:(e==="checked"?t.find(r=>r.getAttribute("aria-checked")==="true"):void 0)??t[0])?.focus()}function lo(n,e,t){const i=so(e),r=i.indexOf(Tt());let a;switch(n.key){case"ArrowDown":a=i[(r+1)%i.length];break;case"ArrowUp":a=i[r<0?i.length-1:(r-1+i.length)%i.length];break;case"Home":a=i[0];break;case"End":a=i[i.length-1];break;case"Escape":n.preventDefault(),t({restoreFocus:!0});return;case"Tab":t({restoreFocus:!0});return;default:return}n.preventDefault(),a?.focus()}var Ws=Object.defineProperty,Me=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&Ws(e,t,r),r};const Fe=Object.freeze({select:"v",wall:"w",door:"d",rescale:"s"}),Ki={size:.5,subdivisions:2,snapToGrid:!0,snapToAngles:!0,snapToElements:!0},Cr="home_architect_toolbar_pos",zt={x:20,y:20},ce=8,ci=10,Gs=300,Vs=120,Ys=10,Ks=40,$a="toolbar-flyout",Sa="toolbar-flyout-title",Ca="toolbar-grid-hint";function Xi(n,e){return Math.abs(n-e)<1e-6}function Ma(n,e,t){return Math.min(t,Math.max(e,n))}function Wt(n){return o("ui.unit.cm",{value:R(Number((n*100).toFixed(1)),{maximumFractionDigits:1})})}function di(n){return o("ui.unit.m",{value:R(n,{minimumFractionDigits:2,maximumFractionDigits:2})})}function Ta(n){return n<1?Wt(n):o("ui.unit.m",{value:R(n,{maximumFractionDigits:2})})}function Xs(){try{const n=localStorage.getItem(Cr);if(!n)return null;const e=JSON.parse(n);if(typeof e=="object"&&e!==null){const{x:t,y:i}=e;if(typeof t=="number"&&typeof i=="number"&&Number.isFinite(t)&&Number.isFinite(i))return{x:t,y:i}}}catch{}return null}function Zi(n){try{n?localStorage.setItem(Cr,JSON.stringify(n)):localStorage.removeItem(Cr)}catch{}}const Ia=He`<polygon points="4,18 3,7 11,3 20,7 19,18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`,Ea=He`<rect x="3.5" y="5.5" width="17" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 2"/>`,Zs=He`<path d="M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18" fill="none" stroke="currentColor" stroke-width="1.5"/>`,Js=He`<path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,Yr=class Yr extends ke{constructor(){super(...arguments),this.activeTool="wall",this.canUndo=!1,this.canRedo=!1,this.currentThickness=.2,this.doorFlipSide=!1,this.doorFlipDirection=!0,this.windowSashCount=1,this.grid=Ki,this.narrow=!1,this.readOnly=!1,this.isDragging=!1,this.activeSubmenu="none",this.hoveredToolInfo=null,this.i18n=new $e(this),this.preferredPosition={...zt},this.position={...zt},this.dragStartPointer={x:0,y:0},this.dragStartPosition={...zt},this.resizeObserver=null,this.schemeObserver=null,this.lastRoomTool="room",this.focusMenuOnOpen=!1,this.handleWindowPointerDown=e=>{this.activeSubmenu!=="none"&&!e.composedPath().includes(this)&&(this.activeSubmenu="none")},this.handleLayoutChange=()=>{this.isDragging||(this.applyPosition(),this.activeSubmenu!=="none"&&this.positionFlyout())},this.handleHostKeyDown=e=>{if(e.defaultPrevented)return;if(e.key==="Escape"&&this.activeSubmenu!=="none"){e.preventDefault(),e.stopPropagation(),this.closeSubmenu({restoreFocus:!0});return}const t=e.composedPath()[0];if(!(t instanceof HTMLElement)||!t.classList.contains("tool-btn"))return;const i=t.dataset.submenu;if(e.key==="ArrowRight"&&i&&!t.hasAttribute("disabled")){e.preventDefault(),e.stopPropagation();const l=this.activeSubmenu===i?this.renderRoot.querySelector('[role="menu"]'):null;l?Ii(l,"checked"):(this.focusMenuOnOpen=!0,this.activeSubmenu=i);return}const r=Array.from(this.renderRoot.querySelectorAll(".tools .tool-btn:not(:disabled)")),a=r.indexOf(t);if(a<0)return;let s;switch(e.key){case"ArrowDown":s=r[(a+1)%r.length];break;case"ArrowUp":s=r[(a-1+r.length)%r.length];break;case"Home":s=r[0];break;case"End":s=r[r.length-1];break;default:return}e.preventDefault(),e.stopPropagation(),s?.focus()},this.hideToolTooltip=()=>{this.hoveredToolInfo=null}}connectedCallback(){super.connectedCallback(),this.preferredPosition=Xs()??{...zt},this.setHostPosition(this.preferredPosition),window.addEventListener("pointerdown",this.handleWindowPointerDown),this.addEventListener("keydown",this.handleHostKeyDown),this.followHostScheme();const e=this.getBoundsElement();typeof ResizeObserver<"u"&&e?(this.resizeObserver=new ResizeObserver(this.handleLayoutChange),this.resizeObserver.observe(e)):window.addEventListener("resize",this.handleLayoutChange)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("pointerdown",this.handleWindowPointerDown),window.removeEventListener("resize",this.handleLayoutChange),this.removeEventListener("keydown",this.handleHostKeyDown),this.resizeObserver?.disconnect(),this.resizeObserver=null,this.schemeObserver?.disconnect(),this.schemeObserver=null}firstUpdated(){this.applyPosition()}willUpdate(e){e.has("readOnly")&&this.readOnly&&(this.activeSubmenu="none"),e.has("activeTool")&&(this.activeTool==="room"||this.activeTool==="rect_room")&&(this.lastRoomTool=this.activeTool),this.toggleAttribute("menu-open",this.activeSubmenu!=="none")}updated(e){if(super.updated(e),(e.has("narrow")||e.has("readOnly"))&&this.applyPosition(),e.has("activeSubmenu")&&this.activeSubmenu!=="none"&&(this.positionFlyout(),this.focusMenuOnOpen)){const t=this.renderRoot.querySelector('[role="menu"]');t&&Ii(t,"checked")}this.focusMenuOnOpen=!1}followHostScheme(){const e=this.getRootNode(),t=e instanceof ShadowRoot?e.host:null;if(!t)return;const i=()=>{const r=t.getAttribute("scheme");r?this.setAttribute("scheme",r):this.removeAttribute("scheme")};i(),this.schemeObserver=new MutationObserver(i),this.schemeObserver.observe(t,{attributes:!0,attributeFilter:["scheme"]})}getBoundsElement(){if(this.parentElement)return this.parentElement;const e=this.getRootNode();return e instanceof ShadowRoot?e.host:null}getBoundsRect(){const e=this.getBoundsElement()?.getBoundingClientRect();return e&&e.width>0&&e.height>0?e:null}setHostPosition(e){this.position=e,this.style.left=`${e.x}px`,this.style.top=`${e.y}px`}clampPosition(e,t){const i=Math.max(ce,t.width-this.offsetWidth-ce),r=Math.max(ce,t.height-this.offsetHeight-ce);return{x:Math.round(Ma(e.x,ce,i)),y:Math.round(Ma(e.y,ce,r))}}applyPosition(){const e=this.getBoundsRect();if(!e){this.setHostPosition(this.preferredPosition);return}this.style.maxHeight=`${Math.max(Vs,e.height-2*ce)}px`,this.setHostPosition(this.clampPosition(this.preferredPosition,e))}moveTo(e){const t=this.getBoundsRect(),i=t?this.clampPosition(e,t):e;this.preferredPosition=i,this.setHostPosition(i)}handleDragStart(e){if(e.button!==0)return;e.preventDefault(),e.stopPropagation(),this.activeSubmenu="none",this.isDragging=!0,this.dragStartPointer={x:e.clientX,y:e.clientY},this.dragStartPosition={...this.position},e.currentTarget.setPointerCapture(e.pointerId)}handleDragMove(e){this.isDragging&&(e.preventDefault(),e.stopPropagation(),this.moveTo({x:this.dragStartPosition.x+e.clientX-this.dragStartPointer.x,y:this.dragStartPosition.y+e.clientY-this.dragStartPointer.y}))}handleDragEnd(e){if(this.isDragging){this.isDragging=!1;try{e.currentTarget.releasePointerCapture(e.pointerId)}catch{}Zi(this.preferredPosition)}}handleDragKeyDown(e){if(e.key==="Home"){e.preventDefault(),e.stopPropagation(),this.resetPosition();return}const t=e.shiftKey?Ks:Ys,r={ArrowLeft:{x:-t,y:0},ArrowRight:{x:t,y:0},ArrowUp:{x:0,y:-t},ArrowDown:{x:0,y:t}}[e.key];r&&(e.preventDefault(),e.stopPropagation(),this.activeSubmenu="none",this.moveTo({x:this.position.x+r.x,y:this.position.y+r.y}),Zi(this.preferredPosition))}resetPosition(){this.preferredPosition={...zt},Zi(null),this.applyPosition()}positionFlyout(){const e=this.renderRoot.querySelector(".flyout-menu"),t=this.renderRoot.querySelector(`[data-submenu="${this.activeSubmenu}"]`);if(!e||!t)return;const i=this.getBoundingClientRect(),r=t.getBoundingClientRect(),a=this.getBoundsRect()??new DOMRect(0,0,window.innerWidth,window.innerHeight),s=Math.max(160,Math.min(Gs,a.width-2*ce));e.style.width=`${s}px`;const l=a.right-ce-(i.right+ci),c=i.left-ci-(a.left+ce);let d;l>=s?d=i.width+ci:c>=s?d=-ci-s:d=(l>=c?a.right-ce-s:a.left+ce)-i.left,e.style.left=`${Math.round(d)}px`;const p=Math.max(120,a.height-2*ce);e.style.maxHeight=`${p}px`;const h=Math.min(e.offsetHeight,p);let m=r.top-6;m=Math.min(m,a.bottom-ce-h),m=Math.max(m,a.top+ce),e.style.top=`${Math.round(m-i.top)}px`}selectTool(e){this.dispatchEvent(new CustomEvent("tool-selected",{detail:{tool:e},bubbles:!0,composed:!0}))}closeSubmenu({restoreFocus:e}={restoreFocus:!1}){const t=this.activeSubmenu;if(t==="none")return;const i=this.shadowRoot?.activeElement;e&&i instanceof HTMLElement&&i.closest(".flyout-menu")&&this.renderRoot.querySelector(`[data-submenu="${t}"]`)?.focus(),this.activeSubmenu="none"}toggleSubmenu(e,t){if(t.stopPropagation(),this.activeSubmenu===e){this.activeSubmenu="none";return}this.focusMenuOnOpen=t.detail===0,this.activeSubmenu=e}selectDoorOption(e,t){this.dispatchEvent(new CustomEvent("door-config-changed",{detail:{flipSide:e,flipDirection:t},bubbles:!0,composed:!0})),this.selectTool("door"),this.closeSubmenu({restoreFocus:!0})}selectWindowOption(e,t,i){this.dispatchEvent(new CustomEvent("window-config-changed",{detail:{type:e,sashCount:t,width:i},bubbles:!0,composed:!0})),this.selectTool(e),this.closeSubmenu({restoreFocus:!0})}selectWallThickness(e){this.dispatchEvent(new CustomEvent("wall-thickness-changed",{detail:{thickness:e},bubbles:!0,composed:!0})),this.selectTool("wall"),this.closeSubmenu({restoreFocus:!0})}selectRoomTool(e){this.selectTool(e),this.closeSubmenu({restoreFocus:!0})}changeGrid(e){this.dispatchEvent(new CustomEvent("grid-config-changed",{detail:{grid:e},bubbles:!0,composed:!0}))}openWizard(){this.dispatchEvent(new CustomEvent("open-wizard",{bubbles:!0,composed:!0}))}openImportModal(){this.dispatchEvent(new CustomEvent("open-import-modal",{bubbles:!0,composed:!0}))}withShortcut(e,t){const i=Fe[t];return i?`${e} (${i.toUpperCase()})`:e}handleMenuKeyDown(e){e.key==="Escape"&&e.stopPropagation(),lo(e,e.currentTarget,t=>this.closeSubmenu(t))}showToolTooltip(e,t){const i=t.currentTarget;if(!i)return;const r=this.getBoundingClientRect(),a=i.getBoundingClientRect(),s=this.getBoundsRect(),l=Math.round(a.top-r.top+a.height/2),d=(s?s.right-r.right:300)<200?"left":"right",p=e.shortcut?e.title.replace(` (${e.shortcut.toUpperCase()})`,""):e.title;this.hoveredToolInfo={text:p,shortcut:e.shortcut,topPx:l,side:d}}renderTool(e){const t=e.submenu!==void 0&&this.activeSubmenu===e.submenu,i=["tool-btn",e.className??"",e.pressed?"active":"",t?"menu-open":""].filter(Boolean).join(" ");return u`
      <button
        type="button"
        class=${i}
        data-submenu=${e.submenu??_}
        ?disabled=${e.disabled??!1}
        aria-label=${e.label}
        aria-pressed=${e.pressed===void 0?_:String(e.pressed)}
        aria-haspopup=${e.submenu?"menu":_}
        aria-expanded=${e.submenu?String(t):_}
        aria-controls=${t?$a:_}
        aria-keyshortcuts=${e.shortcut?e.shortcut.toUpperCase():_}
        title=${e.title}
        @pointerenter=${r=>this.showToolTooltip(e,r)}
        @pointerleave=${this.hideToolTooltip}
        @focus=${r=>this.showToolTooltip(e,r)}
        @blur=${this.hideToolTooltip}
        @click=${r=>{this.hideToolTooltip(),e.onClick(r)}}
      >
        ${typeof e.icon=="string"?u`<span aria-hidden="true">${e.icon}</span>`:e.icon}
        ${e.submenu?u`<span class="submenu-indicator" aria-hidden="true">▾</span>`:_}
      </button>
    `}renderFlyoutShell(e,t,i,r,a){return u`
      <div class="flyout-menu" id=${$a} @pointerdown=${s=>s.stopPropagation()}>
        <div class="flyout-header">
          <span class="flyout-title">
            <span aria-hidden="true">${e}</span>
            <span id=${Sa}>${t}</span>
          </span>
          <button
            type="button"
            class="flyout-close-btn"
            title=${o("ui.common.close")}
            aria-label=${o("ui.common.close")}
            @click=${()=>this.closeSubmenu({restoreFocus:!0})}
          ><span aria-hidden="true">✕</span></button>
        </div>
        <div
          class="flyout-items"
          role="menu"
          aria-labelledby=${Sa}
          aria-describedby=${r??_}
          @keydown=${this.handleMenuKeyDown}
        >
          ${i}
        </div>
        ${a??_}
      </div>
    `}renderRadioItem(e){const t=e.badge??(e.checked?o("ui.toolbar.active_badge"):void 0);return u`
      <button
        type="button"
        class="flyout-item ${e.checked?"active":""}"
        role="menuitemradio"
        aria-checked=${e.checked?"true":"false"}
        @click=${e.onSelect}
      >
        <div class="flyout-item-icon" aria-hidden="true">${e.icon}</div>
        <div class="flyout-item-content">
          <div class="flyout-item-label">${e.label}</div>
          <div class="flyout-item-sub">${e.sub}</div>
        </div>
        ${t?u`<span class="flyout-item-badge" aria-hidden="true">${t}</span>`:_}
      </button>
    `}doorIcon(e,t){const i=e?8:-8,r=t?10:-10;return u`
      <svg width="24" height="24" viewBox="-12 -12 24 24">
        <line class="ico-wall" x1="-10" y1="0" x2="10" y2="0" stroke-width="2.5"/>
        <circle class="ico-hinge" cx=${i} cy="0" r="1.5"/>
        <line class="ico-leaf" x1=${i} y1="0" x2=${i} y2=${r} stroke-width="2"/>
        <path class="ico-leaf" d="M ${e?-2:2} 0 A 10 10 0 0 ${e===t?0:1} ${i} ${r}" fill="none" stroke-width="1.2" stroke-dasharray="2,2"/>
      </svg>
    `}renderDoorItems(){return u`${[{flipSide:!1,flipDirection:!0,key:"right_in"},{flipSide:!1,flipDirection:!1,key:"left_in"},{flipSide:!0,flipDirection:!1,key:"left_out"},{flipSide:!0,flipDirection:!0,key:"right_out"}].map(t=>this.renderRadioItem({checked:this.doorFlipSide===t.flipSide&&this.doorFlipDirection===t.flipDirection,icon:this.doorIcon(t.flipDirection,!t.flipSide),label:o(`ui.toolbar.door.${t.key}`),sub:o(`ui.toolbar.door.${t.key}_sub`),onSelect:()=>this.selectDoorOption(t.flipSide,t.flipDirection)}))}`}renderWindowItems(){return u`
      ${this.renderRadioItem({checked:this.activeTool==="window"&&this.windowSashCount!==2,icon:u`
          <svg width="24" height="24" viewBox="-12 -12 24 24">
            <rect class="ico-frame" x="-9" y="-6" width="18" height="12" fill="none" stroke-width="1.8"/>
            <line class="ico-leaf" x1="-9" y1="0" x2="9" y2="0" stroke-width="1.5"/>
          </svg>`,label:o("ui.toolbar.window.single"),sub:o("ui.toolbar.window.single_sub",{width:Wt(.9)}),badge:Wt(.9),onSelect:()=>this.selectWindowOption("window",1,.9)})}
      ${this.renderRadioItem({checked:this.activeTool==="window"&&this.windowSashCount===2,icon:u`
          <svg width="24" height="24" viewBox="-12 -12 24 24">
            <rect class="ico-frame" x="-10" y="-6" width="20" height="12" fill="none" stroke-width="1.8"/>
            <line class="ico-leaf" x1="-10" y1="0" x2="10" y2="0" stroke-width="1.5"/>
            <line class="ico-leaf" x1="0" y1="-6" x2="0" y2="6" stroke-width="2"/>
          </svg>`,label:o("ui.toolbar.window.double"),sub:o("ui.toolbar.window.double_sub",{width:di(1.4)}),badge:di(1.4),onSelect:()=>this.selectWindowOption("window",2,1.4)})}
      ${this.renderRadioItem({checked:this.activeTool==="french_window",icon:u`
          <svg width="24" height="24" viewBox="-12 -12 24 24">
            <rect class="ico-frame" x="-10" y="-6" width="20" height="12" fill="none" stroke-width="1.8"/>
            <rect class="ico-fill" x="-10" y="-3" width="10" height="2"/>
            <rect class="ico-fill" x="0" y="2" width="10" height="2"/>
          </svg>`,label:o("ui.toolbar.window.sliding"),sub:o("ui.toolbar.window.sliding_sub",{width:di(2)}),badge:di(2),onSelect:()=>this.selectWindowOption("french_window",2,2)})}
    `}renderWallItems(){const e=[{thickness:.1,key:"thin",icon:u`<svg width="24" height="24" viewBox="-12 -12 24 24"><rect class="ico-fill-muted" x="-10" y="-2" width="20" height="4" rx="1"/></svg>`},{thickness:.2,key:"medium",icon:u`<svg width="24" height="24" viewBox="-12 -12 24 24"><rect class="ico-fill" x="-10" y="-4" width="20" height="8" rx="1"/></svg>`},{thickness:.3,key:"thick",icon:u`<svg width="24" height="24" viewBox="-12 -12 24 24"><rect class="ico-fill-strong" x="-10" y="-6" width="20" height="12" stroke-width="1" rx="1"/></svg>`}];return u`${e.map(t=>this.renderRadioItem({checked:Xi(this.currentThickness,t.thickness),icon:t.icon,label:o(`ui.toolbar.wall.${t.key}`),sub:o(`ui.toolbar.wall.${t.key}_sub`,{thickness:Wt(t.thickness)}),badge:Wt(t.thickness),onSelect:()=>this.selectWallThickness(t.thickness)}))}`}renderRoomItems(){return u`
      ${this.renderRadioItem({checked:this.activeTool==="room",icon:u`<svg width="24" height="24" viewBox="0 0 24 24">${Ia}</svg>`,label:o("ui.toolbar.room.polygon"),sub:o("ui.toolbar.room.polygon_sub"),onSelect:()=>this.selectRoomTool("room")})}
      ${this.renderRadioItem({checked:this.activeTool==="rect_room",icon:u`<svg width="24" height="24" viewBox="0 0 24 24">${Ea}</svg>`,label:o("ui.toolbar.room.rect"),sub:o("ui.toolbar.room.rect_sub"),onSelect:()=>this.selectRoomTool("rect_room")})}
    `}renderGridItems(){const e=this.grid??Ki,t=["snapToGrid","snapToAngles","snapToElements"];return u`
      <div class="flyout-group" role="group" aria-labelledby="grid-size-label">
        <div class="flyout-section-label" id="grid-size-label">${o("ui.toolbar.grid.size")}</div>
        <div class="grid-sizes">
          ${Vo.map(i=>u`
            <button
              type="button"
              class="grid-size-btn ${Xi(e.size,i)?"active":""}"
              role="menuitemradio"
              aria-checked=${Xi(e.size,i)?"true":"false"}
              @click=${()=>this.changeGrid({size:i})}
            >${Ta(i)}</button>
          `)}
        </div>
      </div>

      <div class="flyout-group" role="group" aria-labelledby="grid-snap-label">
        <div class="flyout-section-label" id="grid-snap-label">${o("ui.toolbar.grid.snapping")}</div>
        ${t.map(i=>u`
          <button
            type="button"
            class="flyout-toggle"
            role="menuitemcheckbox"
            aria-checked=${e[i]?"true":"false"}
            @click=${()=>this.changeGrid({[i]:!e[i]})}
          >
            <span class="check-box" aria-hidden="true"><svg viewBox="0 0 16 16">${Js}</svg></span>
            <div class="flyout-item-content">
              <div class="flyout-item-label">${o(`ui.toolbar.grid.${i}`)}</div>
              <div class="flyout-item-sub">${o(`ui.toolbar.grid.${i}_sub`)}</div>
            </div>
          </button>
        `)}
      </div>
    `}renderFlyout(){switch(this.activeSubmenu){case"door":return this.renderFlyoutShell("🚪",o("ui.toolbar.door.title"),this.renderDoorItems());case"window":return this.renderFlyoutShell("🪟",o("ui.toolbar.window.title"),this.renderWindowItems());case"wall":return this.renderFlyoutShell("🧱",o("ui.toolbar.wall.title"),this.renderWallItems());case"room":return this.renderFlyoutShell("⬠",o("ui.toolbar.room.title"),this.renderRoomItems());case"grid":return this.renderFlyoutShell("▦",o("ui.toolbar.grid.title"),this.renderGridItems(),Ca,u`<div class="flyout-hint" id=${Ca}>${o("ui.toolbar.grid.hint")}</div>`);default:return _}}render(){const e=this.readOnly,t=this.grid??Ki,i=this.activeTool==="room"||this.activeTool==="rect_room",r=o("ui.toolbar.grid_tooltip",{size:Ta(t.size),state:o(t.snapToGrid?"ui.toolbar.snap_on":"ui.toolbar.snap_off")});return u`
      <!-- Poignée de déplacement de la boîte à outils (souris, toucher ou flèches du clavier) -->
      <button
        type="button"
        class="drag-handle ${this.isDragging?"dragging":""}"
        @pointerdown=${this.handleDragStart}
        @pointermove=${this.handleDragMove}
        @pointerup=${this.handleDragEnd}
        @pointercancel=${this.handleDragEnd}
        @dblclick=${this.resetPosition}
        @keydown=${this.handleDragKeyDown}
        title=${o("ui.toolbar.drag")}
        aria-label=${o("ui.toolbar.drag_label")}
      >
        <span class="grip-dots" aria-hidden="true">•••</span>
      </button>

      ${e?u`
        <div
          class="read-only-badge"
          role="img"
          aria-label=${o("ui.toolbar.read_only")}
          title=${o("ui.toolbar.read_only")}
        >🔒</div>
      `:_}

      <div class="tools" role="toolbar" aria-orientation="vertical" aria-label=${o("ui.toolbar.label")}>
        <!-- Assistant Débutant -->
        ${this.renderTool({icon:"🪄",className:"highlight",label:o("ui.toolbar.wizard"),title:o("ui.toolbar.wizard_tooltip"),disabled:e,onClick:()=>{this.activeSubmenu="none",this.openWizard()}})}

        <div class="divider" role="separator"></div>

        <!-- Annuler & Rétablir -->
        ${this.renderTool({icon:"↩️",label:o("ui.toolbar.undo"),title:o("ui.toolbar.undo_tooltip"),disabled:e||!this.canUndo,onClick:()=>this.dispatchEvent(new CustomEvent("undo",{bubbles:!0,composed:!0}))})}
        ${this.renderTool({icon:"↪️",label:o("ui.toolbar.redo"),title:o("ui.toolbar.redo_tooltip"),disabled:e||!this.canRedo,onClick:()=>this.dispatchEvent(new CustomEvent("redo",{bubbles:!0,composed:!0}))})}

        <div class="divider" role="separator"></div>

        <!-- Outil Sélection / Pan -->
        ${this.renderTool({icon:"👆",label:o("ui.toolbar.select"),title:this.withShortcut(o("ui.toolbar.select"),"select"),pressed:this.activeTool==="select",shortcut:Fe.select,onClick:()=>{this.activeSubmenu="none",this.selectTool("select")}})}

        <!-- Outil Mur -->
        ${this.renderTool({icon:"🧱",label:o("ui.toolbar.wall"),title:this.withShortcut(o("ui.toolbar.wall"),"wall")+o("ui.toolbar.wall_tooltip_suffix"),pressed:this.activeTool==="wall",submenu:"wall",shortcut:Fe.wall,disabled:e,onClick:a=>{this.selectTool("wall"),this.toggleSubmenu("wall",a)}})}

        <!-- Outil Pièce (polygone ou rectangle) -->
        ${this.renderTool({icon:u`<svg viewBox="0 0 24 24" aria-hidden="true">${this.lastRoomTool==="rect_room"?Ea:Ia}</svg>`,label:o("ui.toolbar.room"),title:o("ui.toolbar.room_tooltip"),pressed:i,submenu:"room",disabled:e,onClick:a=>{this.selectTool(this.lastRoomTool),this.toggleSubmenu("room",a)}})}

        <div class="divider" role="separator"></div>

        <!-- Outil Porte -->
        ${this.renderTool({icon:"🚪",label:o("ui.toolbar.door"),title:this.withShortcut(o("ui.toolbar.door"),"door")+o("ui.toolbar.door_tooltip_suffix"),pressed:this.activeTool==="door",submenu:"door",shortcut:Fe.door,disabled:e,onClick:a=>{this.selectTool("door"),this.toggleSubmenu("door",a)}})}

        <!-- Outil Fenêtre -->
        ${this.renderTool({icon:"🪟",label:o("ui.toolbar.window"),title:this.withShortcut(o("ui.toolbar.window"),"window")+o("ui.toolbar.window_tooltip_suffix"),pressed:this.activeTool==="window",submenu:"window",shortcut:Fe.window,disabled:e,onClick:a=>{this.selectTool("window"),this.toggleSubmenu("window",a)}})}

        <!-- Outil Baie vitrée / Porte-fenêtre -->
        ${this.renderTool({icon:"🪞",label:o("ui.toolbar.french_window"),title:this.withShortcut(o("ui.toolbar.french_window"),"french_window"),pressed:this.activeTool==="french_window",shortcut:Fe.french_window,disabled:e,onClick:()=>{this.activeSubmenu="none",this.selectTool("french_window")}})}

        <!-- Outil Porte de garage -->
        ${this.renderTool({icon:"🚗",label:o("ui.toolbar.garage_door"),title:this.withShortcut(o("ui.toolbar.garage_door"),"garage_door"),pressed:this.activeTool==="garage_door",shortcut:Fe.garage_door,disabled:e,onClick:()=>{this.activeSubmenu="none",this.selectTool("garage_door")}})}

        <div class="divider" role="separator"></div>

        <!-- Import de plan de fond & vectorisation -->
        ${this.renderTool({icon:"🖼️",label:o("ui.toolbar.import"),title:o("ui.toolbar.import_tooltip"),disabled:e,onClick:()=>{this.activeSubmenu="none",this.openImportModal()}})}

        <!-- Étalonnage d'échelle (calque image) -->
        ${this.renderTool({icon:"📏",label:o("ui.toolbar.calibrate"),title:this.withShortcut(o("ui.toolbar.calibrate_tooltip"),"calibrate"),pressed:this.activeTool==="calibrate",shortcut:Fe.calibrate,disabled:e,onClick:()=>{this.activeSubmenu="none",this.selectTool("calibrate")}})}

        <!-- Mettre à l'échelle le plan (Recalculer toutes les cotes) -->
        ${this.renderTool({icon:"📐",label:o("ui.toolbar.rescale"),title:this.withShortcut(o("ui.toolbar.rescale_tooltip"),"rescale"),pressed:this.activeTool==="rescale",shortcut:Fe.rescale,disabled:e,onClick:()=>{this.activeSubmenu="none",this.selectTool("rescale")}})}

        <div class="divider" role="separator"></div>

        <!-- Grille et accrochages -->
        ${this.renderTool({icon:u`<svg viewBox="0 0 24 24" aria-hidden="true" style="opacity: ${t.snapToGrid?1:.45}">${Zs}</svg>`,label:o("ui.toolbar.grid.title"),title:r,submenu:"grid",disabled:e,onClick:a=>this.toggleSubmenu("grid",a)})}
      </div>

      <!-- ============================================== -->
      <!-- INFOBULLE INSTANTANÉE                          -->
      <!-- ============================================== -->
      ${this.hoveredToolInfo&&this.activeSubmenu==="none"&&!this.isDragging?u`
        <div
          class="instant-tooltip ${this.hoveredToolInfo.side}"
          style="top: ${this.hoveredToolInfo.topPx}px"
          role="tooltip"
          aria-hidden="true"
        >
          <span>${this.hoveredToolInfo.text}</span>
          ${this.hoveredToolInfo.shortcut?u`<kbd>${this.hoveredToolInfo.shortcut.toUpperCase()}</kbd>`:_}
        </div>
      `:_}

      <!-- ============================================== -->
      <!-- SOUS-MENU FLYOUT                               -->
      <!-- ============================================== -->
      ${this.renderFlyout()}
    `}};Yr.styles=[Se,le`
    :host {
      /* Couleurs dérivées des jetons du thème (src/styles/theme.styles.ts) */
      --tb-bg: color-mix(in srgb, var(--arch-ui-surface) 95%, transparent);
      --tb-flyout-bg: color-mix(in srgb, var(--arch-ui-surface) 97%, transparent);
      --tb-item-bg: color-mix(in srgb, var(--arch-ui-surface-2) 55%, transparent);
      --tb-hover-bg: color-mix(in srgb, var(--arch-ui-accent) 14%, transparent);
      --tb-selected-bg: color-mix(in srgb, var(--arch-ui-accent) 22%, transparent);
      --tb-accent-ink: color-mix(in srgb, var(--arch-ui-accent) 55%, var(--arch-ui-text));
      /* Texte secondaire posé sur les éléments de sous-menu (fond plus foncé que la surface) : renforcé (4,5:1). */
      --tb-muted-ink: color-mix(in srgb, var(--arch-ui-text-muted) 75%, var(--arch-ui-text));

      position: absolute;
      left: 20px;
      top: 20px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      box-sizing: border-box;
      max-height: calc(100% - 16px);
      background: var(--tb-bg);
      backdrop-filter: blur(16px);
      border: 1px solid var(--arch-ui-border);
      border-radius: 14px;
      padding: 6px 6px 8px 6px;
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
      z-index: 40;
      user-select: none;
      touch-action: none;
      color: var(--arch-ui-text);
      font-family: var(--arch-ui-font);
    }

    /* Sous-menu ouvert : la barre passe au-dessus des HUD du canevas (z-index 50) pour ne pas être masquée. */
    :host([menu-open]) {
      z-index: 65;
    }

    .drag-handle {
      height: 18px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: grab;
      color: var(--arch-ui-text-muted);
      background: transparent;
      border: none;
      padding: 0;
      font: inherit;
      border-radius: 6px;
      transition: all 0.2s ease;
      margin-bottom: 2px;
      touch-action: none;
    }

    .drag-handle:hover, .drag-handle.dragging {
      color: var(--tb-accent-ink);
      background: var(--tb-hover-bg);
    }

    .drag-handle.dragging {
      cursor: grabbing;
    }

    /* Outils : défilent verticalement quand la zone de dessin est trop basse (portable, mobile). */
    .tools {
      display: flex;
      flex-direction: column;
      gap: 5px;
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      /* Marge intérieure : le contour de focus (2 px, décalé de 2 px) n'est pas rogné par le défilement. */
      padding: 2px 4px;
      margin: -2px -4px;
    }

    .read-only-badge {
      text-align: center;
      font-size: 14px;
      line-height: 1;
      padding: 2px 0 4px 0;
      cursor: help;
    }

    .grip-dots {
      font-size: 11px;
      letter-spacing: 3px;
      font-weight: 900;
      line-height: 1;
    }

    .tool-btn {
      background: transparent;
      color: var(--arch-ui-text-muted);
      border: 1px solid transparent;
      border-radius: 10px;
      width: 42px;
      height: 42px;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font: inherit;
      font-size: 19px;
      transition: all 0.2s ease;
      position: relative;
      flex-shrink: 0;
    }

    .tool-btn:hover:not(:disabled) {
      background: var(--arch-ui-surface-2);
      color: var(--arch-ui-text);
      transform: scale(1.05);
    }

    .tool-btn.active {
      background: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
      border-color: var(--arch-ui-accent);
      box-shadow: 0 0 12px color-mix(in srgb, var(--arch-ui-accent) 40%, transparent);
    }

    .tool-btn.active:hover:not(:disabled) {
      background: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
    }

    .tool-btn.menu-open {
      border-color: var(--arch-ui-accent);
      box-shadow: 0 0 14px color-mix(in srgb, var(--arch-ui-accent) 50%, transparent);
    }

    .tool-btn.menu-open:not(.active) {
      background: var(--tb-selected-bg);
    }

    .submenu-indicator {
      position: absolute;
      bottom: 2px;
      right: 3px;
      font-size: 8px;
      line-height: 1;
      opacity: 0.7;
    }

    .tool-btn.highlight {
      background: color-mix(in srgb, var(--arch-ui-warning) 15%, transparent);
      border-color: color-mix(in srgb, var(--arch-ui-warning) 45%, transparent);
      color: var(--arch-ui-warning);
    }

    .tool-btn.highlight:hover:not(:disabled) {
      background: color-mix(in srgb, var(--arch-ui-warning) 35%, transparent);
      color: var(--arch-ui-text);
    }

    .tool-btn:disabled {
      opacity: 0.3;
      cursor: not-allowed;
      transform: none !important;
    }

    .tool-btn svg {
      width: 22px;
      height: 22px;
      display: block;
    }

    .divider {
      height: 1px;
      flex-shrink: 0;
      background: var(--arch-ui-border);
      margin: 3px 2px;
    }

    /* Sous-menu Flyout (position calculée par positionFlyout selon la place disponible) */
    .flyout-menu {
      position: absolute;
      top: 0;
      left: calc(100% + 10px);
      box-sizing: border-box;
      overflow-y: auto;
      overscroll-behavior: contain;
      background: var(--tb-flyout-bg);
      backdrop-filter: blur(20px);
      border: 1.5px solid color-mix(in srgb, var(--arch-ui-accent) 45%, transparent);
      border-radius: 14px;
      padding: 10px;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4);
      z-index: 60;
      width: 300px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      animation: flyoutIn 0.18s ease-out;
      user-select: none;
    }

    .flyout-items {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    @keyframes flyoutIn {
      from { opacity: 0; transform: translateX(-8px) scale(0.97); }
      to { opacity: 1; transform: translateX(0) scale(1); }
    }

    .flyout-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 2px 4px 6px 4px;
      border-bottom: 1px solid var(--arch-ui-border);
      margin-bottom: 2px;
    }

    .flyout-title {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--tb-accent-ink);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .flyout-close-btn {
      background: transparent;
      border: none;
      color: var(--arch-ui-text-muted);
      cursor: pointer;
      font-size: 14px;
      padding: 2px 5px;
      border-radius: 4px;
      line-height: 1;
    }

    .flyout-close-btn:hover {
      color: var(--arch-ui-text);
      background: var(--arch-ui-surface-2);
    }

    .flyout-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid var(--arch-ui-border);
      background: var(--tb-item-bg);
      color: var(--arch-ui-text);
      cursor: pointer;
      transition: all 0.15s ease;
      text-align: left;
      width: 100%;
      font: inherit;
      flex-shrink: 0;
    }

    .flyout-item:hover {
      background: var(--tb-hover-bg);
      border-color: color-mix(in srgb, var(--arch-ui-accent) 50%, transparent);
      transform: translateX(2px);
    }

    .flyout-item.active {
      background: var(--tb-selected-bg);
      border-color: var(--arch-ui-accent);
      box-shadow: 0 0 12px color-mix(in srgb, var(--arch-ui-accent) 30%, transparent);
    }

    .flyout-item-icon {
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      color: var(--arch-ui-accent);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-size: 16px;
    }

    /* Pictogrammes des sous-menus (couleurs du thème) */
    .ico-wall { stroke: var(--arch-ui-text-muted); }
    .ico-frame { stroke: var(--arch-ui-text-muted); }
    .ico-leaf { stroke: var(--arch-ui-accent); }
    .ico-hinge { fill: var(--arch-ui-warning); }
    .ico-fill { fill: var(--arch-ui-accent); }
    .ico-fill-muted { fill: var(--arch-ui-text-muted); }
    .ico-fill-strong { fill: color-mix(in srgb, var(--arch-ui-accent) 75%, black); stroke: var(--arch-ui-accent); }

    .flyout-item-content {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-width: 0;
    }

    .flyout-item-label {
      font-size: 0.84rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      line-height: 1.25;
    }

    .flyout-item-sub {
      font-size: 0.72rem;
      color: var(--tb-muted-ink);
      margin-top: 2px;
      line-height: 1.25;
    }

    .flyout-section-label {
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--arch-ui-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.4px;
      padding: 4px 4px 0 4px;
    }

    .flyout-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .grid-sizes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(48px, 1fr));
      gap: 5px;
    }

    .grid-size-btn {
      background: var(--tb-item-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 8px;
      color: var(--arch-ui-text);
      font: inherit;
      font-size: 0.76rem;
      font-weight: 700;
      padding: 7px 2px;
      cursor: pointer;
      white-space: nowrap;
    }

    .grid-size-btn:hover {
      border-color: color-mix(in srgb, var(--arch-ui-accent) 50%, transparent);
      background: var(--tb-hover-bg);
    }

    .grid-size-btn.active {
      background: var(--tb-selected-bg);
      border-color: var(--arch-ui-accent);
    }

    .flyout-toggle {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 7px 10px;
      border-radius: 10px;
      border: 1px solid var(--arch-ui-border);
      background: var(--tb-item-bg);
      color: var(--arch-ui-text);
      cursor: pointer;
      flex-shrink: 0;
      width: 100%;
      font: inherit;
      text-align: left;
    }

    .flyout-toggle:hover {
      background: var(--tb-hover-bg);
    }

    /* Case à cocher dessinée (l'état est porté par aria-checked du menuitemcheckbox) */
    .check-box {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      box-sizing: border-box;
      border: 1.5px solid var(--arch-ui-text-muted);
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: transparent;
      background: var(--arch-ui-surface);
    }

    .check-box svg {
      width: 12px;
      height: 12px;
      display: block;
    }

    .flyout-toggle[aria-checked='true'] .check-box {
      background: var(--arch-ui-accent);
      border-color: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
    }

    .flyout-hint {
      font-size: 0.7rem;
      color: var(--arch-ui-text-muted);
      padding: 0 4px;
      line-height: 1.3;
    }

    /* Mode étroit (mobile) : barre plus compacte */
    :host([narrow]) {
      padding: 4px 4px 6px 4px;
      gap: 3px;
    }

    :host([narrow]) .tools {
      gap: 3px;
    }

    :host([narrow]) .tool-btn {
      width: 36px;
      height: 36px;
      font-size: 17px;
    }

    :host([narrow]) .tool-btn svg {
      width: 19px;
      height: 19px;
    }

    /* Focus clavier visible même sur les éléments qui portent déjà une ombre (outil actif, choix courant). */
    .tool-btn:focus-visible,
    .flyout-item:focus-visible,
    .grid-size-btn:focus-visible,
    .flyout-toggle:focus-visible,
    .drag-handle:focus-visible {
      outline: 2px solid var(--arch-ui-accent);
      outline-offset: 2px;
    }

    .flyout-item-badge {
      font-size: 0.72rem;
      font-weight: 700;
      font-family: ui-monospace, SFMono-Regular, monospace;
      padding: 3px 8px;
      border-radius: 6px;
      background: var(--arch-ui-bg);
      border: 1px solid color-mix(in srgb, var(--arch-ui-accent) 35%, transparent);
      color: var(--tb-accent-ink);
      flex-shrink: 0;
    }

    /* Infobulle instantanée au survol/focus des outils */
    .instant-tooltip {
      position: absolute;
      display: flex;
      align-items: center;
      gap: 8px;
      background: var(--tb-flyout-bg);
      backdrop-filter: blur(16px);
      border: 1px solid var(--arch-ui-border);
      color: var(--arch-ui-text);
      padding: 6px 11px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 600;
      white-space: nowrap;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      pointer-events: none;
      z-index: 80;
      transform: translateY(-50%);
      animation: tbTooltipFade 0.1s ease-out;
    }

    .instant-tooltip.right {
      left: calc(100% + 10px);
    }

    .instant-tooltip.left {
      right: calc(100% + 10px);
    }

    .instant-tooltip kbd {
      display: inline-block;
      padding: 1px 6px;
      font-size: 11px;
      font-weight: 700;
      font-family: monospace;
      color: var(--tb-accent-ink);
      background: var(--arch-ui-bg);
      border: 1px solid color-mix(in srgb, var(--arch-ui-accent) 40%, transparent);
      border-radius: 4px;
    }

    @keyframes tbTooltipFade {
      from { opacity: 0; transform: translateY(-50%) scale(0.96); }
      to { opacity: 1; transform: translateY(-50%) scale(1); }
    }
  `];let se=Yr;Me([j({type:String})],se.prototype,"activeTool");Me([j({type:Boolean})],se.prototype,"canUndo");Me([j({type:Boolean})],se.prototype,"canRedo");Me([j({type:Number})],se.prototype,"currentThickness");Me([j({type:Boolean})],se.prototype,"doorFlipSide");Me([j({type:Boolean})],se.prototype,"doorFlipDirection");Me([j({type:Number})],se.prototype,"windowSashCount");Me([j({attribute:!1})],se.prototype,"grid");Me([j({type:Boolean,reflect:!0})],se.prototype,"narrow");Me([j({type:Boolean,attribute:"read-only",reflect:!0})],se.prototype,"readOnly");Me([$()],se.prototype,"isDragging");Me([$()],se.prototype,"activeSubmenu");Me([$()],se.prototype,"hoveredToolInfo");Ce("home-architect-toolbar",se);const{I:Qs}=Yo,Da=n=>n,el=n=>n.strings===void 0,za=()=>document.createComment(""),At=(n,e,t)=>{const i=n._$AA.parentNode,r=e===void 0?n._$AB:e._$AA;if(t===void 0){const a=i.insertBefore(za(),r),s=i.insertBefore(za(),r);t=new Qs(a,s,n,n.options)}else{const a=t._$AB.nextSibling,s=t._$AM,l=s!==n;if(l){let c;t._$AQ?.(n),t._$AM=n,t._$AP!==void 0&&(c=n._$AU)!==s._$AU&&t._$AP(c)}if(a!==r||l){let c=t._$AA;for(;c!==a;){const d=Da(c).nextSibling;Da(i).insertBefore(c,r),c=d}}}return t},dt=(n,e,t=n)=>(n._$AI(e,t),n),tl={},co=(n,e=tl)=>n._$AH=e,il=n=>n._$AH,Ji=n=>{n._$AR(),n._$AA.remove()};const Aa=(n,e,t)=>{const i=new Map;for(let r=e;r<=t;r++)i.set(n[r],r);return i},rl=Qn(class extends eo{constructor(n){if(super(n),n.type!==gt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(n,e,t){let i;t===void 0?t=e:e!==void 0&&(i=e);const r=[],a=[];let s=0;for(const l of n)r[s]=i?i(l,s):s,a[s]=t(l,s),s++;return{values:a,keys:r}}render(n,e,t){return this.dt(n,e,t).values}update(n,[e,t,i]){const r=il(n),{values:a,keys:s}=this.dt(e,t,i);if(!Array.isArray(r))return this.ut=s,a;const l=this.ut??=[],c=[];let d,p,h=0,m=r.length-1,g=0,v=a.length-1;for(;h<=m&&g<=v;)if(r[h]===null)h++;else if(r[m]===null)m--;else if(l[h]===s[g])c[g]=dt(r[h],a[g]),h++,g++;else if(l[m]===s[v])c[v]=dt(r[m],a[v]),m--,v--;else if(l[h]===s[v])c[v]=dt(r[h],a[v]),At(n,c[v+1],r[h]),h++,v--;else if(l[m]===s[g])c[g]=dt(r[m],a[g]),At(n,r[h],r[m]),m--,g++;else if(d===void 0&&(d=Aa(s,g,v),p=Aa(l,h,m)),d.has(l[h]))if(d.has(l[m])){const w=p.get(s[g]),k=w!==void 0?r[w]:null;if(k===null){const f=At(n,r[h]);dt(f,a[g]),c[g]=f}else c[g]=dt(k,a[g]),At(n,r[h],k),r[w]=null;g++}else Ji(r[m]),m--;else Ji(r[h]),h++;for(;g<=v;){const w=At(n,c[v+1]);dt(w,a[g]),c[g++]=w}for(;h<=m;){const w=r[h++];w!==null&&Ji(w)}return this.ut=s,co(n,c),qt}});const kt=Qn(class extends eo{constructor(n){if(super(n),n.type!==gt.PROPERTY&&n.type!==gt.ATTRIBUTE&&n.type!==gt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!el(n))throw Error("`live` bindings can only contain a single expression")}render(n){return n}update(n,[e]){if(e===qt||e===_)return e;const t=n.element,i=n.name;if(n.type===gt.PROPERTY){if(e===t[i])return qt}else if(n.type===gt.BOOLEAN_ATTRIBUTE){if(!!e===t.hasAttribute(i))return qt}else if(n.type===gt.ATTRIBUTE&&t.getAttribute(i)===e+"")return qt;return co(n),e}}),Mr=64*1024,al=1024*1024,ui=1.2,nl=.1,ol=20,sl=new Set(["g","path","rect","circle","ellipse","line","polyline","polygon"]),ll=new Set(["d","x","y","width","height","rx","ry","cx","cy","r","x1","y1","x2","y2","points","fill","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-miterlimit","stroke-dasharray","stroke-dashoffset","opacity","fill-opacity","stroke-opacity","fill-rule","clip-rule","transform"]),cl=/(?:javascript:|vbscript:|data:|url\s*\(|expression\s*\()/i,dl=/^[a-zA-Z0-9.,+\-\s()]+$/,ul=/^[-+0-9eE.,\s]+$/;function pl(n){return n.replace(/[<>&'"]/g,e=>({"<":"&lt;",">":"&gt;","&":"&amp;","'":"&apos;",'"':"&quot;"})[e])}function Pa(n){if(!n)return;const e=n.trim().match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(px|mm|cm|m|pt|pc|in)?$/i);if(!e)return;const t=Number(e[1]);if(!(!Number.isFinite(t)||t<=0))return t}function hl(n){const e=n.getAttribute("viewBox");if(e){const r=e.trim().split(/[\s,]+/).map(Number);if(r.length===4&&r.every(Number.isFinite)&&r[2]>0&&r[3]>0)return{minX:r[0],minY:r[1],width:r[2],height:r[3]}}const t=Pa(n.getAttribute("width"))??100,i=Pa(n.getAttribute("height"))??100;return{minX:0,minY:0,width:t,height:i}}function ml(n,e){const t=n.toLowerCase();return!ll.has(t)||cl.test(e)||t==="transform"&&!dl.test(e)||t==="points"&&!ul.test(e)?null:e}function uo(n,e=0){if(e>16)return"";let t="";for(const i of Array.from(n.children)){const r=i.localName.toLowerCase();if(!sl.has(r))continue;const a=[];for(const c of Array.from(i.attributes)){const d=ml(c.name,c.value);d!==null&&a.push(`${c.name.toLowerCase()}="${pl(d)}"`)}const s=r==="g"?uo(i,e+1):"",l=a.length>0?` ${a.join(" ")}`:"";r==="g"?s.length>0&&(t+=`<g${l}>${s}</g>`):t+=`<${r}${l} />`}return t}function Br(n){if(!n||typeof n!="object"||Array.isArray(n))return;const e=n,t=e.viewBox,i=e.markup;if(!t||typeof t!="object"||Array.isArray(t)||typeof i!="string"||i.length===0||i.length>Mr)return;const r=t,a=Number(r.minX),s=Number(r.minY),l=Number(r.width),c=Number(r.height);if(![a,s,l,c].every(Number.isFinite)||l<=0||c<=0)return;const d=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a} ${s} ${l} ${c}">${i}</svg>`,p=po(d);return p?{viewBox:{minX:a,minY:s,width:l,height:c},markup:p.markup}:void 0}function po(n){if(typeof n!="string"||n.trim()===""||n.length>Mr*2)return null;const t=new DOMParser().parseFromString(n,"image/svg+xml");if(t.querySelector("parsererror"))return null;const r=t.documentElement;if(!r||r.localName.toLowerCase()!=="svg")return null;const a=hl(r),s=uo(r);return!s||s.length>Mr?null:{viewBox:a,markup:s}}function gl(n){if(!n)return"Meuble SVG";const e=n.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").trim();return e?e.slice(0,60):"Meuble SVG"}function Ei(n){return Math.round(Math.min(ol,Math.max(nl,n))*100)/100}function Ra(n,e){const t=po(n);if(!t)throw new Error("SVG invalide, trop volumineux ou dépourvu de formes vectorielles.");const{width:i,height:r}=t.viewBox,a=i/r;let s,l;return a>=1?(s=ui,l=Ei(ui/a)):(l=ui,s=Ei(ui*a)),{customSvg:t,suggestedName:gl(e),suggestedWidth:s,suggestedLength:l}}function fl(n){return typeof n=="string"&&to.includes(n)}function ho(n){if(typeof n!="string"||n.length>al)throw new Error("Fichier de bibliothèque JSON invalide ou trop volumineux.");let e;try{e=JSON.parse(n)}catch{throw new Error("Syntaxe JSON invalide.")}const t=Array.isArray(e)?e:e&&typeof e=="object"&&Array.isArray(e.items)?e.items:null;if(!t)throw new Error("Format de bibliothèque non reconnu (tableau `items` attendu).");const i=[];for(const r of t){if(!r||typeof r!="object"||Array.isArray(r))continue;const a=r,s=typeof a.name=="string"?a.name.trim().slice(0,80):"",l=typeof a.type=="string"?a.type.trim().slice(0,80):"",c=Number(a.width),d=Number(a.length),p=Br(a.customSvg);!s||!l||!p||!Number.isFinite(c)||!Number.isFinite(d)||c<=0||d<=0||i.push({type:l,name:s,category:fl(a.category)?a.category:"other",width:Ei(c),length:Ei(d),icon:typeof a.icon=="string"&&a.icon.trim()?a.icon.trim().slice(0,8):"🧩",...typeof a.defaultColor=="string"&&a.defaultColor.trim()?{defaultColor:a.defaultColor.trim().slice(0,32)}:{},customSvg:p})}if(i.length===0)throw new Error("Aucun meuble valide trouvé dans la bibliothèque.");return i}function mo(n,e){const t={version:1,...e?{name:e}:{},items:[...n]};return JSON.stringify(t,null,2)}const go="home_architect_custom_furniture_v1",fo="custom_svg_",Tr=new Set;let Ne=null;function Li(){if(Ne!==null)return Ne;try{if(typeof localStorage>"u")return Ne=[],Ne;const n=localStorage.getItem(go);if(!n)return Ne=[],Ne;const e=ho(n);return Ne=e,e}catch{return Ne=[],Ne}}function Ur(n){Ne=n;try{typeof localStorage<"u"&&localStorage.setItem(go,mo(n))}catch{}for(const e of Tr)try{e()}catch{}}function bo(n){const e=n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,32)||"item",t=Math.random().toString(36).slice(2,7);return`${fo}${e}_${t}`}function Qi(){return Li()}function Oa(n){const e=Br(n.customSvg);if(!e)throw new Error("SVG personnalisé invalide.");const t={type:bo(n.name),name:n.name.trim().slice(0,80)||"Meuble SVG",category:n.category,width:Math.max(.1,Math.min(20,Math.round(n.width*100)/100)),length:Math.max(.1,Math.min(20,Math.round(n.length*100)/100)),icon:n.icon?.trim()||"🧩",...n.defaultColor?{defaultColor:n.defaultColor}:{},customSvg:e},i=[...Li(),t];return Ur(i),t}function bl(n){const e=Li(),t=new Map(e.map(r=>[r.type,r]));let i=0;for(const r of n){const a=Br(r.customSvg);if(!a)continue;const s=r.type.startsWith(fo)?r.type:bo(r.name);t.has(s)||i++,t.set(s,{...r,type:s,customSvg:a})}return Ur([...t.values()]),i}function vl(n){const e=Li(),t=e.filter(i=>i.type!==n);return t.length===e.length?!1:(Ur(t),!0)}function xl(n){return Tr.add(n),()=>Tr.delete(n)}var yl=Object.defineProperty,he=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&yl(e,t,r),r};const ja=[{id:"all",domains:[]},{id:"lights",domains:["light"]},{id:"switches",domains:["switch","input_boolean"]},{id:"sensors",domains:["sensor","binary_sensor"]},{id:"climate",domains:["climate","water_heater","humidifier"]},{id:"covers",domains:["cover","valve"]},{id:"fans",domains:["fan"]},{id:"media",domains:["media_player","remote"]},{id:"security",domains:["lock","alarm_control_panel","siren"]},{id:"cameras",domains:["camera"]},{id:"actions",domains:["scene","script","button","input_button","automation"]}],wl={light:"💡",switch:"🔌",input_boolean:"🔘",binary_sensor:"🚨",sensor:"📊",climate:"🌡️",water_heater:"♨️",humidifier:"💧",camera:"📷",media_player:"📺",remote:"🎛️",cover:"🪟",valve:"🚰",fan:"💨",lock:"🔒",alarm_control_panel:"🛡️",siren:"📢",scene:"🎬",script:"📜",automation:"🤖",button:"🔘",input_button:"🔘",person:"👤",device_tracker:"📍",vacuum:"🧹"},_l="⚡",kl=new Set(["light","switch","input_boolean","fan","binary_sensor","climate","water_heater","humidifier","automation","script","siren","remote"]),$l=new Set(["on","home","open","unlocked","problem"]);function Sl(n,e){const t=e?.state;if(typeof t!="string"||t==="unavailable"||t==="unknown"||t==="off")return!1;const i=Ri(n);if(kl.has(i))return!0;switch(i){case"cover":case"valve":return t!=="closed";case"lock":return t!=="locked";case"alarm_control_panel":return t!=="disarmed";case"group":return $l.has(t);case"person":case"device_tracker":return t==="home";case"media_player":return t!=="standby"&&t!=="idle";case"vacuum":return t==="cleaning"||t==="returning";case"camera":return t==="streaming"||t==="recording";default:return!1}}const pi=200,Pt="",hi="all",Rt="custom_svg",Ke=["entities","furniture"],La="drawer-tabpanel",Fa=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Gt(n){return n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}function Na(n){const e=n?.locale;return[n?.language,e?.language,e?.number_format,e?.time_format,e?.date_format,e?.time_zone].join("|")}function Ba(n,e){const t=n?.attributes?.friendly_name;return typeof t=="string"&&t.trim()!==""?t:e}function wi(n){return Xo[n]??n}const Ua=new Map;function Cl(n){const e=it();let t=Ua.get(e);return t||(t=new Map(Ci.map(i=>[i.type,Gt(`${io(i.type)} ${wi(i.category)}`)])),Ua.set(e,t)),t.get(n.type)??""}const Je=104,Qe=64,$t=4,_i=48;function Ml(n){const e=ro({type:n.type,position:{x:0,y:0}}),t=Math.max(-e.minX,e.maxX,.01),i=Math.max(-e.minY,e.maxY,.01);return Math.min(_i,(Je/2-$t)/t,(Qe/2-$t)/i)}const Tl=new Map(Ci.map(n=>[n.type,Ml(n)])),Kr=class Kr extends ke{constructor(){super(...arguments),this.collapsed=!1,this.activeTab="entities",this.furnitureCategory=hi,this.entitySearch="",this.furnitureSearch="",this.activeCategory="all",this.areaFilter=Pt,this.showSecondary=!1,this.placedEntityIds=new Set,this.hidePlaced=!0,this.visibleLimit=pi,this.customLibrary=Qi(),this.pendingSvgImport=null,this.importNotice=null,this.unsubscribeLibrary=null,this.i18n=new $e(this),this.rowsSource=null,this.rows=[],this.indexedStateCount=0,this.availableDomains=new Set,this.secondaryCount=0,this.areaOptions=null,this.filteredFor=null,this.filtered=[],this.renderedRows=null,this.renderedIds=[]}connectedCallback(){super.connectedCallback(),this.customLibrary=Qi(),this.unsubscribeLibrary=xl(()=>{this.customLibrary=Qi()})}disconnectedCallback(){super.disconnectedCallback(),this.unsubscribeLibrary?.(),this.unsubscribeLibrary=null}shouldUpdate(e){if(e.has("hass")&&(!this.hasAttribute("scheme")||e.get("hass")?.themes!==this.hass?.themes)&&Ge(this,this.hass),e.has(Fr)||!e.has("hass")||e.size>1)return!0;if(this.collapsed||this.activeTab!=="entities")return!1;const t=e.get("hass"),i=t?.states,r=this.hass?.states;return!i||!r||t.areas!==this.hass.areas||Na(t)!==Na(this.hass)||this.getRows()!==this.renderedRows?!0:this.renderedIds.some(a=>i[a]!==r[a])}getRows(){const e=this.hass,t=e?.states;if(!t)return this.rowsSource=null,this.indexedStateCount=0,this.rows=[],this.availableDomains=new Set,this.secondaryCount=0,this.rows;const i=this.rowsSource;return i&&i.entities===e.entities&&i.devices===e.devices&&(i.states===t||this.hasSameEntities(t))?(i.states=t,this.rows):(this.rowsSource={states:t,entities:e.entities,devices:e.devices},this.indexedStateCount=Object.keys(t).length,this.rows=this.buildRows(t,e.entities,e.devices),this.availableDomains=new Set(this.rows.map(r=>r.domain)),this.secondaryCount=this.rows.reduce((r,a)=>r+(a.secondary?1:0),0),this.rows)}hasSameEntities(e){let t=0;for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&t++;if(t!==this.indexedStateCount)return!1;for(const i of this.rows){const r=e[i.entityId];if(!r||Ba(r,i.entityId)!==i.name)return!1}return!0}buildRows(e,t,i){const r=[];for(const a of Object.keys(e)){const s=Ri(a);if(!s)continue;const l=Ba(e[a],a),c=t?.[a],d=c?.area_id??(c?.device_id?i?.[c.device_id]?.area_id:void 0);r.push({entityId:a,name:l,domain:s,areaId:typeof d=="string"&&d!==""?d:void 0,secondary:c?.hidden===!0||c?.entity_category==="diagnostic"||c?.entity_category==="config",searchText:Gt(`${l} ${a}`)})}return r.sort((a,s)=>Fa.compare(a.name,s.name)||a.entityId.localeCompare(s.entityId))}getFiltered(e,t){const i=[this.entitySearch.trim(),this.activeCategory,t,this.showSecondary?"1":"0",this.hidePlaced?"1":"0",this.placedEntityIds.size.toString()].join("\0");if(this.filteredFor&&this.filteredFor.rows===e&&this.filteredFor.key===i)return this.filtered;const r=ja.find(l=>l.id===this.activeCategory),a=r&&r.domains.length>0?new Set(r.domains):null,s=Gt(this.entitySearch.trim()).split(/\s+/).filter(Boolean);return this.filtered=e.filter(l=>(this.showSecondary||!l.secondary)&&(!this.hidePlaced||!this.placedEntityIds.has(l.entityId))&&(a===null||a.has(l.domain))&&(t===Pt||l.areaId===t)&&s.every(c=>l.searchText.includes(c))),this.filteredFor={rows:e,key:i},this.filtered}getAreaOptions(e){const t=this.hass?.areas;if(this.areaOptions&&this.areaOptions.rows===e&&this.areaOptions.areas===t)return this.areaOptions.options;const i=new Set;for(const a of e)a.areaId&&i.add(a.areaId);const r=t?[...i].map(a=>({id:a,name:typeof t[a]?.name=="string"?t[a].name:a})).sort((a,s)=>Fa.compare(a.name,s.name)):[];return this.areaOptions={rows:e,areas:t,options:r},r}setEntityCriteria(e){e(),this.visibleLimit=pi}entityPayload(e){return{kind:"entity",entityId:e.entityId,domain:e.domain}}furniturePayload(e){return{kind:"furniture",furnitureType:e.type}}handleDragStart(e,t){e.dataTransfer&&(e.dataTransfer.setData("application/json",JSON.stringify(t)),e.dataTransfer.effectAllowed="copy")}pickItem(e){this.dispatchEvent(new CustomEvent("drawer-item-picked",{detail:{payload:e},bubbles:!0,composed:!0}))}handleItemKeyDown(e,t){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.pickItem(t))}toggleCollapse(){this.dispatchEvent(new CustomEvent("toggle-collapse",{bubbles:!0,composed:!0}))}handleTabKeyDown(e){const t=Ke.indexOf(this.activeTab);let i;switch(e.key){case"ArrowRight":i=Ke[(t+1)%Ke.length];break;case"ArrowLeft":i=Ke[(t-1+Ke.length)%Ke.length];break;case"Home":i=Ke[0];break;case"End":i=Ke[Ke.length-1];break;default:return}e.preventDefault(),e.stopPropagation(),this.activeTab=i,this.updateComplete.then(()=>this.renderRoot.querySelector(`#drawer-tab-${i}`)?.focus())}formatState(e){if(!e)return"";if(typeof this.hass?.formatEntityState=="function")try{return String(this.hass.formatEntityState(e))}catch{}const t=e.attributes?.unit_of_measurement;return`${e.state}${t?" "+t:""}`}renderEntitiesTab(e){const t=this.hass?.states??{},i=this.getAreaOptions(e),r=i.some(d=>d.id===this.areaFilter)?this.areaFilter:Pt,a=this.getFiltered(e,r),s=a.slice(0,this.visibleLimit),l=a.length-s.length,c=ja.filter(d=>d.domains.length===0||d.id===this.activeCategory||d.domains.some(p=>this.availableDomains.has(p)));return this.renderedRows=e,this.renderedIds=s.map(d=>d.entityId),u`
      <div class="search-section">
        <div class="search-input-wrapper">
          <input
            type="search"
            class="search-input"
            placeholder=${o("ui.drawer.search_entities_placeholder")}
            aria-label=${o("ui.drawer.search_entities")}
            .value=${this.entitySearch}
            @input=${d=>this.setEntityCriteria(()=>this.entitySearch=d.target.value)}
          />
        </div>

        <div class="categories-bar" role="group" aria-label=${o("ui.drawer.filter_by_type")}>
          ${c.map(d=>u`
            <button
              type="button"
              class="cat-btn ${this.activeCategory===d.id?"active":""}"
              aria-pressed=${this.activeCategory===d.id?"true":"false"}
              @click=${()=>this.setEntityCriteria(()=>this.activeCategory=d.id)}
            >${o(`ui.drawer.filter.${d.id}`)}</button>
          `)}
        </div>

        <div class="filters-row">
          ${i.length>0?u`
            <select
              class="area-select"
              aria-label=${o("ui.drawer.filter_by_area")}
              .value=${kt(r)}
              @change=${d=>this.setEntityCriteria(()=>this.areaFilter=d.target.value)}
            >
              <option value=${Pt} ?selected=${r===Pt}>${o("ui.drawer.all_areas")}</option>
              ${i.map(d=>u`<option value=${d.id} ?selected=${r===d.id}>${d.name}</option>`)}
            </select>
          `:_}
          <label class="hidden-toggle" title=${o("ui.drawer.hide_placed_tooltip")}>
            <input
              type="checkbox"
              .checked=${this.hidePlaced}
              @change=${d=>this.setEntityCriteria(()=>this.hidePlaced=d.target.checked)}
            />
            <span>${o("ui.drawer.hide_placed")}</span>
          </label>
          <label class="hidden-toggle" title=${o("ui.drawer.show_hidden_tooltip")}>
            <input
              type="checkbox"
              .checked=${this.showSecondary}
              @change=${d=>this.setEntityCriteria(()=>this.showSecondary=d.target.checked)}
            />
            <span>${o("ui.drawer.show_hidden")}</span>
          </label>
        </div>
      </div>

      <div class="entities-list">
        ${this.hass?.states?a.length===0?u`
          <div class="empty-message" role="status">${o("ui.drawer.no_entities")}</div>
        `:u`
          <div class="results-info" aria-live="polite">
            ${ft("ui.drawer.results",a.length)}${l>0?` ${o("ui.drawer.results_shown",{count:R(s.length)})}`:""}
          </div>
          ${rl(s,d=>d.entityId,d=>{const p=t[d.entityId],h=this.entityPayload(d),m=this.formatState(p);return u`
              <div
                class="entity-card"
                draggable="true"
                tabindex="0"
                role="button"
                aria-label=${o("ui.drawer.place_entity",{name:d.name,state:m})}
                @dragstart=${g=>this.handleDragStart(g,h)}
                @click=${()=>this.pickItem(h)}
                @keydown=${g=>this.handleItemKeyDown(g,h)}
                title=${o("ui.drawer.drag_entity_tooltip")}
              >
                <div class="entity-info">
                  <span class="entity-icon" aria-hidden="true">${wl[d.domain]??_l}</span>
                  <div class="entity-details">
                    <span class="entity-name">${d.name}</span>
                    <span class="entity-id">${d.entityId}</span>
                  </div>
                </div>

                <span class="entity-state-badge ${Sl(d.entityId,p)?"state-on":"state-off"}" title=${m}>
                  ${m}
                </span>
              </div>
            `})}
          ${l>0?u`
            <button type="button" class="more-btn" @click=${()=>this.visibleLimit+=pi}>
              ${ft("ui.drawer.show_more",l,{batch:R(Math.min(pi,l))})}
            </button>
          `:_}
        `:u`
          <div class="empty-message" role="status">${o("ui.drawer.connecting")}</div>
        `}
      </div>

      <div class="drag-hint">
        <span aria-hidden="true">👆</span>
        <span>${o("ui.drawer.drag_entity_hint")}</span>
      </div>
    `}triggerFurnitureFilePicker(){const e=this.renderRoot.querySelector("#furniture-svg-file-input");e&&(e.value="",e.click())}async handleFurnitureFilesSelected(e){const t=e.target,i=t.files?Array.from(t.files):[];if(i.length===0)return;if(this.importNotice=null,this.pendingSvgImport=null,i.length===1&&i[0].name.toLowerCase().endsWith(".svg")){try{const s=await i[0].text(),l=Ra(s,i[0].name);this.pendingSvgImport={parsed:l,name:l.suggestedName,category:"other",width:l.suggestedWidth,length:l.suggestedLength}}catch(s){this.importNotice={text:s instanceof Error?s.message:"Erreur import SVG",isError:!0}}return}let r=0,a="";for(const s of i)try{const l=await s.text();if(s.name.toLowerCase().endsWith(".json")){const c=ho(l);r+=bl(c)}else if(s.name.toLowerCase().endsWith(".svg")){const c=Ra(l,s.name);Oa({name:c.suggestedName,category:"other",width:c.suggestedWidth,length:c.suggestedLength,customSvg:c.customSvg}),r++}}catch(l){a=l instanceof Error?l.message:"Erreur import"}r>0?(this.furnitureCategory=Rt,this.importNotice={text:ft("ui.drawer.import_svg_added",r),isError:!1}):a&&(this.importNotice={text:a,isError:!0})}confirmPendingSvgImport(e){e.preventDefault();const t=this.pendingSvgImport;if(t)try{Oa({name:t.name||t.parsed.suggestedName,category:t.category,width:t.width,length:t.length,customSvg:t.parsed.customSvg}),this.pendingSvgImport=null,this.furnitureCategory=Rt,this.importNotice={text:ft("ui.drawer.import_svg_added",1),isError:!1}}catch(i){this.importNotice={text:i instanceof Error?i.message:"Erreur import SVG",isError:!0}}}exportCustomLibrary(){if(this.customLibrary.length===0)return;const e=mo(this.customLibrary,"Home Architect Custom Furniture"),t=new Blob([e],{type:"application/json;charset=utf-8"});yr(t,"home-architect-furniture-library.json")}removeCustomItem(e,t){e.stopPropagation(),vl(t),this.furnitureCategory===Rt&&this.customLibrary.length===0&&(this.furnitureCategory=hi)}customPreviewPpm(e){const t=Math.max(e.width/2,.01),i=Math.max(e.length/2,.01);return Math.min(_i,(Je/2-$t)/t,(Qe/2-$t)/i)}renderFurnitureTab(){const e=this.customLibrary;let t=[...e.map(s=>({isCustom:!0,tpl:s})),...Ci.map(s=>({isCustom:!1,tpl:s}))];this.furnitureCategory===Rt?t=t.filter(s=>s.isCustom):this.furnitureCategory!==hi&&(t=t.filter(s=>s.tpl.category===this.furnitureCategory));const i=Gt(this.furnitureSearch.trim()).split(/\s+/).filter(Boolean);i.length>0&&(t=t.filter(s=>{const l=s.isCustom?Gt(`${s.tpl.name} ${wi(s.tpl.category)} svg`):Cl(s.tpl);return i.every(c=>l.includes(c))}));const r=[{id:hi,label:o("ui.drawer.filter.all")},...e.length>0?[{id:Rt,label:o("ui.drawer.filter.custom_svg")}]:[],...Ko.map(s=>({id:s,label:wi(s)}))],a=this.pendingSvgImport;return u`
      <div class="furniture-library-bar">
        <input
          id="furniture-svg-file-input"
          type="file"
          accept=".svg,.json,image/svg+xml,application/json"
          multiple
          hidden
          @change=${this.handleFurnitureFilesSelected}
        />
        <button type="button" class="lib-btn" @click=${this.triggerFurnitureFilePicker}>
          ${o("ui.drawer.import_svg_btn")}
        </button>
        ${e.length>0?u`
          <button type="button" class="lib-btn lib-btn-secondary" @click=${this.exportCustomLibrary}>
            ${o("ui.drawer.export_library_btn")}
          </button>
        `:_}
      </div>

      ${this.importNotice?u`
        <div class="lib-notice ${this.importNotice.isError?"error":""}" role="status">
          ${this.importNotice.text}
        </div>
      `:_}

      ${a?u`
        <form class="svg-import-card" @submit=${this.confirmPendingSvgImport}>
          <div class="svg-import-header">
            <span>${o("ui.drawer.import_svg_title")}</span>
          </div>
          <div class="svg-import-preview">
            <svg
              width=${Je}
              height=${Qe}
              viewBox="${-Je/2} ${-Qe/2} ${Je} ${Qe}"
              aria-hidden="true"
            >${ha({type:"preview",width:a.width,length:a.length,customSvg:a.parsed.customSvg},{pixelsPerMeter:Math.min(_i,(Je/2-$t)/Math.max(a.width/2,.01),(Qe/2-$t)/Math.max(a.length/2,.01))})}</svg>
          </div>
          <div class="svg-import-fields">
            <label class="svg-import-field full">
              <span>${o("ui.drawer.import_svg_name")}</span>
              <input
                type="text"
                required
                maxlength="80"
                .value=${a.name}
                @input=${s=>this.pendingSvgImport={...a,name:s.target.value}}
              />
            </label>
            <label class="svg-import-field full">
              <span>${o("ui.drawer.import_svg_category")}</span>
              <select
                .value=${a.category}
                @change=${s=>this.pendingSvgImport={...a,category:s.target.value}}
              >
                ${to.map(s=>u`
                  <option value=${s} ?selected=${a.category===s}>${wi(s)}</option>
                `)}
              </select>
            </label>
            <label class="svg-import-field">
              <span>${o("ui.drawer.import_svg_width")}</span>
              <input
                type="number"
                step="0.05"
                min="0.1"
                max="20"
                required
                .value=${String(a.width)}
                @input=${s=>{const l=Number(s.target.value);Number.isFinite(l)&&l>0&&(this.pendingSvgImport={...a,width:l})}}
              />
            </label>
            <label class="svg-import-field">
              <span>${o("ui.drawer.import_svg_length")}</span>
              <input
                type="number"
                step="0.05"
                min="0.1"
                max="20"
                required
                .value=${String(a.length)}
                @input=${s=>{const l=Number(s.target.value);Number.isFinite(l)&&l>0&&(this.pendingSvgImport={...a,length:l})}}
              />
            </label>
          </div>
          <div class="svg-import-actions">
            <button type="button" @click=${()=>this.pendingSvgImport=null}>
              ${o("ui.drawer.import_svg_cancel")}
            </button>
            <button type="submit" class="primary">
              ${o("ui.drawer.import_svg_add")}
            </button>
          </div>
        </form>
      `:_}

      <div class="search-section">
        <div class="search-input-wrapper">
          <input
            type="search"
            class="search-input"
            placeholder=${o("ui.drawer.search_furniture_placeholder")}
            aria-label=${o("ui.drawer.search_furniture")}
            .value=${this.furnitureSearch}
            @input=${s=>this.furnitureSearch=s.target.value}
          />
        </div>

        <div class="categories-bar" role="group" aria-label=${o("ui.drawer.filter_by_category")}>
          ${r.map(s=>u`
            <button
              type="button"
              class="cat-btn ${this.furnitureCategory===s.id?"active":""}"
              aria-pressed=${this.furnitureCategory===s.id?"true":"false"}
              @click=${()=>this.furnitureCategory=s.id}
            >${s.label}</button>
          `)}
        </div>
      </div>

      <div class="furniture-grid">
        ${t.length===0?u`
          <div class="empty-message" role="status" style="grid-column: 1 / -1;">${o("ui.drawer.no_furniture")}</div>
        `:t.map(s=>{const l=s.tpl,c=s.isCustom?{kind:"furniture",furnitureType:l.type,customTemplate:s.tpl}:{kind:"furniture",furnitureType:l.type},d=s.isCustom?l.name:io(l.type),p=g=>R(g,{minimumFractionDigits:2,maximumFractionDigits:2}),h=o("ui.drawer.dimensions",{width:p(l.width),length:p(l.length)}),m=s.isCustom?this.customPreviewPpm(l):Tl.get(l.type)??_i;return u`
            <div
              class="furniture-card"
              draggable="true"
              tabindex="0"
              role="button"
              aria-label=${o("ui.drawer.place_furniture",{name:d,dimensions:h})}
              @dragstart=${g=>this.handleDragStart(g,c)}
              @click=${()=>this.pickItem(c)}
              @keydown=${g=>this.handleItemKeyDown(g,c)}
              title=${o("ui.drawer.drag_furniture_tooltip",{dimensions:h})}
            >
              ${s.isCustom?u`
                <button
                  type="button"
                  class="furniture-card-remove"
                  aria-label=${o("ui.drawer.remove_custom_furniture",{name:d})}
                  title=${o("ui.drawer.remove_custom_furniture",{name:d})}
                  @click=${g=>this.removeCustomItem(g,l.type)}
                >×</button>
              `:_}
              <span class="furniture-card-icon" aria-hidden="true">${l.icon??"🧩"}</span>
              <svg
                class="furniture-card-preview"
                width=${Je}
                height=${Qe}
                viewBox="${-Je/2} ${-Qe/2} ${Je} ${Qe}"
                aria-hidden="true"
              >${ha(s.isCustom?{type:s.tpl.type,width:s.tpl.width,length:s.tpl.length,customSvg:s.tpl.customSvg}:{type:s.tpl.type},{pixelsPerMeter:m})}</svg>
              <span class="furniture-card-name">${d}</span>
              <span class="furniture-card-dim">${h}</span>
            </div>
          `})}
      </div>

      <div class="drag-hint">
        <span aria-hidden="true">👆</span>
        <span>${o("ui.drawer.drag_furniture_hint")}</span>
      </div>
    `}renderTab(e,t,i){const r=this.activeTab===e;return u`
      <button
        type="button"
        id="drawer-tab-${e}"
        class="tab-btn ${r?"active":""}"
        role="tab"
        aria-selected=${r?"true":"false"}
        aria-controls=${La}
        tabindex=${r?0:-1}
        @click=${()=>this.activeTab=e}
      >
        <span aria-hidden="true">${t}</span>
        <span>${o(`ui.drawer.tab.${e}`)}</span>
        <span class="count-badge" title=${o(`ui.drawer.tab.${e}_count`)}>${R(i)}</span>
      </button>
    `}render(){if(this.collapsed)return _;const e=this.getRows(),t=this.showSecondary?e.length:e.length-this.secondaryCount,i=this.activeTab==="entities";return u`
      <div class="drawer-header">
        <h2 class="drawer-title">
          <span aria-hidden="true">${i?"⚡":"🛋️"}</span>
          <span>${o(i?"ui.drawer.title_entities":"ui.drawer.title_furniture")}</span>
        </h2>
        <button
          type="button"
          class="btn-toggle"
          @click=${this.toggleCollapse}
          title=${o("ui.drawer.collapse")}
          aria-label=${o("ui.drawer.collapse")}
        >
          <span aria-hidden="true">⇤</span>
        </button>
      </div>

      <div class="drawer-tabs" role="tablist" aria-label=${o("ui.drawer.tabs")} @keydown=${this.handleTabKeyDown}>
        ${this.renderTab("entities","⚡",t)}
        ${this.renderTab("furniture","🛋️",Ci.length+this.customLibrary.length)}
      </div>

      <div class="tab-panel" id=${La} role="tabpanel" aria-labelledby="drawer-tab-${this.activeTab}">
        ${i?this.renderEntitiesTab(e):this.renderFurnitureTab()}
      </div>
    `}};Kr.styles=[Se,le`
    :host {
      /* Couleurs dérivées des jetons du thème (src/styles/theme.styles.ts) */
      --dr-item-bg: color-mix(in srgb, var(--arch-ui-surface-2) 45%, var(--arch-ui-surface));
      --dr-hover-bg: color-mix(in srgb, var(--arch-ui-accent) 12%, var(--arch-ui-surface));
      --dr-accent-ink: color-mix(in srgb, var(--arch-ui-accent) 55%, var(--arch-ui-text));
      --dr-accent-soft: color-mix(in srgb, var(--arch-ui-accent) 14%, transparent);
      /* Texte secondaire posé sur les cartes (fond plus foncé que la surface) : renforcé pour rester lisible (4,5:1). */
      --dr-muted-ink: color-mix(in srgb, var(--arch-ui-text-muted) 75%, var(--arch-ui-text));

      width: 320px;
      height: 100%;
      flex-shrink: 0;
      background: var(--arch-ui-surface);
      border-left: 1px solid var(--arch-ui-border);
      box-shadow: -6px 0 24px rgba(0, 0, 0, 0.2);
      display: flex;
      flex-direction: column;
      z-index: 25;
      font-family: var(--arch-ui-font);
      color: var(--arch-ui-text);
      position: relative;
      transition: width 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* « Réduire les animations » : la règle commune de uiThemeStyles ne vise pas l'hôte lui-même. */
    @media (prefers-reduced-motion: reduce) {
      :host {
        transition: none;
      }
    }

    :host([collapsed]) {
      width: 0 !important;
      overflow: hidden;
      border-left: none;
      box-shadow: none;
    }

    /* Écran étroit : tiroir superposé au canevas au lieu d'une colonne qui l'écrase
       (la barre d'outils et ses sous-menus restent au-dessus). */
    @media (max-width: 768px) {
      :host {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        height: auto;
        width: min(320px, calc(100% - 48px));
      }
    }

    .drawer-header {
      padding: 14px 16px;
      border-bottom: 1px solid var(--arch-ui-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: var(--arch-ui-surface-2);
    }

    .drawer-title {
      font-size: 0.95rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 0;
      color: var(--arch-ui-text);
    }

    .count-badge {
      font-size: 0.72rem;
      padding: 2px 7px;
      background: var(--dr-accent-soft);
      color: var(--dr-accent-ink);
      border-radius: 9999px;
      border: 1px solid color-mix(in srgb, var(--arch-ui-accent) 30%, transparent);
      font-weight: 700;
      font-family: ui-monospace, SFMono-Regular, monospace;
    }

    .btn-toggle {
      background: transparent;
      border: 1px solid var(--arch-ui-border);
      border-radius: 6px;
      color: var(--arch-ui-text-muted);
      font-size: 14px;
      cursor: pointer;
      padding: 4px 8px;
      transition: all 0.2s ease;
    }

    .btn-toggle:hover {
      color: var(--arch-ui-text);
      background: var(--dr-hover-bg);
      border-color: var(--arch-ui-accent);
    }

    .tab-panel {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
    }

    .search-section {
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      border-bottom: 1px solid var(--arch-ui-border);
    }

    .search-input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }

    .search-input {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 8px;
      color: var(--arch-ui-text);
      padding: 7px 12px;
      font: inherit;
      font-size: 0.83rem;
      outline: none;
      width: 100%;
      box-sizing: border-box;
      transition: border-color 0.2s;
    }

    .search-input::placeholder {
      color: var(--arch-ui-text-muted);
    }

    .search-input:focus {
      border-color: var(--arch-ui-accent);
      box-shadow: var(--arch-ui-focus-ring);
    }

    .categories-bar {
      display: flex;
      gap: 5px;
      overflow-x: auto;
      padding: 2px 2px 4px 2px;
      scrollbar-width: none;
    }

    .categories-bar::-webkit-scrollbar {
      display: none;
    }

    .cat-btn {
      background: var(--dr-item-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 6px;
      color: var(--arch-ui-text);
      padding: 4px 8px;
      font: inherit;
      font-size: 0.73rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.15s ease;
    }

    .cat-btn:hover {
      background: var(--dr-hover-bg);
    }

    .cat-btn.active {
      background: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
      border-color: var(--arch-ui-accent);
    }

    .entities-list {
      flex: 1;
      overflow-y: auto;
      padding: 10px 14px;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    .entity-card {
      background: var(--dr-item-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 9px;
      padding: 9px 11px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      cursor: grab;
      transition: all 0.18s ease;
      user-select: none;
    }

    .entity-card:hover {
      background: var(--dr-hover-bg);
      border-color: var(--arch-ui-accent);
      transform: translateX(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
    }

    .entity-card:active {
      cursor: grabbing;
    }

    .entity-info {
      display: flex;
      align-items: center;
      gap: 10px;
      overflow: hidden;
    }

    .entity-icon {
      font-size: 1.25rem;
      min-width: 26px;
      text-align: center;
    }

    .entity-details {
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .entity-name {
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--arch-ui-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .entity-id {
      font-size: 0.70rem;
      color: var(--dr-muted-ink);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      font-family: ui-monospace, SFMono-Regular, monospace;
    }

    .entity-state-badge {
      font-size: 0.72rem;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 9999px;
      text-transform: uppercase;
      font-family: ui-monospace, SFMono-Regular, monospace;
      white-space: nowrap;
      max-width: 45%;
      overflow: hidden;
      text-overflow: ellipsis;
      flex-shrink: 0;
    }

    .state-on {
      background: color-mix(in srgb, var(--arch-ui-warning) 22%, transparent);
      color: var(--arch-ui-text);
      border: 1px solid color-mix(in srgb, var(--arch-ui-warning) 55%, transparent);
    }

    .state-off {
      background: transparent;
      color: var(--dr-muted-ink);
      border: 1px solid var(--arch-ui-border);
    }

    .drag-hint {
      padding: 10px 14px;
      background: var(--dr-accent-soft);
      border-top: 1px solid color-mix(in srgb, var(--arch-ui-accent) 25%, transparent);
      font-size: 0.74rem;
      color: var(--dr-accent-ink);
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }

    .drawer-tabs {
      display: flex;
      border-bottom: 1px solid var(--arch-ui-border);
    }

    .tab-btn {
      flex: 1;
      padding: 10px 8px;
      background: transparent;
      border: none;
      border-bottom: 2px solid transparent;
      color: var(--arch-ui-text-muted);
      font: inherit;
      font-size: 0.80rem;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: all 0.2s ease;
    }

    .tab-btn:hover {
      color: var(--arch-ui-text);
      background: var(--dr-hover-bg);
    }

    .tab-btn.active {
      color: var(--dr-accent-ink);
      border-bottom-color: var(--arch-ui-accent);
      background: var(--dr-accent-soft);
    }

    .furniture-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      /* Peu de résultats (filtre, recherche) : cartes en haut, sans étirer les lignes. */
      align-content: start;
      gap: 8px;
      padding: 10px 14px;
      overflow-y: auto;
      flex: 1;
    }

    .furniture-card {
      position: relative;
      background: var(--dr-item-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 9px;
      padding: 10px 6px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      cursor: grab;
      transition: all 0.18s ease;
      user-select: none;
      gap: 4px;
    }

    .furniture-card:hover {
      background: var(--dr-hover-bg);
      border-color: var(--arch-ui-accent);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18);
    }

    .furniture-card:active {
      cursor: grabbing;
    }

    .furniture-card-preview {
      display: block;
      flex: none;
      max-width: 100%;
      height: auto;
      background: var(--arch-ui-bg);
      border-radius: 6px;
    }

    .furniture-card-icon {
      position: absolute;
      top: 4px;
      left: 6px;
      font-size: 0.9rem;
      line-height: 1;
    }

    .furniture-card-name {
      font-size: 0.76rem;
      font-weight: 600;
      color: var(--arch-ui-text);
      line-height: 1.2;
    }

    .furniture-card-dim {
      font-size: 0.68rem;
      color: var(--dr-accent-ink);
      font-family: ui-monospace, SFMono-Regular, monospace;
      font-weight: 600;
    }

    .empty-message {
      padding: 30px 16px;
      text-align: center;
      color: var(--arch-ui-text-muted);
      font-size: 0.83rem;
    }

    .filters-row {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 0.74rem;
      color: var(--arch-ui-text-muted);
    }

    .area-select {
      flex: 1;
      min-width: 0;
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 6px;
      color: var(--arch-ui-text);
      padding: 4px 6px;
      font: inherit;
      font-size: 0.74rem;
      outline: none;
    }

    .area-select:focus {
      border-color: var(--arch-ui-accent);
    }

    .hidden-toggle {
      display: flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      white-space: nowrap;
    }

    .hidden-toggle input {
      accent-color: var(--arch-ui-accent);
    }

    .results-info {
      font-size: 0.72rem;
      color: var(--arch-ui-text-muted);
      padding: 0 2px;
    }

    .entity-card:focus-visible,
    .furniture-card:focus-visible {
      outline: 2px solid var(--arch-ui-accent);
      outline-offset: 1px;
    }

    .more-btn {
      background: var(--dr-item-bg);
      border: 1px dashed color-mix(in srgb, var(--arch-ui-accent) 45%, transparent);
      border-radius: 8px;
      color: var(--dr-accent-ink);
      padding: 8px;
      font: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
    }

    .more-btn:hover {
      background: var(--dr-hover-bg);
    }

    .furniture-library-bar {
      display: flex;
      gap: 6px;
      padding: 8px 12px 0;
      flex-shrink: 0;
    }

    .lib-btn {
      flex: 1;
      padding: 6px 8px;
      border: 1px dashed var(--arch-ui-border);
      border-radius: 7px;
      background: var(--dr-item-bg);
      color: var(--dr-accent-ink);
      font: inherit;
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .lib-btn:hover {
      background: var(--dr-hover-bg);
      border-color: var(--arch-ui-accent);
    }

    .lib-btn-secondary {
      flex: 0 0 auto;
      border-style: solid;
      color: var(--arch-ui-text-muted);
    }

    .lib-notice {
      margin: 6px 12px 0;
      padding: 6px 9px;
      border-radius: 6px;
      font-size: 0.72rem;
      background: var(--dr-accent-soft);
      color: var(--dr-accent-ink);
    }

    .lib-notice.error {
      background: color-mix(in srgb, #ef4444 16%, transparent);
      color: #f87171;
    }

    .svg-import-card {
      margin: 8px 12px 0;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid var(--arch-ui-border);
      background: var(--dr-item-bg);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .svg-import-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--arch-ui-text);
    }

    .svg-import-preview {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 6px;
      border-radius: 6px;
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-border);
    }

    .svg-import-fields {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
    }

    .svg-import-field {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 0.68rem;
      color: var(--arch-ui-text-muted);
    }

    .svg-import-field.full {
      grid-column: 1 / -1;
    }

    .svg-import-field input,
    .svg-import-field select {
      padding: 4px 6px;
      border-radius: 5px;
      border: 1px solid var(--arch-ui-border);
      background: var(--arch-ui-surface);
      color: var(--arch-ui-text);
      font: inherit;
      font-size: 0.74rem;
    }

    .svg-import-actions {
      display: flex;
      gap: 6px;
    }

    .svg-import-actions button {
      flex: 1;
      padding: 6px 8px;
      border-radius: 6px;
      border: 1px solid var(--arch-ui-border);
      background: var(--arch-ui-surface);
      color: var(--arch-ui-text);
      font: inherit;
      font-size: 0.72rem;
      font-weight: 600;
      cursor: pointer;
    }

    .svg-import-actions button.primary {
      background: var(--arch-ui-accent);
      border-color: var(--arch-ui-accent);
      color: #fff;
    }

    .furniture-card {
      position: relative;
    }

    .furniture-card-remove {
      position: absolute;
      top: 4px;
      right: 4px;
      width: 18px;
      height: 18px;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: color-mix(in srgb, var(--arch-ui-surface) 85%, transparent);
      color: var(--arch-ui-text-muted);
      font-size: 0.72rem;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .furniture-card-remove:hover {
      background: #ef4444;
      color: #fff;
    }
  `];let ie=Kr;he([j({type:Object})],ie.prototype,"hass");he([j({type:Boolean,reflect:!0})],ie.prototype,"collapsed");he([$()],ie.prototype,"activeTab");he([$()],ie.prototype,"furnitureCategory");he([$()],ie.prototype,"entitySearch");he([$()],ie.prototype,"furnitureSearch");he([$()],ie.prototype,"activeCategory");he([$()],ie.prototype,"areaFilter");he([$()],ie.prototype,"showSecondary");he([j({attribute:!1})],ie.prototype,"placedEntityIds");he([$()],ie.prototype,"hidePlaced");he([$()],ie.prototype,"visibleLimit");he([$()],ie.prototype,"customLibrary");he([$()],ie.prototype,"pendingSvgImport");he([$()],ie.prototype,"importNotice");Ce("home-architect-entity-drawer",ie);var Il=Object.defineProperty,Ve=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&Il(e,t,r),r};const me=[{id:"living",icon:"🛋️",widthMeters:6,lengthMeters:4.5,wallThickness:.2,color:"rgba(56, 189, 248, 0.15)",addDoor:!0,addWindow:!0},{id:"bedroom",icon:"🛏️",widthMeters:4,lengthMeters:3.5,wallThickness:.15,color:"rgba(168, 85, 247, 0.15)",addDoor:!0,addWindow:!0},{id:"kitchen",icon:"🍳",widthMeters:4,lengthMeters:3,wallThickness:.15,color:"rgba(234, 179, 8, 0.15)",addDoor:!0,addWindow:!0},{id:"bathroom",icon:"🚿",widthMeters:2.5,lengthMeters:2.2,wallThickness:.1,color:"rgba(20, 184, 166, 0.15)",addDoor:!0,addWindow:!1},{id:"office",icon:"💼",widthMeters:3.2,lengthMeters:3,wallThickness:.15,color:"rgba(99, 102, 241, 0.15)",addDoor:!0,addWindow:!0},{id:"custom",icon:"📐",widthMeters:5,lengthMeters:4,wallThickness:.2,color:"rgba(148, 163, 184, 0.15)",addDoor:!0,addWindow:!0}],El=[{value:.1,key:"partition"},{value:.15,key:"wall"},{value:.2,key:"load_bearing"},{value:.3,key:"exterior"}],mi={min:.5,max:50},Ha={min:1.5,max:10},qa=2.5,Wa=80,Dl=.9,zl=1.2,Ga="wizard-title",Va="wizard-room-name",Ya="wizard-thickness",er="wizard-error-dimensions",Ka="wizard-error-height";function tr(n){return o(`ui.wizard.template.${n.id}`)}function St(n){return R(n,{maximumFractionDigits:2})}function Xa(n){return o("ui.unit.m",{value:R(n,{minimumFractionDigits:2,maximumFractionDigits:2})})}const Al=/^-?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/;function ir(n,e){const t=n.trim();if(t==="")return{value:null,error:o("ui.wizard.error.required")};if(!Al.test(t))return{value:null,error:o("ui.wizard.error.invalid")};const i=Number(t.replace(",","."));return!Number.isFinite(i)||i<e.min||i>e.max?{value:null,error:o("ui.wizard.error.range",{min:St(e.min),max:St(e.max)})}:{value:i,error:null}}const Xr=class Xr extends ke{constructor(){super(...arguments),this.selectedTemplate=me[0],this.widthText=String(me[0].widthMeters),this.lengthText=String(me[0].lengthMeters),this.heightText=String(me[0].heightMeters??qa),this.touched={},this.submitAttempted=!1,this.thickness=me[0].wallThickness,this.addDoor=me[0].addDoor,this.addWindow=me[0].addWindow,this.roomName=null,this.i18n=new $e(this),this.returnFocusTo=null,this.schemeObserver=null,this.handleKeyDown=e=>{if(e.key==="Escape"&&!e.isComposing){e.preventDefault(),e.stopPropagation(),this.handleClose();return}if(e.key!=="Tab")return;const t=this.renderRoot.querySelector(".modal-card");if(!t)return;const i=ji(t);if(i.length===0){e.preventDefault();return}const r=this.shadowRoot?.activeElement,a=i[0],s=i[i.length-1];!r||!i.includes(r)?(e.preventDefault(),a.focus()):e.shiftKey&&r===a?(e.preventDefault(),s.focus()):!e.shiftKey&&r===s&&(e.preventDefault(),a.focus())}}connectedCallback(){super.connectedCallback(),this.returnFocusTo=Tt(),this.addEventListener("keydown",this.handleKeyDown),this.followHostScheme()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this.handleKeyDown),this.schemeObserver?.disconnect(),this.schemeObserver=null;const e=this.returnFocusTo;this.returnFocusTo=null,e?.isConnected&&e!==document.body&&e.focus({preventScroll:!0})}firstUpdated(){this.renderRoot.querySelector('.template-card[aria-checked="true"]')?.focus({preventScroll:!0})}followHostScheme(){const e=this.getRootNode(),t=e instanceof ShadowRoot?e.host:null;if(!t)return;const i=()=>{const r=t.getAttribute("scheme");r?this.setAttribute("scheme",r):this.removeAttribute("scheme")};i(),this.schemeObserver=new MutationObserver(i),this.schemeObserver.observe(t,{attributes:!0,attributeFilter:["scheme"]})}selectTemplate(e){this.selectedTemplate=e,this.widthText=String(e.widthMeters),this.lengthText=String(e.lengthMeters),this.heightText=String(e.heightMeters??qa),this.thickness=e.wallThickness,this.addDoor=e.addDoor,this.addWindow=e.addWindow,this.roomName=null,this.touched={},this.submitAttempted=!1}handleTemplateKeyDown(e){const t=me.indexOf(this.selectedTemplate);let i;switch(e.key){case"ArrowRight":case"ArrowDown":i=(t+1)%me.length;break;case"ArrowLeft":case"ArrowUp":i=(t-1+me.length)%me.length;break;case"Home":i=0;break;case"End":i=me.length-1;break;default:return}e.preventDefault(),this.selectTemplate(me[i]),this.updateComplete.then(()=>this.renderRoot.querySelector('.template-card[aria-checked="true"]')?.focus())}checkFields(){return{width:ir(this.widthText,mi),length:ir(this.lengthText,mi),height:ir(this.heightText,Ha)}}markTouched(e){this.touched={...this.touched,[e]:!0}}handleSubmit(e){e.preventDefault();const t=this.checkFields(),i=t.width.value,r=t.length.value,a=t.height.value;if(i===null||r===null||a===null){this.submitAttempted=!0;return}const s=tr(this.selectedTemplate),l=((this.roomName??s).trim()||s).slice(0,Wa);this.dispatchEvent(new CustomEvent("create-room",{detail:{name:l,width:i,length:r,thickness:this.thickness,height:a,color:this.selectedTemplate.color,icon:this.selectedTemplate.icon,addDoor:this.addDoor,addWindow:this.addWindow},bubbles:!0,composed:!0}))}renderMetersInput(e,t,i,r,a,s){const l=i.error!==null&&(this.touched[e]||this.submitAttempted);return u`
      <input
        type="text"
        inputmode="decimal"
        autocomplete="off"
        aria-label=${o("ui.wizard.field_range",{field:o(`ui.wizard.field.${e}`),min:St(r.min),max:St(r.max)})}
        aria-invalid=${l?"true":"false"}
        aria-describedby=${a??_}
        .value=${kt(t)}
        @input=${c=>s(c.target.value)}
        @change=${()=>this.markTouched(e)}
      />
    `}shownError(...e){return e.find(([t,i])=>i.error!==null&&(this.touched[t]||this.submitAttempted))}renderFieldError(e,t){return t?u`<span class="field-error" id=${e} role="alert">${t[1].error}</span>`:_}handleClose(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}render(){const e=this.checkFields(),t=e.width.value!==null&&e.length.value!==null&&e.height.value!==null,i=e.width.value!==null&&e.length.value!==null?R(e.width.value*e.length.value,{minimumFractionDigits:1,maximumFractionDigits:1}):"—",r=this.thickness.toFixed(2),a=tr(this.selectedTemplate),s=this.shownError(["width",e.width],["length",e.length]),l=this.shownError(["height",e.height]),c=(d,p,h)=>p?.[0]===d?h:null;return u`
      <form
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby=${Ga}
        novalidate
        @submit=${this.handleSubmit}
      >
        <div class="modal-header">
          <h2 class="modal-title" id=${Ga}>
            <span aria-hidden="true">🪄</span>
            <span>${o("ui.wizard.title")}</span>
          </h2>
          <button
            type="button"
            class="btn-close"
            title=${o("ui.common.close")}
            aria-label=${o("ui.common.close")}
            @click=${this.handleClose}
          ><span aria-hidden="true">✕</span></button>
        </div>

        <!-- Gabarits prédéfinis -->
        <div
          class="templates-grid"
          role="radiogroup"
          aria-label=${o("ui.wizard.templates")}
          @keydown=${this.handleTemplateKeyDown}
        >
          ${me.map(d=>{const p=this.selectedTemplate.id===d.id;return u`
              <button
                type="button"
                class="template-card ${p?"selected":""}"
                role="radio"
                aria-checked=${p?"true":"false"}
                tabindex=${p?0:-1}
                @click=${()=>this.selectTemplate(d)}
              >
                <span class="template-icon" aria-hidden="true">${d.icon}</span>
                <span class="template-name">${tr(d)}</span>
                <span class="template-dims">${o("ui.wizard.template_dims",{width:St(d.widthMeters),length:St(d.lengthMeters)})}</span>
              </button>
            `})}
        </div>

        <!-- Paramétrage précis des dimensions -->
        <div class="config-section">
          <div class="field-row">
            <label class="field-label" for=${Va}>${o("ui.wizard.room_name")}</label>
            <input
              id=${Va}
              type="text"
              class="name-input"
              maxlength=${Wa}
              placeholder=${a}
              .value=${kt(this.roomName??a)}
              @input=${d=>this.roomName=d.target.value}
            />
          </div>

          <div class="field-block">
            <div class="field-row" role="group" aria-labelledby="wizard-dimensions-label">
              <span class="field-label" id="wizard-dimensions-label">${o("ui.wizard.dimensions")}</span>
              <div class="field-inputs">
                ${this.renderMetersInput("width",this.widthText,e.width,mi,c("width",s,er),d=>this.widthText=d)}
                <span aria-hidden="true">${o("ui.wizard.unit_times")}</span>
                ${this.renderMetersInput("length",this.lengthText,e.length,mi,c("length",s,er),d=>this.lengthText=d)}
                <span aria-hidden="true">${o("ui.wizard.unit_m")}</span>
              </div>
            </div>
            ${this.renderFieldError(er,s)}
          </div>

          <div class="field-row">
            <span class="field-label">${o("ui.wizard.area")}</span>
            <span class="surface-badge" aria-live="polite">${o("ui.unit.m2",{value:i})}</span>
          </div>

          <div class="field-block">
            <div class="field-row" role="group" aria-labelledby="wizard-height-label">
              <span class="field-label" id="wizard-height-label">${o("ui.wizard.height")}</span>
              <div class="field-inputs">
                ${this.renderMetersInput("height",this.heightText,e.height,Ha,c("height",l,Ka),d=>this.heightText=d)}
                <span aria-hidden="true">${o("ui.wizard.unit_m")}</span>
              </div>
            </div>
            ${this.renderFieldError(Ka,l)}
          </div>

          <div class="field-row">
            <label class="field-label" for=${Ya}>${o("ui.wizard.thickness")}</label>
            <select
              id=${Ya}
              .value=${kt(r)}
              @change=${d=>this.thickness=parseFloat(d.target.value)}
            >
              ${El.map(d=>u`
                <option value=${d.value.toFixed(2)} ?selected=${d.value.toFixed(2)===r}>${o(`ui.wizard.thickness.${d.key}`)}</option>
              `)}
            </select>
          </div>

          <div class="checkboxes-row">
            <label>
              <input
                type="checkbox"
                .checked=${kt(this.addDoor)}
                @change=${d=>this.addDoor=d.target.checked}
              />
              <span>${o("ui.wizard.add_door",{width:Xa(Dl)})}</span>
            </label>

            <label>
              <input
                type="checkbox"
                .checked=${kt(this.addWindow)}
                @change=${d=>this.addWindow=d.target.checked}
              />
              <span>${o("ui.wizard.add_window",{width:Xa(zl)})}</span>
            </label>
          </div>
        </div>

        <div class="modal-actions">
          <button type="button" class="btn btn-cancel" @click=${this.handleClose}>${o("ui.common.cancel")}</button>
          <button
            type="submit"
            class="btn btn-create"
            ?disabled=${!t}
            title=${o(t?"ui.wizard.create":"ui.wizard.fix_dimensions")}
          >
            ${o("ui.wizard.create")}
          </button>
        </div>
      </form>
    `}};Xr.styles=[Se,le`
    :host {
      --wz-accent-ink: color-mix(in srgb, var(--arch-ui-accent) 55%, var(--arch-ui-text));
      --wz-hover-bg: color-mix(in srgb, var(--arch-ui-accent) 12%, var(--arch-ui-surface));

      position: fixed;
      inset: 0;
      background: var(--arch-ui-overlay);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      font-family: var(--arch-ui-font);
      color: var(--arch-ui-text);
    }

    .modal-card {
      width: 90%;
      max-width: 540px;
      max-height: 92vh;
      overflow-y: auto;
      box-sizing: border-box;
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-border);
      border-radius: 18px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      animation: popIn 0.2s ease-out;
    }

    @keyframes popIn {
      from { transform: scale(0.95); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--arch-ui-border);
      padding-bottom: 12px;
    }

    .modal-title {
      font-size: 1.2rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 10px;
      margin: 0;
      color: var(--arch-ui-text);
    }

    .btn-close {
      background: transparent;
      border: none;
      color: var(--arch-ui-text-muted);
      font-size: 20px;
      cursor: pointer;
      line-height: 1;
      border-radius: 6px;
      padding: 2px 6px;
    }

    .btn-close:hover {
      color: var(--arch-ui-text);
      background: var(--arch-ui-surface-2);
    }

    .templates-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }

    @media (max-width: 480px) {
      .templates-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    .template-card {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 12px;
      padding: 12px 8px;
      text-align: center;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      color: var(--arch-ui-text);
      font: inherit;
    }

    .template-card:hover {
      background: var(--wz-hover-bg);
      border-color: var(--arch-ui-accent);
      transform: translateY(-2px);
    }

    .template-card.selected {
      background: color-mix(in srgb, var(--arch-ui-accent) 20%, var(--arch-ui-surface));
      border-color: var(--arch-ui-accent);
      box-shadow: 0 0 12px color-mix(in srgb, var(--arch-ui-accent) 30%, transparent);
    }

    .template-icon {
      font-size: 24px;
    }

    .template-name {
      font-size: 0.85rem;
      font-weight: 600;
    }

    .template-dims {
      font-size: 0.72rem;
      color: var(--arch-ui-text-muted);
    }

    .config-section {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 12px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .field-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px 12px;
    }

    .field-label {
      font-size: 0.85rem;
      color: var(--arch-ui-text);
    }

    .field-inputs {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    input[type="text"], select {
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-border);
      color: var(--arch-ui-text);
      padding: 6px 10px;
      border-radius: 6px;
      font: inherit;
      font-size: 0.85rem;
      width: 75px;
      outline: none;
      text-align: center;
    }

    input[type="text"]:focus, select:focus {
      border-color: var(--arch-ui-accent);
      box-shadow: var(--arch-ui-focus-ring);
    }

    input.name-input {
      width: 160px;
      text-align: left;
      padding-left: 8px;
    }

    select {
      width: auto;
      text-align: left;
    }

    .surface-badge {
      font-weight: 700;
      color: var(--wz-accent-ink);
      font-family: ui-monospace, SFMono-Regular, monospace;
    }

    .checkboxes-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
      font-size: 0.85rem;
      color: var(--arch-ui-text);
    }

    .checkboxes-row label {
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }

    .checkboxes-row input {
      accent-color: var(--arch-ui-accent);
    }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 4px;
    }

    .btn {
      padding: 9px 18px;
      border-radius: 8px;
      font: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      border: 1px solid transparent;
    }

    .btn-cancel {
      background: var(--arch-ui-surface-2);
      color: var(--arch-ui-text);
      border-color: var(--arch-ui-border);
    }

    .btn-cancel:hover {
      background: var(--wz-hover-bg);
    }

    .btn-create {
      background: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
      border-color: var(--arch-ui-accent);
      box-shadow: 0 0 12px color-mix(in srgb, var(--arch-ui-accent) 35%, transparent);
    }

    .btn-create:hover:not(:disabled) {
      background: color-mix(in srgb, var(--arch-ui-accent) 85%, black);
      transform: translateY(-1px);
    }

    .btn-create:disabled {
      opacity: 0.45;
      cursor: not-allowed;
      box-shadow: none;
    }

    /* Focus clavier visible même sur les éléments qui portent déjà une ombre (gabarit choisi, bouton principal). */
    .template-card:focus-visible,
    .btn:focus-visible {
      outline: 2px solid var(--arch-ui-accent);
      outline-offset: 2px;
    }

    .field-block {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .field-error {
      align-self: flex-end;
      font-size: 0.75rem;
      color: var(--arch-ui-danger);
      font-weight: 600;
    }

    input[aria-invalid="true"] {
      border-color: var(--arch-ui-danger);
    }
  `];let _e=Xr;Ve([$()],_e.prototype,"selectedTemplate");Ve([$()],_e.prototype,"widthText");Ve([$()],_e.prototype,"lengthText");Ve([$()],_e.prototype,"heightText");Ve([$()],_e.prototype,"touched");Ve([$()],_e.prototype,"submitAttempted");Ve([$()],_e.prototype,"thickness");Ve([$()],_e.prototype,"addDoor");Ve([$()],_e.prototype,"addWindow");Ve([$()],_e.prototype,"roomName");Ce("home-architect-wizard-modal",_e);var Pl=Object.defineProperty,je=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&Pl(e,t,r),r};const Ot=[{id:"sky",color:"rgba(56, 189, 248, 0.18)"},{id:"violet",color:"rgba(168, 85, 247, 0.18)"},{id:"amber",color:"rgba(245, 158, 11, 0.18)"},{id:"emerald",color:"rgba(16, 185, 129, 0.18)"},{id:"indigo",color:"rgba(99, 102, 241, 0.18)"},{id:"rose",color:"rgba(244, 63, 94, 0.18)"},{id:"slate",color:"rgba(148, 163, 184, 0.18)"}],Rl=[{id:"basement",val:2.1},{id:"attic",val:2.3},{id:"standard",val:2.5},{id:"high",val:2.7},{id:"haussmann",val:3},{id:"cathedral",val:3.5}],Za=2.5,vo=1,xo=12,Ja="rgba(56, 189, 248, 0.18)",Qa=100,Ir="geometry.room.default_name";function Ol(n){const e=n.trim().replace(",",".");if(e==="")return null;const t=Number(e);return Number.isFinite(t)?t:null}function rr(n){return typeof n=="number"&&Number.isFinite(n)&&n>=vo&&n<=xo}function Xe(n){return R(n,{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:!1})}function ar(n){return R(n,{minimumFractionDigits:1,maximumFractionDigits:1})}function jl(n){return Zo(Ir).includes(n.replace(/\s+\d+$/,""))}const Ll="button, input, select, textarea, [href], [tabindex]";function Fl(){let n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;return n instanceof HTMLElement||n instanceof SVGElement?n:null}class ti{constructor(e){this.host=e,this.returnFocusTo=null,this.keepFocusOnBackdrop=t=>{t.composedPath()[0]===this.host&&t.preventDefault()},e.addController(this)}hostConnected(){this.returnFocusTo=Fl(),this.host.addEventListener("mousedown",this.keepFocusOnBackdrop)}hostDisconnected(){this.host.removeEventListener("mousedown",this.keepFocusOnBackdrop);const e=this.returnFocusTo;this.returnFocusTo=null,e?.isConnected&&e.focus({preventScroll:!0})}trapTab(e){const t=this.host.shadowRoot;if(e.key!=="Tab"||!t)return;e.preventDefault();const i=Array.from(t.querySelectorAll(Ll)).filter(s=>s.tabIndex>=0&&!s.matches(":disabled")&&s.getClientRects().length>0);if(i.length===0)return;const r=i.indexOf(t.activeElement),a=e.shiftKey?r<=0?i.length-1:r-1:r<0||r===i.length-1?0:r+1;i[a].focus()}}const ii=le`
  :host {
    /* Accent lisible comme texte ou bordure sur la surface (mélange avec la couleur du texte). */
    --modal-accent-text: color-mix(in srgb, var(--arch-ui-accent) 60%, var(--arch-ui-text));
    /* Accent assombri pour un texte --arch-ui-accent-text (clair) lisible sur les boutons pleins. */
    --modal-accent-fill: color-mix(in srgb, var(--arch-ui-accent) 72%, #000);
    --modal-accent-soft: color-mix(in srgb, var(--arch-ui-accent) 14%, transparent);
    --modal-danger-text: color-mix(in srgb, var(--arch-ui-danger) 80%, var(--arch-ui-text));
    --modal-danger-fill: color-mix(in srgb, var(--arch-ui-danger) 85%, #000);
    --modal-field-border: color-mix(in srgb, var(--arch-ui-text) 45%, transparent);
    --modal-mono: var(--ha-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);

    position: fixed;
    inset: 0;
    background: var(--arch-ui-overlay);
    backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    font-family: var(--arch-ui-font);
    color: var(--arch-ui-text);
    animation: fadeIn 0.2s ease-out;
  }

  /*
   * Navigateur sans color-mix() : les jetons dérivés seraient invalides (bouton principal sans fond,
   * texte clair sur surface claire). Repli sur les jetons de base.
   */
  @supports not (color: color-mix(in srgb, red 50%, blue)) {
    :host {
      --modal-accent-text: var(--arch-ui-accent);
      --modal-accent-fill: var(--arch-ui-accent);
      --modal-accent-soft: transparent;
      --modal-danger-text: var(--arch-ui-danger);
      --modal-danger-fill: var(--arch-ui-danger);
      --modal-field-border: var(--arch-ui-text-muted);
    }
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: scale(0.98); }
    to { opacity: 1; transform: scale(1); }
  }

  @media (prefers-reduced-motion: reduce) {
    :host {
      animation: none;
    }
  }

  .modal-card {
    background: var(--arch-ui-surface);
    color: var(--arch-ui-text);
    border: 1px solid var(--arch-ui-border);
    border-radius: var(--arch-ui-radius);
    max-width: 92vw;
    max-height: 92vh;
    display: flex;
    flex-direction: column;
    box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.45);
    overflow: hidden;
  }

  .modal-card:focus,
  .modal-card:focus-visible {
    outline: none;
    box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.45);
  }

  .modal-header {
    border-bottom: 1px solid var(--arch-ui-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: var(--arch-ui-surface-2);
  }

  .modal-title-group {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .modal-title {
    font-weight: 700;
    color: var(--arch-ui-text);
    margin: 0;
  }

  .btn-close {
    background: transparent;
    border: none;
    color: var(--arch-ui-text-muted);
    font-size: 20px;
    line-height: 1;
    cursor: pointer;
    padding: 6px;
    border-radius: 6px;
    transition: color 0.15s ease, background 0.15s ease;
  }

  .btn-close:hover {
    color: var(--arch-ui-text);
    background: var(--modal-accent-soft);
  }

  .modal-footer {
    border-top: 1px solid var(--arch-ui-border);
    background: var(--arch-ui-surface-2);
    display: flex;
    align-items: center;
  }

  .btn-cancel {
    background: transparent;
    color: var(--arch-ui-text);
    border: 1px solid var(--modal-field-border);
    border-radius: 8px;
    padding: 7px 14px;
    font: inherit;
    font-size: 0.85rem;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  .btn-cancel:hover {
    background: var(--modal-accent-soft);
  }

  .btn-primary {
    background: var(--modal-accent-fill);
    color: var(--arch-ui-accent-text);
    border: 1px solid var(--modal-accent-fill);
    border-radius: 8px;
    padding: 7px 18px;
    font: inherit;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: filter 0.2s ease;
  }

  .btn-primary:hover:not(:disabled) {
    filter: brightness(0.9);
  }

  .btn-primary:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .field-error {
    color: var(--modal-danger-text);
    font-size: 0.8rem;
    font-weight: 600;
  }

  .check-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.82rem;
    color: var(--arch-ui-text);
    cursor: pointer;
  }

  .check-row input {
    width: 16px;
    height: 16px;
    margin: 0;
    accent-color: var(--modal-accent-fill);
    cursor: pointer;
  }

  .metric-label {
    color: var(--arch-ui-text-muted);
    font-weight: 600;
    text-transform: uppercase;
  }

  .metric-val {
    font-weight: 800;
    color: var(--modal-accent-text);
    font-family: var(--modal-mono);
  }

  .unit-tag {
    font-weight: 700;
    color: var(--modal-accent-text);
  }

  .big-input {
    flex: 1;
    min-width: 0;
    background: var(--arch-ui-bg);
    border: 2px solid var(--modal-accent-text);
    color: var(--arch-ui-text);
    font-weight: 800;
    font-family: var(--modal-mono);
    outline: none;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .big-input:focus,
  .big-input:focus-visible {
    box-shadow: 0 0 0 3px var(--modal-accent-soft), var(--arch-ui-focus-ring);
  }

  .big-input.invalid {
    border-color: var(--modal-danger-text);
  }
`,Zr=class Zr extends ke{constructor(){super(...arguments),this.walls=[],this.name="",this.heightText=Xe(Za),this.inheritHeight=!0,this.areaId="",this.color=Ja,this.texture="none",this.applyTextureToAllRooms=!1,this.areaCache=null,this.i18n=new $e(this),this.focusTrap=new ti(this),this.handleKeyDown=e=>{if(e.stopPropagation(),e.key==="Escape")e.preventDefault(),this.close();else if(e.key==="Tab")this.focusTrap.trapTab(e);else if(e.key==="Enter"&&!e.isComposing){const t=We(e);t instanceof HTMLInputElement&&t.type==="text"&&(e.preventDefault(),this.save())}}}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this.handleKeyDown)}disconnectedCallback(){this.removeEventListener("keydown",this.handleKeyDown),super.disconnectedCallback()}shouldUpdate(e){if(!e.has("hass"))return!0;Ge(this,this.hass);const t=e.get("hass");return e.size>1||!t||t.areas!==this.hass?.areas}willUpdate(e){if(e.has("room")&&this.room){const t=rr(this.room.height);this.name=this.room.name||o(Ir),this.inheritHeight=!t,this.heightText=Xe(t?this.room.height:this.projectDefaultHeight),this.areaId=this.room.area_id??"",this.color=this.room.color||Ja,this.texture=this.room.texture??"none"}}firstUpdated(){const e=this.renderRoot.querySelector("#room-name");e?.focus(),e?.select()}get projectDefaultHeight(){return rr(this.defaultCeilingHeight)?this.defaultCeilingHeight:Za}effectiveHeight(){if(this.inheritHeight)return this.projectDefaultHeight;const e=Ol(this.heightText);return rr(e)?e:null}areaOptions(){const e=this.hass?.areas;if(!e||typeof e!="object")return null;const t=it();if(this.areaCache?.source!==e||this.areaCache.lang!==t){const i=Object.values(e).filter(r=>!!r&&typeof r.area_id=="string"&&r.area_id!=="").map(r=>({id:r.area_id,name:r.name||r.area_id})).sort((r,a)=>r.name.localeCompare(a.name,t));this.areaCache={source:e,lang:t,options:i}}return this.areaCache.options}handleAreaChange(e){this.areaId=e.target.value;const t=this.areaOptions()?.find(r=>r.id===this.areaId),i=this.name.trim();t&&(i===""||jl(i))&&(this.name=t.name)}handleInheritChange(e){this.inheritHeight=e.target.checked,this.inheritHeight||(this.heightText=Xe(this.projectDefaultHeight))}selectPreset(e){this.inheritHeight=!1,this.heightText=Xe(e)}async handleSwatchKeyDown(e){const t=Ot.length,i=Ot.findIndex(a=>a.color===this.color);let r;switch(e.key){case"ArrowRight":case"ArrowDown":r=i<0?0:(i+1)%t;break;case"ArrowLeft":case"ArrowUp":r=i<0?t-1:(i-1+t)%t;break;case"Home":r=0;break;case"End":r=t-1;break;default:return}e.preventDefault(),this.color=Ot[r].color,await this.updateComplete,this.renderRoot.querySelectorAll(".color-swatch")[r]?.focus()}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}save(){const e=this.effectiveHeight();if(e===null)return;const t={roomId:this.room.id,name:this.name.trim().slice(0,Qa)||o(Ir),height:e,inheritHeight:this.inheritHeight,color:this.color,texture:this.texture!=="none"?this.texture:void 0,applyToAllRooms:this.applyTextureToAllRooms,area_id:this.areaId||null};this.dispatchEvent(new CustomEvent("save-room",{detail:t,bubbles:!0,composed:!0}))}deleteRoom(){confirm(o("geometry.room.delete_confirm",{name:this.room.name}))&&this.dispatchEvent(new CustomEvent("delete-room",{detail:{roomId:this.room.id},bubbles:!0,composed:!0}))}renderAreaField(){const e=this.areaOptions();if(!e)return null;const t=this.areaId===""||e.some(i=>i.id===this.areaId);return u`
      <div class="form-group">
        <label class="form-label" for="room-area">${o("geometry.room.area_label")}</label>
        <select id="room-area" class="form-select" aria-describedby="room-area-hint" @change=${this.handleAreaChange}>
          <option value="" ?selected=${this.areaId===""}>${o("geometry.room.area_none")}</option>
          ${t?null:u`<option value=${this.areaId} selected>${o("geometry.room.area_missing",{id:this.areaId})}</option>`}
          ${e.map(i=>u`<option value=${i.id} ?selected=${i.id===this.areaId}>${i.name}</option>`)}
        </select>
        <span class="form-hint" id="room-area-hint">${o("geometry.room.area_hint")}</span>
      </div>
    `}renderColorField(){const e=Ot.findIndex(i=>i.color===this.color),t=e>=0?e:0;return u`
      <div class="form-group">
        <span class="form-label" id="room-color-label">${o("geometry.room.color_label")}</span>
        <div class="colors-row" role="radiogroup" aria-labelledby="room-color-label" @keydown=${this.handleSwatchKeyDown}>
          ${Ot.map((i,r)=>{const a=o(`geometry.room.color.${i.id}`);return u`
              <button
                type="button"
                role="radio"
                class="color-swatch"
                style=${`--swatch-color: ${i.color}`}
                aria-checked=${r===e?"true":"false"}
                aria-label=${a}
                title=${a}
                tabindex=${r===t?0:-1}
                @click=${()=>this.color=i.color}
              ><span aria-hidden="true">${r===e?"✓":""}</span></button>
            `})}
        </div>
      </div>
    `}renderTextureField(){return u`
      <div class="form-group">
        <span class="form-label" id="room-texture-label">Texture / Revêtement de sol (2D & 3D)</span>
        <div class="textures-grid" role="radiogroup" aria-labelledby="room-texture-label">
          ${oo.map(e=>{const t=this.texture===e.id,i=yi(e);return u`
              <button
                type="button"
                role="radio"
                class="texture-pill ${t?"active":""}"
                aria-checked=${t?"true":"false"}
                title=${i}
                @click=${()=>{this.texture=e.id}}
              >
                <span class="texture-swatch-box" style=${`background: ${e.previewCss}`} aria-hidden="true">${e.icon}</span>
                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${i}</span>
              </button>
            `})}
        </div>
        <div style="margin-top: 8px;">
          <label style="display: inline-flex; align-items: center; gap: 8px; font-size: 13px; color: var(--arch-color-text-secondary, #94a3b8); cursor: pointer;">
            <input
              type="checkbox"
              .checked=${this.applyTextureToAllRooms}
              @change=${e=>this.applyTextureToAllRooms=e.target.checked}
            />
            <span>Appliquer ce revêtement à toutes les pièces de l'étage</span>
          </label>
        </div>
      </div>
    `}render(){if(!this.room)return null;const e=this.projectDefaultHeight,t=this.effectiveHeight(),i=t===null?o("geometry.room.height_invalid",{min:Xe(vo),max:Xe(xo)}):"",r=de.computeInteriorArea(this.room.polygon,this.walls),a=r.axisAreaM2>0?r.axisAreaM2:this.room.areaM2,s=r.matchedEdges>0,l=s?r.areaM2:a,c=t===null?"--":ar(l*t),d=i?"room-height-unit room-height-error":"room-height-unit";return u`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="room-modal-title" tabindex="-1">
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="modal-icon" aria-hidden="true">${this.room.icon||"🏡"}</span>
            <h2 class="modal-title" id="room-modal-title">${o("geometry.room.title")}</h2>
          </div>
          <button
            type="button"
            class="btn-close"
            aria-label=${o("geometry.close")}
            title=${o("geometry.close")}
            @click=${this.close}
          ><span aria-hidden="true">✕</span></button>
        </div>

        <div class="modal-body">
          <div class="form-group">
            <label class="form-label" for="room-name">${o("geometry.room.name_label")}</label>
            <input
              id="room-name"
              type="text"
              class="form-input"
              maxlength=${Qa}
              .value=${this.name}
              @input=${p=>this.name=p.target.value}
            />
          </div>

          ${this.renderAreaField()}

          <!-- Hauteur sous plafond 3D -->
          <div class="form-group">
            <label class="form-label" for="room-height">${o("geometry.room.height_label")}</label>
            <label class="check-row">
              <input type="checkbox" .checked=${this.inheritHeight} @change=${this.handleInheritChange} />
              <span>${o("geometry.room.height_inherit",{height:Xe(e)})}</span>
            </label>
            <div class="height-input-row">
              <input
                id="room-height"
                type="text"
                inputmode="decimal"
                autocomplete="off"
                class="big-input height-input ${i?"invalid":""}"
                aria-invalid=${i?"true":"false"}
                aria-describedby=${d}
                ?disabled=${this.inheritHeight}
                .value=${this.inheritHeight?Xe(e):this.heightText}
                @input=${p=>this.heightText=p.target.value}
              />
              <span class="unit-tag" id="room-height-unit">${o("geometry.meters")}</span>
            </div>
            ${i?u`<span class="field-error" id="room-height-error" role="alert">${i}</span>`:null}

            <!-- Préréglages rapides -->
            <div class="presets-row" role="group" aria-label=${o("geometry.room.height_presets")}>
              ${Rl.map(p=>u`
                <button
                  type="button"
                  class="preset-pill"
                  aria-pressed=${!this.inheritHeight&&t!==null&&Math.abs(t-p.val)<.005?"true":"false"}
                  @click=${()=>this.selectPreset(p.val)}
                >
                  ${o("geometry.room.height_preset",{height:Xe(p.val),name:o(`geometry.room.preset.${p.id}`)})}
                </button>
              `)}
            </div>
          </div>

          <!-- Résumé Surface & Volume -->
          <div class="metrics-summary">
            <div class="metric-item">
              <span class="metric-label">${o(s?"geometry.room.surface_interior":"geometry.room.surface_axis")}</span>
              <span class="metric-val">${o("geometry.value_m2",{value:ar(l)})}</span>
              <span class="metric-sub">${s?o("geometry.room.surface_axis_detail",{area:ar(a)}):o("geometry.room.surface_not_deducted")}</span>
            </div>
            <div class="metric-item">
              <span class="metric-label">${o("geometry.room.volume")}</span>
              <span class="metric-val">${o("geometry.value_m3",{value:c})}</span>
            </div>
          </div>

          <!-- Couleur de sol -->
          ${this.renderColorField()}

          <!-- Texture / Revêtement de sol -->
          ${this.renderTextureField()}
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-delete" @click=${this.deleteRoom}>
            <span aria-hidden="true">🗑️</span> ${o("geometry.room.delete")}
          </button>
          <div class="footer-actions">
            <button type="button" class="btn-cancel" @click=${this.close}>${o("geometry.cancel")}</button>
            <button type="button" class="btn-primary" ?disabled=${t===null} @click=${this.save}>
              <span aria-hidden="true">💾</span> ${o("geometry.room.save")}
            </button>
          </div>
        </div>
      </div>
    `}};Zr.styles=[Se,ii,le`
    .modal-card {
      width: 460px;
    }

    .modal-header {
      padding: 16px 20px;
    }

    .modal-icon {
      font-size: 1.5rem;
    }

    .modal-title {
      font-size: 1.1rem;
    }

    .modal-body {
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      overflow-y: auto;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .form-label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--arch-ui-text);
    }

    .form-input,
    .form-select {
      background: var(--arch-ui-bg);
      border: 1px solid var(--modal-field-border);
      border-radius: 8px;
      color: var(--arch-ui-text);
      padding: 8px 12px;
      font: inherit;
      font-size: 0.95rem;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .form-input:focus,
    .form-select:focus {
      border-color: var(--modal-accent-text);
      box-shadow: var(--arch-ui-focus-ring);
    }

    .height-input-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .height-input {
      border-radius: 8px;
      padding: 8px 12px;
      font-size: 1.15rem;
    }

    .height-input:disabled {
      opacity: 0.55;
      border-color: var(--modal-field-border);
      cursor: not-allowed;
    }

    .unit-tag {
      font-size: 0.95rem;
    }

    .presets-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 4px;
    }

    .preset-pill {
      background: transparent;
      border: 1px solid var(--modal-field-border);
      border-radius: 6px;
      color: var(--arch-ui-text);
      font: inherit;
      font-size: 0.75rem;
      font-weight: 600;
      padding: 4px 8px;
      cursor: pointer;
      transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
    }

    .preset-pill:hover {
      background: var(--modal-accent-soft);
      border-color: var(--modal-accent-text);
    }

    .preset-pill[aria-pressed='true'] {
      background: var(--modal-accent-fill);
      border-color: var(--modal-accent-fill);
      color: var(--arch-ui-accent-text);
    }

    .metrics-summary {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 10px 14px;
    }

    .metric-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .metric-label {
      font-size: 0.74rem;
    }

    .metric-val {
      font-size: 1.1rem;
    }

    .metric-sub {
      font-size: 0.72rem;
      color: var(--arch-ui-text-muted);
    }

    .colors-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .color-swatch {
      width: 32px;
      height: 32px;
      padding: 0;
      border-radius: 8px;
      cursor: pointer;
      /* Teinte translucide posée sur le fond du plan, comme sur le canevas. */
      background: linear-gradient(var(--swatch-color), var(--swatch-color)), var(--arch-ui-bg);
      border: 1px solid var(--modal-field-border);
      color: var(--arch-ui-text);
      font-size: 0.95rem;
      font-weight: 800;
      line-height: 1;
      transition: transform 0.15s ease, border-color 0.15s ease;
    }

    .color-swatch:hover {
      transform: scale(1.1);
    }

    .color-swatch[aria-checked='true'] {
      transform: scale(1.1);
      border: 2px solid var(--modal-accent-text);
    }

    .form-hint {
      font-size: 0.75rem;
      color: var(--arch-ui-text-muted);
    }

    .modal-footer {
      padding: 14px 20px;
      justify-content: space-between;
    }

    .btn-delete {
      background: transparent;
      color: var(--modal-danger-text);
      border: 1px solid var(--modal-danger-text);
      border-radius: 8px;
      padding: 7px 12px;
      font: inherit;
      font-size: 0.82rem;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: background 0.2s ease, color 0.2s ease;
    }

    .btn-delete:hover {
      background: var(--modal-danger-fill);
      border-color: var(--modal-danger-fill);
      color: var(--arch-ui-accent-text);
    }

    .footer-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .textures-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(115px, 1fr));
      gap: 8px;
      margin-top: 6px;
    }

    .texture-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      border-radius: 8px;
      border: 1px solid var(--arch-ui-border);
      background: var(--arch-ui-surface-2);
      color: var(--arch-ui-text);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
      text-align: left;
    }

    .texture-pill:hover {
      border-color: var(--arch-ui-accent);
    }

    .texture-pill.active {
      border-color: var(--arch-ui-accent);
      background: color-mix(in srgb, var(--arch-ui-accent) 18%, var(--arch-ui-surface-2));
      box-shadow: 0 0 0 1px var(--arch-ui-accent);
    }

    .texture-swatch-box {
      width: 22px;
      height: 22px;
      border-radius: 5px;
      border: 1px solid rgba(255, 255, 255, 0.25);
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
    }
  `];let ve=Zr;je([j({attribute:!1})],ve.prototype,"room");je([j({attribute:!1})],ve.prototype,"hass");je([j({type:Number})],ve.prototype,"defaultCeilingHeight");je([j({attribute:!1})],ve.prototype,"walls");je([$()],ve.prototype,"name");je([$()],ve.prototype,"heightText");je([$()],ve.prototype,"inheritHeight");je([$()],ve.prototype,"areaId");je([$()],ve.prototype,"color");je([$()],ve.prototype,"texture");je([$()],ve.prototype,"applyTextureToAllRooms");Ce("home-architect-room-modal",ve);st("fr",{"import.common.close":"Fermer","import.common.cancel":"Annuler","import.common.recommended":"Recommandé","import.common.meters":"mètres","import.unit.kb":"{value} Ko","import.unit.mb":"{value} Mo","import.title":"Importer & Interpréter un plan","import.subtitle":"SVG (vectoriel intelligent), PNG, JPEG, WebP, ou sauvegarde de projet (.json)","import.drop.region":"Zone de dépôt du plan","import.drop.title":"Glissez-déposez votre plan ici","import.drop.formats":"SVG (vectorisation automatique en murs 3D), PNG, JPEG, WebP — ou sauvegarde de projet (.json)","import.drop.choose_file":"Choisir un fichier","import.drop.paste":"Coller (Ctrl+V)","import.source.replace":"Remplacer le fichier","import.source.backup_badge":"Sauvegarde de projet","import.source.svg_badge":"SVG Vectoriel","import.source.preview_alt":"Aperçu du plan","import.source.raster_size":"{width} × {height} px · {size}","import.source.raster_size_recompressed":"{width} × {height} px · {size} (fichier d'origine : {original})","import.source.svg_frame":"Repère du plan : {width} × {height} unités · {size}","import.name.dropped":"Plan déposé","import.name.pasted_svg":"Plan SVG collé","import.name.pasted_image":"Image collée","import.name.imported":"Plan importé","import.name.clipboard_file":"presse-papier","import.preview.aria":"Aperçu du plan et des éléments détectés","import.preview.legend":"Légende de l'aperçu","import.element.walls":"Murs","import.element.doors":"Portes","import.element.windows":"Fenêtres","import.element.rooms":"Pièces","import.element.labels":"Noms","import.legend.footprint":"Emprise de la largeur saisie","import.svg.title":"Interprétation Vectorielle Intelligente SVG","import.svg.subtitle":"Transformez directement les lignes et courbes de votre SVG en éléments réels","import.svg.detection_failed":"La reconnaissance du plan a échoué.","import.svg.mode_group":"Mode d'import du SVG","import.svg.vectorize_title":"Convertir en Murs, Portes, Fenêtres & Pièces 3D","import.svg.vectorize_desc":"Génère instantanément les murs, baies, ouvertures et pièces prêts pour l'affichage 2D et 3D.","import.svg.keep_background":"Conserver également le tracé SVG original en filigrane sous le plan","import.svg.too_heavy_for_background":"SVG trop lourd ({size}) pour servir de calque de fond (maximum {max}).","import.svg.background_title":"Calque de fond simple (Décalque manuel)","import.svg.background_desc":"Affiche le SVG comme une image en arrière-plan pour tracer les murs manuellement.","import.categories.title":"Éléments à importer :","import.categories.openings_need_walls":"Les portes et fenêtres ne sont importées qu'avec les murs qui les portent.","import.layers.title":"Calques et groupes pris en compte :","import.notes.measurement_lines_one":"{count} ligne de cotation / pointillés a été automatiquement ignorée (non transformée en mur).","import.notes.measurement_lines_other":"{count} lignes de cotation / pointillés ont été automatiquement ignorées (non transformées en murs).","import.notes.ignored_rooms_one":"{count} forme écartée des pièces : {list}","import.notes.ignored_rooms_other":"{count} formes écartées des pièces : {list}","import.notes.ignored_unnamed":"forme sans nom","import.notes.ignored_self_intersecting":"{name} (contour qui se recoupe)","import.notes.ignored_area":"{name} ({area} m²)","import.notes.truncated":"Plan très volumineux : seule une partie du fichier a été analysée.","import.project.level":"Niveau : {level}","import.project.background":"Image de fond","import.project.new_plan_note":"Le plan sera ouvert comme un nouveau plan (nouvel identifiant) : aucun plan existant n'est écrasé. Enregistrez-le ensuite pour le conserver.","import.project.dropped_background":"La sauvegarde ne contient pas l'image de fond (indisponible lors de l'export) : le plan sera importé sans fond.","import.count.walls_one":"{count} mur","import.count.walls_other":"{count} murs","import.count.openings_one":"{count} ouverture","import.count.openings_other":"{count} ouvertures","import.count.rooms_one":"{count} pièce","import.count.rooms_other":"{count} pièces","import.count.furniture_one":"{count} meuble","import.count.furniture_other":"{count} meubles","import.count.entities_one":"{count} entité","import.count.entities_other":"{count} entités","import.scale.title":"Échelle du plan (Mètres réels)","import.scale.vectorize_desc":"Largeur réelle du bâtiment, murs extérieurs compris : elle s'applique à l'emprise des murs détectés, pas aux marges ni au cartouche de la page.","import.scale.building_width":"Largeur du bâtiment :","import.scale.image_width":"Largeur de l'image entière :","import.scale.auto_svg_title":"Étalonnage par la largeur du bâtiment","import.scale.auto_raster_title":"Étalonnage par la largeur de l'image","import.scale.auto_svg_desc":"Indiquez la largeur réelle du bâtiment : elle s'applique à l'emprise des murs détectés, pas aux marges de la page.","import.scale.auto_raster_desc":"Indiquez la largeur réelle couverte par toute l'image, marges comprises. Si le plan a des marges, un cartouche ou des cotes autour, préférez la mesure d'un mur.","import.scale.measure_title":"Étalonnage assisté par mesure de mur","import.scale.measure_desc":"Vous tracerez un segment directement sur un mur mesuré du plan (ex : 3,50 m) pour étalonner avec précision.","import.width.empty":"Indiquez une largeur en mètres.","import.width.not_number":"Saisissez un nombre (ex. 12,5).","import.width.range":"La largeur doit être comprise entre {min} et {max} m.","import.footprint.walls":"emprise des murs détectés","import.footprint.content":"emprise du dessin (aucun mur détecté)","import.footprint.page":"page entière","import.footprint.info":"Référence : {reference} — {width} × {height} m","import.footprint.info_pending":"Référence : {reference} — {width} × {height} m (mise à jour…)","import.opacity.label":"Opacité du fond :","import.confirm.project":"Importer le projet","import.confirm.vectorize":"Convertir le plan SVG ({walls})","import.confirm.load":"Charger le plan","import.blocker.nothing_selected":"Aucun élément sélectionné à importer.","import.blocker.svg_too_heavy":"SVG trop lourd pour servir de calque de fond : seule la conversion en murs est possible.","import.busy.reading":"Lecture du fichier…","import.busy.compressing":"Compression de l'image…","import.busy.analyzing":"Analyse du plan SVG…","import.busy.detecting":"Reconnaissance des murs, ouvertures et pièces…","import.hint.clipboard_empty":"Le presse-papier ne contient ni image ni code SVG. Copiez votre plan puis appuyez sur Ctrl+V (Cmd+V sur Mac).","import.hint.clipboard_denied":"Accès au presse-papier refusé par le navigateur : appuyez directement sur Ctrl+V (Cmd+V sur Mac) pour coller votre plan.","import.error.json_syntax":"Fichier JSON illisible (syntaxe invalide).","import.error.not_backup":"Ce fichier JSON n'est pas une sauvegarde de projet Home Architect.","import.error.svg_file_too_large":"Fichier SVG trop volumineux ({size} ; maximum {max}).","import.error.svg_code_too_large":"Code SVG trop volumineux (maximum {max}).","import.error.backup_too_large":"Sauvegarde trop volumineuse ({size} ; maximum {max}).","import.error.image_too_large":"Image trop volumineuse ({size} ; maximum {max}).","import.error.image_too_heavy":"Image trop lourde même après compression ({size} ; maximum {max}).","import.error.image_unreadable":"Image illisible ou format non pris en charge.","import.error.read_failed":"Lecture du fichier impossible.","import.error.pdf":"Les fichiers PDF ne sont pas pris en charge : exportez le plan en SVG (vectoriel), PNG ou JPEG depuis votre logiciel.","import.error.unsupported":"Format de fichier non pris en charge. Formats acceptés : SVG, PNG, JPEG, WebP, GIF, ou sauvegarde de projet (.json).","import.error.invalid_svg":"Fichier SVG invalide.","import.parser.room_generic":"Pièce {n}","import.parser.outside_layers":"Éléments hors calque","import.parser.group_generic":"Groupe {n}","import.parser.invalid_svg_detail":"Fichier SVG invalide : {detail}","import.parser.no_root":"Aucune balise <svg> racine dans le document.","import.parser.failed":"Erreur d'interprétation : {detail}","import.parser.invalid_scale":"échelle invalide","import.calibrate.title":"Étalonnage de l'Échelle","import.calibrate.desc":"Indiquez la longueur réelle exacte du segment que vous venez de tracer sur votre plan.","import.calibrate.length_label":"Longueur réelle mesurée :","import.calibrate.segment":"Segment tracé : {length} m à l'échelle actuelle","import.calibrate.segment_unknown":"Segment tracé : --","import.calibrate.factor":"Facteur appliqué : × {factor}","import.calibrate.apply":"Appliquer l'échelle","import.calibrate.error.segment":"Le segment tracé est invalide : recommencez la mesure sur le plan.","import.calibrate.error.scale":"L'échelle actuelle du plan est invalide.","import.calibrate.error.not_number":"Saisissez une longueur en mètres (ex. 3,50).","import.calibrate.error.range":"La longueur doit être comprise entre {min} et {max} m.","import.calibrate.error.out_of_bounds":"Échelle hors limites (facteur ×{factor}) : la longueur est-elle bien en mètres ?","import.calibrate.mode.title":"Que faut-il mettre à l'échelle ?","import.calibrate.mode.project":"Tout le plan","import.calibrate.mode.project_desc":"Murs, pièces, ouvertures, meubles, entités et calque de fond changent d'échelle ensemble : ce qui a été décalqué reste superposé au fond.","import.calibrate.mode.background":"Le calque de fond seulement","import.calibrate.mode.background_desc":"Les éléments déjà tracés gardent leurs dimensions ; seule l'image de fond est agrandie ou réduite.","import.calibrate.mode.no_background":"Le plan n'a pas de calque de fond : tous ses éléments seront mis à l'échelle.","import.calibrate.mode.empty_plan":"Le plan ne contient encore aucun élément : seul le calque de fond est mis à l'échelle."});st("en",{"import.common.close":"Close","import.common.cancel":"Cancel","import.common.recommended":"Recommended","import.common.meters":"meters","import.unit.kb":"{value} KB","import.unit.mb":"{value} MB","import.title":"Import & interpret a floor plan","import.subtitle":"SVG (smart vector), PNG, JPEG, WebP, or project backup (.json)","import.drop.region":"Floor plan drop zone","import.drop.title":"Drag and drop your floor plan here","import.drop.formats":"SVG (automatic conversion into 3D walls), PNG, JPEG, WebP — or a project backup (.json)","import.drop.choose_file":"Choose a file","import.drop.paste":"Paste (Ctrl+V)","import.source.replace":"Replace file","import.source.backup_badge":"Project backup","import.source.svg_badge":"Vector SVG","import.source.preview_alt":"Floor plan preview","import.source.raster_size":"{width} × {height} px · {size}","import.source.raster_size_recompressed":"{width} × {height} px · {size} (original file: {original})","import.source.svg_frame":"Plan coordinates: {width} × {height} units · {size}","import.name.dropped":"Dropped plan","import.name.pasted_svg":"Pasted SVG plan","import.name.pasted_image":"Pasted image","import.name.imported":"Imported plan","import.name.clipboard_file":"clipboard","import.preview.aria":"Preview of the plan and the detected elements","import.preview.legend":"Preview legend","import.element.walls":"Walls","import.element.doors":"Doors","import.element.windows":"Windows","import.element.rooms":"Rooms","import.element.labels":"Names","import.legend.footprint":"Extent of the entered width","import.svg.title":"Smart SVG vector interpretation","import.svg.subtitle":"Turn the lines and curves of your SVG directly into real plan elements","import.svg.detection_failed":"Plan recognition failed.","import.svg.mode_group":"SVG import mode","import.svg.vectorize_title":"Convert into 3D walls, doors, windows & rooms","import.svg.vectorize_desc":"Instantly generates walls, bays, openings and rooms, ready for 2D and 3D display.","import.svg.keep_background":"Also keep the original SVG drawing as a faint layer under the plan","import.svg.too_heavy_for_background":"SVG too large ({size}) to be used as a background layer (maximum {max}).","import.svg.background_title":"Plain background layer (manual tracing)","import.svg.background_desc":"Shows the SVG as a background image so you can trace the walls by hand.","import.categories.title":"Elements to import:","import.categories.openings_need_walls":"Doors and windows are only imported together with the walls they belong to.","import.layers.title":"Layers and groups taken into account:","import.notes.measurement_lines_one":"{count} dimension or dashed line was ignored automatically (not converted into a wall).","import.notes.measurement_lines_other":"{count} dimension or dashed lines were ignored automatically (not converted into walls).","import.notes.ignored_rooms_one":"{count} shape excluded from rooms: {list}","import.notes.ignored_rooms_other":"{count} shapes excluded from rooms: {list}","import.notes.ignored_unnamed":"unnamed shape","import.notes.ignored_self_intersecting":"{name} (self-intersecting outline)","import.notes.ignored_area":"{name} ({area} m²)","import.notes.truncated":"Very large plan: only part of the file was analyzed.","import.project.level":"Floor: {level}","import.project.background":"Background image","import.project.new_plan_note":"The plan will open as a new plan (new ID): no existing plan is overwritten. Save it afterwards to keep it.","import.project.dropped_background":"The backup does not contain the background image (it was unavailable at export time): the plan will be imported without a background.","import.count.walls_one":"{count} wall","import.count.walls_other":"{count} walls","import.count.openings_one":"{count} opening","import.count.openings_other":"{count} openings","import.count.rooms_one":"{count} room","import.count.rooms_other":"{count} rooms","import.count.furniture_one":"{count} furniture item","import.count.furniture_other":"{count} furniture items","import.count.entities_one":"{count} entity","import.count.entities_other":"{count} entities","import.scale.title":"Plan scale (real meters)","import.scale.vectorize_desc":"Real width of the building, exterior walls included: it applies to the extent of the detected walls, not to the page margins or title block.","import.scale.building_width":"Building width:","import.scale.image_width":"Width of the whole image:","import.scale.auto_svg_title":"Calibrate from the building width","import.scale.auto_raster_title":"Calibrate from the image width","import.scale.auto_svg_desc":"Enter the real width of the building: it applies to the extent of the detected walls, not to the page margins.","import.scale.auto_raster_desc":"Enter the real width covered by the whole image, margins included. If the plan has margins, a title block or dimensions around it, measuring a wall is more accurate.","import.scale.measure_title":"Guided calibration by measuring a wall","import.scale.measure_desc":"You will draw a line directly over a wall of known length on the plan (e.g. 3.50 m) for an accurate calibration.","import.width.empty":"Enter a width in meters.","import.width.not_number":"Enter a number (e.g. 12.5).","import.width.range":"The width must be between {min} and {max} m.","import.footprint.walls":"extent of the detected walls","import.footprint.content":"extent of the drawing (no walls detected)","import.footprint.page":"whole page","import.footprint.info":"Reference: {reference} — {width} × {height} m","import.footprint.info_pending":"Reference: {reference} — {width} × {height} m (updating…)","import.opacity.label":"Background opacity:","import.confirm.project":"Import project","import.confirm.vectorize":"Convert SVG plan ({walls})","import.confirm.load":"Load plan","import.blocker.nothing_selected":"No elements selected for import.","import.blocker.svg_too_heavy":"SVG too large to be used as a background layer: only conversion into walls is possible.","import.busy.reading":"Reading file…","import.busy.compressing":"Compressing image…","import.busy.analyzing":"Analyzing SVG plan…","import.busy.detecting":"Detecting walls, openings and rooms…","import.hint.clipboard_empty":"The clipboard contains neither an image nor SVG code. Copy your plan, then press Ctrl+V (Cmd+V on Mac).","import.hint.clipboard_denied":"The browser denied access to the clipboard: press Ctrl+V (Cmd+V on Mac) directly to paste your plan.","import.error.json_syntax":"Unreadable JSON file (invalid syntax).","import.error.not_backup":"This JSON file is not a Home Architect project backup.","import.error.svg_file_too_large":"SVG file too large ({size}; maximum {max}).","import.error.svg_code_too_large":"SVG code too large (maximum {max}).","import.error.backup_too_large":"Backup too large ({size}; maximum {max}).","import.error.image_too_large":"Image too large ({size}; maximum {max}).","import.error.image_too_heavy":"Image still too large after compression ({size}; maximum {max}).","import.error.image_unreadable":"Unreadable image or unsupported format.","import.error.read_failed":"The file could not be read.","import.error.pdf":"PDF files are not supported: export the plan as SVG (vector), PNG or JPEG from your software.","import.error.unsupported":"Unsupported file format. Accepted formats: SVG, PNG, JPEG, WebP, GIF, or a project backup (.json).","import.error.invalid_svg":"Invalid SVG file.","import.parser.room_generic":"Room {n}","import.parser.outside_layers":"Elements outside layers","import.parser.group_generic":"Group {n}","import.parser.invalid_svg_detail":"Invalid SVG file: {detail}","import.parser.no_root":"No root <svg> element in the document.","import.parser.failed":"Interpretation error: {detail}","import.parser.invalid_scale":"invalid scale","import.calibrate.title":"Scale calibration","import.calibrate.desc":"Enter the exact real length of the line you just drew on your plan.","import.calibrate.length_label":"Measured real length:","import.calibrate.segment":"Drawn line: {length} m at the current scale","import.calibrate.segment_unknown":"Drawn line: --","import.calibrate.factor":"Applied factor: × {factor}","import.calibrate.apply":"Apply scale","import.calibrate.error.segment":"The drawn line is invalid: measure again on the plan.","import.calibrate.error.scale":"The plan's current scale is invalid.","import.calibrate.error.not_number":"Enter a length in meters (e.g. 3.50).","import.calibrate.error.range":"The length must be between {min} and {max} m.","import.calibrate.error.out_of_bounds":"Scale out of range (factor ×{factor}): is the length really in meters?","import.calibrate.mode.title":"What should be scaled?","import.calibrate.mode.project":"The whole plan","import.calibrate.mode.project_desc":"Walls, rooms, openings, furniture, entities and the background layer are scaled together: what was traced stays aligned with the background.","import.calibrate.mode.background":"The background layer only","import.calibrate.mode.background_desc":"Elements already drawn keep their dimensions; only the background image is enlarged or reduced.","import.calibrate.mode.no_background":"The plan has no background layer: all of its elements will be scaled.","import.calibrate.mode.empty_plan":"The plan has no elements yet: only the background layer will be scaled."});var Nl=Object.defineProperty,lt=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&Nl(e,t,r),r};const en=.05,tn=1e3,Bl=.01,Ul=100,Hl=5,ql=2e3,Wl=["button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])","a[href]",'[tabindex]:not([tabindex="-1"])'].join(", ");function Gl(n){const e=n.trim().replace(",",".");if(e==="")return null;const t=Number(e);return Number.isFinite(t)?t:null}function nr(n){return R(n,{maximumFractionDigits:3})}function Vl(){let n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;return n instanceof HTMLElement&&n!==document.body?n:null}const Jr=class Jr extends ke{constructor(){super(...arguments),this.worldDistance=0,this.pixelDistance=0,this.defaultMeters=4,this.pixelsPerMeter=50,this.hasGeometry=!1,this.hasBackground=!0,this.metersText="",this.mode="background",this.i18n=new $e(this),this.hassRef=void 0,this.modeChosen=!1,this.returnFocusTo=null,this.handleKeyDown=e=>{if(e.stopPropagation(),e.key==="Escape"){if(e.isComposing)return;e.preventDefault(),this.handleClose()}else if(e.key==="Tab")this.trapFocus(e);else if(e.key==="Enter"&&!e.isComposing){const t=We(e);t instanceof HTMLInputElement&&t.type==="text"&&(e.preventDefault(),this.handleApply())}}}get hass(){return this.hassRef}set hass(e){this.hassRef=e,e&&Ge(this,e)}connectedCallback(){super.connectedCallback(),this.returnFocusTo=Vl(),this.addEventListener("keydown",this.handleKeyDown)}disconnectedCallback(){this.removeEventListener("keydown",this.handleKeyDown),super.disconnectedCallback();const e=this.returnFocusTo;this.returnFocusTo=null,e?.isConnected&&e.focus({preventScroll:!0})}willUpdate(e){if(e.has("defaultMeters")){const t=this.defaultMeters;this.metersText=Number.isFinite(t)&&t>0?R(t,{maximumFractionDigits:3,useGrouping:!1}):""}!this.modeChosen&&(e.has("hasGeometry")||e.has("hasBackground"))&&(this.mode=this.defaultMode())}firstUpdated(){const e=this.renderRoot.querySelector(".meters-input");e?.focus(),e?.select()}defaultMode(){return this.hasGeometry?"project":"background"}get modeSelectable(){return this.hasGeometry&&this.hasBackground}get effectiveMode(){return this.modeSelectable?this.mode:this.hasGeometry?"project":"background"}trapFocus(e){const t=this.renderRoot.querySelector(".modal-card");if(!t)return;const i=Array.from(t.querySelectorAll(Wl)).filter(l=>l.getClientRects().length>0),r=this.renderRoot.activeElement;if(i.length===0){e.preventDefault(),t.focus();return}const a=i[0],s=i[i.length-1];e.shiftKey&&(r===a||r===t||!r)?(e.preventDefault(),s.focus()):!e.shiftKey&&(r===s||!r)&&(e.preventDefault(),a.focus())}get measuredMeters(){if(Number.isFinite(this.worldDistance)&&this.worldDistance>0)return this.worldDistance;const e=this.pixelDistance,t=this.pixelsPerMeter;return Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>0?e/t:0}evaluate(){const e=this.measuredMeters;if(!(Number.isFinite(e)&&e>0))return{value:null,error:o("import.calibrate.error.segment")};const t=this.pixelsPerMeter;if(!(Number.isFinite(t)&&t>0))return{value:null,error:o("import.calibrate.error.scale")};const i=Gl(this.metersText);if(i===null)return{value:null,error:this.metersText.trim()===""?"":o("import.calibrate.error.not_number")};if(i<en||i>tn)return{value:null,error:o("import.calibrate.error.range",{min:nr(en),max:nr(tn)})};const r=i/e,a=t/r;return r<Bl||r>Ul||a<Hl||a>ql?{value:null,error:o("import.calibrate.error.out_of_bounds",{factor:R(r,{maximumSignificantDigits:3})})}:{value:{realMeters:i,factor:r,pixelsPerMeter:a},error:""}}handleApply(){const{value:e}=this.evaluate();e&&this.dispatchEvent(new CustomEvent("calibrate-confirmed",{detail:{pixelsPerMeter:e.pixelsPerMeter,mode:this.effectiveMode,scaleFactor:e.factor},bubbles:!0,composed:!0}))}handleClose(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}selectMode(e){this.mode=e,this.modeChosen=!0}renderModeChoice(){if(!this.modeSelectable)return u`
        <div class="mode-note">
          ${o(this.hasGeometry?"import.calibrate.mode.no_background":"import.calibrate.mode.empty_plan")}
        </div>
      `;const e=(t,i,r,a)=>u`
      <label class="mode-card ${this.mode===t?"selected":""}">
        <input
          type="radio"
          name="calibration-mode"
          aria-labelledby="calibrate-mode-${t}-name"
          aria-describedby="calibrate-mode-${t}-desc"
          .checked=${this.mode===t}
          @change=${()=>this.selectMode(t)}
        />
        <span class="mode-content">
          <span class="mode-name" id="calibrate-mode-${t}-name">
            <span aria-hidden="true">${i}</span> ${o(r)}
          </span>
          <span class="mode-desc" id="calibrate-mode-${t}-desc">${o(a)}</span>
        </span>
      </label>
    `;return u`
      <div class="mode-title" id="calibrate-mode-title">${o("import.calibrate.mode.title")}</div>
      <div class="mode-options" role="radiogroup" aria-labelledby="calibrate-mode-title">
        ${e("project","📐","import.calibrate.mode.project","import.calibrate.mode.project_desc")}
        ${e("background","🖼️","import.calibrate.mode.background","import.calibrate.mode.background_desc")}
      </div>
    `}render(){const e=this.evaluate(),t=this.measuredMeters,i=t>0,r=o("import.common.close");return u`
      <div
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="calibrate-title"
        aria-describedby="calibrate-desc"
        tabindex="-1"
      >
        <div class="modal-header">
          <h2 class="modal-title" id="calibrate-title">
            <span aria-hidden="true">📏</span>
            <span>${o("import.calibrate.title")}</span>
          </h2>
          <button type="button" class="btn-close" title=${r} aria-label=${r} @click=${this.handleClose}>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <p class="modal-desc" id="calibrate-desc">${o("import.calibrate.desc")}</p>

        <div class="input-box">
          <div class="input-row">
            <label class="input-label" for="calibrate-meters">${o("import.calibrate.length_label")}</label>
            <div class="input-field-wrapper">
              <input
                id="calibrate-meters"
                type="text"
                inputmode="decimal"
                autocomplete="off"
                class="meters-input ${e.error?"invalid":""}"
                aria-invalid=${e.error?"true":"false"}
                aria-describedby=${e.error?"calibrate-unit calibrate-error":"calibrate-unit"}
                .value=${this.metersText}
                @input=${a=>this.metersText=a.target.value}
              />
              <span class="unit-tag" id="calibrate-unit">${o("import.common.meters")}</span>
            </div>
          </div>
          ${e.error?u`<span class="field-error" id="calibrate-error">${e.error}</span>`:_}

          <div class="measured-info">
            ${i?o("import.calibrate.segment",{length:nr(t)}):o("import.calibrate.segment_unknown")}
            ${e.value?u`<br />${o("import.calibrate.factor",{factor:R(e.value.factor,{minimumFractionDigits:3,maximumFractionDigits:3})})}`:_}
          </div>
        </div>

        ${this.renderModeChoice()}

        <div class="modal-actions">
          <button type="button" class="btn btn-cancel" @click=${this.handleClose}>${o("import.common.cancel")}</button>
          <button type="button" class="btn btn-apply" ?disabled=${!e.value} @click=${this.handleApply}>
            ${o("import.calibrate.apply")}
          </button>
        </div>

        <!-- Erreur de saisie lue par les lecteurs d'écran (région persistante) -->
        <div class="sr-only" role="status" aria-live="polite">${e.error}</div>
      </div>
    `}};Jr.styles=[Se,le`
    :host {
      --calibrate-accent-tint: rgba(3, 169, 244, 0.12);
      --calibrate-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);

      position: fixed;
      inset: 0;
      background: var(--arch-ui-overlay);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      font-family: var(--arch-ui-font);
      color: var(--arch-ui-text);
    }

    /* Teinte de sélection dérivée de la couleur principale du thème quand le navigateur sait la mélanger. */
    @supports (color: color-mix(in srgb, red 50%, blue)) {
      :host {
        --calibrate-accent-tint: color-mix(in srgb, var(--arch-ui-accent) 12%, transparent);
      }
    }

    .modal-card {
      width: 90%;
      max-width: 460px;
      max-height: 92vh;
      overflow-y: auto;
      background: var(--arch-ui-surface);
      color: var(--arch-ui-text);
      border: 1px solid var(--arch-ui-border);
      border-radius: var(--arch-ui-radius);
      box-shadow: var(--calibrate-shadow);
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      animation: popIn 0.2s ease-out;
    }

    .modal-card:focus,
    .modal-card:focus-visible {
      outline: none;
      box-shadow: var(--calibrate-shadow);
    }

    @keyframes popIn {
      from { transform: scale(0.95); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }

    .modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 1px solid var(--arch-ui-border);
      padding-bottom: 12px;
    }

    .modal-title {
      font-size: 1.15rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--arch-ui-text);
      margin: 0;
    }

    button {
      font-family: inherit;
    }

    .btn-close {
      flex: none;
      border: none;
      background: transparent;
      color: var(--arch-ui-text-muted);
      font-size: 18px;
      line-height: 1;
      cursor: pointer;
      border-radius: 6px;
      padding: 6px;
    }

    .btn-close:hover {
      color: var(--arch-ui-text);
      background: var(--arch-ui-surface-2);
    }

    .modal-desc {
      font-size: 0.85rem;
      color: var(--arch-ui-text-muted);
      line-height: 1.4;
      margin: 0;
    }

    .input-box {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 12px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .input-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .input-label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--arch-ui-text);
    }

    .input-field-wrapper {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .unit-tag {
      font-weight: 600;
      color: var(--arch-ui-text-muted);
    }

    .meters-input {
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-accent);
      color: var(--arch-ui-text);
      padding: 8px 12px;
      border-radius: 8px;
      font: inherit;
      font-size: 1rem;
      font-weight: 700;
      width: 100px;
      text-align: center;
      outline: none;
    }

    .meters-input:focus {
      box-shadow: var(--arch-ui-focus-ring);
    }

    .meters-input.invalid {
      border-color: var(--arch-ui-danger);
    }

    .field-error {
      color: var(--arch-ui-text);
      font-size: 0.8rem;
      font-weight: 600;
      padding-left: 8px;
      border-left: 3px solid var(--arch-ui-danger);
    }

    .measured-info {
      font-size: 0.75rem;
      color: var(--arch-ui-text-muted);
      font-family: ui-monospace, SFMono-Regular, monospace;
      line-height: 1.5;
    }

    .mode-title {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }

    .mode-options {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .mode-card {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 10px 12px;
      cursor: pointer;
      display: flex;
      gap: 10px;
      align-items: flex-start;
      transition: border-color 0.2s ease, background-color 0.2s ease;
    }

    .mode-card:hover {
      border-color: var(--arch-ui-accent);
    }

    .mode-card.selected {
      border-color: var(--arch-ui-accent);
      background: var(--calibrate-accent-tint);
      box-shadow: inset 0 0 0 1px var(--arch-ui-accent);
    }

    .mode-card input {
      margin-top: 3px;
      accent-color: var(--arch-ui-accent);
      cursor: pointer;
    }

    .mode-content {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .mode-name {
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--arch-ui-text);
    }

    .mode-desc,
    .mode-note {
      font-size: 0.78rem;
      color: var(--arch-ui-text-muted);
      line-height: 1.35;
    }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      flex-wrap: wrap;
    }

    .btn {
      padding: 8px 16px;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s ease, filter 0.2s ease;
      border: 1px solid transparent;
    }

    .btn-cancel {
      background: transparent;
      color: var(--arch-ui-text);
      border-color: var(--arch-ui-border);
    }

    .btn-cancel:hover {
      background: var(--arch-ui-surface-2);
    }

    .btn-apply {
      background: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
      border-color: var(--arch-ui-accent);
    }

    .btn-apply:hover:not(:disabled) {
      filter: brightness(1.08);
    }

    .btn-apply:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    /*
     * Région annoncée aux lecteurs d'écran, toujours présente : une région live insérée avec son texte
     * n'est pas lue de façon fiable. Hors du flux (position absolue) : elle ne crée aucun espacement.
     */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      overflow: hidden;
      clip: rect(0 0 0 0);
      clip-path: inset(50%);
      white-space: nowrap;
    }

    /* Anneau de focus en contour pour les boutons radio natifs (certains navigateurs ignorent leur ombre). */
    .mode-card input:focus-visible {
      outline: 2px solid var(--arch-ui-accent);
      outline-offset: 2px;
      box-shadow: none;
    }

    @media (prefers-reduced-motion: reduce) {
      .modal-card {
        animation: none;
      }
    }
  `];let Oe=Jr;lt([j({type:Number})],Oe.prototype,"worldDistance");lt([j({type:Number})],Oe.prototype,"pixelDistance");lt([j({type:Number})],Oe.prototype,"defaultMeters");lt([j({type:Number})],Oe.prototype,"pixelsPerMeter");lt([j({type:Boolean})],Oe.prototype,"hasGeometry");lt([j({type:Boolean})],Oe.prototype,"hasBackground");lt([$()],Oe.prototype,"metersText");lt([$()],Oe.prototype,"mode");Ce("home-architect-calibrate-modal",Oe);var Yl=Object.defineProperty,Ee=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&Yl(e,t,r),r};const yo=.01,wo=100,rn=10;function Er(n){return Number.isFinite(n)&&n>=yo&&n<=wo}function Kl(n){return n>rn||n<1/rn}function Xl(n){const e=n.trim().replace(",",".");if(e==="")return null;const t=Number(e);return Number.isFinite(t)?t:null}function _o(n){return new Intl.PluralRules(it()).select(n)==="one"?"one":"other"}function jt(n,e){return o(`geometry.count.${n}.${_o(e)}`,{count:R(e)})}function yt(n,e){const[t,i=""]=o(n).split("{subject}");return u`${t}<strong>${e}</strong>${i}`}function an(n){return R(n,{minimumFractionDigits:2,maximumFractionDigits:2})}const Qr=class Qr extends ke{constructor(){super(...arguments),this.measuredMeters=0,this.wallCount=0,this.roomCount=0,this.openingCount=0,this.furnitureCount=0,this.bindingCount=0,this.targetText="",this.adjustBackground=!0,this.scaleElements=!0,this.unusualConfirmed=!1,this.i18n=new $e(this),this.focusTrap=new ti(this),this.handleKeyDown=e=>{if(e.stopPropagation(),e.key==="Escape")e.preventDefault(),this.close();else if(e.key==="Tab")this.focusTrap.trapTab(e);else if(e.key==="Enter"&&!e.isComposing){const t=We(e);t instanceof HTMLInputElement&&t.type==="text"&&(e.preventDefault(),this.confirm())}}}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this.handleKeyDown)}disconnectedCallback(){this.removeEventListener("keydown",this.handleKeyDown),super.disconnectedCallback()}shouldUpdate(e){return e.has("hass")?(Ge(this,this.hass),e.size>1||e.get("hass")===void 0):!0}willUpdate(e){if(e.has("measuredMeters")){const t=this.measuredMeters;this.targetText=Number.isFinite(t)&&t>0?R(t,{maximumFractionDigits:3,useGrouping:!1}):"",this.unusualConfirmed=!1}}firstUpdated(){const e=this.renderRoot.querySelector("#rescale-target");e?.focus(),e?.select()}get backgroundOptionVisible(){return this.hasBackground!==!1}handleInputChange(e){this.targetText=e.target.value,this.unusualConfirmed=!1}evaluate(){const e=this.measuredMeters;if(!(Number.isFinite(e)&&e>0))return{target:null,factor:null,error:o("geometry.rescale.error_measured"),unusual:!1};const t=Xl(this.targetText);if(t===null)return{target:null,factor:null,error:this.targetText.trim()===""?"":o("geometry.rescale.error_number",{example:R(4.25)}),unusual:!1};if(t<=0)return{target:t,factor:null,error:o("geometry.rescale.error_positive"),unusual:!1};const i=t/e;return Er(i)?{target:t,factor:i,error:"",unusual:Kl(i)}:{target:t,factor:null,error:o("geometry.rescale.error_range",{factor:R(i,{maximumSignificantDigits:3}),min:R(yo),max:R(wo)}),unusual:!1}}isConfirmable(e){return e.factor!==null&&!e.error&&Math.abs(e.factor-1)>1e-4&&(!e.unusual||this.unusualConfirmed)}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}confirm(){const e=this.evaluate();!this.isConfirmable(e)||e.target===null||e.factor===null||this.dispatchEvent(new CustomEvent("rescale-confirmed",{detail:{currentMeters:this.measuredMeters,targetMeters:e.target,scaleFactor:e.factor,adjustBackground:this.backgroundOptionVisible&&this.adjustBackground,scaleElements:this.scaleElements},bubbles:!0,composed:!0}))}renderScaleElementsImpact(){return u`
      <label class="check-row">
        <input
          type="checkbox"
          .checked=${this.scaleElements}
          @change=${e=>this.scaleElements=e.target.checked}
        />
        <span>${o("geometry.rescale.scale_elements")}</span>
      </label>
    `}renderBackgroundImpact(){return this.backgroundOptionVisible?u`
      <label class="check-row">
        <input
          type="checkbox"
          .checked=${this.adjustBackground}
          @change=${e=>this.adjustBackground=e.target.checked}
        />
        <span>${o("geometry.rescale.adjust_background")}</span>
      </label>
    `:null}renderImpact(e,t){return u`
      <li class="impact-item">
        <span class="impact-icon" aria-hidden="true">${e}</span>
        <span>${t}</span>
      </li>
    `}render(){const e=this.evaluate(),t=Number.isFinite(this.measuredMeters)&&this.measuredMeters>0,i=e.factor??1,r=R(i,{minimumFractionDigits:3,maximumFractionDigits:3}),a=R(i-1,{style:"percent",minimumFractionDigits:1,maximumFractionDigits:1,signDisplay:"exceptZero"}),s=this.isConfirmable(e),l=e.error?"rescale-unit rescale-error":"rescale-unit";return u`
      <div
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rescale-title"
        aria-describedby="rescale-subtitle"
        tabindex="-1"
      >
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="modal-icon" aria-hidden="true">📐</span>
            <div>
              <h2 class="modal-title" id="rescale-title">${o("geometry.rescale.title")}</h2>
              <p class="modal-subtitle" id="rescale-subtitle">${o("geometry.rescale.subtitle")}</p>
            </div>
          </div>
          <button
            type="button"
            class="btn-close"
            aria-label=${o("geometry.close")}
            title=${o("geometry.close")}
            @click=${this.close}
          ><span aria-hidden="true">✕</span></button>
        </div>

        <div class="modal-body">
          <div class="metric-compare">
            <div class="metric-box">
              <span class="metric-label">${o("geometry.rescale.measured")}</span>
              <span class="metric-val">${o("geometry.value_m",{value:t?an(this.measuredMeters):"--"})}</span>
            </div>
            <div class="metric-box active">
              <span class="metric-label">${o("geometry.rescale.target")}</span>
              <span class="metric-val">${o("geometry.value_m",{value:e.target!==null&&e.target>0?an(e.target):"--"})}</span>
            </div>
          </div>

          <div class="input-group">
            <label class="input-label" for="rescale-target">${o("geometry.rescale.input_label")}</label>
            <div class="input-row">
              <input
                id="rescale-target"
                type="text"
                inputmode="decimal"
                autocomplete="off"
                class="big-input target-input ${e.error?"invalid":""}"
                aria-invalid=${e.error?"true":"false"}
                aria-describedby=${l}
                .value=${this.targetText}
                @input=${this.handleInputChange}
              />
              <span class="unit-tag" id="rescale-unit">${o("geometry.meters")}</span>
            </div>
            ${e.error?u`<span class="field-error" id="rescale-error" role="alert">${e.error}</span>`:null}
          </div>

          <div class="ratio-indicator">
            <span class="factor-label">${o("geometry.rescale.factor_label")}</span>
            <span class="ratio-pill ${i>1.001?"ratio-expand":i<.999?"ratio-shrink":"ratio-neutral"}">
              ${o("geometry.rescale.factor_value",{ratio:r,percent:a})}
            </span>
          </div>

          ${e.unusual?u`
            <div class="warning-box" role="status">
              <span><span aria-hidden="true">⚠️</span> ${o("geometry.rescale.unusual",{ratio:r})}</span>
              <label class="check-row">
                <input
                  type="checkbox"
                  .checked=${this.unusualConfirmed}
                  @change=${c=>this.unusualConfirmed=c.target.checked}
                />
                <span>${o("geometry.rescale.confirm_unusual")}</span>
              </label>
            </div>
          `:null}

          <div class="impact-box">
            <ul class="impact-list">
              ${this.renderImpact("🧱",yt("geometry.rescale.impact.walls",jt("walls",this.wallCount)))}
              ${this.openingCount>0?this.renderImpact("🚪",yt("geometry.rescale.impact.openings",jt("openings",this.openingCount))):null}
              ${this.roomCount>0?this.renderImpact("🏡",yt("geometry.rescale.impact.rooms",jt("rooms",this.roomCount))):null}
              ${this.furnitureCount>0?this.renderImpact("🛋️",yt("geometry.rescale.impact.furniture",jt("furniture",this.furnitureCount))):null}
              ${this.bindingCount>0?this.renderImpact("⚡",yt(`geometry.rescale.impact.bindings.${_o(this.bindingCount)}`,jt("bindings",this.bindingCount))):null}
              ${this.backgroundOptionVisible?this.renderImpact("🖼️",yt(this.adjustBackground?"geometry.rescale.impact.background_synced":"geometry.rescale.impact.background_unchanged",o("geometry.rescale.background_layer"))):null}
            </ul>
            ${this.renderScaleElementsImpact()}
            ${this.renderBackgroundImpact()}
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-cancel" @click=${this.close}>${o("geometry.cancel")}</button>
          <button type="button" class="btn-primary" ?disabled=${!s} @click=${this.confirm}>
            <span aria-hidden="true">📐</span>
            <span>${o("geometry.rescale.submit")}</span>
          </button>
        </div>
      </div>
    `}};Qr.styles=[Se,ii,le`
    :host {
      --modal-success-text: color-mix(in srgb, var(--arch-ui-success) 60%, var(--arch-ui-text));
      --modal-warning-text: color-mix(in srgb, var(--arch-ui-warning) 50%, var(--arch-ui-text));
    }

    /* Navigateur sans color-mix() : texte lisible plutôt qu'un jeton invalide (voir geometryModalStyles). */
    @supports not (color: color-mix(in srgb, red 50%, blue)) {
      :host {
        --modal-success-text: var(--arch-ui-text);
        --modal-warning-text: var(--arch-ui-text);
      }
    }

    .modal-card {
      width: 480px;
    }

    .modal-header {
      padding: 18px 24px;
    }

    .modal-title-group {
      gap: 12px;
    }

    .modal-icon {
      font-size: 1.6rem;
    }

    .modal-title {
      font-size: 1.15rem;
    }

    .modal-subtitle {
      font-size: 0.8rem;
      color: var(--arch-ui-text-muted);
      margin: 2px 0 0 0;
    }

    .modal-body {
      padding: 22px 24px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      overflow-y: auto;
    }

    .metric-compare {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .metric-box {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 12px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .metric-box.active {
      border-color: var(--modal-accent-text);
      background: var(--modal-accent-soft);
    }

    .metric-label {
      font-size: 0.78rem;
      letter-spacing: 0.5px;
    }

    .metric-val {
      font-size: 1.3rem;
    }

    .metric-box:not(.active) .metric-val {
      color: var(--arch-ui-text);
    }

    .input-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .input-label {
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--arch-ui-text);
    }

    .input-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .target-input {
      border-radius: 10px;
      padding: 10px 14px;
      font-size: 1.25rem;
    }

    .unit-tag {
      font-size: 1rem;
      padding: 0 4px;
    }

    .ratio-indicator {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 10px 14px;
      font-size: 0.85rem;
    }

    .factor-label {
      color: var(--arch-ui-text-muted);
    }

    .ratio-pill {
      font-size: 0.82rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 9999px;
      font-family: var(--modal-mono);
      white-space: nowrap;
      border: 1px solid transparent;
    }

    .ratio-expand {
      background: color-mix(in srgb, var(--arch-ui-success) 16%, transparent);
      color: var(--modal-success-text);
      border-color: color-mix(in srgb, var(--arch-ui-success) 45%, transparent);
    }

    .ratio-shrink {
      background: color-mix(in srgb, var(--arch-ui-warning) 16%, transparent);
      color: var(--modal-warning-text);
      border-color: color-mix(in srgb, var(--arch-ui-warning) 45%, transparent);
    }

    .ratio-neutral {
      background: var(--arch-ui-surface-2);
      color: var(--arch-ui-text-muted);
    }

    .impact-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
      background: var(--arch-ui-bg);
      border-radius: 10px;
      padding: 12px 14px;
      font-size: 0.8rem;
      color: var(--arch-ui-text-muted);
    }

    .impact-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .impact-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .impact-item strong {
      color: var(--arch-ui-text);
    }

    .impact-icon {
      font-size: 1rem;
    }

    .warning-box {
      display: flex;
      flex-direction: column;
      gap: 8px;
      background: color-mix(in srgb, var(--arch-ui-warning) 12%, transparent);
      border: 1px solid color-mix(in srgb, var(--arch-ui-warning) 45%, transparent);
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 0.82rem;
      color: var(--modal-warning-text);
    }

    .modal-footer {
      padding: 16px 24px;
      justify-content: flex-end;
      gap: 12px;
    }

    .btn-cancel {
      padding: 8px 16px;
      font-size: 0.88rem;
    }

    .btn-primary {
      padding: 8px 20px;
      font-size: 0.88rem;
    }
  `];let ue=Qr;Ee([j({type:Number})],ue.prototype,"measuredMeters");Ee([j({type:Number})],ue.prototype,"wallCount");Ee([j({type:Number})],ue.prototype,"roomCount");Ee([j({type:Number})],ue.prototype,"openingCount");Ee([j({type:Number})],ue.prototype,"furnitureCount");Ee([j({type:Number})],ue.prototype,"bindingCount");Ee([j({attribute:!1})],ue.prototype,"hasBackground");Ee([j({attribute:!1})],ue.prototype,"hass");Ee([$()],ue.prototype,"targetText");Ee([$()],ue.prototype,"adjustBackground");Ee([$()],ue.prototype,"scaleElements");Ee([$()],ue.prototype,"unusualConfirmed");Ce("home-architect-rescale-modal",ue);const Dr="http://www.w3.org/2000/svg",Hr={"":1,px:1,mm:96/25.4,cm:96/2.54,q:96/101.6,in:96,pt:96/72,pc:16,em:16,rem:16,ex:8},Zl=/[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g,Fi=/^\s*([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)\s*([a-zA-Z%]*)\s*$/,Jl=new Set(["defs","clippath","symbol","marker","pattern","mask","metadata","title","desc","style","script","lineargradient","radialgradient","filter","foreignobject","image","view","cursor","font","font-face"]),Ql=new Set(["fill","fill-opacity","stroke","stroke-width","stroke-opacity","stroke-dasharray","stroke-dashoffset","opacity","display","visibility","font-size","text-anchor","marker","marker-start","marker-mid","marker-end","color"]),ec=25e4,tc=15e4,ic=8,rc=2e3,ac=64,nn={dimension:"measurement",dim:"measurement",cotation:"measurement",cote:"measurement",cotes:"measurement",mesure:"measurement",measure:"measurement",measurement:"measurement",guide:"measurement",guideline:"measurement",axis:"measurement",axe:"measurement",fleche:"measurement",arrow:"measurement",tick:"measurement",anno:"measurement",annotation:"measurement",grid:"measurement",grille:"measurement",trame:"measurement",leader:"measurement",centerline:"measurement",centreline:"measurement",dashed:"measurement",dash:"measurement",pointille:"measurement",pointilles:"measurement",dot:"measurement",dotted:"measurement",tirete:"measurement",tirets:"measurement",coffrage:"measurement",cot:"measurement",dimline:"measurement",door:"door",doorway:"door",porte:"door",portillon:"door",portail:"door",gate:"door",swing:"door",battant:"door",window:"window",fenetre:"window",vitrage:"window",chassis:"window",baie:"window",glazing:"window",glaz:"window",velux:"window",skylight:"window",lucarne:"window",mobilier:"ignore",meuble:"ignore",furniture:"ignore",furn:"ignore",equipement:"ignore",equipment:"ignore",fixture:"ignore",fixt:"ignore",sanitaire:"ignore",sanitary:"ignore",plumbing:"ignore",appareil:"ignore",appliance:"ignore",electromenager:"ignore",decor:"ignore",decoration:"ignore",plante:"ignore",vegetation:"ignore",hatch:"ignore",hachure:"ignore",escalier:"ignore",stair:"ignore",staircase:"ignore",cartouche:"ignore",titleblock:"ignore",legend:"ignore",legende:"ignore",wall:"wall",mur:"wall",cloison:"wall",facade:"wall",envelope:"wall",enveloppe:"wall",structure:"wall",partition:"wall",maconnerie:"wall",masonry:"wall"},on=new Set(["room","piece","espace","space","zone","area","local","chambre","bedroom","salon","sejour","living","lounge","cuisine","kitchen","sdb","bathroom","cabinet","bureau","entree","degt","degagement"]),sn=new RegExp("\\b("+["salon","sejour","living","lounge","salle a manger","dining","sam","chambre","bedroom","ch\\d*","suite","parentale","cuisine","kitchen","kitchenette","sdb","sde","sd","bain","bains","douche","bath","bathroom","shower","salle d ?eau","wc","toilettes?","toilets?","restroom","lavatory","bureau","office","study","cabinet","consultation","entree","entry","entrance","hall","hallway","couloir","corridor","degagement","degt","degat","palier","landing","foyer","garage","atelier","workshop","cellier","cell","pantry","buanderie","buand","lingerie","laundry","utility","dressing","closet","placard","plac","pl","debarras","storage","cave","cellar","grenier","mezzanine","reserve","chaufferie","balcon","terrasse","loggia","veranda","patio","piece"].join("|")+")\\b"),L={mergeAngleDeg:1,mergeOffset:.02,mergeGap:.05,mergeThickness:.03,pairAngleDeg:2,pairMin:.04,pairMax:.5,pairMinOverlap:.15,pairMinPiece:.1,leftoverMin:.3,enclosed:.03,snap:.03,heal:.05,minWall:.2,minSegment:.02,smallObject:.45,frameCoverage:.9,frameMaxStroke:.05,frameTouch:.05,strokeThicknessMin:.05,strokeThicknessMax:.5,doorRadiusMin:.5,doorRadiusMax:1.4,doorHinge:.3,openingDedupe:.35,openingSnap:.5,openingSpanMin:.4,openingSpanMax:3,bridgeParallelDeg:3,dividerMin:1,dividerMargin:.3,dividerCell:3,dividerReach:1,vertexMerge:.005,unlabeledRoomMin:1.5,scaleRetry:.02},Lt={totalWidthMeters:12,defaultThickness:.2,defaultHeight:2.5,minRoomAreaM2:.5,maxRoomAreaM2:2e3};function Qt(n){return n.normalize("NFKD").replace(/[̀-ͯ]/g,"").toLowerCase()}function nc(n){return Qt(n.replace(/([a-z])([A-Z])/g,"$1 $2")).split(/[^a-z]+/).filter(Boolean)}function oc(n){return nn[n]??(/[sx]$/.test(n)?nn[n.slice(0,-1)]:void 0)}function sc(n){return on.has(n)||/[sx]$/.test(n)&&on.has(n.slice(0,-1))}function lc(n){const e=[n.getAttribute("id"),n.getAttribute("class"),n.getAttribute("inkscape:label"),n.getAttribute("data-name")].filter(d=>!!d).join(" ");if(!e)return{role:null,roomHint:!1};let t=!1,i=!1,r=!1,a=!1,s=!1,l=!1;for(const d of nc(e)){const p=oc(d);p==="measurement"?t=!0:p==="door"?i=!0:p==="window"?r=!0:p==="ignore"?a=!0:p==="wall"&&(s=!0),sc(d)&&(l=!0)}return{role:t?"measurement":r?"window":i?"door":a?"ignore":s?"wall":null,roomHint:l}}function Zt(n){return(n.localName||n.tagName||"").toLowerCase()}function qr(n){if(!n)return[];const e=[];for(const t of n.matchAll(Zl)){const i=Number(t[0]);Number.isFinite(i)&&e.push(i)}return e}function fe(n,e,t){if(n==null)return t;const i=Fi.exec(n);if(!i){const l=/^\s*(\S+)/.exec(n);return l&&l[1]!==n.trim()?fe(l[1],e,t):t}const r=Number(i[1]);if(!Number.isFinite(r))return t;const a=i[2].toLowerCase();if(a==="%")return r/100*e;const s=Hr[a];return s===void 0?t:r*s}function ln(n){if(!n)return null;const e=Fi.exec(n);if(!e||e[2]==="%")return null;const t=Hr[e[2].toLowerCase()],i=Number(e[1])*(t??NaN);return Number.isFinite(i)&&i>0?i:null}function ko(n){const e=qr(n);return e.length<4||!(e[2]>0)||!(e[3]>0)?null:{x:e[0],y:e[1],width:e[2],height:e[3]}}function zr(n){if(n===void 0)return 1;const e=Fi.exec(n);if(!e)return 1;const t=Number(e[1])/(e[2]==="%"?100:1);return Number.isFinite(t)?Math.min(1,Math.max(0,t)):1}const cc={black:[0,0,0],white:[255,255,255],gray:[128,128,128],grey:[128,128,128],silver:[192,192,192],darkgray:[169,169,169],darkgrey:[169,169,169],dimgray:[105,105,105],dimgrey:[105,105,105],lightgray:[211,211,211],lightgrey:[211,211,211],gainsboro:[220,220,220],whitesmoke:[245,245,245],red:[255,0,0],green:[0,128,0],blue:[0,0,255],navy:[0,0,128],maroon:[128,0,0]};function $o(n){const e=n.trim().toLowerCase(),t=/^#([0-9a-f]{3,8})$/.exec(e);if(t){const a=t[1];if(a.length===3||a.length===4){const s=a.split("").map(l=>parseInt(l+l,16));return[s[0],s[1],s[2],a.length===4?s[3]/255:1]}if(a.length===6||a.length===8){const s=[0,2,4,6].map(l=>parseInt(a.slice(l,l+2),16));return[s[0],s[1],s[2],a.length===8?s[3]/255:1]}return null}const i=/^rgba?\(([^)]*)\)$/.exec(e);if(i){const a=i[1].split(/[\s,/]+/).filter(Boolean);if(a.length<3)return null;const s=a.slice(0,3).map(c=>c.endsWith("%")?parseFloat(c)*255/100:parseFloat(c)),l=a[3]===void 0?1:a[3].endsWith("%")?parseFloat(a[3])/100:parseFloat(a[3]);return s.every(Number.isFinite)&&Number.isFinite(l)?[s[0],s[1],s[2],l]:null}const r=cc[e];return r?[r[0],r[1],r[2],1]:null}function So(n){const e=n.trim().toLowerCase();return e==="none"||e==="transparent"}function dc(n){return/^\s*none\s*$/i.test(n)?!1:qr(n).some(e=>e>0)}function Co(n){const e={};for(const t of n.split(";")){const i=t.indexOf(":");if(i<=0)continue;const r=t.slice(0,i).trim().toLowerCase(),a=t.slice(i+1).replace(/!important/i,"").trim();r&&a&&(e[r]=a)}return e}class ye{constructor(e=1,t=0,i=0,r=1,a=0,s=0){this.a=e,this.b=t,this.c=i,this.d=r,this.e=a,this.f=s}static identity(){return new ye}multiply(e){return new ye(this.a*e.a+this.c*e.b,this.b*e.a+this.d*e.b,this.a*e.c+this.c*e.d,this.b*e.c+this.d*e.d,this.a*e.e+this.c*e.f+this.e,this.b*e.e+this.d*e.f+this.f)}translate(e,t){return e===0&&t===0?this:this.multiply(new ye(1,0,0,1,e,t))}scale(e,t=e){return this.multiply(new ye(e,0,0,t,0,0))}rotate(e){const t=e*Math.PI/180,i=Math.cos(t),r=Math.sin(t);return this.multiply(new ye(i,r,-r,i,0,0))}skewX(e){return this.multiply(new ye(1,0,Math.tan(e*Math.PI/180),1,0,0))}skewY(e){return this.multiply(new ye(1,Math.tan(e*Math.PI/180),0,1,0,0))}apply(e,t){return{x:this.a*e+this.c*t+this.e,y:this.b*e+this.d*t+this.f}}meanScale(){return Math.sqrt(Math.abs(this.a*this.d-this.b*this.c))}static parse(e){let t=ye.identity();if(!e||/^\s*none\s*$/i.test(e))return t;const i=/([a-zA-Z]+)\s*\(([^)]*)\)/g;for(const r of e.matchAll(i)){const a=r[1].toLowerCase(),s=[];for(const p of r[2].matchAll(/([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)([a-zA-Z%]*)/g)){const h=Number(p[1]);Number.isFinite(h)&&s.push({v:h,unit:p[2].toLowerCase()})}const l=(p,h=0)=>s[p]?s[p].v*(Hr[s[p].unit]??1):h,c=p=>{const h=s[p];return h?h.unit==="rad"?h.v*180/Math.PI:h.unit==="grad"?h.v*.9:h.unit==="turn"?h.v*360:h.v:0},d=(p,h)=>s[p]?s[p].v:h;switch(a){case"matrix":s.length>=6&&(t=t.multiply(new ye(s[0].v,s[1].v,s[2].v,s[3].v,l(4),l(5))));break;case"translate":t=t.translate(l(0),l(1));break;case"translatex":t=t.translate(l(0),0);break;case"translatey":t=t.translate(0,l(0));break;case"scale":t=t.scale(d(0,1),d(1,d(0,1)));break;case"scalex":t=t.scale(d(0,1),1);break;case"scaley":t=t.scale(1,d(0,1));break;case"rotate":t=s.length>=3?t.translate(l(1),l(2)).rotate(c(0)).translate(-l(1),-l(2)):t.rotate(c(0));break;case"skewx":t=t.skewX(c(0));break;case"skewy":t=t.skewY(c(0));break;case"skew":t=t.skewX(c(0)).skewY(c(1));break}}return t}}function uc(n,e,t,i){let r=e/n.width,a=t/n.height,s=0,l=0;const c=(i||"xMidYMid meet").trim();if(!/^none\b/i.test(c)){const p=/\bslice\b/i.test(c)?Math.max(r,a):Math.min(r,a);r=a=p;const h=/x(Min|Mid|Max)Y(Min|Mid|Max)/.exec(c),m=h?h[1]:"Mid",g=h?h[2]:"Mid",v=e-n.width*p,w=t-n.height*p;s=m==="Min"?0:m==="Mid"?v/2:v,l=g==="Min"?0:g==="Mid"?w/2:w}return new ye(r,0,0,a,s-n.x*r,l-n.y*a)}class pc{constructor(){this.complete=!0,this.size=0,this.order=0,this.universal=[],this.byTag=new Map,this.byClass=new Map,this.byTagClass=new Map,this.byId=new Map}add(e){const t=e.replace(/\/\*[\s\S]*?\*\//g,"");let i=0;for(;i<t.length;){const r=t.indexOf("{",i);if(r<0)break;const a=t.slice(i,r).trim();let s=1,l=r+1;for(;l<t.length&&s>0;)t[l]==="{"?s++:t[l]==="}"&&s--,l++;const c=t.slice(r+1,s===0?l-1:l);if(i=l,a.startsWith("@")){/^@(font-face|charset|namespace|page)\b/i.test(a)||(this.complete=!1);continue}const d=Co(c);for(const p of a.split(","))this.addSelector(p.trim(),d)}/@import\b/i.test(t)&&(this.complete=!1)}addSelector(e,t){const i=(a,s,l)=>{const c=a.get(s)??[];c.push({spec:l,order:this.order++,decls:t}),a.set(s,c),this.size++};let r;e==="*"?(this.universal.push({spec:0,order:this.order++,decls:t}),this.size++):(r=/^([a-zA-Z][\w-]*)$/.exec(e))?i(this.byTag,r[1].toLowerCase(),1):(r=/^\.([\w-]+)$/.exec(e))?i(this.byClass,r[1],10):(r=/^([a-zA-Z][\w-]*)\.([\w-]+)$/.exec(e))?i(this.byTagClass,`${r[1].toLowerCase()}.${r[2]}`,11):(r=/^#([\w-]+)$/.exec(e))?i(this.byId,r[1],100):e&&(this.complete=!1)}match(e,t){const i=[...this.universal];i.push(...this.byTag.get(t)??[]);const r=e.getAttribute("class");if(r)for(const s of r.split(/\s+/))s&&i.push(...this.byClass.get(s)??[],...this.byTagClass.get(`${t}.${s}`)??[]);const a=e.getAttribute("id");return a&&i.push(...this.byId.get(a)??[]),i.length>1&&i.sort((s,l)=>s.spec-l.spec||s.order-l.order),i}}const hc="MmZzLlHhVvCcSsQqTtAa",Ct=class Ct{constructor(e){this.d=e,this.pos=0}skip(){const e=this.d;for(;this.pos<e.length;){const t=e.charCodeAt(this.pos);if(t===32||t===9||t===10||t===13||t===12||t===44)this.pos++;else break}}atEnd(){return this.skip(),this.pos>=this.d.length}command(){this.skip();const e=this.d[this.pos];return e!==void 0&&hc.includes(e)?(this.pos++,e):null}num(){this.skip(),Ct.NUM.lastIndex=this.pos;const e=Ct.NUM.exec(this.d);if(!e)return null;this.pos=Ct.NUM.lastIndex;const t=Number(e[0]);return Number.isFinite(t)?t:null}flag(){this.skip();const e=this.d[this.pos];return e==="0"||e==="1"?(this.pos++,e==="1"?1:0):null}};Ct.NUM=/[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/y;let Ar=Ct;const mc={fill:"black",fillExplicit:!1,fillOpacity:1,stroke:"none",strokeExplicit:!1,strokeWidth:1,strokeOpacity:1,dashed:!1,markers:!1,hidden:!1,fontSize:16,textAnchor:"start",color:"black"};function gc(n,e,t,i){const r={...n},a=f=>{const S=e[f];return S===void 0||/^\s*inherit\s*$/i.test(S)?void 0:S},s=a("fill");s!==void 0&&(r.fill=s,r.fillExplicit=!0);const l=a("fill-opacity");l!==void 0&&(r.fillOpacity=zr(l));const c=a("stroke");c!==void 0&&(r.stroke=c,r.strokeExplicit=!0);const d=a("stroke-width");d!==void 0&&(r.strokeWidth=Math.max(0,fe(d,Math.hypot(t,i)/Math.SQRT2,r.strokeWidth)));const p=a("stroke-opacity");p!==void 0&&(r.strokeOpacity=zr(p));const h=a("stroke-dasharray");h!==void 0&&(r.dashed=dc(h));const m=["marker","marker-start","marker-mid","marker-end"].map(a).filter(f=>f!==void 0);m.length>0&&(r.markers=m.some(f=>!/^\s*none\s*$/i.test(f)));const g=a("visibility");g!==void 0&&(r.hidden=/^\s*(hidden|collapse)\s*$/i.test(g));const v=a("font-size");if(v!==void 0){const f=Fi.exec(v);f&&f[2].toLowerCase()==="em"?r.fontSize=n.fontSize*Number(f[1]):r.fontSize=fe(v,n.fontSize,n.fontSize)}const w=a("text-anchor");w!==void 0&&(r.textAnchor=w.trim().toLowerCase());const k=a("color");return k!==void 0&&(r.color=k),r}function fc(n,e){const t=n.fill.trim().toLowerCase();if(So(t))return"none";const i=n.fillOpacity*e;if(i<=.05)return"none";if(t.startsWith("url("))return"light";const r=$o(t==="currentcolor"?n.color:t);if(!r)return"light";const s=1-(1-(.299*r[0]+.587*r[1]+.114*r[2])/255)*i*r[3];return r[3]*i<=.05?"none":s<.55?"dark":"light"}function bc(n,e,t){if(!n.strokeExplicit)return t?0:e.m.meanScale();if(So(n.stroke)||n.strokeOpacity*e.opacity<=.05||n.strokeWidth<=0)return 0;const i=$o(n.stroke);return i&&i[3]<=.05?0:n.strokeWidth*e.m.meanScale()}function vc(n){const e=[];let t="";const i=()=>{const a=t.replace(/\s+/g," ").trim();a&&e.push(a),t=""},r=a=>{for(const s of Array.from(a.childNodes))if(s.nodeType===3||s.nodeType===4)t+=s.nodeValue??"";else if(s.nodeType===1){const l=s,c=Zt(l);if(c!=="tspan"&&c!=="textpath"&&c!=="a")continue;const d=l.getAttribute("style")??"";if(l.getAttribute("display")==="none"||/display\s*:\s*none/i.test(d))continue;const p=c==="tspan"&&(l.hasAttribute("x")||l.hasAttribute("y")||l.hasAttribute("dy")||l.getAttribute("sodipodi:role")==="line");p&&i(),r(l),p&&i()}};return r(n),i(),e}function xc(n){return Qt(n).replace(/\b\d+(?:[.,]\d+)?\s*[xX*×]\s*\d+(?:[.,]\d+)?(?:\s*[xX*×]\s*\d+(?:[.,]\d+)?)?(?:\s*(?:m|cm|mm))?\b/g," ").replace(/\b(?:m2|m|cm|mm|dm|ml|s|sh|shab|shon|su|surf|surface|hsp|hsf|ht|h|hp|ep|epaisseur|niv|nf|ngf|alt|env|approx|ca|x|par|ft|ft2|sq|sqft|sf|in|area)\b/g," ").replace(/\b(?:mur|coffrage|hors|tout|nu|brut|fini|clair|passage|axe|cote|cotes|reelles|reel|tot|total|larg|largeur|long|longueur|haut|hauteur)\b/g," ").replace(/[^a-z]+/g,"").length===0}function yc(n){const t=n.map(i=>i.replace(/[\s(\-–—:,]*\d+(?:[.,]\d+)*\s*(?:m(?:²|2)|ft(?:²|2)|sq\.?\s*ft\.?|sf)(?![a-z])\s*\)?/gi," ").replace(/\b\d+(?:[.,]\d+)?\s*[xX*×]\s*\d+(?:[.,]\d+)?(?:\s*[xX*×]\s*\d+(?:[.,]\d+)?)?(?:\s*(?:m|cm|mm))?\b/g," ").replace(/\b\d+(?:[.,]\d+)?\s*(?:m|cm|mm)\b/gi," ").replace(/\([^)]*(?:cote|coffrage|mur|hsp|haut|larg|long|dim)[^)]*\)/gi," ").replace(/\b(?:largeur|longueur|hauteur|hsp|cotes?|surface|surf)\s*:\s*/gi," ").replace(/\s+/g," ").replace(/[\s\-–—:,;(]+$/,"").trim()).filter(i=>i&&!xc(i)).join(" ").trim();return t.length>0&&t.length<=60?t:""}class wc{constructor(e){this.root=e,this.segments=[],this.shapes=[],this.arcs=[],this.labels=[],this.layers=[],this.rootCount=0,this.truncated=!1,this.elementCount=0,this.css=new pc,this.ids=new Map;let t=!1;for(const i of Array.from(e.getElementsByTagName("*"))){const r=i.getAttribute("id");r&&!this.ids.has(r)&&this.ids.set(r,i);const a=Zt(i);a==="style"?this.css.add(i.textContent??""):a==="g"&&i.getAttribute("inkscape:groupmode")==="layer"&&(t=!0)}this.hasInkscapeLayers=t}run(e,t){const i={m:ye.identity(),style:mc,opacity:1,role:null,roomHint:!1,layer:-1,vw:e,vh:t,useDepth:0};this.visit(this.root,i,{isRoot:!0})}contentBounds(){let e=1/0,t=1/0,i=-1/0,r=-1/0;const a=(s,l)=>{s<e&&(e=s),s>i&&(i=s),l<t&&(t=l),l>r&&(r=l)};for(const s of this.segments)a(s.ax,s.ay),a(s.bx,s.by);for(const s of this.shapes)a(s.minX,s.minY),a(s.maxX,s.maxY);for(const s of this.arcs)a(s.ax,s.ay),a(s.bx,s.by);for(const s of this.labels)a(s.x,s.y);return!Number.isFinite(e)||i-e<=0||r-t<=0?null:{x:e,y:t,width:i-e,height:r-t}}declarations(e,t){const i={},r=e.attributes;for(let s=0;s<r.length;s++){const l=r[s],c=l.name.toLowerCase();Ql.has(c)&&(i[c]=l.value.trim())}if(this.css.size>0)for(const s of this.css.match(e,t))Object.assign(i,s.decls);const a=e.getAttribute("style");return a&&Object.assign(i,Co(a)),i}isLayer(e){return this.hasInkscapeLayers?e.getAttribute("inkscape:groupmode")==="layer":e.parentElement===this.root}addLayer(e,t){const i=e.getAttribute("inkscape:label")||e.getAttribute("data-name")||e.getAttribute("id")||o("import.parser.group_generic",{n:this.layers.length+1}),r=t>=0?`${this.layers[t].name} › ${i}`:i;return this.layers.push({name:r,count:0}),this.layers.length-1}countPrimitive(e){e>=0?this.layers[e].count++:this.rootCount++}visit(e,t,i={}){if(this.truncated)return;if(++this.elementCount>ec){this.truncated=!0;return}const r=e.namespaceURI;if(r&&r!==Dr)return;const a=Zt(e);if(Jl.has(a)&&!(i.useTarget&&a==="symbol"))return;const s=this.declarations(e,a);if(s.display!==void 0&&/^\s*none\s*$/i.test(s.display))return;const l=t.opacity*zr(s.opacity);if(l<=.01)return;const c=lc(e);let d=t.m;if(!i.isRoot){const m=s.transform??e.getAttribute("transform");m&&(d=d.multiply(ye.parse(m)))}const p=a==="g"&&t.useDepth===0&&this.isLayer(e)?this.addLayer(e,t.layer):t.layer,h={m:d,style:gc(t.style,s,t.vw,t.vh),opacity:l,role:c.role??t.role,roomHint:t.roomHint||c.roomHint,layer:p,vw:t.vw,vh:t.vh,useDepth:t.useDepth};switch(a){case"svg":i.isRoot||this.enterViewport(e,h,i.useSize,!1),this.visitChildren(e,h);return;case"symbol":this.enterViewport(e,h,i.useSize,!0),this.visitChildren(e,h);return;case"g":case"a":this.visitChildren(e,h);return;case"switch":{const m=Array.from(e.children).find(g=>!g.namespaceURI||g.namespaceURI===Dr);m&&this.visit(m,h);return}case"use":this.visitUse(e,h);return;case"line":case"polyline":case"polygon":case"rect":case"path":this.extractGeometry(e,a,h);return;case"text":this.extractText(e,h);return;default:return}}visitChildren(e,t){const i=e.children;for(let r=0;r<i.length&&!this.truncated;r++)this.visit(i[r],t)}enterViewport(e,t,i,r){const a=r?0:fe(e.getAttribute("x"),t.vw,0),s=r?0:fe(e.getAttribute("y"),t.vh,0),l=i?.w??fe(e.getAttribute("width"),t.vw,t.vw),c=i?.h??fe(e.getAttribute("height"),t.vh,t.vh),d=ko(e.getAttribute("viewBox"));t.m=t.m.translate(a,s),d&&l>0&&c>0?(t.m=t.m.multiply(uc(d,l,c,e.getAttribute("preserveAspectRatio"))),t.vw=d.width,t.vh=d.height):l>0&&c>0&&(t.vw=l,t.vh=c)}visitUse(e,t){if(t.useDepth>=ic)return;const i=(e.getAttribute("href")??e.getAttribute("xlink:href")??"").trim();if(!i.startsWith("#"))return;const r=this.ids.get(i.slice(1));if(!r||r===e||r.contains(e))return;const a=fe(e.getAttribute("x"),t.vw,0),s=fe(e.getAttribute("y"),t.vh,0),l=e.getAttribute("width"),c=e.getAttribute("height"),d={w:l!==null?fe(l,t.vw,t.vw):void 0,h:c!==null?fe(c,t.vh,t.vh):void 0};this.visit(r,{...t,m:t.m.translate(a,s),useDepth:t.useDepth+1},{useTarget:!0,useSize:d})}segmentRole(e){return e.role&&e.role!=="wall"?e.role:e.style.dashed||e.style.markers?"measurement":"wall"}extractGeometry(e,t,i){if(i.style.hidden)return;const r=bc(i.style,i,this.css.complete),a=fc(i.style,i.opacity),s=(l,c)=>fe(e.getAttribute(l),c,0);switch(t){case"line":{const l=[{x:s("x1",i.vw),y:s("y1",i.vh),line:!1},{x:s("x2",i.vw),y:s("y2",i.vh),line:!0}];this.emit(l,!1,i,r,"none");return}case"polyline":case"polygon":{const l=qr(e.getAttribute("points")),c=[];for(let d=0;d+1<l.length;d+=2)c.push({x:l[d],y:l[d+1],line:d>0});this.emit(c,t==="polygon",i,r,a);return}case"rect":{const l=s("x",i.vw),c=s("y",i.vh),d=s("width",i.vw),p=s("height",i.vh);if(!(d>0&&p>0))return;this.emit([{x:l,y:c,line:!1},{x:l+d,y:c,line:!0},{x:l+d,y:c+p,line:!0},{x:l,y:c+p,line:!0}],!0,i,r,a);return}case"path":this.extractPath(e.getAttribute("d")??"",i,r,a);return;default:return}}emit(e,t,i,r,a){if(e.length<2)return;const s=[];for(const w of e){const k=i.m.apply(w.x,w.y),f=s[s.length-1];f&&Math.abs(f.x-k.x)<1e-9&&Math.abs(f.y-k.y)<1e-9||s.push({x:k.x,y:k.y,line:w.line})}const l=s[0],c=s[s.length-1];let d=t,p=!0;s.length>2&&Math.abs(l.x-c.x)<1e-9&&Math.abs(l.y-c.y)<1e-9&&(d=!0,p=c.line,s.pop());const h=d?a:"none",m=r>0||h==="dark";if(!m&&!(d&&h!=="none"))return;const g=this.segmentRole(i);let v=-1;if(d&&s.length>=3&&g!=="ignore"){let w=1/0,k=1/0,f=-1/0,S=-1/0;for(const b of s)b.x<w&&(w=b.x),b.x>f&&(f=b.x),b.y<k&&(k=b.y),b.y>S&&(S=b.y);v=this.shapes.push({points:s.map(b=>({x:b.x,y:b.y})),role:g,fill:h,fillExplicit:i.style.fillExplicit,roomHint:i.roomHint,stroke:r,layer:i.layer,minX:w,minY:k,maxX:f,maxY:S})-1,this.countPrimitive(i.layer)}if(!(!m||g==="ignore")){for(let w=1;w<s.length;w++)s[w].line&&this.addSegment(s[w-1],s[w],g,r,h,v,i.layer);d&&p&&s.length>=2&&this.addSegment(s[s.length-1],s[0],g,r,h,v,i.layer)}}addSegment(e,t,i,r,a,s,l){if(this.segments.length>=tc){this.truncated=!0;return}this.segments.push({ax:e.x,ay:e.y,bx:t.x,by:t.y,role:i,stroke:r,fill:a,shape:s,layer:l}),this.countPrimitive(l)}extractPath(e,t,i,r){const a=new Ar(e);let s=0,l=0,c=0,d=0,p=0,h=0,m="",g="",v=[];const w=S=>{v.length>=2&&this.emit(v,S,t,i,r),v=[]},k=()=>{v.length===0&&v.push({x:s,y:l,line:!1})},f=(S,b,z)=>{k(),v.push({x:S,y:b,line:z}),s=S,l=b};for(;!a.atEnd();){const S=a.command();if(S)g=S;else if(g===""||g==="Z"||g==="z")break;const b=g===g.toLowerCase(),z=g.toUpperCase(),P=b?s:0,O=b?l:0;if(z==="Z"){v.length>0&&((Math.abs(s-c)>1e-12||Math.abs(l-d)>1e-12)&&v.push({x:c,y:d,line:!0}),w(!0)),s=c,l=d,m="Z";continue}if(z==="M"){const I=a.num(),E=a.num();if(I===null||E===null)break;w(!1),s=P+I,l=O+E,c=s,d=l,v=[{x:s,y:l,line:!1}],g=b?"l":"L",m="M";continue}let M=!0;switch(z){case"L":{const I=a.num(),E=a.num();if(I===null||E===null){M=!1;break}f(P+I,O+E,!0);break}case"H":{const I=a.num();if(I===null){M=!1;break}f(P+I,l,!0);break}case"V":{const I=a.num();if(I===null){M=!1;break}f(s,O+I,!0);break}case"C":case"S":{let I,E;if(z==="C")I=a.num(),E=a.num(),I!==null&&E!==null&&(I+=P,E+=O);else{const C=m==="C"||m==="S";I=C?2*s-p:s,E=C?2*l-h:l}const y=a.num(),A=a.num(),F=a.num(),H=a.num();if(I===null||E===null||y===null||A===null||F===null||H===null){M=!1;break}const x={x:s,y:l};this.addCubic(x,{x:I,y:E},{x:P+y,y:O+A},{x:P+F,y:O+H},t),p=P+y,h=O+A,f(P+F,O+H,!1);break}case"Q":case"T":{let I,E;if(z==="Q")I=a.num(),E=a.num(),I!==null&&E!==null&&(I+=P,E+=O);else{const F=m==="Q"||m==="T";I=F?2*s-p:s,E=F?2*l-h:l}const y=a.num(),A=a.num();if(I===null||E===null||y===null||A===null){M=!1;break}p=I,h=E,f(P+y,O+A,!1);break}case"A":{const I=a.num(),E=a.num(),y=a.num(),A=a.flag(),F=a.flag(),H=a.num(),x=a.num();if(I===null||E===null||y===null||A===null||F===null||H===null||x===null){M=!1;break}const C=P+H,T=O+x;I===0||E===0?f(C,T,!0):(this.addArc(s,l,Math.abs(I),Math.abs(E),y,A===1,F===1,C,T,t),f(C,T,!1));break}default:M=!1}if(!M)break;m=z}w(!1)}addArc(e,t,i,r,a,s,l,c,d,p){if(s||Math.abs(e-c)<1e-12&&Math.abs(t-d)<1e-12)return;const h=a*Math.PI/180,m=Math.cos(h),g=Math.sin(h),v=(e-c)/2,w=(t-d)/2,k=m*v+g*w,f=-g*v+m*w,S=k*k/(i*i)+f*f/(r*r);if(S>1){const H=Math.sqrt(S);i*=H,r*=H}const b=i*i*r*r-i*i*f*f-r*r*k*k,z=i*i*f*f+r*r*k*k,P=(s!==l?1:-1)*Math.sqrt(Math.max(0,b/z)),O=P*i*f/r,M=-P*r*k/i,I=m*O-g*M+(e+c)/2,E=g*O+m*M+(t+d)/2,y=p.m.apply(I,E),A=p.m.apply(e,t),F=p.m.apply(c,d);this.recordArc(y,A,F,p,null)}addCubic(e,t,i,r,a){const s=a.m.apply(e.x,e.y),l=a.m.apply(t.x,t.y),c=a.m.apply(i.x,i.y),d=a.m.apply(r.x,r.y),p=l.x-s.x,h=l.y-s.y,m=d.x-c.x,g=d.y-c.y,v=Math.hypot(p,h),w=Math.hypot(m,g);if(v<1e-9||w<1e-9)return;const k=-h,f=p,S=-g,b=m,z=k*b-f*S;if(Math.abs(z)<1e-12*v*w)return;const P=d.x-s.x,O=d.y-s.y,M=(P*b-O*S)/z,I={x:s.x+M*k,y:s.y+M*f};this.recordArc(I,s,d,a,{l0:v,l3:w})}recordArc(e,t,i,r,a){const s=r.role??"wall";if(s==="measurement"||s==="ignore"||s==="window"||r.style.hidden)return;const l=Math.hypot(t.x-e.x,t.y-e.y),c=Math.hypot(i.x-e.x,i.y-e.y);if(!(l>0&&c>0))return;const d=l/c;if(d<.85||d>1/.85)return;const p=((t.x-e.x)*(i.x-e.x)+(t.y-e.y)*(i.y-e.y))/(l*c),h=Math.acos(Math.max(-1,Math.min(1,p)))*180/Math.PI;h<75||h>105||a&&(a.l0/l<.4||a.l0/l>.7||a.l3/c<.4||a.l3/c>.7)||(this.arcs.push({cx:e.x,cy:e.y,ax:t.x,ay:t.y,bx:i.x,by:i.y,r1:l,r2:c,role:s,layer:r.layer}),this.countPrimitive(r.layer))}extractText(e,t){if(t.style.hidden||t.role==="ignore")return;const i=vc(e),r=yc(i);if(!r)return;let a=e.getAttribute("x"),s=e.getAttribute("y");if(a===null||s===null){const w=Array.from(e.getElementsByTagName("*")).find(k=>Zt(k)==="tspan"&&(k.hasAttribute("x")||k.hasAttribute("y")));a=a??w?.getAttribute("x")??null,s=s??w?.getAttribute("y")??null}const l=fe(a,t.vw,0),c=fe(s,t.vh,0),d=t.style.fontSize>0?t.style.fontSize:16,h=i.reduce((w,k)=>Math.max(w,k.length),0)*d*.55,m=t.style.textAnchor==="middle"?0:t.style.textAnchor==="end"?-h/2:h/2,g=-d*.35+(Math.max(1,i.length)-1)*d*.6,v=t.m.apply(l+m,c+g);this.labels.push({text:r,x:v.x,y:v.y,layer:t.layer}),this.countPrimitive(t.layer)}}class Re{constructor(e){this.size=e,this.cells=new Map}key(e,t){return e*1000003+t}insertBox(e,t,i,r,a){const s=Math.floor(e/this.size),l=Math.floor(i/this.size),c=Math.floor(t/this.size),d=Math.floor(r/this.size);for(let p=s;p<=l;p++)for(let h=c;h<=d;h++){const m=this.key(p,h),g=this.cells.get(m);g?g.push(a):this.cells.set(m,[a])}}query(e,t,i,r,a){const s=Math.floor(e/this.size),l=Math.floor(i/this.size),c=Math.floor(t/this.size),d=Math.floor(r/this.size);for(let p=s;p<=l;p++)for(let h=c;h<=d;h++){const m=this.cells.get(this.key(p,h));if(m)for(const g of m)a(g)}}}function Ie(n){return Math.hypot(n.bx-n.ax,n.by-n.ay)}function nt(n,e){return Math.max(n,e/2e3,1e-9)}function Ni(n){let e=1/0,t=1/0,i=-1/0,r=-1/0;for(const a of n)e=Math.min(e,a.ax,a.bx),i=Math.max(i,a.ax,a.bx),t=Math.min(t,a.ay,a.by),r=Math.max(r,a.ay,a.by);return Number.isFinite(e)?Math.max(i-e,r-t):0}function _c(n){let e=Math.atan2(n.by-n.ay,n.bx-n.ax);return e<0&&(e+=Math.PI),e>=Math.PI&&(e-=Math.PI),e}function Wr(n,e){const t=n.map((a,s)=>({index:s,t:_c(a)})).sort((a,s)=>a.t-s.t),i=[];let r=[];for(const a of t){const s=r[r.length-1];s&&(a.t-s.t>e||a.t-r[0].t>3*e)&&(i.push(r),r=[]),r.push(a)}if(r.length&&i.push(r),i.length>1){const a=i[0],s=i[i.length-1];a[0].t+Math.PI-s[s.length-1].t<=e&&(i.pop(),i[0]=[...s.map(l=>({index:l.index,t:l.t-Math.PI})),...a])}return i.map(a=>{const s=a.reduce((m,g)=>m+g.t,0)/a.length,l=Math.cos(s),c=Math.sin(s),d=-c,p=l,h=a.map(({index:m,t:g})=>{const v=n[m],w=v.ax*l+v.ay*c,k=v.bx*l+v.by*c,f=(v.ax+v.bx)/2*d+(v.ay+v.by)/2*p;return{index:m,lo:Math.min(w,k),hi:Math.max(w,k),off:f,angle:g}});return{ux:l,uy:c,items:h}})}function Di(n,e,t,i,r,a,s){const l=-e,c=n;return{ax:t*n+r*l,ay:t*e+r*c,bx:i*n+r*l,by:i*e+r*c,thick:a,measured:s}}function zi(n,e,t){const i=t.filter(s=>s[1]>n&&s[0]<e).sort((s,l)=>s[0]-l[0]),r=[];let a=n;for(const[s,l]of i)if(s>a&&r.push([a,Math.min(s,e)]),a=Math.max(a,l),a>=e)break;return a<e&&r.push([a,e]),r.filter(([s,l])=>l-s>1e-12)}function cn(n,e){const t=[];for(const i of Wr(n,e.angle)){const r=i.items.filter(s=>s.hi-s.lo>1e-12).sort((s,l)=>s.off-l.off);let a=0;for(let s=1;s<=r.length;s++)s<r.length&&r[s].off-r[s-1].off<=e.offset||(kc(r.slice(a,s),n,i,e,t),a=s)}return t}function kc(n,e,t,i,r){const a=[...n].sort((l,c)=>e[l.index].thick-e[c.index].thick);let s=0;for(let l=1;l<=a.length;l++){if(l<a.length&&e[a[l].index].thick-e[a[l-1].index].thick<=i.thickness)continue;const c=a.slice(s,l).sort((k,f)=>k.lo-f.lo);s=l;let d=c[0].lo,p=c[0].hi,h=0,m=0,g=0,v=!1;const w=()=>{p-d>1e-12&&r.push(Di(t.ux,t.uy,d,p,m>0?h/m:c[0].off,g,v))};for(let k=0;k<c.length;k++){const f=c[k],S=e[f.index];k>0&&f.lo>p+i.gap&&(w(),d=f.lo,p=f.hi,h=0,m=0,g=0,v=!1),p=Math.max(p,f.hi);const b=Math.max(f.hi-f.lo,1e-12);h+=f.off*b,m+=b,g=Math.max(g,S.thick),v=v||S.measured}w()}}function $c(n,e){const t=[];for(const i of Wr(n,e.angle)){const r=[...i.items].sort((l,c)=>l.off-c.off),a=new Map,s=[];for(let l=0;l<r.length;l++){const c=r[l];let d=0;for(let p=l+1,h=0;p<r.length&&h<64;p++,h++){const m=r[p],g=m.off-c.off;if(g>e.max)break;if(g<e.min||Math.abs(c.angle-m.angle)>e.angle)continue;const v=Math.max(c.lo,m.lo),w=Math.min(c.hi,m.hi),k=Math.min(c.hi-c.lo,m.hi-m.lo);if(w-v>=Math.max(e.minOverlap,.3*k)&&(s.push({p:c,q:m,d:g,lo:v,hi:w}),++d>=6))break}}s.sort((l,c)=>l.d-c.d||c.hi-c.lo-(l.hi-l.lo));for(const l of s){const c=a.get(l.p.index)??[],d=a.get(l.q.index)??[];for(const[p,h]of zi(l.lo,l.hi,[...c,...d]))h-p<e.minPiece||(t.push(Di(i.ux,i.uy,p,h,(l.p.off+l.q.off)/2,l.d,!0)),c.push([p,h]),d.push([p,h]));a.set(l.p.index,c),a.set(l.q.index,d)}for(const l of r){const c=n[l.index],d=a.get(l.index);if(!d||d.length===0){t.push(c);continue}for(const[p,h]of zi(l.lo,l.hi,d))h-p>=e.leftoverMin&&t.push(Di(i.ux,i.uy,p,h,l.off,c.thick,c.measured))}}return t}function Pr(n,e,t,i){const r=Ie(n);if(r===0)return!1;const a=(n.bx-n.ax)/r,s=(n.by-n.ay)/r,l=(e-n.ax)*a+(t-n.ay)*s,c=-(e-n.ax)*s+(t-n.ay)*a;return l>=-i&&l<=r+i&&Math.abs(c)<=n.thick/2+i}function Sc(n,e){const t=n.filter(a=>a.measured);if(t.length===0)return n;const i=t.reduce((a,s)=>Math.max(a,s.thick),0),r=new Re(nt(i*4+e,Ni(n)));for(const a of t){const s=a.thick/2+e;r.insertBox(Math.min(a.ax,a.bx)-s,Math.min(a.ay,a.by)-s,Math.max(a.ax,a.bx)+s,Math.max(a.ay,a.by)+s,a)}return n.filter(a=>{const s=Ie(a);let l=!1;return r.query(a.ax,a.ay,a.ax,a.ay,c=>{l||c===a||Ie(c)<=s+e||Pr(c,a.ax,a.ay,e)&&Pr(c,a.bx,a.by,e)&&(l=!0)}),!l})}function dn(n,e){const t=new Re(nt(e,Ni(n))),i=(r,a)=>{let s=null,l=e;if(t.query(r-e,a-e,r+e,a+e,d=>{const p=Math.hypot(d.x-r,d.y-a);p<=l&&(l=p,s=d)}),s)return s;const c={x:r,y:a};return t.insertBox(r,a,r,a,c),c};for(const r of n){const a=i(r.ax,r.ay),s=i(r.bx,r.by);r.ax=a.x,r.ay=a.y,r.bx=s.x,r.by=s.y}}function Cc(n,e){if(n.length<2)return;const i=n.reduce((s,l)=>Math.max(s,l.thick),0)+e,r=new Re(nt(i*2,Ni(n)));for(const s of n)r.insertBox(Math.min(s.ax,s.bx)-i,Math.min(s.ay,s.by)-i,Math.max(s.ax,s.bx)+i,Math.max(s.ay,s.by)+i,s);const a=Math.sin(20*Math.PI/180);for(const s of n)for(const l of["a","b"]){const c=Ie(s);if(c===0)continue;const d=l==="a"?s.ax:s.bx,p=l==="a"?s.ay:s.by,h=(l==="a"?s.ax-s.bx:s.bx-s.ax)/c,m=(l==="a"?s.ay-s.by:s.by-s.ay)/c;let g=!1,v=1/0;r.query(d,p,d,p,w=>{if(g||w===s)return;const k=Ie(w);if(k===0)return;if(Math.hypot(w.ax-d,w.ay-p)<=e||Math.hypot(w.bx-d,w.by-p)<=e||Pr({...w,thick:0},d,p,e)){g=!0;return}const f=(w.bx-w.ax)/k,S=(w.by-w.ay)/k,b=h*S-m*f;if(Math.abs(b)<a)return;const z=w.ax-d,P=w.ay-p,O=(z*S-P*f)/b,M=(z*m-P*h)/b,I=(s.thick+w.thick)/2+e;O<-e||O>I||M<-I||M>k+I||Math.abs(O)<Math.abs(v)&&(v=O)}),!(g||!Number.isFinite(v))&&(l==="a"?(s.ax=d+h*v,s.ay=p+m*v):(s.bx=d+h*v,s.by=p+m*v))}}function Mc(n,e,t){const i=[];for(const r of Wr(n,e.angle)){const a=[...r.items].sort((d,p)=>n[p.index].thick-n[d.index].thick||p.hi-p.lo-(d.hi-d.lo)),s=a.reduce((d,p)=>Math.max(d,n[p.index].thick),0),l=Math.max(s,e.offset,1e-9),c=new Map;for(const d of a){const p=n[d.index],h=[],m=Math.floor(d.off/l);for(let w=m-1;w<=m+1;w++)for(const k of c.get(w)??[]){const f=n[k.index];Math.abs(k.off-d.off)<=f.thick/2+e.offset&&f.thick>=p.thick&&h.push([k.lo,k.hi])}const g=h.length?zi(d.lo,d.hi,h):[[d.lo,d.hi]];for(const[w,k]of g)k-w<t||i.push(h.length?Di(r.ux,r.uy,w,k,d.off,p.thick,p.measured):p);const v=c.get(m)??[];v.push(d),c.set(m,v)}}return i}function un(n){let e=1/0,t=1/0,i=-1/0,r=-1/0;for(const a of n){const s=Ie(a);if(s===0)continue;const l=-(a.by-a.ay)/s*(a.thick/2),c=(a.bx-a.ax)/s*(a.thick/2);for(const[d,p]of[[a.ax+l,a.ay+c],[a.ax-l,a.ay-c],[a.bx+l,a.by+c],[a.bx-l,a.by-c]])d<e&&(e=d),d>i&&(i=d),p<t&&(t=p),p>r&&(r=p)}return!Number.isFinite(e)||i-e<=0?null:{x:e,y:t,width:i-e,height:Math.max(0,r-t)}}function Bi(n,e,t,i,r,a){const s=r-t,l=a-i,c=s*s+l*l,d=c===0?0:Math.max(0,Math.min(1,((n-t)*s+(e-i)*l)/c));return Math.hypot(n-(t+d*s),e-(i+d*l))}function Tc(n,e,t,i,r,a,s,l){const c=t-n,d=i-e,p=s-r,h=l-a,m=c*h-d*p;if(Math.abs(m)<=1e-12*Math.hypot(c,d)*Math.hypot(p,h))return null;const g=r-n,v=a-e,w=(g*h-v*p)/m,k=(g*d-v*c)/m;return w<0||w>1||k<0||k>1?null:{x:n+w*c,y:e+w*d}}function Ic(n,e){const t=[];for(const i of n){const r=t[t.length-1];(!r||Math.hypot(i.x-r.x,i.y-r.y)>e)&&t.push(i)}for(;t.length>2&&Math.hypot(t[0].x-t[t.length-1].x,t[0].y-t[t.length-1].y)<=e;)t.pop();return t}function Ec(n){let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i].x*n[t].y-n[t].x*n[i].y;return Math.abs(e)/2}function ee(n){return Math.round(n*100)/100}function Ft(n,e){return typeof n=="number"&&Number.isFinite(n)&&n>0?n:e}function Dc(n){const e=Ft(n.minRoomAreaM2,Lt.minRoomAreaM2);return{totalWidthMeters:Ft(n.totalWidthMeters,Lt.totalWidthMeters),defaultThickness:Ft(n.defaultThickness,Lt.defaultThickness),defaultHeight:Ft(n.defaultHeight,Lt.defaultHeight),minRoomAreaM2:e,maxRoomAreaM2:Math.max(e,Ft(n.maxRoomAreaM2,Lt.maxRoomAreaM2)),excludedLayers:new Set(n.excludedLayers??[])}}function Rr(n){return n<0?"root":`L${n}`}function Mo(n,e){return n.maxX-n.minX>=L.frameCoverage*e.width&&n.maxY-n.minY>=L.frameCoverage*e.height}function zc(n,e,t,i,r){const a=L.frameTouch*i,s=new Re(nt(Math.max(a*20,i),r));n.forEach((h,m)=>{s.insertBox(Math.min(h.ax,h.bx)-a,Math.min(h.ay,h.by)-a,Math.max(h.ax,h.bx)+a,Math.max(h.ay,h.by)+a,m)});const l=(h,m,g)=>Bi(m,g,h.ax,h.ay,h.bx,h.by)<=a,c=(h,m)=>l(m,h.ax,h.ay)||l(m,h.bx,h.by)||l(h,m.ax,m.ay)||l(h,m.bx,m.by),d=new Set,p=[];for(n.forEach((h,m)=>{for(const g of t){const v=e[g].points;for(let w=0,k=v.length-1;w<v.length;k=w++){const f={...h,ax:v[k].x,ay:v[k].y,bx:v[w].x,by:v[w].y};!d.has(m)&&(l(f,h.ax,h.ay)||l(f,h.bx,h.by))&&(d.add(m),p.push(m))}}});p.length>0;){const h=n[p.pop()];s.query(Math.min(h.ax,h.bx)-a,Math.min(h.ay,h.by)-a,Math.max(h.ax,h.bx)+a,Math.max(h.ay,h.by)+a,m=>{!d.has(m)&&c(h,n[m])&&(d.add(m),p.push(m))})}return d.size===0?n:n.filter((h,m)=>!d.has(m))}function Ac(n,e,t,i,r){const a=1/r;if(!Mo(n,i)||n.stroke*r>=L.frameMaxStroke||n.points.length!==4)return!1;const s=n.points,l=.01*Math.max(n.maxX-n.minX,n.maxY-n.minY);for(const g of s){const v=Math.abs(g.x-n.minX)<=l||Math.abs(g.x-n.maxX)<=l,w=Math.abs(g.y-n.minY)<=l||Math.abs(g.y-n.maxY)<=l;if(!v||!w)return!1}const c=L.frameTouch*a;let d=1/0,p=1/0,h=-1/0,m=-1/0;for(const g of t){if(g.shape===e)continue;const v=Math.hypot(g.bx-g.ax,g.by-g.ay);for(let w=0,k=s.length-1;w<s.length;k=w++){const f=s[w].x-s[k].x,S=s[w].y-s[k].y,b=Math.hypot(f,S);if(b===0||v===0)continue;const z=(f*(g.by-g.ay)-S*(g.bx-g.ax))/(b*v);if(Math.abs(z)<.035){const P=Math.abs((g.ax-s[k].x)*S-(g.ay-s[k].y)*f)/b;if(P>=L.pairMin*a&&P<=L.pairMax*a){const O=((g.ax-s[k].x)*f+(g.ay-s[k].y)*S)/b,M=((g.bx-s[k].x)*f+(g.by-s[k].y)*S)/b;if(Math.min(b,Math.max(O,M))-Math.max(0,Math.min(O,M))>=.3*b)return!1}}for(const[P,O]of[[g.ax,g.ay],[g.bx,g.by]])Bi(P,O,s[k].x,s[k].y,s[w].x,s[w].y)<=c&&(d=Math.min(d,P),h=Math.max(h,P),p=Math.min(p,O),m=Math.max(m,O))}}return Number.isFinite(d)?h-d<.5*(n.maxX-n.minX)&&m-p<.5*(n.maxY-n.minY):!0}function pn(n,e,t,i){const r=1/t,a=Math.max(e.width,e.height),s=n.arcs.filter(y=>{const A=(y.r1+y.r2)/2;return A>=L.doorRadiusMin*r&&A<=L.doorRadiusMax*r}),l=.06*r,c=new Re(nt(l*4,a));for(const y of s)c.insertBox(y.cx,y.cy,y.cx,y.cy,y);const d=(y,A,F,H)=>Math.hypot(y-F,A-H)<=l,p=y=>{let A=!1;const F=(H,x,C,T)=>{c.query(H-l,x-l,H+l,x+l,D=>{!A&&d(D.cx,D.cy,H,x)&&(d(D.ax,D.ay,C,T)||d(D.bx,D.by,C,T))&&(A=!0)})};return F(y.ax,y.ay,y.bx,y.by),A||F(y.bx,y.by,y.ax,y.ay),A},h=new Set;n.shapes.forEach((y,A)=>{Math.max(y.maxX-y.minX,y.maxY-y.minY)<L.smallObject*r&&h.add(A)});const m=.4*r,g=new Set,v=new Re(nt(m*2,a)),w=[];for(const y of n.segments){const A=Math.hypot(y.bx-y.ax,y.by-y.ay);A>=L.minSegment*r&&A<=m&&(w.push(y),v.insertBox(Math.min(y.ax,y.bx),Math.min(y.ay,y.by),Math.max(y.ax,y.bx),Math.max(y.ay,y.by),y))}for(const y of w){if(g.has(y))continue;const A=Math.hypot(y.bx-y.ax,y.by-y.ay);if(A===0)continue;const F=(y.bx-y.ax)/A,H=(y.by-y.ay)/A;let x=0;const C=.3*r;v.query(Math.min(y.ax,y.bx)-C,Math.min(y.ay,y.by)-C,Math.max(y.ax,y.bx)+C,Math.max(y.ay,y.by)+C,T=>{if(T===y)return;const D=Math.hypot(T.bx-T.ax,T.by-T.ay);if(D===0)return;const U=(T.bx-T.ax)/D,G=(T.by-T.ay)/D;if(Math.abs(F*U+H*G)>.98&&Math.abs((T.ax-y.ax)*H-(T.ay-y.ay)*F)<.04*r){const K=Math.hypot(T.ax-y.bx,T.ay-y.by),W=Math.hypot(T.bx-y.ax,T.by-y.ay);(K<.25*r||W<.25*r)&&x++}}),x>=2&&g.add(y)}const k=.2*r,f=new Re(nt(k*4,a));for(const y of h){const A=n.shapes[y];f.insertBox(A.minX,A.minY,A.maxX,A.maxY,A)}const S=(y,A)=>{let F=!1;if(f.query(y-k,A-k,y+k,A+k,()=>{F=!0}),F)return!0;let H=0;return v.query(y-k,A-k,y+k,A+k,x=>{(Math.hypot(x.ax-y,x.ay-A)<=k||Math.hypot(x.bx-y,x.by-A)<=k)&&H++}),H>=2},b=y=>S(y.ax,y.ay)&&S(y.bx,y.by),z=n.segments.filter(y=>y.role==="wall"&&!g.has(y)&&!b(y)&&(y.stroke>0||y.fill==="dark")&&!(y.shape>=0&&h.has(y.shape))&&Math.hypot(y.bx-y.ax,y.by-y.ay)>=L.minSegment*r&&!p(y)),P=new Set;n.shapes.forEach((y,A)=>{Ac(y,A,z,e,t)&&P.add(A)});let O=z.filter(y=>!(y.shape>=0&&P.has(y.shape)));P.size>0&&(O=zc(O,n.shapes,P,r,a)),O.length===0&&(O=z);const M=O.map(y=>{const A=y.stroke*t,F=A>=L.strokeThicknessMin&&A<=L.strokeThicknessMax?y.stroke:i.defaultThickness*r;return{ax:y.ax,ay:y.ay,bx:y.bx,by:y.by,thick:F,measured:!1}}),I={angle:L.mergeAngleDeg*Math.PI/180,offset:L.mergeOffset*r,gap:L.mergeGap*r,thickness:L.mergeThickness*r};let E=cn(M,I);return E=$c(E,{angle:L.pairAngleDeg*Math.PI/180,min:L.pairMin*r,max:L.pairMax*r,minOverlap:L.pairMinOverlap*r,minPiece:L.pairMinPiece*r,leftoverMin:L.leftoverMin*r}),E=Sc(E,L.enclosed*r),dn(E,L.snap*r),Cc(E,L.heal*r),dn(E,L.snap*r),E=cn(E,I),E=Mc(E,{...I,angle:L.pairAngleDeg*Math.PI/180},L.minWall*r),E=E.filter(y=>Ie(y)>=L.minWall*r),{walls:E,doorArcs:s}}function To(n){let e=n;for(;e.into;)e=e.into;return e}function Pc(n,e,t,i){const r=1/i,a=[];if(n.length===0)return a;const s=.8*r,l=new Re(nt(r,Ni(n))),c=b=>{l.insertBox(Math.min(b.ax,b.bx)-s,Math.min(b.ay,b.by)-s,Math.max(b.ax,b.bx)+s,Math.max(b.ay,b.by)+s,b)};n.forEach(c);const d=.05*r,p=Math.sin(L.bridgeParallelDeg*Math.PI/180),h=(b,z,P,O)=>{let M=null,I=1/0;const E=new Set;return l.query(b,z,b,z,y=>{if(!y.alive||E.has(y)||(E.add(y),O&&!O(y)))return;const A=Bi(b,z,y.ax,y.ay,y.bx,y.by);A<=P(y)&&A<I&&(I=A,M=y)}),M},m=b=>{const z=Ie(b);return{len:z,ux:(b.bx-b.ax)/z,uy:(b.by-b.ay)/z}},g=(b,z,P)=>{const{len:O,ux:M,uy:I}=m(b),E=-I,y=M,A=b.ax+M*P,F=b.ay+I*P;let H=null,x=0,C=0;const T=new Set;l.query(Math.min(A,b.ax,b.bx),Math.min(F,b.ay,b.by),Math.max(A,b.ax,b.bx),Math.max(F,b.ay,b.by),W=>{if(!W.alive||W===b||T.has(W))return;T.add(W);const ze=Ie(W);if(ze===0)return;const ai=(W.bx-W.ax)/ze,ct=(W.by-W.ay)/ze;if(Math.abs(M*ct-I*ai)>p)return;const Ye=Math.max(W.thick,b.thick)/2+d;if(Math.abs((W.ax-b.ax)*E+(W.ay-b.ay)*y)>Ye||Math.abs((W.bx-b.ax)*E+(W.by-b.ay)*y)>Ye)return;const xt=(W.ax-b.ax)*M+(W.ay-b.ay)*I,V=(W.bx-b.ax)*M+(W.by-b.ay)*I,ne=Math.min(xt,V),Ae=Math.max(xt,V);(z==="end"?ne<=P+d&&ne>=O-d&&Ae>O:Ae>=P-d&&Ae<=d&&ne<0)&&(!H||(z==="end"?ne<x:Ae>C))&&(H=W,x=ne,C=Ae)});const D=b.ax,U=b.ay;let G=Math.min(0,P),q=Math.max(O,P);const K=H;K&&(G=Math.min(G,x),q=Math.max(q,C),K.alive=!1,K.into=b,b.thick=Math.max(b.thick,K.thick),b.measured=b.measured||K.measured),b.ax=D+M*G,b.ay=U+I*G,b.bx=D+M*q,b.by=U+I*q,c(b)},v=(b,z,P)=>{const{len:O}=m(b);P>O+d&&g(b,"end",P),z<-d&&g(b,"start",z)},w=(b,z,P)=>a.some(O=>To(O.host)===b&&Math.hypot(O.cx-z,O.cy-P)<L.openingDedupe*r),k=L.doorHinge*r,f=Math.sin(10*Math.PI/180);for(const b of e){const z=(b.r1+b.r2)/2;let P=null;const O=[[{x:b.ax,y:b.ay},{x:b.bx,y:b.by}],[{x:b.bx,y:b.by},{x:b.ax,y:b.ay}]];for(const[D,U]of O){const G=Math.hypot(D.x-b.cx,D.y-b.cy),q=(D.x-b.cx)/G,K=(D.y-b.cy)/G,W=[],ze=new Set;if(l.query(Math.min(b.cx,D.x)-k,Math.min(b.cy,D.y)-k,Math.max(b.cx,D.x)+k,Math.max(b.cy,D.y)+k,V=>{if(!V.alive||ze.has(V))return;ze.add(V);const{ux:ne,uy:Ae}=m(V);if(Math.abs(ne*K-Ae*q)>f)return;const Wi=V.thick/2+k,sa=Math.abs((b.cx-V.ax)*-Ae+(b.cy-V.ay)*ne),la=Math.abs((D.x-V.ax)*-Ae+(D.y-V.ay)*ne);if(sa>Wi||la>Wi)return;const ca=(V.ax-b.cx)*q+(V.ay-b.cy)*K,da=(V.bx-b.cx)*q+(V.by-b.cy)*K,ua=Math.min(ca,da),pa=Math.max(ca,da);pa<-k||ua>z+k||W.push({w:V,lo:ua,hi:pa,offsets:sa+la})}),W.length===0)continue;const ct=zi(0,z,W.map(V=>[V.lo,V.hi])).reduce((V,[ne,Ae])=>V-(Ae-ne),z)/z,Ye=V=>V.lo<=0&&V.hi>=0?0:Math.min(Math.abs(V.lo),Math.abs(V.hi)),xt=W.reduce((V,ne)=>Ye(ne)<Ye(V)||Ye(ne)===Ye(V)&&ne.offsets<V.offsets?ne:V);(!P||ct<P.coverage-1e-6||Math.abs(ct-P.coverage)<=1e-6&&xt.offsets<P.offsets)&&(P={host:xt.w,coverage:ct,offsets:xt.offsets,closed:D,open:U})}if(!P)continue;const M=P.host,{ux:I,uy:E}=m(M),y=-E,A=I,F=Math.sign((P.closed.x-b.cx)*I+(P.closed.y-b.cy)*E)||1,H=(b.cx-M.ax)*I+(b.cy-M.ay)*E;v(M,Math.min(H,H+F*z),Math.max(H,H+F*z));const x=(b.cx-M.ax)*y+(b.cy-M.ay)*A,C=b.cx-y*x+I*F*(z/2),T=b.cy-A*x+E*F*(z/2);w(M,C,T)||a.push({host:M,cx:C,cy:T,width:z,type:"door",hinge:{x:b.cx,y:b.cy},openEnd:P.open})}const S=Math.sin(15*Math.PI/180);for(const b of t){if(b.role!=="window"&&b.role!=="door")continue;const z=Math.hypot(b.bx-b.ax,b.by-b.ay);if(z<L.openingSpanMin*r)continue;const P=(b.bx-b.ax)/z,O=(b.by-b.ay)/z,M=(b.ax+b.bx)/2,I=(b.ay+b.by)/2,E=h(M,I,()=>L.openingSnap*r,ai=>{const{ux:ct,uy:Ye}=m(ai);return Math.abs(ct*O-Ye*P)<=S});if(!E)continue;const{ux:y,uy:A}=m(E),F=(b.ax-E.ax)*y+(b.ay-E.ay)*A,H=(b.bx-E.ax)*y+(b.by-E.ay)*A,x=Math.min(F,H),C=Math.max(F,H),T=C-x;if(T<L.openingSpanMin*r||T>L.openingSpanMax*r)continue;v(E,x,C);const D=-A,U=y,G=(M-E.ax)*D+(I-E.ay)*U,q=M-D*G,K=I-U*G;if(w(E,q,K))continue;const W=T*i,ze=b.role==="door"?"door":W>1.8?"french_window":"window";a.push({host:E,cx:q,cy:K,width:T,type:ze})}return a}function or(n){const e=Qt(n);return/\b(salon|sejour|living|sam|salle a manger|lounge|dining)\b/.test(e)?{color:"rgba(59, 130, 246, 0.28)",icon:"mdi:sofa"}:/\b(chambre|ch|bed|bedroom|suite|parentale)\b/.test(e)?{color:"rgba(139, 92, 246, 0.28)",icon:"mdi:bed"}:/\b(cuisine|kitchen|kitchenette)\b/.test(e)?{color:"rgba(245, 158, 11, 0.28)",icon:"mdi:silverware-fork-knife"}:/\b(sdb|sde|bain|bains|douche|bath|bathroom|shower|salle d ?eau)\b/.test(e)?{color:"rgba(6, 182, 212, 0.28)",icon:"mdi:shower"}:/\b(wc|toilettes?|toilets?|restroom|lavatory)\b/.test(e)?{color:"rgba(16, 185, 129, 0.28)",icon:"mdi:toilet"}:/\b(bureau|office|travail|study|cabinet|consultation)\b/.test(e)?{color:"rgba(99, 102, 241, 0.28)",icon:"mdi:desk"}:/\b(entree|hall|couloir|degagement|degt|degat|corridor|palier|entry|entrance|hallway|landing|foyer)\b/.test(e)?{color:"rgba(100, 116, 139, 0.28)",icon:"mdi:door"}:/\b(buand|buanderie|lingerie|laundry)\b/.test(e)?{color:"rgba(100, 116, 139, 0.28)",icon:"mdi:washing-machine"}:/\b(cellier|cell|placard|plac|pl|dressing|debarras|storage|reserve)\b/.test(e)?{color:"rgba(148, 163, 184, 0.28)",icon:"mdi:wardrobe"}:/\b(garage|atelier|workshop)\b/.test(e)?{color:"rgba(120, 113, 108, 0.28)",icon:"mdi:garage"}:/\b(terrasse|balcon|patio|loggia|veranda|terrace|balcony|deck|porch)\b/.test(e)?{color:"rgba(20, 184, 166, 0.28)",icon:"mdi:balcony"}:{color:"rgba(56, 189, 248, 0.25)",icon:"mdi:home-outline"}}function Rc(n,e,t,i,r,a){const s=x=>({x:ee((x.x-e.x)*t),y:ee((x.y-e.y)*t)}),l=[];n.shapes.forEach((x,C)=>{if(x.role!=="wall"||x.points.length>rc||Mo(x,e))return;const T=Ec(x.points)*t*t;T<.2||l.push({shape:x,index:C,points:x.points,areaM2:T,label:null})}),l.sort((x,C)=>x.areaM2-C.areaM2||x.index-C.index);const c=[],d=.02/t;for(const x of l){const C=c.find(T=>Math.abs(T.areaM2-x.areaM2)<=.01*x.areaM2&&Math.abs(T.shape.minX-x.shape.minX)<=d&&Math.abs(T.shape.maxX-x.shape.maxX)<=d&&Math.abs(T.shape.minY-x.shape.minY)<=d&&Math.abs(T.shape.maxY-x.shape.maxY)<=d);C?!C.shape.fillExplicit&&x.shape.fillExplicit&&(c[c.indexOf(C)]=x):c.push(x)}const p=(x,C,T)=>C>=x.shape.minX&&C<=x.shape.maxX&&T>=x.shape.minY&&T<=x.shape.maxY&&de.isPointInPolygon({x:C,y:T},x.points),h=1/t,m=Math.max(L.dividerCell*h,Math.max(e.width,e.height)/256,1e-9),g=new Re(m);for(const x of r){const C=x.thick/2;g.insertBox(Math.min(x.ax,x.bx)-C,Math.min(x.ay,x.by)-C,Math.max(x.ax,x.bx)+C,Math.max(x.ay,x.by)+C,x)}const v=new Re(m),w=new Map;c.forEach((x,C)=>{v.insertBox(x.shape.minX,x.shape.minY,x.shape.maxX,x.shape.maxY,x),w.set(x,C)});const k=new Re(m);for(const x of n.labels)k.insertBox(x.x,x.y,x.x,x.y,x);const f=x=>{const C=[];return k.query(x.shape.minX,x.shape.minY,x.shape.maxX,x.shape.maxY,T=>{p(x,T.x,T.y)&&C.push(T)}),C},S=(x,C,T)=>{if(!p(x,C.x,C.y)||de.distanceToBoundary(C,x.points)<=T.thick/2+L.dividerMargin*h)return!1;const D=T.thick/2+L.enclosed*h,U=L.enclosed*h;let G=!1;return v.query(C.x-D,C.y-D,C.x+D,C.y+D,q=>{if(G||q===x||q.areaM2>=x.areaM2)return;const K=q.shape;K.minX<x.shape.minX-U||K.maxX>x.shape.maxX+U||K.minY<x.shape.minY-U||K.maxY>x.shape.maxY+U||de.distanceToBoundary(C,q.points)<=D&&(G=!0)}),!G},b=new Map,z=x=>{const C=b.get(x);if(C!==void 0)return C;const T=f(x).slice(0,ac);let D=!1;for(let U=1;U<T.length&&!D;U++){const G=T[0],q=T[U],K=new Set;g.query(Math.min(G.x,q.x),Math.min(G.y,q.y),Math.max(G.x,q.x),Math.max(G.y,q.y),W=>{if(D||K.has(W)||(K.add(W),Ie(W)<L.dividerMin*h))return;const ze=Tc(G.x,G.y,q.x,q.y,W.ax,W.ay,W.bx,W.by);ze&&S(x,ze,W)&&(D=!0)})}return b.set(x,D),D},P=(x,C,T,D)=>{const U=L.dividerReach*h+C.thick/2;if(de.distanceToBoundary({x:T,y:D},x.points)<=U)return!0;let G=!1;return g.query(T-U,D-U,T+U,D+U,q=>{!G&&q!==C&&Bi(T,D,q.ax,q.ay,q.bx,q.by)<=U+q.thick/2&&(G=!0)}),G},O=x=>{let C=!1;const T=new Set;return g.query(x.shape.minX,x.shape.minY,x.shape.maxX,x.shape.maxY,D=>{if(C||T.has(D)||(T.add(D),Ie(D)<L.dividerMin*h))return;const U={x:(D.ax+D.bx)/2,y:(D.ay+D.by)/2};S(x,U,D)&&P(x,D,D.ax,D.ay)&&P(x,D,D.bx,D.by)&&(C=!0)}),C},M=new Set;for(const x of n.labels){const C=[];v.query(x.x,x.y,x.x,x.y,D=>{p(D,x.x,x.y)&&C.push(D)}),C.sort((D,U)=>(w.get(D)??0)-(w.get(U)??0));const T=C.find(D=>!z(D));T&&(M.add(x),T.label===null&&(T.label=x.text))}const I=[],E=[],y=x=>{const C=Ic(x.points,L.vertexMerge*h);if(C.length<3)return;if(de.isSelfIntersecting(C)){I.push({name:x.label??"",areaM2:ee(x.areaM2),reason:"self_intersecting"});return}const T=C.map(s);E.push({candidate:x,worldPolygon:T,areaM2:de.computeArea(T),centroid:de.calculateCentroid(C)})},A=Math.max(i.minRoomAreaM2,L.unlabeledRoomMin);for(const x of c){if(x.label!==null){x.areaM2>=i.minRoomAreaM2&&x.areaM2<=i.maxRoomAreaM2?y(x):I.push({name:x.label,areaM2:ee(x.areaM2),reason:"area"});continue}!(x.shape.fillExplicit&&x.shape.fill==="light"||x.shape.roomHint)||x.areaM2<A||x.areaM2>i.maxRoomAreaM2||f(x).length>0||O(x)||E.some(T=>p(x,T.centroid.x,T.centroid.y))||y(x)}E.sort((x,C)=>x.candidate.index-C.candidate.index);const F=[],H=(x,C,T)=>{const D=or("");return{id:"",name:o("import.parser.room_generic",{n:T}),polygon:x,areaM2:C,color:D.color,icon:D.icon,height:i.defaultHeight}};if(E.forEach((x,C)=>{const T=bt("room"),D={...H(x.worldPolygon,x.areaM2,C+1),id:T};let U=x.candidate.label;if(!U){const q=n.labels.find(K=>!M.has(K)&&sn.test(Qt(K.text))&&Math.hypot(s({x:K.x,y:K.y}).x-x.centroid.x,s({x:K.x,y:K.y}).y-x.centroid.y)<2.5);q&&(U=q.text,M.add(q))}const G=U?or(U):null;F.push({named:U&&G?{...D,name:U,color:G.color,icon:G.icon}:D,generic:D,fromLabel:!!U,labelOnly:!1})}),a>=4)for(const x of n.labels){if(M.has(x)||!sn.test(Qt(x.text)))continue;const C=s({x:x.x,y:x.y});if(F.some(q=>!q.labelOnly&&de.containsPoint(C,q.generic.polygon)))continue;const T=1.8,D=[{x:ee(C.x-T),y:ee(C.y-T)},{x:ee(C.x+T),y:ee(C.y-T)},{x:ee(C.x+T),y:ee(C.y+T)},{x:ee(C.x-T),y:ee(C.y+T)}],U=or(x.text),G={id:bt("room"),name:x.text,polygon:D,areaM2:de.computeArea(D),color:U.color,icon:U.icon,height:i.defaultHeight};F.push({named:G,generic:G,fromLabel:!0,labelOnly:!0}),M.add(x)}return{rooms:F,ignored:I}}function Oc(n,e){if(e.size===0)return n;const t=a=>!e.has(Rr(a)),i=new Map,r=[];return n.shapes.forEach((a,s)=>{t(a.layer)&&i.set(s,r.push(a)-1)}),{segments:n.segments.filter(a=>t(a.layer)).map(a=>a.shape>=0?{...a,shape:i.get(a.shape)??-1}:a),shapes:r,arcs:n.arcs.filter(a=>t(a.layer)),labels:n.labels.filter(a=>t(a.layer))}}function hn(n){let e=1/0,t=1/0,i=-1/0,r=-1/0;const a=(s,l)=>{s<e&&(e=s),s>i&&(i=s),l<t&&(t=l),l>r&&(r=l)};for(const s of n.segments)s.role==="wall"&&(a(s.ax,s.ay),a(s.bx,s.by));if(!Number.isFinite(e))for(const s of n.shapes)a(s.minX,s.minY),a(s.maxX,s.maxY);return!Number.isFinite(e)||i-e<=0?null:{x:e,y:t,width:i-e,height:r-t}}function jc(){return{wallCount:0,doorCount:0,windowCount:0,roomCount:0,textLabelCount:0,ignoredMeasurementLinesCount:0}}const Io=new Set(["door","double_door","sliding_door","garage_door"]);function mn(n,e,t,i,r){const a=e.filter(s=>Io.has(s.type)).length;return{wallCount:n.length,doorCount:a,windowCount:e.length-a,roomCount:t.length,textLabelCount:i?t.filter(s=>s.fromLabel).length:0,ignoredMeasurementLinesCount:r}}function gn(n){return o("import.parser.failed",{detail:n instanceof Error?n.message:String(n)})}function sr(n){return{success:!1,error:n,viewBox:{x:0,y:0,width:0,height:0},viewBoxSource:"default",markup:"",layers:[],truncated:!1,primitives:{segments:[],shapes:[],arcs:[],labels:[]}}}class gi{static analyze(e){try{const t=new DOMParser().parseFromString(e,"image/svg+xml"),i=t.getElementsByTagName("parsererror")[0];if(i){const g=(i.textContent??"").replace(/\s+/g," ").trim().slice(0,200);return sr(g?o("import.parser.invalid_svg_detail",{detail:g}):o("import.error.invalid_svg"))}const r=t.documentElement;if(!r||Zt(r)!=="svg")return sr(o("import.parser.no_root"));t.doctype&&t.removeChild(t.doctype);const a=ko(r.getAttribute("viewBox")),s=ln(r.getAttribute("width")),l=ln(r.getAttribute("height"));let c=a,d="attribute";!c&&s&&l&&(c={x:0,y:0,width:s,height:l},d="size");const p=new wc(r);if(p.run(c?.width??s??1e3,c?.height??l??750),!c){const g=p.contentBounds();if(g){const v=Math.max(g.width,g.height)*.02;c={x:g.x-v,y:g.y-v,width:g.width+2*v,height:g.height+2*v},d="content"}else c={x:0,y:0,width:s??1e3,height:l??750},d="default"}if(d!=="attribute"){const g=v=>String(Math.round(v*1e4)/1e4);r.setAttribute("viewBox",`${g(c.x)} ${g(c.y)} ${g(c.width)} ${g(c.height)}`)}let h=new XMLSerializer().serializeToString(r);r.namespaceURI||(h=h.replace(/^<svg\b/,`<svg xmlns="${Dr}"`));const m=p.layers.map((g,v)=>({id:Rr(v),name:g.name,elementCount:g.count})).filter(g=>g.elementCount>0);return m.length>0&&p.rootCount>0&&m.unshift({id:Rr(-1),name:o("import.parser.outside_layers"),elementCount:p.rootCount}),{success:!0,viewBox:c,viewBoxSource:d,markup:h,layers:m,truncated:p.truncated,primitives:{segments:p.segments,shapes:p.shapes,arcs:p.arcs,labels:p.labels}}}catch(t){return sr(gn(t))}}static detect(e,t={}){const i={success:!1,error:e.error,viewBox:e.viewBox,metersPerUnit:0,footprint:null,widthReference:"viewBox",walls:[],openings:[],rooms:[],ignoredRooms:[],layers:e.layers,truncated:e.truncated,measurementLineCount:0};if(!e.success)return i;try{const r=Dc(t),a=Oc(e.primitives,r.excludedLayers),s=e.viewBox,l=r.totalWidthMeters;let c=l/(hn(a)?.width||s.width),d=pn(a,s,c,r);const p=un(d.walls);if(p){const M=l/p.width;Math.abs(M-c)>L.scaleRetry*c&&(c=M,d=pn(a,s,c,r))}const h=d.walls.map(M=>({...M,alive:!0,into:null})),m=Pc(h,d.doorArcs,a.segments,c),g=h.filter(M=>M.alive);let v="viewBox",w=un(g);if(w?v="walls":(w=hn(a),w&&(v="content")),c=l/(w?.width||s.width),!Number.isFinite(c)||c<=0)throw new Error(o("import.parser.invalid_scale"));const k=(M,I)=>({x:ee((M-s.x)*c),y:ee((I-s.y)*c)}),f=[],S=new Map;for(const M of g){const I=k(M.ax,M.ay),E=k(M.bx,M.by);if(Math.hypot(E.x-I.x,E.y-I.y)<L.minWall)continue;const y=M.thick*c,A=!M.measured&&Math.abs(y-r.defaultThickness)<=.1*r.defaultThickness?r.defaultThickness:Math.min(Math.max(L.pairMax,r.defaultThickness),Math.max(L.pairMin,ee(y))),F={id:bt("wall"),start:I,end:E,thickness:A,height:r.defaultHeight,type:"standard"};f.push(F),S.set(M,F)}const b=[];for(const M of m){const I=To(M.host),E=S.get(I);if(!E)continue;const y=Ie(I),A=(I.bx-I.ax)/y,F=(I.by-I.ay)/y,H=Math.hypot(E.end.x-E.start.x,E.end.y-E.start.y),x=ee(M.width*c);if(x<=0||x>H)continue;const C=((M.cx-I.ax)*A+(M.cy-I.ay)*F)*c,T={id:bt("op"),wallId:E.id,type:M.type,offset:ee(Math.min(H-x/2,Math.max(x/2,C))),width:x,flipSide:!1,flipDirection:!1};M.hinge&&M.openEnd&&(T.flipDirection=(M.hinge.x-M.cx)*A+(M.hinge.y-M.cy)*F>0,T.flipSide=(M.openEnd.x-M.hinge.x)*-F+(M.openEnd.y-M.hinge.y)*A<0),b.push(T)}const{rooms:z,ignored:P}=Rc(a,s,c,r,g,f.length),O=w?{width:ee(w.width*c),height:ee(w.height*c)}:null;return{...i,success:!0,error:void 0,metersPerUnit:c,footprint:O,widthReference:v,walls:f,openings:b,rooms:z,ignoredRooms:P,measurementLineCount:a.segments.filter(M=>M.role==="measurement").length}}catch(r){return{...i,error:gn(r)}}}static select(e,t={}){const i=t.importWalls!==!1,r=t.importDoors!==!1,a=t.importWindows!==!1,s=t.importRooms!==!1,l=t.importLabels!==!1,c=i?e.walls:[],d=new Set(c.map(g=>g.id)),p=e.openings.filter(g=>d.has(g.wallId)&&(Io.has(g.type)?r:a)),h=s?e.rooms.filter(g=>l||!g.labelOnly):[],m=h.map(g=>l?g.named:g.generic);return{success:e.success,walls:c,openings:p,rooms:m,viewBox:e.viewBox,metersPerUnit:e.metersPerUnit,footprint:e.footprint,widthReference:e.widthReference,stats:mn(c,p,h,l,e.measurementLineCount),available:e.success?mn(e.walls,e.openings,e.rooms,!0,e.measurementLineCount):jc(),ignoredRooms:e.ignoredRooms,layers:e.layers,truncated:e.truncated,error:e.error}}static parseSvg(e,t={}){return this.select(this.detect(this.analyze(e),t),t)}}function Lc(n){const e=n instanceof Uint8Array?n:new Uint8Array(n);if(e[0]===239&&e[1]===187&&e[2]===191)return new TextDecoder("utf-8").decode(e);if(e[0]===255&&e[1]===254)return new TextDecoder("utf-16le").decode(e);if(e[0]===254&&e[1]===255)return new TextDecoder("utf-16be").decode(e);let t="";for(let a=0;a<Math.min(e.length,512);a++)t+=String.fromCharCode(e[a]);const r=/^\s*<\?xml[^>]*?\bencoding\s*=\s*["']([A-Za-z0-9._:-]+)["']/.exec(t)?.[1].toLowerCase();if(r&&r!=="utf-8"&&r!=="utf8")try{return new TextDecoder(r).decode(e)}catch{}try{return new TextDecoder("utf-8",{fatal:!0}).decode(e)}catch{return new TextDecoder("windows-1252").decode(e)}}var Fc=Object.defineProperty,re=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&Fc(e,t,r),r};class Te extends Error{constructor(e){super(e()),this.name="ImportError",this.text=e}}const ki="image/svg+xml",fn=40*1024*1024,fi=25*1024*1024,bn=40*1024*1024,lr=.5,cr=1e3,Nc=300,Bc=.2,Uc=2.5,dr=4e3,vn=6,Hc=/\.(png|jpe?g|jfif|webp|gif|bmp|avif|heic|heif)$/,qc=new Set(["door","double_door","sliding_door","garage_door"]),Wc=["button:not([disabled])",'input:not([disabled]):not([type="hidden"])',"select:not([disabled])","textarea:not([disabled])","a[href]",'[tabindex]:not([tabindex="-1"])'].join(", ");function Gc(n,e){const t=e.toLowerCase(),i=(n.type||"").toLowerCase();return i===ki||t.endsWith(".svg")?"svg":i==="application/json"||t.endsWith(".json")?"json":i==="application/pdf"||t.endsWith(".pdf")?"pdf":i.startsWith("image/")||Hc.test(t)?"raster":"unknown"}function ur(n){if(!n)return!1;const e=n.trimStart();return e.startsWith("<svg")?!0:(e.startsWith("<?xml")||e.startsWith("<!DOCTYPE")||e.startsWith("<!--"))&&e.includes("<svg")}function xn(n){const e=n.trim().replace(",",".");if(e==="")return null;const t=Number(e);return Number.isFinite(t)?t:null}function ge(n){return n<1024*1024?o("import.unit.kb",{value:R(Math.max(1,Math.round(n/1024)))}):o("import.unit.mb",{value:R(n/(1024*1024),{maximumFractionDigits:1})})}function yn(n){return R(n,{minimumFractionDigits:2,maximumFractionDigits:2})}function rt(n,e,t={}){const i=new Intl.PluralRules(it()).select(e)==="one"?"one":"other";return o(`${n}_${i}`,{...t,count:R(e)})}function Vc(n){if(n instanceof Te)return n.text;const e=n instanceof Error?n.message:String(n);return()=>e}async function pr(n,e){try{return await n}catch(t){throw console.warn("[home-architect] import:",t),new Te(()=>o(e))}}function Yc(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}const Kc=new Set(["checkbox","radio","range","file","button","submit","reset","color","image"]);function hr(n){const e=We(n);return e instanceof HTMLInputElement&&Kc.has(e.type)?!1:wr(n)}function wn(n){return Array.from(n.dataTransfer?.types??[]).includes("Files")}function Xc(n){if(n.files&&n.files.length>0)return n.files[0];for(const e of Array.from(n.items??[])){if(e.kind!=="file")continue;const t=e.getAsFile();if(t)return t}return null}function Zc(){let n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;return n instanceof HTMLElement&&n!==document.body?n:null}function Jc(n){let e;try{e=JSON.parse(n)}catch{throw new Te(()=>o("import.error.json_syntax"))}if(!(Yc(e)&&["walls","rooms","openings","bindings","furniture"].some(s=>Array.isArray(e[s]))))throw new Te(()=>o("import.error.not_backup"));const i=new Date().toISOString(),r={...Oi(e),id:_r(),created_at:i,updated_at:i};delete r.revision,delete r.publish;let a=!1;return r.background&&!r.background.imageUrl?(delete r.background,a=!0):r.background&&delete r.background.assetId,{project:r,droppedBackground:a}}function Qc(n){const e=n.name||o("import.notes.ignored_unnamed");return n.reason==="self_intersecting"?o("import.notes.ignored_self_intersecting",{name:e}):o("import.notes.ignored_area",{name:e,area:R(n.areaM2,{maximumFractionDigits:2})})}const ea=class ea extends ke{constructor(){super(...arguments),this.currentLevel=we,this.initialSvg=null,this.initialFile=null,this.source=null,this.busy=null,this.error=null,this.hint=null,this.detection=null,this.result=null,this.detectPending=!1,this.excludedLayers=[],this.svgImportMode="vectorize",this.keepSvgBackground=!0,this.importOptions={importWalls:!0,importDoors:!0,importWindows:!0,importRooms:!0,importLabels:!0},this.calibrateMode="auto_dimension",this.widthText="12",this.opacity=.4,this.isDragOver=!1,this.i18n=new $e(this),this.hassRef=void 0,this.loadToken=0,this.detectTimer=null,this.returnFocusTo=null,this.handleKeyDown=e=>{if(e.stopPropagation(),e.key==="Escape"){if(e.isComposing)return;e.preventDefault(),this.close()}else if(e.key==="Tab")this.trapFocus(e);else if(e.key==="Enter"&&!e.isComposing){const t=We(e);t instanceof HTMLInputElement&&t.type==="text"&&(e.preventDefault(),this.flushDetection())}},this.handleWindowPaste=e=>{if(e.defaultPrevented||!e.clipboardData||hr(e))return;const t=Xc(e.clipboardData);if(t){e.preventDefault(),this.processFile(t,"import.name.pasted_image");return}const i=e.clipboardData.getData("text/plain");ur(i)&&(e.preventDefault(),this.loadSvgFromText(i.trim(),"import.name.pasted_svg"))},this.handleWindowDragOver=e=>{const t=wn(e);!t&&hr(e)||(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=t?"copy":"none"),t&&!this.isDragOver&&(this.isDragOver=!0))},this.handleWindowDragLeave=e=>{e.relatedTarget||(this.isDragOver=!1)},this.handleWindowDrop=e=>{if(!wn(e)&&hr(e))return;e.preventDefault(),this.isDragOver=!1;const i=e.dataTransfer?.files?.[0];i&&this.processFile(i)}}get hass(){return this.hassRef}set hass(e){this.hassRef=e,e&&Ge(this,e)}connectedCallback(){super.connectedCallback(),this.returnFocusTo=Zc(),this.addEventListener("keydown",this.handleKeyDown),window.addEventListener("dragover",this.handleWindowDragOver),window.addEventListener("dragleave",this.handleWindowDragLeave),window.addEventListener("drop",this.handleWindowDrop),window.addEventListener("paste",this.handleWindowPaste)}disconnectedCallback(){this.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("dragover",this.handleWindowDragOver),window.removeEventListener("dragleave",this.handleWindowDragLeave),window.removeEventListener("drop",this.handleWindowDrop),window.removeEventListener("paste",this.handleWindowPaste),this.loadToken++,this.clearDetectTimer(),this.releasePreview(),this.source=null,super.disconnectedCallback();const e=this.returnFocusTo;this.returnFocusTo=null,e?.isConnected&&e.focus({preventScroll:!0})}willUpdate(e){e.has("initialFile")&&this.initialFile&&this.processFile(this.initialFile,"import.name.dropped"),e.has("initialSvg")&&this.initialSvg&&this.loadSvgFromText(this.initialSvg,"import.name.pasted_svg")}firstUpdated(){this.dialogCard()?.focus()}dialogCard(){return this.renderRoot.querySelector(".modal-card")}trapFocus(e){const t=this.dialogCard();if(!t)return;const i=Array.from(t.querySelectorAll(Wc)).filter(l=>l.getClientRects().length>0),r=this.renderRoot.activeElement;if(i.length===0){e.preventDefault(),t.focus();return}const a=i[0],s=i[i.length-1];e.shiftKey&&(r===a||r===t||!r)?(e.preventDefault(),s.focus()):!e.shiftKey&&(r===s||!r)&&(e.preventDefault(),a.focus())}openFilePicker(){this.renderRoot.querySelector(".file-input")?.click()}handleFileInputChange(e){const t=e.target,i=t.files?.[0];t.value="",i&&this.processFile(i)}async pasteFromClipboard(){const e=navigator.clipboard;try{if(e?.read)for(const t of await e.read()){const i=t.types.find(r=>r.startsWith("image/"));if(i){const r=await t.getType(i),a=i===ki?"svg":i.slice(6).replace(/[^a-z0-9]/gi,"")||"png",s=`${o("import.name.clipboard_file")}.${a}`;this.processFile(new File([r],s,{type:i}),"import.name.pasted_image");return}if(t.types.includes("text/plain")){const r=await(await t.getType("text/plain")).text();if(ur(r)){this.loadSvgFromText(r.trim(),"import.name.pasted_svg");return}}}else if(e?.readText){const t=await e.readText();if(ur(t)){this.loadSvgFromText(t.trim(),"import.name.pasted_svg");return}}this.hint=()=>o("import.hint.clipboard_empty")}catch{this.hint=()=>o("import.hint.clipboard_denied")}}beginLoad(){const e=++this.loadToken;return this.clearDetectTimer(),this.releasePreview(),this.source=null,this.detection=null,this.result=null,this.detectPending=!1,this.excludedLayers=[],this.error=null,this.hint=null,this.busy=()=>o("import.busy.reading"),e}releasePreview(){const e=this.source;e&&e.kind!=="project"&&URL.revokeObjectURL(e.previewUrl)}fail(e){this.busy=null,this.error=Vc(e)}async yieldToBrowser(){await this.updateComplete,await new Promise(e=>setTimeout(e,30))}async processFile(e,t="import.name.imported"){const i=e.name,r=typeof i=="string"&&i?()=>i:()=>o(t),a=this.beginLoad();try{const s=Gc(e,r());if(s==="svg"){if(e.size>fi)throw new Te(()=>o("import.error.svg_file_too_large",{size:ge(e.size),max:ge(fi)}));const l=Lc(await pr(e.arrayBuffer(),"import.error.read_failed"));if(a!==this.loadToken)return;await this.loadSvg(l,r,a)}else if(s==="raster")await this.loadRaster(e,r,a);else if(s==="json"){if(e.size>bn)throw new Te(()=>o("import.error.backup_too_large",{size:ge(e.size),max:ge(bn)}));const l=await pr(Jo(e),"import.error.read_failed");if(a!==this.loadToken)return;const{project:c,droppedBackground:d}=Jc(l);this.source={kind:"project",name:r,project:c,droppedBackground:d},this.busy=null}else throw s==="pdf"?new Te(()=>o("import.error.pdf")):new Te(()=>o("import.error.unsupported"))}catch(s){a===this.loadToken&&this.fail(s)}}async loadSvgFromText(e,t){const i=this.beginLoad();try{if(e.length>fi)throw new Te(()=>o("import.error.svg_code_too_large",{max:ge(fi)}));await this.loadSvg(e,()=>o(t),i)}catch(r){i===this.loadToken&&this.fail(r)}}async loadRaster(e,t,i){if(e.size>fn)throw new Te(()=>o("import.error.image_too_large",{size:ge(e.size),max:ge(fn)}));this.busy=()=>o("import.busy.compressing");const r=await pr(ao(e),"import.error.image_unreadable");if(i===this.loadToken){if(r.blob.size>ni)throw new Te(()=>o("import.error.image_too_heavy",{size:ge(r.blob.size),max:ge(ni)}));this.source={kind:"raster",name:t,originalBytes:e.size,background:{blob:r.blob,mimeType:r.mimeType,widthPx:r.width,heightPx:r.height,isSvg:!1},previewUrl:URL.createObjectURL(r.blob)},this.calibrateMode="interactive_calibrate",this.busy=null}}async loadSvg(e,t,i){if(this.busy=()=>o("import.busy.analyzing"),await this.yieldToBrowser(),i!==this.loadToken)return;const r=gi.analyze(e);if(!r.success){const l=r.error;throw new Te(()=>l??o("import.error.invalid_svg"))}const a=new Blob([r.markup],{type:ki}),s=a.size<=ni;this.source={kind:"svg",name:t,analysis:r,background:{blob:a,mimeType:ki,widthPx:r.viewBox.width,heightPx:r.viewBox.height,isSvg:!0},previewUrl:URL.createObjectURL(a),canKeepBackground:s},this.svgImportMode="vectorize",this.keepSvgBackground=s,this.calibrateMode="auto_dimension",this.busy=()=>o("import.busy.detecting"),await this.yieldToBrowser(),i===this.loadToken&&(this.runDetection(),this.busy=null)}widthMeters(){const e=xn(this.widthText);return e!==null&&e>=lr&&e<=cr?e:null}widthError(){const e=xn(this.widthText);return e===null?o(this.widthText.trim()===""?"import.width.empty":"import.width.not_number"):e<lr||e>cr?o("import.width.range",{min:R(lr),max:R(cr)}):""}clearDetectTimer(){this.detectTimer!==null&&(clearTimeout(this.detectTimer),this.detectTimer=null)}parseOptions(e){return{totalWidthMeters:e,defaultThickness:Bc,defaultHeight:Uc,...this.importOptions,excludedLayers:this.excludedLayers}}runDetection(){this.clearDetectTimer(),this.detectPending=!1;const e=this.source,t=this.widthMeters();if(!e||e.kind!=="svg"||t===null)return;const i=this.parseOptions(t);this.detection=gi.detect(e.analysis,i),this.result=gi.select(this.detection,i)}scheduleDetection(){this.clearDetectTimer(),this.detectPending=!0,this.detectTimer=setTimeout(()=>{this.detectTimer=null,this.runDetection()},Nc)}flushDetection(){this.detectPending&&this.runDetection()}refreshSelection(){this.result=this.detection?gi.select(this.detection,this.importOptions):null}handleWidthInput(e){this.widthText=e.target.value,this.source?.kind==="svg"&&this.scheduleDetection()}toggleImportCategory(e,t){this.importOptions={...this.importOptions,[e]:t},this.refreshSelection()}toggleLayer(e,t){const i=new Set(this.excludedLayers);t?i.delete(e):i.add(e),this.excludedLayers=[...i],this.scheduleDetection()}isVectorizing(){return this.source?.kind==="svg"&&this.svgImportMode==="vectorize"&&!!this.result?.success}includesBackground(e){return e.kind==="raster"?!0:e.canKeepBackground&&(!this.isVectorizing()||this.keepSvgBackground)}confirmBlocker(){const e=this.source;if(!e||this.busy)return"";if(e.kind==="project")return null;if(e.kind==="svg"&&this.isVectorizing()){if(this.widthMeters()===null)return"";const t=this.result?.stats;return!this.includesBackground(e)&&t&&t.wallCount+t.roomCount===0?o("import.blocker.nothing_selected"):null}return e.kind==="svg"&&!e.canKeepBackground?o("import.blocker.svg_too_heavy"):this.calibrateMode==="auto_dimension"&&this.widthMeters()===null?"":null}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}confirmImport(){this.flushDetection();const e=this.source;if(!e||this.confirmBlocker()!==null)return;if(e.kind==="project"){this.dispatchEvent(new CustomEvent("import-project-backup",{detail:{project:e.project},bubbles:!0,composed:!0}));return}const t=this.buildResult(e);t&&this.dispatchEvent(new CustomEvent("import-confirmed",{detail:t,bubbles:!0,composed:!0}))}buildResult(e){const t=this.widthMeters();if(e.kind==="svg"&&this.isVectorizing()&&this.result){if(t===null)return null;const a=this.includesBackground(e);return{background:a?e.background:void 0,opacity:this.opacity,mode:"auto_dimension",totalWidthMeters:t,metersPerPixel:this.result.metersPerUnit,targetLevel:this.currentLevel,isSvgVectorized:!0,svgInterpretation:this.result,keepSvgBackground:a}}if(!this.includesBackground(e))return null;const i=this.calibrateMode==="auto_dimension";if(i&&t===null)return null;let r;return i&&t!==null&&(r=e.kind==="svg"&&this.detection?.success?this.detection.metersPerUnit:t/e.background.widthPx),{background:e.background,opacity:this.opacity,mode:this.calibrateMode,totalWidthMeters:i&&t!==null?t:void 0,metersPerPixel:r,targetLevel:this.currentLevel,isSvgVectorized:!1}}renderDropZone(){return u`
      <div
        class="drop-zone ${this.isDragOver?"dragover":""}"
        role="group"
        aria-label=${o("import.drop.region")}
        @click=${this.openFilePicker}
      >
        <span class="drop-icon" aria-hidden="true">📐</span>
        <div class="drop-text">${o("import.drop.title")}</div>
        <div class="drop-subtext">${o("import.drop.formats")}</div>

        <div class="drop-actions" @click=${e=>e.stopPropagation()}>
          <button type="button" class="btn-action-small" @click=${this.openFilePicker}>
            <span aria-hidden="true">📁</span>
            <span>${o("import.drop.choose_file")}</span>
          </button>
          <button type="button" class="btn-action-small" @click=${this.pasteFromClipboard}>
            <span aria-hidden="true">📋</span>
            <span>${o("import.drop.paste")}</span>
          </button>
        </div>
      </div>
    `}renderSourceCard(e){const t=u`
      <button type="button" class="btn-change-image" @click=${this.openFilePicker}>
        <span aria-hidden="true">🔄</span> ${o("import.source.replace")}
      </button>
    `;if(e.kind==="project")return u`
        <div class="preview-card ${this.isDragOver?"dragover":""}">
          <span class="preview-icon" aria-hidden="true">🗂️</span>
          <div class="preview-meta">
            <div class="preview-title">
              <span>${e.name()}</span>
              <span class="preview-badge">${o("import.source.backup_badge")}</span>
            </div>
            ${t}
          </div>
        </div>
      `;if(e.kind==="raster"){const r=e.background,a=r.blob.size!==e.originalBytes,s={width:R(r.widthPx),height:R(r.heightPx),size:ge(r.blob.size)};return u`
        <div class="preview-card ${this.isDragOver?"dragover":""}">
          <img class="preview-thumb" src=${e.previewUrl} alt=${o("import.source.preview_alt")} />
          <div class="preview-meta">
            <div class="preview-title">
              <span aria-hidden="true">✅</span>
              <span>${e.name()}</span>
            </div>
            <div class="preview-dimensions">
              ${a?o("import.source.raster_size_recompressed",{...s,original:ge(e.originalBytes)}):o("import.source.raster_size",s)}
            </div>
            ${t}
          </div>
        </div>
      `}const i=e.analysis.viewBox;return u`
      <div class="preview-card column ${this.isDragOver?"dragover":""}">
        <div class="preview-head">
          <div class="preview-meta">
            <div class="preview-title">
              <span aria-hidden="true">✅</span>
              <span>${e.name()}</span>
              <span class="preview-badge">${o("import.source.svg_badge")}</span>
            </div>
            <div class="preview-dimensions">
              ${o("import.source.svg_frame",{width:R(Math.round(i.width)),height:R(Math.round(i.height)),size:ge(e.background.blob.size)})}
            </div>
          </div>
          ${t}
        </div>
        ${this.renderSvgFigure(e)}
      </div>
    `}renderSvgFigure(e){const t=e.analysis.viewBox,i=this.isVectorizing()?this.result:null;return u`
      <div class="preview-figure">
        <svg viewBox="${t.x} ${t.y} ${t.width} ${t.height}" preserveAspectRatio="xMidYMid meet" role="img" aria-label=${o("import.preview.aria")}>
          <image href=${e.previewUrl} x=${t.x} y=${t.y} width=${t.width} height=${t.height} preserveAspectRatio="none" opacity=${i?.45:1}></image>
          ${i?this.renderOverlay(i,t):_}
        </svg>
      </div>
      ${i?u`
        <ul class="preview-legend" aria-label=${o("import.preview.legend")}>
          <li class="legend-item"><i class="swatch wall" aria-hidden="true"></i>${o("import.element.walls")}</li>
          <li class="legend-item"><i class="swatch door" aria-hidden="true"></i>${o("import.element.doors")}</li>
          <li class="legend-item"><i class="swatch window" aria-hidden="true"></i>${o("import.element.windows")}</li>
          <li class="legend-item"><i class="swatch room" aria-hidden="true"></i>${o("import.element.rooms")}</li>
          <li class="legend-item"><i class="swatch footprint" aria-hidden="true"></i>${o("import.legend.footprint")}</li>
        </ul>
      `:_}
    `}renderOverlay(e,t){const i=e.metersPerUnit;if(!(i>0))return _;const r=m=>m/i+t.x,a=m=>m/i+t.y,s=e.walls.slice(0,dr),l=new Map(s.map(m=>[m.id,m]));let c=1/0,d=1/0,p=-1/0,h=-1/0;for(const m of s){const g=m.thickness/2;c=Math.min(c,m.start.x-g,m.end.x-g),p=Math.max(p,m.start.x+g,m.end.x+g),d=Math.min(d,m.start.y-g,m.end.y-g),h=Math.max(h,m.start.y+g,m.end.y+g)}return He`
      ${e.rooms.slice(0,dr).map(m=>He`
        <polygon class="ov-room" points=${m.polygon.map(g=>`${r(g.x)},${a(g.y)}`).join(" ")}></polygon>
      `)}
      ${s.map(m=>He`
        <line class="ov-wall" x1=${r(m.start.x)} y1=${a(m.start.y)} x2=${r(m.end.x)} y2=${a(m.end.y)}></line>
      `)}
      ${e.openings.slice(0,dr).map(m=>{const g=l.get(m.wallId);if(!g)return _;const v=Math.hypot(g.end.x-g.start.x,g.end.y-g.start.y);if(v===0)return _;const w=(g.end.x-g.start.x)/v,k=(g.end.y-g.start.y)/v,f=m.offset-m.width/2,S=m.offset+m.width/2;return He`
          <line class="ov-opening ${qc.has(m.type)?"door":"window"}"
            x1=${r(g.start.x+w*f)} y1=${a(g.start.y+k*f)} x2=${r(g.start.x+w*S)} y2=${a(g.start.y+k*S)}></line>
        `})}
      ${Number.isFinite(c)?He`
        <rect class="ov-footprint" x=${r(c)} y=${a(d)} width=${(p-c)/i} height=${(h-d)/i}></rect>
      `:_}
    `}renderCategory(e,t,i,r,a=!1){const s=this.importOptions[e];return u`
      <label class="category-toggle ${s&&!a?"active":""} ${a?"disabled":""}">
        <input
          type="checkbox"
          .checked=${s}
          ?disabled=${a}
          @change=${l=>this.toggleImportCategory(e,l.target.checked)}
        />
        <span aria-hidden="true">${t}</span>
        <span>${o(i)}</span>
        <span class="cat-count">(${R(r)})</span>
      </label>
    `}renderLayers(e){const t=e.analysis.layers;if(t.length<2)return _;const i=new Set(this.excludedLayers);return u`
      <div class="import-categories-box" role="group" aria-labelledby="import-layers-title">
        <div class="categories-title" id="import-layers-title">${o("import.layers.title")}</div>
        <div class="categories-grid">
          ${t.map(r=>u`
            <label class="category-toggle ${i.has(r.id)?"":"active"}">
              <input
                type="checkbox"
                .checked=${!i.has(r.id)}
                @change=${a=>this.toggleLayer(r.id,a.target.checked)}
              />
              <span>${r.name}</span>
              <span class="cat-count">(${R(r.elementCount)})</span>
            </label>
          `)}
        </div>
      </div>
    `}renderDetectionNotes(){const e=this.result;if(!e)return _;const t=e.ignoredRooms,i=t.slice(0,vn).map(Qc).join(", "),r=t.length>vn?`${i}…`:i;return u`
      ${e.stats.ignoredMeasurementLinesCount>0?u`
        <div class="ignored-note">
          <span aria-hidden="true">ℹ️</span> ${rt("import.notes.measurement_lines",e.stats.ignoredMeasurementLinesCount)}
        </div>
      `:_}
      ${t.length>0?u`
        <div class="warn-note">
          <span aria-hidden="true">⚠️</span> ${rt("import.notes.ignored_rooms",t.length,{list:r})}
        </div>
      `:_}
      ${e.truncated?u`
        <div class="warn-note"><span aria-hidden="true">⚠️</span> ${o("import.notes.truncated")}</div>
      `:_}
    `}renderSvgOptions(e){const t=this.result,i=t?.success?t.available:null,r=this.importOptions.importWalls,a=t&&!t.success?t.error??o("import.svg.detection_failed"):null;return u`
      <div class="svg-interpret-box">
        <div class="svg-box-header">
          <span class="svg-box-icon" aria-hidden="true">✨</span>
          <div>
            <div class="svg-box-title">${o("import.svg.title")}</div>
            <div class="svg-box-subtitle">${o("import.svg.subtitle")}</div>
          </div>
        </div>

        ${a?u`<div class="error-box" role="alert"><span aria-hidden="true">❌</span> ${a}</div>`:_}

        <div class="svg-mode-selector" role="radiogroup" aria-label=${o("import.svg.mode_group")}>
          <!-- Mode 1 : Convertir en murs, portes, fenêtres et pièces (la carte entière est cliquable) -->
          <div
            class="svg-choice-card ${this.svgImportMode==="vectorize"?"selected":""}"
            @click=${()=>this.svgImportMode="vectorize"}
          >
            <input
              type="radio"
              id="svg-mode-vectorize"
              name="svg_mode"
              class="svg-choice-radio"
              aria-describedby="svg-mode-vectorize-desc"
              .checked=${this.svgImportMode==="vectorize"}
              @change=${()=>this.svgImportMode="vectorize"}
            />
            <div class="svg-choice-content">
              <label class="svg-choice-title" for="svg-mode-vectorize">
                <span><span aria-hidden="true">🧱</span> ${o("import.svg.vectorize_title")}</span>
                <span class="badge-magic">${o("import.common.recommended")}</span>
              </label>
              <div class="svg-choice-desc" id="svg-mode-vectorize-desc">${o("import.svg.vectorize_desc")}</div>

              ${i?u`
                <!-- Sélection granulaire des éléments à importer (nombres détectés, avant filtres) -->
                <div
                  class="import-categories-box"
                  role="group"
                  aria-labelledby="import-categories-title"
                  @click=${s=>s.stopPropagation()}
                >
                  <div class="categories-title" id="import-categories-title">${o("import.categories.title")}</div>
                  <div class="categories-grid">
                    ${this.renderCategory("importWalls","🧱","import.element.walls",i.wallCount)}
                    ${this.renderCategory("importDoors","🚪","import.element.doors",i.doorCount,!r)}
                    ${this.renderCategory("importWindows","🪟","import.element.windows",i.windowCount,!r)}
                    ${this.renderCategory("importRooms","🏠","import.element.rooms",i.roomCount)}
                    ${this.renderCategory("importLabels","🏷️","import.element.labels",i.textLabelCount,!this.importOptions.importRooms)}
                  </div>
                  ${!r&&i.doorCount+i.windowCount>0?u`
                    <div class="ignored-note"><span aria-hidden="true">ℹ️</span> ${o("import.categories.openings_need_walls")}</div>
                  `:_}
                </div>
              `:_}

              <div @click=${s=>s.stopPropagation()}>
                ${this.renderLayers(e)}
                ${this.renderDetectionNotes()}
              </div>

              <div class="checkbox-wrap" @click=${s=>s.stopPropagation()}>
                <input
                  type="checkbox"
                  id="chk_keep_bg"
                  .checked=${this.keepSvgBackground&&e.canKeepBackground}
                  ?disabled=${!e.canKeepBackground}
                  @change=${s=>this.keepSvgBackground=s.target.checked}
                />
                <label for="chk_keep_bg">${o("import.svg.keep_background")}</label>
              </div>
              ${e.canKeepBackground?_:u`
                <div class="warn-note">
                  <span aria-hidden="true">⚠️</span>
                  ${o("import.svg.too_heavy_for_background",{size:ge(e.background.blob.size),max:ge(ni)})}
                </div>
              `}
            </div>
          </div>

          <!-- Mode 2 : Calque de fond simple -->
          <div
            class="svg-choice-card ${this.svgImportMode==="background_only"?"selected":""} ${e.canKeepBackground?"":"disabled"}"
            @click=${()=>{e.canKeepBackground&&(this.svgImportMode="background_only")}}
          >
            <input
              type="radio"
              id="svg-mode-background"
              name="svg_mode"
              class="svg-choice-radio"
              aria-describedby="svg-mode-background-desc"
              .checked=${this.svgImportMode==="background_only"}
              ?disabled=${!e.canKeepBackground}
              @change=${()=>this.svgImportMode="background_only"}
            />
            <div class="svg-choice-content">
              <label class="svg-choice-title" for="svg-mode-background">
                <span><span aria-hidden="true">🖼️</span> ${o("import.svg.background_title")}</span>
              </label>
              <div class="svg-choice-desc" id="svg-mode-background-desc">${o("import.svg.background_desc")}</div>
            </div>
          </div>
        </div>
      </div>
    `}renderProjectSummary(e){const t=e.project,i=t.furniture?.length??0;return u`
      <div class="svg-interpret-box">
        <div class="svg-box-header">
          <span class="svg-box-icon" aria-hidden="true">🗂️</span>
          <div>
            <div class="svg-box-title">${t.name}</div>
            <div class="svg-box-subtitle">${o("import.project.level",{level:be(t.category)})}</div>
          </div>
        </div>
        <ul class="svg-pills-row">
          <li class="stat-pill wall"><span aria-hidden="true">🧱</span> ${rt("import.count.walls",t.walls.length)}</li>
          <li class="stat-pill door"><span aria-hidden="true">🚪</span> ${rt("import.count.openings",t.openings.length)}</li>
          <li class="stat-pill room"><span aria-hidden="true">🏠</span> ${rt("import.count.rooms",t.rooms.length)}</li>
          <li class="stat-pill window"><span aria-hidden="true">🛋️</span> ${rt("import.count.furniture",i)}</li>
          <li class="stat-pill label"><span aria-hidden="true">⚡</span> ${rt("import.count.entities",t.bindings.length)}</li>
          ${t.background?u`
            <li class="stat-pill wall"><span aria-hidden="true">🖼️</span> ${o("import.project.background")}</li>
          `:_}
        </ul>
        <div class="ignored-note"><span aria-hidden="true">ℹ️</span> ${o("import.project.new_plan_note")}</div>
        ${e.droppedBackground?u`
          <div class="warn-note"><span aria-hidden="true">⚠️</span> ${o("import.project.dropped_background")}</div>
        `:_}
      </div>
    `}renderWidthInput(e){const t=this.widthError();return u`
      <div class="input-row" @click=${i=>i.stopPropagation()}>
        <label class="input-label" for="import-width">${o(e)}</label>
        <input
          id="import-width"
          type="text"
          inputmode="decimal"
          autocomplete="off"
          class="dimension-input ${t?"invalid":""}"
          aria-invalid=${t?"true":"false"}
          aria-describedby=${t?"import-width-unit import-width-error":"import-width-unit"}
          .value=${this.widthText}
          @input=${this.handleWidthInput}
          @change=${this.flushDetection}
        />
        <span class="unit-tag" id="import-width-unit">${o("import.common.meters")}</span>
      </div>
      ${t?u`<div class="field-error" id="import-width-error">${t}</div>`:_}
    `}renderFootprintInfo(){const e=this.detection;if(!e?.success||!e.footprint)return _;const i={reference:o(e.widthReference==="walls"?"import.footprint.walls":e.widthReference==="content"?"import.footprint.content":"import.footprint.page"),width:yn(e.footprint.width),height:yn(e.footprint.height)};return u`
      <div class="footprint-info">
        ${o(this.detectPending?"import.footprint.info_pending":"import.footprint.info",i)}
      </div>
    `}renderScaleTitle(){return u`
      <div class="section-title" id="import-scale-title">
        <span aria-hidden="true">📏</span>
        <span>${o("import.scale.title")}</span>
      </div>
    `}renderScale(e){if(this.isVectorizing())return u`
        <div>
          ${this.renderScaleTitle()}
          <div class="option-card selected static">
            <div class="option-content">
              <div class="option-desc">${o("import.scale.vectorize_desc")}</div>
              ${this.renderWidthInput("import.scale.building_width")}
              ${this.renderFootprintInfo()}
            </div>
          </div>
        </div>
      `;const t=e.kind==="svg",i=(r,a,s,l,c,d)=>u`
      <div
        class="option-card ${this.calibrateMode===r?"selected":""}"
        @click=${()=>this.calibrateMode=r}
      >
        <input
          type="radio"
          class="option-radio"
          id="calib-${r}"
          name="calib"
          aria-describedby="calib-${r}-desc"
          .checked=${this.calibrateMode===r}
          @change=${()=>this.calibrateMode=r}
        />
        <div class="option-content">
          <label class="option-title" for="calib-${r}">
            <span><span aria-hidden="true">${a}</span> ${o(s)}</span>
            ${l?u`<span class="option-badge">${o("import.common.recommended")}</span>`:_}
          </label>
          <div class="option-desc" id="calib-${r}-desc">${o(c)}</div>
          ${this.calibrateMode===r?d:_}
        </div>
      </div>
    `;return u`
      <div>
        ${this.renderScaleTitle()}
        <div class="calibrate-options" role="radiogroup" aria-labelledby="import-scale-title">
          ${i("auto_dimension","⚡",t?"import.scale.auto_svg_title":"import.scale.auto_raster_title",t,t?"import.scale.auto_svg_desc":"import.scale.auto_raster_desc",u`
              ${this.renderWidthInput(t?"import.scale.building_width":"import.scale.image_width")}
              ${t?this.renderFootprintInfo():_}
            `)}
          ${i("interactive_calibrate","📐","import.scale.measure_title",!t,"import.scale.measure_desc",_)}
        </div>
      </div>
    `}renderOpacity(){const e=R(this.opacity,{style:"percent",maximumFractionDigits:0});return u`
      <div class="slider-row">
        <label class="slider-label" for="import-opacity">${o("import.opacity.label")}</label>
        <input
          id="import-opacity"
          type="range"
          class="slider-input"
          min="0.05"
          max="1.0"
          step="0.05"
          aria-valuetext=${e}
          .value=${String(this.opacity)}
          @input=${t=>this.opacity=Number(t.target.value)}
        />
        <output class="slider-val" for="import-opacity">${e}</output>
      </div>
    `}renderConfirmLabel(e){if(e?.kind==="project")return u`<span aria-hidden="true">📂</span><span>${o("import.confirm.project")}</span>`;if(this.isVectorizing()){const t=rt("import.count.walls",this.result?.stats.wallCount??0);return u`<span aria-hidden="true">✨</span><span>${o("import.confirm.vectorize",{walls:t})}</span>`}return u`<span aria-hidden="true">🚀</span><span>${o("import.confirm.load")}</span>`}renderLiveRegion(e,t,i){const r=!!e&&e.kind!=="project"&&(t||this.calibrateMode==="auto_dimension");return u`
      <div class="sr-only" role="status" aria-live="polite">
        <span>${this.busy?this.busy():""}</span>
        <span>${this.hint?this.hint():""}</span>
        <span>${r?this.widthError():""}</span>
        <span>${i??""}</span>
      </div>
    `}render(){const e=this.source,t=this.confirmBlocker(),i=this.isVectorizing(),r=o("import.common.close");return u`
      <div
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="import-title"
        aria-describedby="import-subtitle"
        tabindex="-1"
      >
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="modal-icon" aria-hidden="true">📥</span>
            <div>
              <h2 class="modal-title" id="import-title">${o("import.title")}</h2>
              <p class="modal-subtitle" id="import-subtitle">${o("import.subtitle")}</p>
            </div>
          </div>
          <button type="button" class="btn-close" title=${r} aria-label=${r} @click=${this.close}>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div class="modal-body">
          <input
            class="file-input"
            type="file"
            accept="image/*,.svg,image/svg+xml,.json,application/json"
            @change=${this.handleFileInputChange}
          />

          ${e?this.renderSourceCard(e):this.renderDropZone()}

          ${this.busy?u`
            <div class="busy-box"><span class="spinner" aria-hidden="true"></span><span>${this.busy()}</span></div>
          `:_}
          ${this.error?u`<div class="error-box" role="alert"><span aria-hidden="true">❌</span> ${this.error()}</div>`:_}
          ${this.hint?u`<div class="ignored-note"><span aria-hidden="true">ℹ️</span> ${this.hint()}</div>`:_}

          ${e?.kind==="svg"?this.renderSvgOptions(e):_}
          ${e?.kind==="project"?this.renderProjectSummary(e):_}
          ${e&&e.kind!=="project"?this.renderScale(e):_}
          ${e&&e.kind!=="project"&&this.includesBackground(e)?this.renderOpacity():_}
        </div>

        <div class="modal-footer">
          ${t?u`<span class="footer-note" id="import-blocker">${t}</span>`:_}
          <button type="button" class="btn-cancel" @click=${this.close}>${o("import.common.cancel")}</button>
          <button
            type="button"
            class="btn-confirm ${i?"btn-magic":""}"
            ?disabled=${t!==null}
            aria-describedby=${t?"import-blocker":_}
            @click=${this.confirmImport}
          >
            ${this.renderConfirmLabel(e)}
          </button>
        </div>

        ${this.renderLiveRegion(e,i,t)}
      </div>
    `}};ea.styles=[Se,le`
    :host {
      --import-magic: #a855f7;
      --import-magic-tint: rgba(168, 85, 247, 0.14);
      --import-label-color: #ec4899;
      --import-label-tint: rgba(236, 72, 153, 0.12);
      --import-accent-tint: rgba(3, 169, 244, 0.12);
      --import-danger-tint: rgba(219, 68, 55, 0.12);
      --import-warning-tint: rgba(255, 166, 0, 0.14);
      --import-success-tint: rgba(67, 160, 71, 0.14);
      /* Un plan d'architecte est dessiné pour du papier : l'aperçu garde un fond clair dans les deux thèmes. */
      --import-paper: #ffffff;
      --import-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.45);

      position: fixed;
      inset: 0;
      background: var(--arch-ui-overlay);
      backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      font-family: var(--arch-ui-font);
      color: var(--arch-ui-text);
      animation: fadeIn 0.2s ease-out;
    }

    /* Teintes dérivées des couleurs du thème quand le navigateur sait les mélanger. */
    @supports (color: color-mix(in srgb, red 50%, blue)) {
      :host {
        --import-accent-tint: color-mix(in srgb, var(--arch-ui-accent) 12%, transparent);
        --import-danger-tint: color-mix(in srgb, var(--arch-ui-danger) 12%, transparent);
        --import-warning-tint: color-mix(in srgb, var(--arch-ui-warning) 14%, transparent);
        --import-success-tint: color-mix(in srgb, var(--arch-ui-success) 14%, transparent);
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.98); }
      to { opacity: 1; transform: scale(1); }
    }

    .modal-card {
      background: var(--arch-ui-surface);
      color: var(--arch-ui-text);
      border: 1px solid var(--arch-ui-border);
      border-radius: var(--arch-ui-radius);
      width: 620px;
      max-width: 94vw;
      max-height: 92vh;
      display: flex;
      flex-direction: column;
      box-shadow: var(--import-shadow);
      overflow: hidden;
    }

    /* Focus initial sur la boîte de dialogue elle-même : pas d'anneau, l'ombre reste celle de la carte. */
    .modal-card:focus,
    .modal-card:focus-visible {
      outline: none;
      box-shadow: var(--import-shadow);
    }

    .modal-header {
      padding: 18px 24px;
      border-bottom: 1px solid var(--arch-ui-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .modal-title-group {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }

    .modal-icon {
      font-size: 1.6rem;
    }

    .modal-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      margin: 0;
    }

    .modal-subtitle {
      font-size: 0.8rem;
      color: var(--arch-ui-text-muted);
      margin: 2px 0 0 0;
    }

    button {
      font-family: inherit;
    }

    .btn-close {
      flex: none;
      background: transparent;
      border: none;
      color: var(--arch-ui-text-muted);
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
      padding: 6px;
      border-radius: 6px;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .btn-close:hover {
      color: var(--arch-ui-text);
      background: var(--arch-ui-surface-2);
    }

    .modal-body {
      padding: 22px 24px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    /* Zone de dépôt (glisser-déposer) */
    .drop-zone {
      border: 2px dashed var(--arch-ui-border);
      background: var(--arch-ui-bg);
      border-radius: 14px;
      padding: 24px 20px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      cursor: pointer;
      transition: border-color 0.2s ease, background-color 0.2s ease;
      position: relative;
    }

    .drop-zone:hover,
    .drop-zone.dragover {
      border-color: var(--arch-ui-accent);
      background: var(--import-accent-tint);
    }

    .drop-icon {
      font-size: 2.4rem;
    }

    .drop-text {
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--arch-ui-text);
    }

    .drop-subtext {
      font-size: 0.8rem;
      color: var(--arch-ui-text-muted);
    }

    .drop-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 4px;
      flex-wrap: wrap;
      justify-content: center;
    }

    .btn-action-small {
      background: var(--arch-ui-surface-2);
      color: var(--arch-ui-text);
      border: 1px solid var(--arch-ui-border);
      border-radius: 8px;
      padding: 6px 12px;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: border-color 0.2s ease;
    }

    .btn-action-small:hover {
      border-color: var(--arch-ui-accent);
    }

    /* Aperçu du plan chargé */
    .preview-card {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 12px;
      padding: 12px;
      display: flex;
      gap: 16px;
      align-items: center;
    }

    .preview-thumb {
      width: 100px;
      height: 75px;
      border-radius: 8px;
      object-fit: contain;
      border: 1px solid var(--arch-ui-border);
      background: var(--import-paper);
    }

    .preview-meta {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .preview-title {
      font-size: 0.92rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      overflow-wrap: anywhere;
    }

    .preview-badge {
      font-size: 0.72rem;
      padding: 2px 7px;
      background: var(--import-magic-tint);
      color: var(--arch-ui-text);
      border: 1px solid var(--import-magic);
      border-radius: 9999px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .preview-dimensions {
      font-size: 0.8rem;
      color: var(--arch-ui-text-muted);
      font-family: ui-monospace, SFMono-Regular, monospace;
    }

    .btn-change-image {
      background: transparent;
      border: 1px solid var(--arch-ui-border);
      color: var(--arch-ui-text-muted);
      border-radius: 6px;
      padding: 4px 8px;
      font-size: 0.75rem;
      cursor: pointer;
      width: fit-content;
      margin-top: 4px;
      flex: none;
    }

    .btn-change-image:hover {
      color: var(--arch-ui-text);
      border-color: var(--arch-ui-text-muted);
    }

    /* Interprétation vectorielle (SVG) */
    .svg-interpret-box {
      background: var(--import-magic-tint);
      border: 1.5px solid var(--import-magic);
      border-radius: 12px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .svg-box-header {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .svg-box-icon {
      font-size: 1.5rem;
    }

    .svg-box-title {
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      overflow-wrap: anywhere;
    }

    .svg-box-subtitle {
      font-size: 0.8rem;
      color: var(--arch-ui-text-muted);
      margin-top: 2px;
    }

    .svg-mode-selector {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .svg-choice-card {
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 12px 14px;
      cursor: pointer;
      display: flex;
      gap: 12px;
      align-items: flex-start;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    .svg-choice-card:hover {
      border-color: var(--import-magic);
    }

    .svg-choice-card.selected {
      border-color: var(--import-magic);
      box-shadow: inset 0 0 0 1px var(--import-magic);
    }

    .svg-choice-radio {
      margin-top: 3px;
      accent-color: var(--import-magic);
    }

    .svg-choice-content {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .svg-choice-title {
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      cursor: pointer;
    }

    .badge-magic {
      font-size: 0.7rem;
      padding: 2px 7px;
      background: var(--import-magic-tint);
      color: var(--arch-ui-text);
      border: 1px solid var(--import-magic);
      border-radius: 9999px;
      font-weight: 700;
    }

    .svg-choice-desc {
      font-size: 0.78rem;
      color: var(--arch-ui-text-muted);
      line-height: 1.35;
    }

    .svg-pills-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 4px 0 0;
      padding: 0;
      list-style: none;
    }

    .stat-pill {
      font-size: 0.75rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--arch-ui-text);
      border: 1px solid var(--arch-ui-border);
    }

    .stat-pill.wall {
      background: var(--import-accent-tint);
      border-color: var(--arch-ui-accent);
    }

    .stat-pill.door {
      background: var(--import-warning-tint);
      border-color: var(--arch-ui-warning);
    }

    .stat-pill.window {
      background: var(--import-success-tint);
      border-color: var(--arch-ui-success);
    }

    .stat-pill.room {
      background: var(--import-magic-tint);
      border-color: var(--import-magic);
    }

    .stat-pill.label {
      background: var(--import-label-tint);
      border-color: var(--import-label-color);
    }

    .checkbox-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 6px;
      font-size: 0.8rem;
      color: var(--arch-ui-text);
    }

    .checkbox-wrap input {
      accent-color: var(--import-magic);
      cursor: pointer;
    }

    .checkbox-wrap label {
      cursor: pointer;
    }

    /* Cases à cocher des éléments et des calques à importer */
    .import-categories-box {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 10px 12px;
      margin-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .categories-title {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }

    .categories-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .category-toggle {
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-border);
      border-radius: 8px;
      padding: 5px 10px;
      font-size: 0.82rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--arch-ui-text-muted);
      transition: border-color 0.15s ease, background-color 0.15s ease;
      user-select: none;
    }

    .category-toggle:hover {
      border-color: var(--import-magic);
      color: var(--arch-ui-text);
    }

    .category-toggle.active {
      background: var(--import-magic-tint);
      border-color: var(--import-magic);
      color: var(--arch-ui-text);
      font-weight: 600;
    }

    .category-toggle input[type="checkbox"] {
      accent-color: var(--import-magic);
      cursor: pointer;
      margin: 0;
    }

    .cat-count {
      font-size: 0.75rem;
      color: var(--arch-ui-text-muted);
      font-family: ui-monospace, SFMono-Regular, monospace;
    }

    /* Notes : information, avertissement, erreur (texte du thème sur fond teinté) */
    .ignored-note,
    .warn-note,
    .error-box {
      color: var(--arch-ui-text);
      line-height: 1.4;
      border: 1px solid;
    }

    .ignored-note,
    .warn-note {
      font-size: 0.76rem;
      border-radius: 6px;
      padding: 5px 8px;
      margin-top: 4px;
    }

    .ignored-note {
      background: var(--import-accent-tint);
      border-color: var(--arch-ui-accent);
    }

    .warn-note {
      background: var(--import-warning-tint);
      border-color: var(--arch-ui-warning);
    }

    .error-box {
      font-size: 0.82rem;
      background: var(--import-danger-tint);
      border-color: var(--arch-ui-danger);
      border-radius: 10px;
      padding: 10px 12px;
    }

    /* Méthode d'étalonnage */
    .section-title {
      font-size: 0.88rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .calibrate-options {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .option-card {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 12px 14px;
      cursor: pointer;
      display: flex;
      gap: 12px;
      align-items: flex-start;
      transition: border-color 0.2s ease, background-color 0.2s ease;
    }

    .option-card:hover {
      border-color: var(--arch-ui-accent);
    }

    .option-card.selected {
      border-color: var(--arch-ui-accent);
      background: var(--import-accent-tint);
      box-shadow: inset 0 0 0 1px var(--arch-ui-accent);
    }

    .option-card.static {
      cursor: default;
    }

    .option-radio {
      margin-top: 3px;
      cursor: pointer;
      accent-color: var(--arch-ui-accent);
    }

    .option-content {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .option-title {
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
      cursor: pointer;
    }

    .option-badge {
      font-size: 0.7rem;
      padding: 2px 6px;
      background: var(--import-success-tint);
      color: var(--arch-ui-text);
      border-radius: 9999px;
      border: 1px solid var(--arch-ui-success);
      font-weight: 600;
    }

    .option-desc {
      font-size: 0.78rem;
      color: var(--arch-ui-text-muted);
      line-height: 1.35;
    }

    .input-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 8px;
      flex-wrap: wrap;
    }

    .input-label {
      font-size: 0.82rem;
      color: var(--arch-ui-text-muted);
    }

    .dimension-input {
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-border);
      border-radius: 6px;
      color: var(--arch-ui-text);
      padding: 6px 10px;
      font: inherit;
      font-size: 0.95rem;
      font-weight: 700;
      width: 100px;
      text-align: center;
      outline: none;
    }

    .dimension-input:focus {
      border-color: var(--arch-ui-accent);
      box-shadow: var(--arch-ui-focus-ring);
    }

    .dimension-input.invalid {
      border-color: var(--arch-ui-danger);
    }

    .unit-tag {
      font-size: 0.85rem;
      color: var(--arch-ui-text-muted);
      font-weight: 600;
    }

    .field-error {
      color: var(--arch-ui-text);
      font-size: 0.8rem;
      font-weight: 600;
      margin-top: 6px;
      padding-left: 8px;
      border-left: 3px solid var(--arch-ui-danger);
    }

    .footprint-info {
      font-size: 0.76rem;
      color: var(--arch-ui-text-muted);
      margin-top: 6px;
      font-family: ui-monospace, SFMono-Regular, monospace;
    }

    /* Calque & opacité */
    .slider-row {
      display: flex;
      align-items: center;
      gap: 14px;
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 10px 14px;
    }

    .slider-label {
      font-size: 0.82rem;
      color: var(--arch-ui-text);
      min-width: 130px;
    }

    .slider-input {
      flex: 1;
      min-width: 0;
      cursor: pointer;
      accent-color: var(--arch-ui-accent);
    }

    .slider-val {
      font-size: 0.82rem;
      color: var(--arch-ui-text);
      font-weight: 700;
      min-width: 44px;
      text-align: right;
    }

    .modal-footer {
      padding: 16px 24px;
      border-top: 1px solid var(--arch-ui-border);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 12px;
    }

    .footer-note {
      margin-right: auto;
      font-size: 0.78rem;
      color: var(--arch-ui-text-muted);
    }

    .btn-cancel {
      background: transparent;
      color: var(--arch-ui-text);
      border: 1px solid var(--arch-ui-border);
      border-radius: 8px;
      padding: 8px 16px;
      font-size: 0.88rem;
      cursor: pointer;
      transition: background-color 0.2s ease;
    }

    .btn-cancel:hover {
      background: var(--arch-ui-surface-2);
    }

    .btn-confirm {
      background: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
      border: 1px solid var(--arch-ui-accent);
      border-radius: 8px;
      padding: 8px 20px;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: filter 0.2s ease;
    }

    /* Dégradé violet → bleu foncés : texte blanc lisible dans les deux thèmes. */
    .btn-confirm.btn-magic {
      background: linear-gradient(135deg, #7e22ce 0%, #2563eb 100%);
      border-color: var(--import-magic);
      color: #ffffff;
    }

    .btn-confirm:hover:not(:disabled) {
      filter: brightness(1.08);
    }

    .btn-confirm:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .file-input {
      display: none;
    }

    /*
     * Région annoncée aux lecteurs d'écran, toujours présente : une région live insérée avec son texte
     * n'est pas lue de façon fiable. Hors du flux (position absolue) : elle ne crée aucun espacement.
     */
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      overflow: hidden;
      clip: rect(0 0 0 0);
      clip-path: inset(50%);
      white-space: nowrap;
    }

    /* Anneau de focus en contour pour les commandes natives (certains navigateurs ignorent leur ombre). */
    input[type='checkbox']:focus-visible,
    input[type='radio']:focus-visible,
    input[type='range']:focus-visible {
      outline: 2px solid var(--arch-ui-accent);
      outline-offset: 2px;
      box-shadow: none;
    }

    .preview-card.column {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }

    .preview-card.dragover {
      border-color: var(--arch-ui-accent);
      box-shadow: inset 0 0 0 1px var(--arch-ui-accent);
    }

    .preview-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }

    .preview-icon {
      font-size: 2rem;
    }

    .preview-figure {
      height: 220px;
      background: var(--import-paper);
      border: 1px solid var(--arch-ui-border);
      border-radius: 8px;
      overflow: hidden;
    }

    .preview-figure svg {
      display: block;
      width: 100%;
      height: 100%;
    }

    /* Éléments détectés superposés au plan (toujours sur fond papier clair) */
    .ov-wall {
      stroke: #0284c7;
      stroke-width: 3px;
      stroke-linecap: round;
      vector-effect: non-scaling-stroke;
    }

    .ov-opening {
      stroke-width: 5px;
      vector-effect: non-scaling-stroke;
    }

    .ov-opening.door {
      stroke: #d97706;
    }

    .ov-opening.window {
      stroke: #059669;
    }

    .ov-room {
      fill: rgba(168, 85, 247, 0.18);
      stroke: rgba(147, 51, 234, 0.75);
      stroke-width: 1px;
      vector-effect: non-scaling-stroke;
    }

    .ov-footprint {
      fill: none;
      stroke: #dc2626;
      stroke-width: 1.5px;
      stroke-dasharray: 6 4;
      vector-effect: non-scaling-stroke;
    }

    .preview-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin: 0;
      padding: 0;
      list-style: none;
      font-size: 0.72rem;
      color: var(--arch-ui-text-muted);
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .swatch {
      display: inline-block;
      width: 14px;
      height: 4px;
      border-radius: 2px;
    }

    .swatch.wall { background: #0284c7; }
    .swatch.door { background: #d97706; }
    .swatch.window { background: #059669; }
    .swatch.room { background: rgba(147, 51, 234, 0.75); height: 8px; }
    .swatch.footprint { background: transparent; border-top: 2px dashed #dc2626; height: 0; }

    .busy-box {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 0.85rem;
      color: var(--arch-ui-text);
      background: var(--import-accent-tint);
      border: 1px solid var(--arch-ui-accent);
      border-radius: 10px;
      padding: 10px 12px;
    }

    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid var(--arch-ui-border);
      border-top-color: var(--arch-ui-accent);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      flex-shrink: 0;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .category-toggle.disabled,
    .svg-choice-card.disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .category-toggle.disabled input,
    .svg-choice-card.disabled .svg-choice-title {
      cursor: not-allowed;
    }

    @media (prefers-reduced-motion: reduce) {
      :host,
      .spinner {
        animation: none;
      }
    }

    /* Téléphone : la modale occupe tout l'écran, le contenu défile entre l'en-tête et le pied. */
    @media (max-width: 600px) {
      .modal-card {
        width: 100%;
        max-width: 100%;
        height: 100%;
        max-height: 100%;
        border: none;
        border-radius: 0;
      }

      .modal-header,
      .modal-footer {
        padding: 12px 16px;
      }

      .modal-body {
        padding: 16px;
        flex: 1;
      }

      .modal-footer {
        flex-wrap: wrap;
      }

      .footer-note {
        flex-basis: 100%;
      }

      .preview-card {
        flex-wrap: wrap;
      }

      .preview-figure {
        height: 180px;
      }

      .svg-interpret-box {
        padding: 12px;
      }

      .svg-choice-card,
      .option-card {
        padding: 10px;
        gap: 8px;
      }

      .slider-row {
        flex-wrap: wrap;
      }

      .slider-label {
        min-width: 0;
        flex-basis: 100%;
      }
    }
  `];let Z=ea;re([j({type:String})],Z.prototype,"currentLevel");re([j({attribute:!1})],Z.prototype,"initialSvg");re([j({attribute:!1})],Z.prototype,"initialFile");re([$()],Z.prototype,"source");re([$()],Z.prototype,"busy");re([$()],Z.prototype,"error");re([$()],Z.prototype,"hint");re([$()],Z.prototype,"detection");re([$()],Z.prototype,"result");re([$()],Z.prototype,"detectPending");re([$()],Z.prototype,"excludedLayers");re([$()],Z.prototype,"svgImportMode");re([$()],Z.prototype,"keepSvgBackground");re([$()],Z.prototype,"importOptions");re([$()],Z.prototype,"calibrateMode");re([$()],Z.prototype,"widthText");re([$()],Z.prototype,"opacity");re([$()],Z.prototype,"isDragOver");Ce("home-architect-import-modal",Z);const ed=/^[A-Za-z_][A-Za-z0-9_]*$/,td=/^(?:y|n|yes|no|true|false|on|off|null)$/i,id=new Set(["sensor","climate","input_number","number","counter"]),rd={light:{"--state-light-active-color":"#facc15"},switch:{"--state-switch-active-color":"#38bdf8"}},ad={"--state-icon-color":"#cbd5e1","--state-inactive-color":"#94a3b8"},Eo={background:"rgba(15, 23, 42, 0.85)",border:"1px solid rgba(56, 189, 248, 0.5)","border-radius":"8px",padding:"2px 8px","font-size":"11px","font-weight":"700",color:"#38bdf8"},nd={...Eo,border:"1px solid rgba(245, 158, 11, 0.5)",color:"#f59e0b"};function Do(n){let e='"';const t=String(n??"");for(let i=0;i<t.length;i++){const r=t.charCodeAt(i),a=t[i];if(r>=55296&&r<=56319&&i+1<t.length){const l=t.charCodeAt(i+1);if(l>=56320&&l<=57343){e+=a+t[i+1],i++;continue}}switch(a){case"\\":e+="\\\\";continue;case'"':e+='\\"';continue;case`
`:e+="\\n";continue;case"\r":e+="\\r";continue;case"	":e+="\\t";continue}const s=r<32||r>=127&&r<=159||r===8232||r===8233||r===65279||r>=55296&&r<=57343||r===65534||r===65535;e+=s?`\\u${r.toString(16).padStart(4,"0")}`:a}return`${e}"`}function od(n){return`# ${String(n??"").replace(/[\x00-\x1f\x7f-\x9f\u2028\u2029]+/g," ").trim()}`}function mr(n){return ed.test(n)&&!td.test(n)?n:Do(n)}function gr(n){return n===null?"null":typeof n=="boolean"?n?"true":"false":typeof n=="number"?Number.isFinite(n)?String(n):"0":Do(n)}function fr(n){return typeof n=="object"&&n!==null&&!Array.isArray(n)}function Or(n,e){const t=" ".repeat(e);if(Array.isArray(n)){const i=[];for(const r of n)if(fr(r)||Array.isArray(r)){const a=Or(r,e+2);if(a.length===0){i.push(`${t}- ${Array.isArray(r)?"[]":"{}"}`);continue}a[0]=`${t}- ${a[0].slice(e+2)}`,i.push(...a)}else i.push(`${t}- ${gr(r)}`);return i}if(fr(n)){const i=[];for(const[r,a]of Object.entries(n))if(a!==void 0)if(Array.isArray(a)||fr(a)){const s=Or(a,e+2);s.length===0?i.push(`${t}${mr(r)}: ${Array.isArray(a)?"[]":"{}"}`):i.push(`${t}${mr(r)}:`,...s)}else i.push(`${t}${mr(r)}: ${gr(a)}`);return i}return[`${t}${gr(n)}`]}function _n(n){return`${Or(n,0).join(`
`)}
`}function kn(n){return od(`Home Architect — ${n.name||n.id}`)}function $n(n,e,t){return n==="navigate"?e.navigationPath?{action:n,navigation_path:e.navigationPath}:{action:t}:{action:n}}function sd(n,e){const{left:t,top:i}=Ue.worldToPercentage(n.position,e),r=Ri(n.entityId),a=Qo(n.entityId),s=id.has(r),l={type:s?"state-label":"state-icon",entity:n.entityId};return r==="climate"&&(l.attribute="current_temperature"),!s&&n.mdiIcon&&(l.icon=n.mdiIcon),n.customName&&(l.title=n.customName),l.tap_action=$n(n.tapAction??a,n,a),l.hold_action=$n(n.holdAction??"more-info",n,"more-info"),l.style={top:`${i}%`,left:`${t}%`,transform:"translate(-50%, -50%)",...s?r==="climate"?nd:Eo:{...ad,...rd[r]}},l}class Sn{static buildPictureElementsConfig(e,t){const i=Ue.resolveExportFrame(e,t.frame),r=(e.bindings||[]).filter(a=>a&&a.position&&typeof a.entityId=="string"&&a.entityId.includes(".")).map(a=>sd(a,i));return{type:"picture-elements",title:t.title??e.name??"",image:t.imageUrl,elements:r}}static generatePictureElementsYaml(e,t){return`${kn(e)}
${_n(this.buildPictureElementsConfig(e,t))}`}static generateHomeArchitectCardYaml(e,t){const i={type:"custom:home-architect-card",project_id:e.id,view_mode:t?.viewMode??"2d",show_header:t?.showHeader??!0,height:t?.height??"520px"};return`${kn(e)}
${_n(i)}`}}st("fr",{"export.title":"Exporter le plan vers Lovelace","export.subtitle":"Générez une carte interactive pour votre tableau de bord Home Assistant","export.close":"Fermer","export.close_busy":"Fermeture impossible pendant la publication","export.tabs_label":"Type d'export","export.tab.picture_elements":"Carte Picture-Elements (Native)","export.tab.custom_card":"Carte 2D/3D (Intégrée)","export.tab.raw_files":"Fichiers & Sauvegarde","export.stats.label":"Résumé du plan","export.stats.rooms_one":"pièce","export.stats.rooms_other":"pièces","export.stats.lights_one":"lumière","export.stats.lights_other":"lumières","export.stats.radars_one":"détecteur","export.stats.radars_other":"détecteurs","export.stats.sensors_one":"capteur / temp.","export.stats.sensors_other":"capteurs / temp.","export.stats.switches_one":"prise / switch","export.stats.switches_other":"prises / switchs","export.stats.furniture_one":"meuble","export.stats.furniture_other":"meubles","export.save.never_title":"Ce plan n'est pas encore sauvegardé sur le serveur","export.save.dirty_title":"Modifications non sauvegardées","export.save.never_text":"La carte intégrée ne le trouvera pas et la publication est impossible tant que le plan n'est pas sauvegardé.","export.save.dirty_text":"La carte intégrée affiche la dernière version sauvegardée. Sauvegardez pour que les deux cartes affichent le même plan.","export.save.button":"Sauvegarder le plan","export.confirm.publish":"Le plan publié sera remplacé par l'état actuel du plan. Les tableaux de bord qui l'utilisent afficheront immédiatement la nouvelle version.","export.confirm.publish_freeze":"Le cadre actuel sera figé : recollez ensuite le code YAML.","export.confirm.unpublish":"L'URL publiée cessera de fonctionner : les cartes picture-elements qui l'utilisent afficheront une image cassée. Une nouvelle publication créera une nouvelle URL.","export.confirm.reframe":"Le cadre sera recalculé sur le contenu actuel et le plan publié sera mis à jour avec ce cadre : les positions changent, il faudra recoller le nouveau code YAML dans vos tableaux de bord.","export.confirm.ok":"Confirmer","export.confirm.cancel":"Annuler","export.publish.title":"Publier le plan","export.publish.hint":"Home Assistant sert le plan publié **sans authentification**, à une adresse secrète impossible à deviner : ne la partagez pas. Le plan publié n'est mis à jour que lorsque vous cliquez sur « Publier ».","export.publish.published_with_background":"Publié le {date} (avec image de fond)","export.publish.published_without_background":"Publié le {date} (sans image de fond)","export.publish.not_published":"Pas encore publié.","export.publish.external_background":"L'image de fond est une URL externe : elle n'apparaîtra pas dans la carte picture-elements (une image SVG affichée par Lovelace ne charge aucune ressource externe). Importez l'image dans le plan pour pouvoir l'inclure.","export.include_background":"Inclure l'image de fond","export.publish.public_warning":"**URL publique :** toute personne qui obtient l'URL pourra voir cette image (plan d'architecte, photo…).","export.publish.without_background":"Seuls les murs, pièces, ouvertures et meubles sont publiés.","export.publish.legacy_title":"Ancien fichier public détecté : `{path}`","export.publish.legacy_text":"Il est réécrit à chaque publication et reste accessible sans authentification sous une adresse devinable. Remplacez-le dans vos tableaux de bord par le nouveau code YAML, puis cliquez sur « {unpublish} » et republiez : il sera supprimé (une copie retouchée hors de l'outil est conservée dans `/config/home_architect/backups/`).","export.publish.legacy_id_hint":"Si un ancien fichier `/local/plan_{id}.svg` existe dans `/config/www`, il sera lui aussi mis à jour à chaque publication.","export.publish.publishing":"Publication…","export.publish.update":"Mettre à jour le plan publié","export.publish.publish":"Publier le plan","export.publish.unpublishing":"Dépublication…","export.publish.unpublish":"Dépublier","export.publish.admin_only":"Seul un administrateur peut publier ou mettre à jour le plan.","export.frame.title":"Cadre d'export","export.frame.hint":"Les positions des entités sont exprimées en pourcentage de ce cadre ({width} × {height} m).","export.frame.frozen":"Il est figé : vos modifications du plan ne décalent pas les cartes déjà collées.","export.frame.not_frozen":"Il sera figé à la prochaine publication, pour que les cartes déjà collées restent alignées.","export.frame.not_kept":"Le cadre de la publication actuelle n'a pas été conservé dans le plan : le code YAML ci-dessous peut ne pas correspondre au plan publié. Mettez à jour le plan publié pour figer le cadre, puis recollez le code YAML.","export.frame.out_of_frame":"Le plan dépasse le cadre figé : les éléments hors cadre seront coupés ou mal placés. Recadrez pour l'agrandir.","export.frame.stale":"Le plan publié utilise un nouveau cadre : recollez le nouveau code YAML dans vos tableaux de bord (les positions des entités ont changé).","export.frame.reframe_and_publish":"Recadrer sur le plan actuel et republier","export.frame.reframe":"Recadrer sur le plan actuel","export.code.title":"Code Lovelace","export.code.picture_title":"Code YAML Picture-Elements","export.code.card_title":"Code Lovelace YAML","export.code.copy":"Copier le YAML","export.code.copied":"Copié !","export.code.no_entities":"Aucune entité n'est placée sur le plan : la carte affichera le plan seul (`elements: []`).","export.code.publish_first":"Publiez le plan pour obtenir le code de la carte picture-elements (il référence l'URL publiée).","export.copy.footer":"Copier le YAML dans le presse-papiers","export.copy.footer_done":"Copié dans le presse-papiers !","export.copy.manual":"Copie automatique impossible dans ce navigateur : le code est sélectionné ci-dessous, copiez-le avec Ctrl+C (⌘C) ou le menu « Copier ».","export.copy.manual_label":"Code YAML à copier","export.guide.picture_title":"Comment installer cette carte dans Home Assistant :","export.guide.picture_step1":"Sauvegardez puis **publiez** le plan (l'image est servie par Home Assistant, aucun fichier à copier).","export.guide.picture_step2":"Cliquez sur **{button}**.","export.guide.picture_step3":"Dans votre tableau de bord, cliquez sur **Modifier le tableau de bord** > **Ajouter une carte** > **Manuel**, collez le code et enregistrez.","export.guide.picture_step4":"Après une modification du plan, cliquez sur **{button}** : l'URL reste la même et les tableaux de bord se mettent à jour.","export.guide.card_title":"Installation rapide :","export.guide.card_step1":"Sauvegardez le plan (la carte lit la version sauvegardée).","export.guide.card_step2":"Dans Lovelace, cliquez sur **Modifier le tableau de bord** > **Ajouter une carte** > **Manuel**, collez ce code YAML et enregistrez.","export.card.intro_title":"Carte 2D & 3D temps réel, sans publication","export.card.intro":"Cette carte utilise directement le moteur de rendu Home Architect et lit le plan **sauvegardé** sur votre serveur (aucune URL publique). Elle affiche votre plan en 2D ou en **3D isométrique**, anime les capteurs en temps réel, et se met à jour à chaque sauvegarde du plan.","export.card.view_mode":"Mode de vue par défaut :","export.card.view_2d":"Vue 2D","export.card.view_3d":"Vue 3D Isométrique","export.files.svg_title":"Fichier vectoriel SVG","export.files.svg_hint":"Idéal pour ouvrir dans Inkscape, Illustrator ou imprimer (même cadre que le plan publié).","export.files.download_svg":"Télécharger le SVG","export.files.backup_title":"Sauvegarde complète du projet (JSON)","export.files.backup_hint":"Murs, pièces, ouvertures, meubles, entités et image de fond. Réimportable depuis la fenêtre d'import (fichier .json).","export.files.download_backup":"Télécharger la sauvegarde JSON","export.files.preparing":"Préparation…","export.notice.published":"Plan publié : copiez le code YAML ci-dessous.","export.notice.published_new_frame":"Plan publié avec le nouveau cadre : recollez le code YAML.","export.notice.unpublished":"Plan dépublié : l'ancienne URL ne fonctionne plus.","export.notice.copied":"Code YAML copié dans le presse-papiers.","export.notice.svg_without_background":"SVG téléchargé sans l'image de fond (image indisponible).","export.notice.backup_without_background":"Sauvegarde téléchargée sans l'image de fond (image indisponible).","export.notice.backup_done":"Sauvegarde du projet téléchargée.","export.notice.download_failed":"Téléchargement impossible : {error}","export.error.no_background":"Aucune image de fond téléversée pour ce plan.","export.error.background_unavailable":"Image de fond introuvable ou illisible sur le serveur : décochez « Inclure l'image de fond » ou réimportez l'image.","export.error.background_too_large":"Image de fond trop volumineuse pour être incluse ({size} une fois encodée, maximum {max}).","export.error.background_format":"Format d'image de fond non pris en charge (PNG, JPEG, WebP, GIF ou SVG attendu) : décochez « Inclure l'image de fond ».","export.error.background_type":"Type de l'image de fond inconnu.","export.error.too_large_with_background":"{message} Décochez « Inclure l'image de fond » ou allégez l'image.","export.error.not_found":"Ce plan n'existe pas encore sur le serveur : sauvegardez-le, puis réessayez.","export.error.invalid_svg":"Le serveur a refusé le SVG généré (format non valide).","export.error.write_failed":"Le serveur n'a pas pu écrire le plan publié (voir le journal de Home Assistant).","export.error.unknown_command":"Le serveur Home Architect n'est pas à jour : redémarrez Home Assistant pour terminer la mise à jour.","export.error.connection":"Connexion à Home Assistant indisponible : réessayez dans un instant.","export.unit.megabytes":"{value} Mo"});st("en",{"export.title":"Export the plan to a dashboard","export.subtitle":"Generate an interactive card for your Home Assistant dashboard","export.close":"Close","export.close_busy":"Can't close while publishing","export.tabs_label":"Export type","export.tab.picture_elements":"Picture elements card (native)","export.tab.custom_card":"2D/3D card (built in)","export.tab.raw_files":"Files & backup","export.stats.label":"Plan summary","export.stats.rooms_one":"room","export.stats.rooms_other":"rooms","export.stats.lights_one":"light","export.stats.lights_other":"lights","export.stats.radars_one":"detector","export.stats.radars_other":"detectors","export.stats.sensors_one":"sensor / temp.","export.stats.sensors_other":"sensors / temp.","export.stats.switches_one":"plug / switch","export.stats.switches_other":"plugs / switches","export.stats.furniture_one":"piece of furniture","export.stats.furniture_other":"pieces of furniture","export.save.never_title":"This plan hasn't been saved to the server yet","export.save.dirty_title":"Unsaved changes","export.save.never_text":"The built-in card won't find it, and it can't be published until the plan is saved.","export.save.dirty_text":"The built-in card shows the last saved version. Save so that both cards show the same plan.","export.save.button":"Save plan","export.confirm.publish":"The published plan will be replaced with the current state of the plan. Dashboards that use it will show the new version immediately.","export.confirm.publish_freeze":"The current frame will be locked: paste the YAML code again afterwards.","export.confirm.unpublish":"The published URL will stop working: picture elements cards that use it will show a broken image. Publishing again will create a new URL.","export.confirm.reframe":"The frame will be recalculated from the current content and the published plan will be updated with it: positions will change, so you will need to paste the new YAML code into your dashboards again.","export.confirm.ok":"Confirm","export.confirm.cancel":"Cancel","export.publish.title":"Publish the plan","export.publish.hint":'Home Assistant serves the published plan **without authentication**, at a secret address that cannot be guessed: do not share it. The published plan is only updated when you click "Publish".',"export.publish.published_with_background":"Published on {date} (with background image)","export.publish.published_without_background":"Published on {date} (without background image)","export.publish.not_published":"Not published yet.","export.publish.external_background":"The background image is an external URL: it will not appear in the picture elements card (an SVG image displayed by a dashboard does not load any external resource). Import the image into the plan to be able to include it.","export.include_background":"Include background image","export.publish.public_warning":"**Public URL:** anyone who gets hold of the URL will be able to see this image (architectural plan, photo…).","export.publish.without_background":"Only walls, rooms, openings and furniture are published.","export.publish.legacy_title":"Old public file detected: `{path}`","export.publish.legacy_text":'It is rewritten on every publication and remains accessible without authentication at a guessable address. Replace it in your dashboards with the new YAML code, then click "{unpublish}" and publish again: it will be deleted (a copy edited outside the tool is kept in `/config/home_architect/backups/`).',"export.publish.legacy_id_hint":"If an old `/local/plan_{id}.svg` file exists in `/config/www`, it will also be updated on every publication.","export.publish.publishing":"Publishing…","export.publish.update":"Update the published plan","export.publish.publish":"Publish the plan","export.publish.unpublishing":"Unpublishing…","export.publish.unpublish":"Unpublish","export.publish.admin_only":"Only an administrator can publish or update the plan.","export.frame.title":"Export frame","export.frame.hint":"Entity positions are expressed as a percentage of this frame ({width} × {height} m).","export.frame.frozen":"It is locked: changes to the plan will not shift cards you have already pasted.","export.frame.not_frozen":"It will be locked at the next publication, so that cards you have already pasted stay aligned.","export.frame.not_kept":"The frame of the current publication was not kept in the plan: the YAML code below may not match the published plan. Update the published plan to lock the frame, then paste the YAML code again.","export.frame.out_of_frame":"The plan extends beyond the locked frame: elements outside it will be cut off or misplaced. Reframe to enlarge it.","export.frame.stale":"The published plan uses a new frame: paste the new YAML code into your dashboards again (entity positions have changed).","export.frame.reframe_and_publish":"Reframe on the current plan and republish","export.frame.reframe":"Reframe on the current plan","export.code.title":"Dashboard code","export.code.picture_title":"Picture elements YAML code","export.code.card_title":"Dashboard YAML code","export.code.copy":"Copy YAML","export.code.copied":"Copied!","export.code.no_entities":"No entity is placed on the plan: the card will show the plan only (`elements: []`).","export.code.publish_first":"Publish the plan to get the picture elements card code (it references the published URL).","export.copy.footer":"Copy YAML to clipboard","export.copy.footer_done":"Copied to clipboard!","export.copy.manual":'Automatic copy is not available in this browser: the code is selected below, copy it with Ctrl+C (⌘C) or the "Copy" menu.',"export.copy.manual_label":"YAML code to copy","export.guide.picture_title":"How to add this card to Home Assistant:","export.guide.picture_step1":"Save, then **publish** the plan (the image is served by Home Assistant, there is no file to copy).","export.guide.picture_step2":"Click **{button}**.","export.guide.picture_step3":"In your dashboard, click **Edit dashboard** > **Add card** > **Manual**, paste the code and save.","export.guide.picture_step4":"After changing the plan, click **{button}**: the URL stays the same and dashboards update automatically.","export.guide.card_title":"Quick setup:","export.guide.card_step1":"Save the plan (the card reads the saved version).","export.guide.card_step2":"In your dashboard, click **Edit dashboard** > **Add card** > **Manual**, paste this YAML code and save.","export.card.intro_title":"Real-time 2D & 3D card, no publishing needed","export.card.intro":"This card uses the Home Architect rendering engine directly and reads the plan **saved** on your server (no public URL). It shows your plan in 2D or in **isometric 3D**, animates sensors in real time, and updates every time the plan is saved.","export.card.view_mode":"Default view mode:","export.card.view_2d":"2D view","export.card.view_3d":"Isometric 3D view","export.files.svg_title":"SVG vector file","export.files.svg_hint":"Ideal for opening in Inkscape or Illustrator, or for printing (same frame as the published plan).","export.files.download_svg":"Download SVG","export.files.backup_title":"Full project backup (JSON)","export.files.backup_hint":"Walls, rooms, openings, furniture, entities and background image. Can be re-imported from the import window (.json file).","export.files.download_backup":"Download JSON backup","export.files.preparing":"Preparing…","export.notice.published":"Plan published: copy the YAML code below.","export.notice.published_new_frame":"Plan published with the new frame: paste the YAML code again.","export.notice.unpublished":"Plan unpublished: the old URL no longer works.","export.notice.copied":"YAML code copied to clipboard.","export.notice.svg_without_background":"SVG downloaded without the background image (image unavailable).","export.notice.backup_without_background":"Backup downloaded without the background image (image unavailable).","export.notice.backup_done":"Project backup downloaded.","export.notice.download_failed":"Download failed: {error}","export.error.no_background":"No background image has been uploaded for this plan.","export.error.background_unavailable":'Background image missing or unreadable on the server: uncheck "Include background image" or import the image again.',"export.error.background_too_large":"Background image too large to be included ({size} once encoded, maximum {max}).","export.error.background_format":'Unsupported background image format (PNG, JPEG, WebP, GIF or SVG expected): uncheck "Include background image".',"export.error.background_type":"Unknown background image type.","export.error.too_large_with_background":'{message} Uncheck "Include background image" or use a lighter image.',"export.error.not_found":"This plan does not exist on the server yet: save it, then try again.","export.error.invalid_svg":"The server rejected the generated SVG (invalid format).","export.error.write_failed":"The server could not write the published plan (see the Home Assistant log).","export.error.unknown_command":"The Home Architect server is out of date: restart Home Assistant to finish the update.","export.error.connection":"Connection to Home Assistant unavailable: try again in a moment.","export.unit.megabytes":"{value} MB"});var ld=Object.defineProperty,te=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&ld(e,t,r),r};const ut=[{id:"picture_elements",icon:"🖼️",labelKey:"export.tab.picture_elements"},{id:"custom_card",icon:"🧊",labelKey:"export.tab.custom_card"},{id:"raw_files",icon:"💾",labelKey:"export.tab.raw_files"}],Cn={includeRooms:!0,includeWalls:!0,includeOpenings:!0,includeFurniture:!0,includeRoomLabels:!0,includeEntityMarkers:!1,backgroundColor:ts},Nt=/^data:image\//i,cd=3500,dd="button, [href], input, select, textarea, [tabindex]",ud=/(\*\*[^*]+\*\*|`[^`]+`)/;function Mn(n,e){return(n||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-+|-+$/g,"").toLowerCase().slice(0,60)||e}function xe(n,e){return o(n,e).split(ud).filter(t=>t!=="").map(t=>t.length>4&&t.startsWith("**")&&t.endsWith("**")?u`<strong>${t.slice(2,-2)}</strong>`:t.length>2&&t.startsWith("`")&&t.endsWith("`")?u`<code>${t.slice(1,-1)}</code>`:t)}function pd(n,e){let t="other";try{t=new Intl.PluralRules(it()).select(e)}catch{}return`${n}_${t==="one"?"one":"other"}`}function Tn(n){return o("export.unit.megabytes",{value:R(n/(1024*1024),{minimumFractionDigits:1,maximumFractionDigits:1})})}function In(){let n=document.activeElement;for(;n?.shadowRoot?.activeElement;)n=n.shadowRoot.activeElement;return n instanceof HTMLElement&&n!==document.body&&n!==document.documentElement?n:null}function hd(n,e){return!n||!e||n.user?.is_admin!==e.user?.is_admin||n.language!==e.language||n.locale?.language!==e.locale?.language||n.themes?.darkMode!==e.themes?.darkMode}class wt extends Error{constructor(e,t){super(o(e,t)),this.name="ExportError",this.key=e,this.params=t}}const ta=class ta extends ke{constructor(){super(),this.readOnly=!1,this.dirty=!1,this.activeTab="picture_elements",this.customCardViewMode="2d",this.publishInfo=null,this.localFrame=null,this.frameStale=!1,this.includeBackground=!1,this.downloadWithBackground=!0,this.confirmAction=null,this.busy=null,this.publishError=null,this.notice=null,this.copied=null,this.manualCopyText=null,this.frame=null,this.outOfFrame=!1,this.pictureYaml="",this.cardYaml="",this.returnFocusTarget=null,this.confirmOrigin=null,this.focusAfterBusy=null,this.initialFocusDone=!1,this.i18n=new $e(this),this.onKeyDown=e=>{if(e.key==="Escape"){if(e.defaultPrevented)return;if(e.preventDefault(),this.confirmAction){this.confirmAction=null;return}this.handleClose();return}e.key==="Tab"&&this.trapFocus(e)},this.onWindowKeyDown=e=>{if(e.key!=="Escape"||e.defaultPrevented||!this.isWriting)return;const t=We(e);t!==document.body&&t!==document.documentElement||(e.preventDefault(),this.dialogCard?.focus({preventScroll:!0}))},this.onBackdropMouseDown=e=>{e.composedPath()[0]===this&&e.preventDefault()},this.addEventListener("keydown",this.onKeyDown),this.addEventListener("mousedown",this.onBackdropMouseDown)}connectedCallback(){super.connectedCallback(),this.returnFocusTarget=In(),this.initialFocusDone=!1,window.addEventListener("keydown",this.onWindowKeyDown,!0)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.onWindowKeyDown,!0),clearTimeout(this.noticeTimer),clearTimeout(this.copiedTimer),this.focusAfterBusy=null,this.confirmOrigin=null;const e=this.returnFocusTarget;this.returnFocusTarget=null,e?.isConnected&&e.focus({preventScroll:!0})}shouldUpdate(e){return e.has(Fr)?!0:e.size===1&&e.has("hass")?hd(e.get("hass"),this.hass):!0}willUpdate(e){if(super.willUpdate(e),e.has("hass")&&Ge(this,this.hass),e.has("project")&&this.project){const t=e.get("project");!t||t.id!==this.project.id?(this.publishInfo=this.project.publish??null,this.includeBackground=this.publishInfo?.include_background??!1,this.localFrame=null,this.frameStale=!1,this.confirmAction=null,this.publishError=null,this.manualCopyText=null):t.publish!==this.project.publish&&(this.publishInfo=this.project.publish??null),this.project.exportFrame&&(this.localFrame=null)}this.project&&(e.has("project")||e.has("localFrame")||e.has("publishInfo")||e.has("customCardViewMode"))&&this.recomputeOutputs()}updated(e){super.updated(e);const t=this.renderRoot;if(!this.initialFocusDone&&this.dialogCard&&(this.initialFocusDone=!0,this.dialogCard.focus({preventScroll:!0})),e.has("activeTab")&&t.querySelector(`#export-tab-${this.activeTab}`)?.scrollIntoView?.({block:"nearest",inline:"nearest"}),e.has("manualCopyText")&&this.manualCopyText!==null){const i=t.querySelector("textarea.manual-copy");i&&(i.focus(),i.select(),i.setSelectionRange(0,i.value.length))}if(e.has("confirmAction")){if(this.confirmAction)t.querySelector(".confirm-ok")?.focus();else if(e.get("confirmAction")){const i=this.confirmOrigin;this.confirmOrigin=null,i?.isConnected&&(i.matches(":disabled")?this.focusAfterBusy=i:i.focus())}}if(this.dialogCard){const i=t.activeElement;if(i&&i!==this.dialogCard&&i.matches(":disabled")?(this.focusAfterBusy=i,this.dialogCard.focus({preventScroll:!0})):!i&&In()===null&&this.dialogCard.focus({preventScroll:!0}),this.focusAfterBusy&&!this.busy){const r=this.focusAfterBusy;this.focusAfterBusy=null,r.isConnected&&!r.matches(":disabled")&&t.activeElement===this.dialogCard&&r.focus({preventScroll:!0})}}}recomputeOutputs(){const e=this.project;this.frame=Ue.resolveExportFrame(e,this.localFrame);const t=Ue.contentBounds(e);this.outOfFrame=!!t&&!Ue.frameContains(this.frame,t),this.pictureYaml=this.publishInfo?Sn.generatePictureElementsYaml(e,{imageUrl:this.publishInfo.url,frame:this.frame}):"",this.cardYaml=Sn.generateHomeArchitectCardYaml(e,{viewMode:this.customCardViewMode})}focusableElements(){return[...this.renderRoot.querySelectorAll(dd)].filter(e=>e.tabIndex>=0&&!e.matches(":disabled")&&e.getClientRects().length>0)}trapFocus(e){const t=this.focusableElements(),i=this.renderRoot.activeElement;if(t.length===0){e.preventDefault(),this.dialogCard?.focus();return}const r=t[0],a=t[t.length-1];e.shiftKey&&(!i||i===r||i===this.dialogCard)?(e.preventDefault(),a.focus()):!e.shiftKey&&(!i||i===a)&&(e.preventDefault(),r.focus())}handleTabKeydown(e){const t=ut.findIndex(r=>r.id===this.activeTab);let i;switch(e.key){case"ArrowRight":i=(t+1)%ut.length;break;case"ArrowLeft":i=(t-1+ut.length)%ut.length;break;case"Home":i=0;break;case"End":i=ut.length-1;break;default:return}e.preventDefault(),this.selectTab(ut[i].id,!0)}async selectTab(e,t=!1){this.activeTab=e,t&&(await this.updateComplete,this.renderRoot.querySelector(`#export-tab-${e}`)?.focus())}askConfirmation(e){this.confirmOrigin=this.renderRoot.activeElement,this.confirmAction=e}get canEdit(){return!this.readOnly&&Mt(this.hass)}get isSavedOnServer(){return(this.project?.revision??0)>0}get isFrameFrozen(){return!!(this.localFrame||this.project?.exportFrame)}get isWriting(){return this.busy==="publish"||this.busy==="unpublish"}get hasEmbeddableBackground(){const e=this.project?.background;return!!e&&e.visible&&(!!e.assetId||Nt.test(e.imageUrl||""))}get hasExternalBackground(){const e=this.project?.background;return!!e&&e.visible&&!e.assetId&&!!e.imageUrl&&!Nt.test(e.imageUrl)}get backgroundThumbnail(){const e=this.project?.background;return this.backgroundSrc?this.backgroundSrc:e&&Nt.test(e.imageUrl||"")?e.imageUrl:void 0}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}handleClose(){this.isWriting||this.emit("close")}requestSave(){this.emit("save-requested")}showNotice(e,t){clearTimeout(this.noticeTimer),this.notice={kind:e,text:t},this.noticeTimer=setTimeout(()=>{this.notice=null},cd)}async loadBackgroundBlob(){const e=this.project.background;let t;if(e?.assetId)t=await es(this.hass,this.project.id,e.assetId);else if(e&&Nt.test(e.imageUrl||""))t=Mi(e.imageUrl);else throw new wt("export.error.no_background");return t.type||!e?.mimeType?t:new Blob([t],{type:e.mimeType})}async loadBackgroundDataUrl(){let e;try{e=await this.loadBackgroundBlob()}catch(r){throw r instanceof qe&&["not_connected","connection_lost","network_error","unauthorized"].includes(r.code)?r:(console.warn("[home-architect] Background image unreadable:",r),new wt("export.error.background_unavailable"))}const t=Math.ceil(e.size/3)*4;if(t>ma)throw new wt("export.error.background_too_large",{size:Tn(t),max:Tn(ma)});const i=Ue.embeddableDataUrl(await Kt(e));if(!i)throw new wt("export.error.background_format");return i}describeError(e,t=!1){if(e instanceof wt)return o(e.key,e.params);if(e instanceof Nr)return t?o("export.error.too_large_with_background",{message:e.message}):e.message;if(e instanceof qe)switch(e.code){case"not_found":return o("export.error.not_found");case"invalid_svg":return o("export.error.invalid_svg");case"write_failed":return o("export.error.write_failed");case"unknown_command":return o("export.error.unknown_command");case"connection_lost":case"not_connected":return o("export.error.connection");default:return e.message}return e instanceof Error?e.message:String(e)}async publish(){if(!(!this.canEdit||!this.isSavedOnServer||this.busy||!this.frame)){if(this.publishInfo&&this.confirmAction!=="publish"){this.askConfirmation("publish");return}this.confirmAction=null,await this.publishWithFrame(this.frame,!this.isFrameFrozen)}}async publishWithFrame(e,t){if(!this.canEdit||!this.isSavedOnServer||this.busy)return;this.busy="publish",this.publishError=null;const i=this.project,r=!!this.publishInfo,a=this.includeBackground&&this.hasEmbeddableBackground;try{const s=a?await this.loadBackgroundDataUrl():void 0,l=Ue.exportToSvg(i,{...Cn,includeBackground:a,backgroundDataUrl:s,frame:e}),c=await is(this.hass,i.id,l,{includeBackground:a});if(this.project?.id!==i.id)return;t&&(this.localFrame={...e},this.emit("export-frame-changed",{frame:{...e}}),r&&(this.frameStale=!0)),this.publishInfo=c,this.emit("project-published",{publish:c}),this.showNotice("success",o(t&&r?"export.notice.published_new_frame":"export.notice.published"))}catch(s){console.warn("[home-architect] Plan publication failed:",s),this.publishError={error:s,withBackground:a}}finally{this.busy=null}}async unpublishPlan(){if(!this.canEdit||this.busy||!this.publishInfo)return;if(this.confirmAction!=="unpublish"){this.askConfirmation("unpublish");return}this.confirmAction=null,this.busy="unpublish",this.publishError=null;const e=this.project.id;try{if(await rs(this.hass,e),this.emit("project-unpublished",{projectId:e}),this.project?.id!==e)return;this.publishInfo=null,this.frameStale=!1,this.showNotice("info",o("export.notice.unpublished"))}catch(t){console.warn("[home-architect] Plan unpublication failed:",t),this.publishError={error:t,withBackground:!1}}finally{this.busy=null}}async reframe(){if(!this.canEdit||this.busy)return;const e=!!this.publishInfo;if(e&&this.confirmAction!=="reframe"){this.askConfirmation("reframe");return}this.confirmAction=null;const t=Ue.computeContentFrame(this.project);if(e){await this.publishWithFrame(t,!0);return}this.localFrame=t,this.emit("export-frame-changed",{frame:t})}async copyText(e,t){let i=!1;if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")try{await navigator.clipboard.writeText(e),i=!0}catch{}if(i||(i=this.copyWithTextarea(e)),!i){this.manualCopyText=e;return}this.manualCopyText=null,this.copied=t,clearTimeout(this.copiedTimer),this.copiedTimer=setTimeout(()=>{this.copied=null},2500),this.showNotice("success",o("export.notice.copied"))}copyWithTextarea(e){const t=document.createElement("textarea");t.value=e,t.readOnly=!0,t.setAttribute("aria-hidden","true"),t.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;";const i=this.renderRoot.activeElement;this.renderRoot.appendChild(t);try{return t.focus({preventScroll:!0}),t.select(),t.setSelectionRange(0,e.length),document.execCommand("copy")}catch{return!1}finally{t.remove(),i?.focus({preventScroll:!0})}}async downloadSvg(){if(this.busy||!this.frame)return;this.busy="svg";const e=this.frame;try{let t,i=!1;if(this.downloadWithBackground&&this.hasEmbeddableBackground){try{t=Ue.embeddableDataUrl(await Kt(await this.loadBackgroundBlob()))??void 0}catch(a){console.warn("[home-architect] Background image not included in the SVG:",a)}i=!t}const r=Ue.exportToSvg(this.project,{...Cn,includeBackground:!!t,backgroundDataUrl:t,frame:e});yr(new Blob([r],{type:"image/svg+xml;charset=utf-8"}),`plan_${Mn(this.project.name,this.project.id)}.svg`),i&&this.showNotice("info",o("export.notice.svg_without_background"))}catch(t){console.warn("[home-architect] SVG download failed:",t),this.showNotice("error",o("export.notice.download_failed",{error:this.describeError(t)}))}finally{this.busy=null}}async downloadBackup(){if(!this.busy){this.busy="backup";try{const{revision:e,...t}=as(Oi(this.project));let i=!1;const r=t.background;if(r?.assetId)try{const l=await this.loadBackgroundBlob(),c=await Kt(l);if(!Nt.test(c))throw new wt("export.error.background_type");r.imageUrl=c;const d=l.type.split(";")[0].trim();d&&(r.mimeType=d),delete r.assetId}catch(l){console.warn("[home-architect] Background image not included in the backup:",l),i=!0}const a=JSON.stringify(t,null,2),s=new Date().toISOString().slice(0,10);yr(new Blob([a],{type:"application/json;charset=utf-8"}),`home-architect_${Mn(t.name,t.id)}_${s}.json`),this.showNotice(i?"info":"success",o(i?"export.notice.backup_without_background":"export.notice.backup_done"))}catch(e){console.warn("[home-architect] JSON backup failed:",e),this.showNotice("error",o("export.notice.download_failed",{error:this.describeError(e)}))}finally{this.busy=null}}}getEntitySummary(){const e=this.project?.bindings||[],t=e.filter(c=>c.entityId.startsWith("light.")).length,i=e.filter(c=>c.entityId.startsWith("binary_sensor.")).length,r=e.filter(c=>c.entityId.startsWith("sensor.")||c.entityId.startsWith("climate.")).length,a=e.filter(c=>c.entityId.startsWith("switch.")).length,s=this.project?.rooms?.length||0,l=this.project?.furniture?.length||0;return{lights:t,radars:i,sensors:r,switches:a,rooms:s,furniture:l,total:e.length}}formatDate(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return e;try{return t.toLocaleString(this.hass?.locale?.language||this.hass?.language||void 0)}catch{return t.toLocaleString()}}iconLabel(e,t){return u`<span aria-hidden="true">${e}</span><span>${t}</span>`}renderBanner(e,t,i,r){return u`
      <div class="banner ${e}" role=${r??"note"}>
        <span class="banner-icon" aria-hidden="true">${t}</span>
        <div class="banner-text">${i}</div>
      </div>
    `}renderStat(e,t,i,r=!1){return u`
      <div class="stat-badge ${r?"highlight":""}" role="listitem">
        <span aria-hidden="true">${e}</span>
        <span><strong>${R(i)}</strong> ${o(pd(t,i))}</span>
      </div>
    `}renderSaveState(){if(!this.canEdit||this.isSavedOnServer&&!this.dirty)return null;const e=!this.isSavedOnServer;return this.renderBanner("warning","💾",u`
      <div class="banner-title">${o(e?"export.save.never_title":"export.save.dirty_title")}</div>
      <div>${o(e?"export.save.never_text":"export.save.dirty_text")}</div>
      <div class="actions-row">
        <button class="btn-action" @click=${this.requestSave}>${this.iconLabel("💾",o("export.save.button"))}</button>
      </div>
    `)}renderConfirm(e){if(this.confirmAction!==e)return null;const t=e==="publish"?[o("export.confirm.publish"),this.isFrameFrozen?"":o("export.confirm.publish_freeze")].filter(Boolean).join(" "):o(e==="unpublish"?"export.confirm.unpublish":"export.confirm.reframe"),i=e==="publish"?()=>this.publish():e==="unpublish"?()=>this.unpublishPlan():()=>this.reframe(),r=`confirm-text-${e}`;return this.renderBanner("warning","❓",u`
      <div id=${r}>${t}</div>
      <div class="actions-row">
        <button class="btn-action confirm-ok ${e==="unpublish"?"danger":""}" aria-describedby=${r} @click=${i}>
          ${o("export.confirm.ok")}
        </button>
        <button class="btn-secondary" @click=${()=>{this.confirmAction=null}}>${o("export.confirm.cancel")}</button>
      </div>
    `)}renderPublishSection(){const e=this.publishInfo,t=this.canEdit&&this.isSavedOnServer&&!!this.hass&&!this.busy,i=!e&&kr(this.project.id)!==void 0,r=this.backgroundThumbnail,a=o("export.publish.unpublish");return u`
      <section class="section" aria-labelledby="export-publish-title">
        <h3 class="section-title" id="export-publish-title">
          <span class="section-num" aria-hidden="true">1</span><span>${o("export.publish.title")}</span>
        </h3>
        <p class="hint">${xe("export.publish.hint")}</p>

        <div class="status-line">
          ${e?u`
            <span aria-hidden="true">✅</span>
            ${o(e.include_background?"export.publish.published_with_background":"export.publish.published_without_background",{date:this.formatDate(e.published_at)})}<br />
            <code>${e.url}</code>
          `:u`<span aria-hidden="true">⚪</span> ${o("export.publish.not_published")}`}
        </div>

        ${this.hasExternalBackground?this.renderBanner("info","🌐",o("export.publish.external_background")):null}

        ${this.hasEmbeddableBackground&&this.canEdit?u`
          <label class="check-row">
            <input
              type="checkbox"
              aria-labelledby="export-include-bg-label"
              aria-describedby="export-include-bg-hint"
              .checked=${this.includeBackground}
              ?disabled=${!!this.busy}
              @change=${s=>{this.includeBackground=s.target.checked}}
            />
            ${r?u`<img class="bg-thumb" src=${r} alt="" />`:null}
            <div>
              <div class="config-label" id="export-include-bg-label">${o("export.include_background")}</div>
              <div class="hint" id="export-include-bg-hint">
                ${this.includeBackground?u`<span aria-hidden="true">⚠️</span> ${xe("export.publish.public_warning")}`:o("export.publish.without_background")}
              </div>
            </div>
          </label>
        `:null}

        ${e?.legacy_path?this.renderBanner("warning","⚠️",u`
          <div class="banner-title">${xe("export.publish.legacy_title",{path:e.legacy_path})}</div>
          <div>${xe("export.publish.legacy_text",{unpublish:a})}</div>
        `):null}

        ${i&&this.canEdit?u`
          <p class="hint">${xe("export.publish.legacy_id_hint",{id:this.project.id})}</p>
        `:null}

        ${this.renderConfirm("publish")}
        ${this.renderConfirm("unpublish")}

        ${this.canEdit?u`
          <div class="actions-row">
            <button class="btn-action" ?disabled=${!t} @click=${this.publish}>
              ${this.busy==="publish"?this.iconLabel("⏳",o("export.publish.publishing")):e?this.iconLabel("🔄",o("export.publish.update")):this.iconLabel("🚀",o("export.publish.publish"))}
            </button>
            ${e?u`
              <button class="btn-action danger" ?disabled=${!!this.busy} @click=${this.unpublishPlan}>
                ${this.busy==="unpublish"?this.iconLabel("⏳",o("export.publish.unpublishing")):this.iconLabel("🗑️",a)}
              </button>
            `:null}
          </div>
        `:u`<p class="hint">${o("export.publish.admin_only")}</p>`}

        ${this.publishError?this.renderBanner("error","⚠️",this.describeError(this.publishError.error,this.publishError.withBackground),"alert"):null}
      </section>
    `}renderFrameSection(){const e=this.frame;if(!e)return null;const t={minimumFractionDigits:1,maximumFractionDigits:1},i=R(e.maxX-e.minX,t),r=R(e.maxY-e.minY,t);return u`
      <section class="section" aria-labelledby="export-frame-title">
        <h3 class="section-title" id="export-frame-title">
          <span class="section-num" aria-hidden="true">2</span><span>${o("export.frame.title")}</span>
        </h3>
        <p class="hint">
          ${o("export.frame.hint",{width:i,height:r})}
          ${o(this.isFrameFrozen?"export.frame.frozen":"export.frame.not_frozen")}
        </p>

        ${this.publishInfo&&!this.isFrameFrozen?this.renderBanner("warning","📐",o("export.frame.not_kept")):null}
        ${this.outOfFrame?this.renderBanner("warning","📐",o("export.frame.out_of_frame")):null}
        ${this.frameStale?this.renderBanner("warning","🔁",o("export.frame.stale")):null}

        ${this.renderConfirm("reframe")}

        ${this.canEdit&&this.isFrameFrozen?u`
          <div class="actions-row">
            <button class="btn-action ghost" ?disabled=${!!this.busy||!!this.publishInfo&&!this.isSavedOnServer} @click=${this.reframe}>
              ${this.iconLabel("📐",o(this.publishInfo?"export.frame.reframe_and_publish":"export.frame.reframe"))}
            </button>
          </div>
        `:null}
      </section>
    `}renderCode(e,t,i){const r=this.copied===t;return u`
      <div class="code-container">
        <div class="code-header">
          <span>${i}</span>
          <button class="btn-copy ${r?"copied":""}" @click=${()=>this.copyText(e,t)}>
            ${r?u`<span class="copied-mark" aria-hidden="true">✓</span><span>${o("export.code.copied")}</span>`:this.iconLabel("📋",o("export.code.copy"))}
          </button>
        </div>
        <pre class="code-box" tabindex="0" role="region" aria-label=${i}><code>${e}</code></pre>
      </div>
    `}renderGuide(e,t,i){return u`
      <div class="guide-box">
        <h3 class="guide-title">${this.iconLabel(e,t)}</h3>
        <ol class="guide-steps" role="list">
          ${i.map((r,a)=>u`
            <li class="guide-step">
              <span class="guide-num" aria-hidden="true">${R(a+1)}</span>
              <div>${r}</div>
            </li>
          `)}
        </ol>
      </div>
    `}renderPictureElementsTab(){const e=(this.project.bindings||[]).length>0;return u`
      ${this.renderSaveState()}
      ${this.renderPublishSection()}
      ${this.renderFrameSection()}

      <section class="section" aria-labelledby="export-code-title">
        <h3 class="section-title" id="export-code-title">
          <span class="section-num" aria-hidden="true">3</span><span>${o("export.code.title")}</span>
        </h3>
        ${this.pictureYaml?u`
          ${e?null:u`<p class="hint">${xe("export.code.no_entities")}</p>`}
          ${this.renderCode(this.pictureYaml,"picture",o("export.code.picture_title"))}
        `:u`
          <p class="hint">${o("export.code.publish_first")}</p>
        `}
      </section>

      ${this.renderGuide("💡",o("export.guide.picture_title"),[xe("export.guide.picture_step1"),xe("export.guide.picture_step2",{button:o("export.code.copy")}),xe("export.guide.picture_step3"),xe("export.guide.picture_step4",{button:o("export.publish.update")})])}
    `}renderCustomCardTab(){const e=this.customCardViewMode==="2d";return u`
      ${this.renderSaveState()}

      <div class="guide-box">
        <h3 class="guide-title">${this.iconLabel("✨",o("export.card.intro_title"))}</h3>
        <p class="guide-text">${xe("export.card.intro")}</p>
      </div>

      <div class="config-row">
        <span class="config-label" id="export-view-mode-label">${o("export.card.view_mode")}</span>
        <div class="actions-row" role="group" aria-labelledby="export-view-mode-label">
          <button
            class="btn-action ${e?"":"ghost"}"
            aria-pressed=${e?"true":"false"}
            @click=${()=>{this.customCardViewMode="2d"}}
          >
            ${this.iconLabel("📐",o("export.card.view_2d"))}
          </button>
          <button
            class="btn-action ${e?"ghost":""}"
            aria-pressed=${e?"false":"true"}
            @click=${()=>{this.customCardViewMode="3d"}}
          >
            ${this.iconLabel("🧊",o("export.card.view_3d"))}
          </button>
        </div>
      </div>

      ${this.renderCode(this.cardYaml,"card",o("export.code.card_title"))}

      ${this.renderGuide("🚀",o("export.guide.card_title"),[xe("export.guide.card_step1"),xe("export.guide.card_step2")])}
    `}renderFilesTab(){return u`
      <div class="config-row">
        <div>
          <div class="config-label">${o("export.files.svg_title")}</div>
          <div class="hint">${o("export.files.svg_hint")}</div>
          ${this.hasEmbeddableBackground?u`
            <label class="check-row spaced">
              <input
                type="checkbox"
                .checked=${this.downloadWithBackground}
                @change=${e=>{this.downloadWithBackground=e.target.checked}}
              />
              <span class="hint">${o("export.include_background")}</span>
            </label>
          `:null}
        </div>
        <button class="btn-action" ?disabled=${!!this.busy} @click=${this.downloadSvg}>
          ${this.iconLabel("📐",o(this.busy==="svg"?"export.files.preparing":"export.files.download_svg"))}
        </button>
      </div>

      <div class="config-row">
        <div>
          <div class="config-label">${o("export.files.backup_title")}</div>
          <div class="hint">${o("export.files.backup_hint")}</div>
        </div>
        <button class="btn-action" ?disabled=${!!this.busy} @click=${this.downloadBackup}>
          ${this.iconLabel("💾",o(this.busy==="backup"?"export.files.preparing":"export.files.download_backup"))}
        </button>
      </div>
    `}renderTab(e){const t=this.activeTab===e.id;return u`
      <button
        class="tab-btn"
        role="tab"
        id="export-tab-${e.id}"
        aria-selected=${t?"true":"false"}
        aria-controls="export-tabpanel"
        tabindex=${t?"0":"-1"}
        @click=${()=>{this.selectTab(e.id)}}
      >
        ${this.iconLabel(e.icon,o(e.labelKey))}
      </button>
    `}render(){if(!this.project)return null;const e=this.getEntitySummary(),t=this.activeTab==="picture_elements"?this.pictureYaml:this.activeTab==="custom_card"?this.cardYaml:"",i=this.activeTab==="custom_card"?"card":"picture",r=this.copied===i,a=o(this.isWriting?"export.close_busy":"export.close"),s=this.notice;return u`
      <div
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-title"
        aria-describedby="export-subtitle"
        tabindex="-1"
        @click=${l=>l.stopPropagation()}
      >
        <!-- En-tête -->
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="modal-icon" aria-hidden="true">📤</span>
            <div>
              <h2 class="modal-title" id="export-title">${o("export.title")}</h2>
              <p class="modal-subtitle" id="export-subtitle">${o("export.subtitle")}</p>
            </div>
          </div>
          <button class="btn-close" ?disabled=${this.isWriting} @click=${this.handleClose} aria-label=${a} title=${a}>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <!-- Onglets -->
        <div class="tabs-nav" role="tablist" aria-label=${o("export.tabs_label")} @keydown=${this.handleTabKeydown}>
          ${ut.map(l=>this.renderTab(l))}
        </div>

        <!-- Corps de la modale -->
        <div class="modal-body">
          <!-- Résumé des entités liées -->
          <div class="stats-row" role="list" aria-label=${o("export.stats.label")}>
            ${this.renderStat("🏠","export.stats.rooms",e.rooms,!0)}
            ${this.renderStat("💡","export.stats.lights",e.lights)}
            ${this.renderStat("📡","export.stats.radars",e.radars)}
            ${this.renderStat("🌡️","export.stats.sensors",e.sensors)}
            ${this.renderStat("🔌","export.stats.switches",e.switches)}
            ${e.furniture>0?this.renderStat("🛋️","export.stats.furniture",e.furniture):null}
          </div>

          ${this.manualCopyText!==null?this.renderBanner("info","📋",u`
            <div>${o("export.copy.manual")}</div>
            <textarea class="manual-copy" readonly aria-label=${o("export.copy.manual_label")} .value=${this.manualCopyText}></textarea>
            <div class="actions-row">
              <button class="btn-secondary" @click=${()=>{this.manualCopyText=null}}>${o("export.close")}</button>
            </div>
          `):null}

          <div class="tab-panel" role="tabpanel" id="export-tabpanel" aria-labelledby="export-tab-${this.activeTab}">
            ${this.activeTab==="picture_elements"?this.renderPictureElementsTab():null}
            ${this.activeTab==="custom_card"?this.renderCustomCardTab():null}
            ${this.activeTab==="raw_files"?this.renderFilesTab():null}
          </div>
        </div>

        <!-- Notification flottante (région toujours présente pour être annoncée) -->
        <div class="toast-region" role="status" aria-live="polite" aria-atomic="true">
          ${s?u`
            <div class="floating-toast ${s.kind}">
              <span aria-hidden="true">${s.kind==="error"?"⚠️":s.kind==="success"?"✅":"ℹ️"}</span>
              <span>${s.text}</span>
            </div>
          `:null}
        </div>

        <!-- Pied de page -->
        <div class="modal-footer">
          <button class="btn-secondary" ?disabled=${this.isWriting} @click=${this.handleClose}>${o("export.close")}</button>
          ${t?u`
            <button
              class="btn-action large"
              @click=${()=>this.copyText(t,i)}
            >
              ${this.iconLabel(r?"✓":"📋",o(r?"export.copy.footer_done":"export.copy.footer"))}
            </button>
          `:null}
        </div>
      </div>
    `}};ta.styles=[Se,le`
    :host {
      --exp-shadow: var(--ha-arch-ui-shadow, 0 24px 48px -12px rgba(0, 0, 0, 0.45));
      position: fixed;
      inset: 0;
      background: var(--arch-ui-overlay);
      -webkit-backdrop-filter: blur(14px);
      backdrop-filter: blur(14px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      font-family: var(--arch-ui-font);
      color: var(--arch-ui-text);
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.98); }
      to { opacity: 1; transform: scale(1); }
    }

    .modal-card {
      position: relative;
      background: var(--arch-ui-surface);
      color: var(--arch-ui-text);
      border: 1px solid var(--arch-ui-border);
      border-radius: var(--arch-ui-radius);
      width: 720px;
      max-width: 94vw;
      max-height: 90vh;
      display: flex;
      flex-direction: column;
      box-shadow: var(--exp-shadow);
      overflow: hidden;
      animation: fadeIn 0.2s ease-out;
    }

    /* Focus initial porté par la fenêtre elle-même : pas d'anneau autour de toute la carte. */
    .modal-card:focus,
    .modal-card:focus-visible {
      outline: none;
      box-shadow: var(--exp-shadow);
    }

    .modal-header {
      padding: 16px 22px;
      border-bottom: 1px solid var(--arch-ui-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: var(--arch-ui-bg);
    }

    .modal-title-group {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }

    .modal-icon {
      font-size: 1.6rem;
    }

    .modal-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      margin: 0;
    }

    .modal-subtitle {
      font-size: 0.8rem;
      color: var(--arch-ui-text-muted);
      margin: 2px 0 0 0;
    }

    .btn-close {
      flex-shrink: 0;
      width: 36px;
      height: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: none;
      color: var(--arch-ui-text-muted);
      font-size: 20px;
      cursor: pointer;
      border-radius: 8px;
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .btn-close:hover:not(:disabled) {
      color: var(--arch-ui-text);
      background: var(--arch-ui-surface-2);
    }

    .btn-close:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    /* Onglets de navigation */
    .tabs-nav {
      display: flex;
      flex-wrap: wrap;
      background: var(--arch-ui-bg);
      border-bottom: 1px solid var(--arch-ui-border);
      padding: 0 16px;
      gap: 6px;
    }

    .tab-btn {
      padding: 12px 16px;
      font: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--arch-ui-text-muted);
      background: transparent;
      border: none;
      border-bottom: 3px solid transparent;
      border-radius: 6px 6px 0 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: color 0.2s ease, border-color 0.2s ease;
    }

    .tab-btn:hover {
      color: var(--arch-ui-text);
    }

    .tab-btn[aria-selected='true'] {
      color: var(--arch-ui-text);
      font-weight: 700;
      border-bottom-color: var(--arch-ui-accent);
    }

    /* Anneau de focus intérieur : la barre d'onglets défile (et rognerait un anneau extérieur) sur mobile. */
    .tab-btn:focus-visible {
      box-shadow: inset 0 0 0 2px var(--arch-ui-accent);
    }

    .modal-body {
      padding: 20px 24px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
      flex: 1;
    }

    .tab-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    /* Résumé du plan */
    .stats-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 10px 14px;
    }

    .stat-badge {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 0.82rem;
      padding: 4px 10px;
      border-radius: 6px;
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-border);
      color: var(--arch-ui-text);
    }

    .stat-badge.highlight {
      border-color: var(--arch-ui-accent);
    }

    /* Sections (publication, cadre, code) */
    .section {
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 14px 16px;
    }

    .section-title {
      margin: 0;
      font-size: 0.92rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .hint {
      font-size: 0.8rem;
      color: var(--arch-ui-text-muted);
      line-height: 1.45;
      margin: 0;
    }

    .hint code,
    .banner code,
    .status-line code,
    .guide-step code {
      background: var(--arch-ui-surface-2);
      color: var(--arch-ui-text);
      padding: 1px 6px;
      border-radius: 4px;
      font-family: ui-monospace, SFMono-Regular, monospace;
      font-size: 0.78rem;
      word-break: break-all;
    }

    .status-line {
      font-size: 0.84rem;
      color: var(--arch-ui-text);
      line-height: 1.5;
    }

    .actions-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }

    /* Section Actions / Configuration */
    .config-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 10px 14px;
    }

    .config-label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--arch-ui-text);
    }

    .check-row {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      cursor: pointer;
      user-select: none;
    }

    .check-row.spaced {
      margin-top: 8px;
    }

    .check-row input {
      accent-color: var(--arch-ui-accent);
      width: 16px;
      height: 16px;
      margin-top: 2px;
      cursor: pointer;
      flex-shrink: 0;
    }

    .bg-thumb {
      width: 64px;
      height: 48px;
      object-fit: cover;
      border-radius: 6px;
      border: 1px solid var(--arch-ui-border);
      flex-shrink: 0;
    }

    /* Boutons : action principale (couleur primaire du thème), neutre, destructive */
    .btn-action {
      background: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
      border: 1px solid var(--arch-ui-accent);
      border-radius: 8px;
      padding: 8px 16px;
      font: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: box-shadow 0.2s ease, background-color 0.2s ease, color 0.2s ease;
      text-decoration: none;
    }

    .btn-action:hover:not(:disabled) {
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
    }

    /* Le survol ne masque pas l'anneau de focus clavier. */
    .btn-action:focus-visible:not(:disabled) {
      box-shadow: var(--arch-ui-focus-ring);
    }

    .btn-action:disabled,
    .btn-secondary:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .btn-action.large {
      padding: 10px 22px;
      font-size: 0.92rem;
      font-weight: 700;
    }

    .btn-action.danger {
      background: var(--arch-ui-surface);
      border-color: var(--arch-ui-danger);
      color: var(--arch-ui-text);
    }

    .btn-action.danger:hover:not(:disabled) {
      background: var(--arch-ui-danger);
      color: var(--arch-ui-accent-text);
    }

    .btn-action.ghost {
      background: var(--arch-ui-surface);
      border-color: var(--arch-ui-border);
      color: var(--arch-ui-text);
    }

    .btn-action.ghost:hover:not(:disabled) {
      border-color: var(--arch-ui-accent);
    }

    .btn-secondary {
      background: var(--arch-ui-surface-2);
      color: var(--arch-ui-text);
      border: 1px solid var(--arch-ui-border);
      border-radius: 8px;
      padding: 8px 16px;
      font: inherit;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      transition: border-color 0.2s ease;
    }

    .btn-secondary:hover:not(:disabled) {
      border-color: var(--arch-ui-text-muted);
    }

    /* Zone de code YAML */
    .code-container {
      position: relative;
      display: flex;
      flex-direction: column;
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid var(--arch-ui-border);
      background: var(--arch-ui-surface);
    }

    .code-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 14px;
      background: var(--arch-ui-surface-2);
      border-bottom: 1px solid var(--arch-ui-border);
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .btn-copy {
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-border);
      color: var(--arch-ui-text);
      border-radius: 6px;
      padding: 4px 10px;
      font: inherit;
      font-size: 0.8rem;
      font-weight: 600;
      text-transform: none;
      letter-spacing: normal;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
    }

    .btn-copy:hover {
      border-color: var(--arch-ui-accent);
    }

    /* Copie réussie : liseré et coche de la couleur de succès, texte du thème (contraste garanti). */
    .btn-copy.copied {
      border-color: var(--arch-ui-success);
    }

    .copied-mark {
      color: var(--arch-ui-success);
      font-weight: 700;
    }

    pre.code-box {
      margin: 0;
      padding: 14px 16px;
      max-height: 280px;
      overflow: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.82rem;
      line-height: 1.5;
      color: var(--arch-ui-text);
      white-space: pre;
    }

    /* Zone défilante focalisable : anneau intérieur (le conteneur arrondi rogne tout débordement). */
    pre.code-box:focus-visible {
      box-shadow: inset 0 0 0 2px var(--arch-ui-accent);
    }

    textarea.manual-copy {
      width: 100%;
      box-sizing: border-box;
      min-height: 140px;
      background: var(--arch-ui-bg);
      color: var(--arch-ui-text);
      border: 1px solid var(--arch-ui-accent);
      border-radius: 8px;
      padding: 10px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.8rem;
      resize: vertical;
    }

    /* Guide pas-à-pas */
    .guide-box {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-left: 4px solid var(--arch-ui-accent);
      border-radius: 10px;
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .guide-title {
      margin: 0;
      font-size: 0.86rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .guide-text {
      font-size: 0.82rem;
      color: var(--arch-ui-text);
      line-height: 1.45;
      margin: 0;
    }

    .guide-steps {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .guide-step {
      font-size: 0.8rem;
      color: var(--arch-ui-text);
      line-height: 1.45;
      display: flex;
      gap: 8px;
    }

    .guide-num,
    .section-num {
      background: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
      border-radius: 50%;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.72rem;
      font-weight: bold;
      flex-shrink: 0;
    }

    .guide-num {
      margin-top: 2px;
    }

    .modal-footer {
      padding: 14px 24px;
      border-top: 1px solid var(--arch-ui-border);
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 10px;
      background: var(--arch-ui-bg);
    }

    /* Bandeaux d'information / d'avertissement : texte du thème, couleur d'état en liseré */
    .banner {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 10px;
      font-size: 0.82rem;
      line-height: 1.45;
      background: var(--arch-ui-surface);
      border: 1px solid var(--arch-ui-border);
      border-left: 4px solid var(--arch-ui-info);
      color: var(--arch-ui-text);
      animation: fadeIn 0.2s ease-out;
    }

    .banner.info {
      border-left-color: var(--arch-ui-info);
    }

    .banner.warning {
      border-left-color: var(--arch-ui-warning);
    }

    .banner.error {
      border-left-color: var(--arch-ui-danger);
    }

    .banner-icon {
      font-size: 1.2rem;
      flex-shrink: 0;
      line-height: 1.2;
    }

    .banner-text {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .banner-title {
      font-weight: 700;
      font-size: 0.86rem;
    }

    /* Notification flottante (région annoncée par les lecteurs d'écran), couleurs inversées */
    .toast-region {
      position: absolute;
      top: 18px;
      left: 0;
      right: 0;
      display: flex;
      justify-content: center;
      padding: 0 16px;
      z-index: 200;
      pointer-events: none;
    }

    .floating-toast {
      max-width: 100%;
      box-sizing: border-box;
      padding: 10px 22px;
      border-radius: 12px;
      font-size: 0.88rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      animation: popToast 0.25s ease-out;
      background: var(--arch-ui-text);
      color: var(--arch-ui-surface);
      border-left: 4px solid var(--arch-ui-info);
    }

    .floating-toast.success {
      border-left-color: var(--arch-ui-success);
    }

    .floating-toast.error {
      border-left-color: var(--arch-ui-danger);
    }

    @keyframes popToast {
      from { transform: translateY(-10px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    /* Petits écrans : la fenêtre occupe tout l'écran, les onglets défilent horizontalement. */
    @media (max-width: 600px) {
      .modal-card {
        width: 100%;
        max-width: 100%;
        height: 100%;
        max-height: 100%;
        border: none;
        border-radius: 0;
      }

      .modal-header {
        padding: 12px 14px;
        padding-top: max(12px, env(safe-area-inset-top));
      }

      .modal-icon {
        display: none;
      }

      .tabs-nav {
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 0 8px;
      }

      .tabs-nav::-webkit-scrollbar {
        display: none;
      }

      .tab-btn {
        white-space: nowrap;
        padding: 12px 10px;
      }

      .modal-body {
        padding: 14px;
      }

      .modal-footer {
        padding: 12px 14px;
        padding-bottom: max(12px, env(safe-area-inset-bottom));
      }
    }
  `];let X=ta;te([j({type:Object})],X.prototype,"project");te([j({type:Object})],X.prototype,"hass");te([j({type:String})],X.prototype,"backgroundSrc");te([j({type:Boolean})],X.prototype,"readOnly");te([j({type:Boolean})],X.prototype,"dirty");te([$()],X.prototype,"activeTab");te([$()],X.prototype,"customCardViewMode");te([$()],X.prototype,"publishInfo");te([$()],X.prototype,"localFrame");te([$()],X.prototype,"frameStale");te([$()],X.prototype,"includeBackground");te([$()],X.prototype,"downloadWithBackground");te([$()],X.prototype,"confirmAction");te([$()],X.prototype,"busy");te([$()],X.prototype,"publishError");te([$()],X.prototype,"notice");te([$()],X.prototype,"copied");te([$()],X.prototype,"manualCopyText");te([Bs(".modal-card")],X.prototype,"dialogCard");Ce("home-architect-export-modal",X);const md="home_architect",gd=1,Ai="drafts",fd=3e3;let Pe=null;function bd(){if(Pe)return Pe;const n=new Promise(e=>{let t=!1,i;const r=a=>{if(t){a?.close();return}t=!0,clearTimeout(i),e(a)};try{if(typeof indexedDB>"u"||!indexedDB){r(null);return}i=setTimeout(()=>r(null),fd);const a=indexedDB.open(md,gd);a.onupgradeneeded=()=>{const s=a.result;s.objectStoreNames.contains(Ai)||s.createObjectStore(Ai,{keyPath:"projectId"})},a.onsuccess=()=>{const s=a.result;s.onversionchange=()=>{s.close(),Pe===n&&(Pe=null)},s.onclose=()=>{Pe===n&&(Pe=null)},r(s)},a.onerror=()=>r(null)}catch{r(null)}});return Pe=n,n.then(e=>{!e&&Pe===n&&(Pe=null)}),n}async function Ui(n,e,t,i){const r=bd(),a=await r;return a?new Promise(s=>{try{let l;try{l=a.transaction(Ai,n)}catch(p){throw Pe===r&&(Pe=null),p}const c=e(l.objectStore(Ai));let d=i;c.onsuccess=()=>{d=t(c.result)},l.oncomplete=()=>s(d),l.onerror=()=>s(i),l.onabort=()=>s(i)}catch{s(i)}}):i}function zo(n){if(typeof n!="object"||n===null)return null;const e=n;if(typeof e.projectId!="string"||!no.test(e.projectId)||typeof e.project!="object"||e.project===null)return null;const t=Oi({...e.project,id:e.projectId}),i=e.baseRevision;return{projectId:e.projectId,project:t,savedAt:typeof e.savedAt=="string"?e.savedAt:new Date(0).toISOString(),baseRevision:typeof i=="number"&&Number.isInteger(i)&&i>=0?i:null}}function En(n,e){if(!n||typeof n.id!="string"||!no.test(n.id))return Promise.resolve(!1);let t;try{t={projectId:n.id,project:JSON.parse(JSON.stringify(n)),savedAt:new Date().toISOString(),baseRevision:typeof e=="number"&&Number.isInteger(e)&&e>=0?e:null}}catch{return Promise.resolve(!1)}return Ui("readwrite",i=>i.put(t),()=>!0,!1)}function Dn(n){return Ui("readonly",e=>e.get(n),zo,null)}function Vt(n){return Ui("readwrite",e=>e.delete(n),()=>{},void 0)}function Ao(){return Ui("readonly",n=>n.getAll(),n=>(Array.isArray(n)?n:[]).map(zo).filter(e=>e!==null).sort((e,t)=>t.savedAt.localeCompare(e.savedAt)),[])}var vd=Object.defineProperty,ae=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&vd(e,t,r),r};const pt=Object.freeze([...$r,Ti]),zn=200,An=64,Ze=["save","load"],br="save-load-title",Pn="save-load-tabpanel";function Rn(n){const e=n?Date.parse(n):NaN;return Number.isFinite(e)?e:0}function On(n){return n instanceof qe||n instanceof Error?n.message:String(n)}function xd(n,e){const t=new Map;for(const i of n)t.set(i.id,{id:i.id,name:i.name,category:i.category,updatedAt:i.updated_at,counts:{...i.counts},onServer:!0,revision:i.revision});for(const i of e){const r=t.get(i.projectId);if(r){r.draftSavedAt=i.savedAt,r.draftBaseRevision=i.baseRevision;continue}const a=i.project;t.set(i.projectId,{id:i.projectId,name:a.name,category:a.category,updatedAt:i.savedAt,counts:{walls:a.walls.length,rooms:a.rooms.length,bindings:a.bindings.length,furniture:(a.furniture??[]).length},onServer:!1,draftSavedAt:i.savedAt,draftBaseRevision:i.baseRevision})}return[...t.values()].sort((i,r)=>Rn(r.updatedAt)-Rn(i.updatedAt))}function yd(n){return os(n)?.icon??Ti.icon}function Le(n){return o("ui.saveload.quoted",{name:n})}function wd(n){const e=it(),t=n?.locale?.language??n?.language;return typeof t=="string"&&t.toLowerCase().startsWith(e)?t:e==="fr"?"fr-FR":"en-US"}const ia=class ia extends ke{constructor(){super(...arguments),this.mode="save",this.readOnly=!1,this.dirtyProjectIds=[],this.activeTab="save",this.planName="",this.planCategory=we,this.customCategoryName="",this.rows=[],this.listState="loading",this.listError=null,this.actionError=null,this.searchQuery="",this.pendingDeleteId=null,this.deletingId=null,this.pendingLoadId=null,this.i18n=new $e(this),this.formInitialized=!1,this.listRequest=0,this.listHadHass=!0,this.returnFocusTo=null,this.handleKeyDown=e=>{if(e.key==="Escape"&&!e.isComposing){e.preventDefault(),e.stopPropagation(),this.pendingDeleteId||this.pendingLoadId?(this.pendingDeleteId=null,this.pendingLoadId=null):this.handleClose();return}if(e.key!=="Tab")return;const t=this.renderRoot.querySelector(".modal-card");if(!t)return;const i=ji(t);if(i.length===0){e.preventDefault();return}const r=this.shadowRoot?.activeElement,a=i[0],s=i[i.length-1];!r||!i.includes(r)?(e.preventDefault(),a.focus()):e.shiftKey&&r===a?(e.preventDefault(),s.focus()):!e.shiftKey&&r===s&&(e.preventDefault(),a.focus())}}connectedCallback(){super.connectedCallback(),this.returnFocusTo=Tt(),this.addEventListener("keydown",this.handleKeyDown),this.hasUpdated&&this.listState==="loading"&&this.refreshList()}disconnectedCallback(){super.disconnectedCallback(),this.listRequest++,this.removeEventListener("keydown",this.handleKeyDown);const e=this.returnFocusTo;this.returnFocusTo=null,e?.isConnected&&e!==document.body&&e.focus({preventScroll:!0})}firstUpdated(){this.refreshList(),this.focusInitial()}updated(e){e.has("hass")&&!e.get("hass")&&this.hass&&(this.listError||!this.listHadHass)&&this.refreshList()}willUpdate(e){e.has("hass")&&(!this.hasAttribute("scheme")||e.get("hass")?.themes!==this.hass?.themes)&&Ge(this,this.hass),e.has("mode")&&(this.activeTab=this.mode==="load"?"load":"save"),!this.formInitialized&&this.project&&(this.formInitialized=!0,this.initForm(this.project))}initForm(e){if(this.mode==="duplicate"){this.planName=o("panel.persist.copy_name",{name:e.name||o("ui.saveload.default_plan_name")});const i=e.category??kr(e.id)??we;let r=i;i==="rdc"?r="etage1":i==="sous-sol"?r="rdc":i==="etage1"?r="etage2":i==="etage2"&&(r="etage3"),this.planCategory=r,this.customCategoryName="";return}this.planName=e.name||o("ui.saveload.default_plan_name");const t=e.category??kr(e.id)??we;Jt(t)||t===Et?(this.planCategory=t,this.customCategoryName=""):(this.planCategory=Et,this.customCategoryName=t)}get isReadOnly(){return this.readOnly||!Mt(this.hass)}focusInitial(){const e=this.activeTab==="load"?".list-toolbar .form-input":this.isReadOnly?".tab-btn.active":"#plan-name",t=this.renderRoot.querySelector(e);t?.focus({preventScroll:!0}),t instanceof HTMLInputElement&&t.id==="plan-name"&&t.select()}async refreshList(){const e=++this.listRequest;this.listHadHass=!!this.hass,this.listState="loading",this.listError=null;const t=Ao();let i=[],r=null;try{i=await Sr(this.hass)}catch(s){r=On(s)}const a=await t;e===this.listRequest&&(this.rows=xd(i,a),this.listError=r,this.listState="ready")}get selectedCategory(){return this.planCategory!==Et?this.planCategory:this.customCategoryName.trim().slice(0,An)||Et}handleSave(e){if(this.isReadOnly)return;const t=(this.planName.trim()||o("ui.saveload.untitled")).slice(0,zn);this.dispatchEvent(new CustomEvent("save-confirmed",{detail:{name:t,category:this.selectedCategory,saveAs:e},bubbles:!0,composed:!0}))}loadWarning(e){const t=new Set(this.dirtyProjectIds??[]),i=this.project;return i&&i.id===e.id&&t.has(e.id)?o("ui.saveload.warn_reload_current",{name:Le(e.name)}):i&&i.id!==e.id&&t.has(i.id)?o("ui.saveload.warn_lose_current",{current:Le(i.name),name:Le(e.name)}):t.has(e.id)?o("ui.saveload.warn_replace_memory",{name:Le(e.name)}):null}requestLoad(e){if(this.pendingDeleteId=null,this.actionError=null,this.loadWarning(e)&&this.pendingLoadId!==e.id){this.pendingLoadId=e.id;return}this.pendingLoadId=null,this.dispatchEvent(new CustomEvent("load-project",{detail:{projectId:e.id},bubbles:!0,composed:!0}))}canDelete(e){return!e.onServer||!this.isReadOnly}requestDelete(e){this.pendingLoadId=null,this.actionError=null,this.pendingDeleteId=e.id}async confirmDelete(e){if(!(this.deletingId||!this.canDelete(e))){this.deletingId=e.id,this.actionError=null;try{e.onServer&&await ns(this.hass,e.id),await Vt(e.id),this.rows=this.rows.filter(t=>t.id!==e.id),this.pendingDeleteId=null,e.onServer&&this.dispatchEvent(new CustomEvent("project-deleted",{detail:{projectId:e.id},bubbles:!0,composed:!0}))}catch(t){this.actionError=o("ui.saveload.delete_failed",{name:Le(e.name),error:On(t)})}finally{this.deletingId=null}}}handleClose(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}selectTab(e,t=!1){this.activeTab=e,t&&this.updateComplete.then(()=>this.renderRoot.querySelector(`#save-load-tab-${e}`)?.focus())}handleTabKeyDown(e){const t=Ze.indexOf(this.activeTab);let i;switch(e.key){case"ArrowRight":i=Ze[(t+1)%Ze.length];break;case"ArrowLeft":i=Ze[(t-1+Ze.length)%Ze.length];break;case"Home":i=Ze[0];break;case"End":i=Ze[Ze.length-1];break;default:return}e.preventDefault(),this.selectTab(i,!0)}handleCategoryKeyDown(e){if(this.isReadOnly)return;const t=Math.max(0,pt.findIndex(r=>r.id===this.planCategory));let i;switch(e.key){case"ArrowRight":case"ArrowDown":i=(t+1)%pt.length;break;case"ArrowLeft":case"ArrowUp":i=(t-1+pt.length)%pt.length;break;case"Home":i=0;break;case"End":i=pt.length-1;break;default:return}e.preventDefault(),this.planCategory=pt[i].id,this.updateComplete.then(()=>this.renderRoot.querySelector('.category-card[aria-checked="true"]')?.focus())}formatDate(e){const t=e?Date.parse(e):NaN;if(!Number.isFinite(t))return o("ui.saveload.unknown_date");const i={day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"};try{return new Date(t).toLocaleString(wd(this.hass),i)}catch{return new Date(t).toLocaleString(void 0,i)}}draftBadge(e){const t=this.formatDate(e.draftSavedAt),i=e.draftBaseRevision;let r;return e.onServer?r=typeof i=="number"&&typeof e.revision=="number"&&i<e.revision?"outdated":"unsent":this.listError?r="unreachable":typeof i=="number"?r="deleted":r="local_only",{text:o(`ui.saveload.draft.${r}`,{date:t}),title:o(`ui.saveload.draft.${r}_tooltip`)}}renderMetric(e,t,i){return u`
      <li class="metric-badge">
        <span aria-hidden="true">${e}</span>
        <strong>${R(i)}</strong>
        <span>${ft(t,i)}</span>
      </li>
    `}quantity(e,t){return o("ui.saveload.quantity",{count:R(t),noun:ft(e,t)})}renderSaveTab(){const e=this.isReadOnly,t=this.project,i=t?this.rows.find(s=>s.id===t.id&&s.onServer):void 0,r=this.selectedCategory,a=this.rows.filter(s=>s.onServer&&s.id!==t?.id&&s.category===r);return u`
      ${e?u`
        <div class="banner banner-warning" role="status">
          <span aria-hidden="true">🔒</span>
          <span class="banner-text">${o("ui.saveload.read_only")}</span>
        </div>
      `:_}

      <!-- Formulaire Sauvegarde -->
      <div class="form-group">
        <label class="form-label" for="plan-name">
          <span aria-hidden="true">🏷️</span>
          <span>${o("ui.saveload.name_label")}</span>
        </label>
        <input
          id="plan-name"
          type="text"
          class="form-input"
          maxlength=${zn}
          .value=${this.planName}
          ?disabled=${e}
          @input=${s=>this.planName=s.target.value}
          @keydown=${s=>{s.key==="Enter"&&!s.isComposing&&this.handleSave(!1)}}
          placeholder=${o("ui.saveload.name_placeholder")}
        />
      </div>

      <div class="form-group">
        <span class="form-label" id="plan-category-label">
          <span aria-hidden="true">🏢</span>
          <span>${o("ui.saveload.category_label")}</span>
        </span>
        <div
          class="categories-grid"
          role="radiogroup"
          aria-labelledby="plan-category-label"
          aria-disabled=${e?"true":"false"}
          @keydown=${this.handleCategoryKeyDown}
        >
          ${pt.map(s=>{const l=this.planCategory===s.id;return u`
              <button
                type="button"
                class="category-card ${l?"selected":""}"
                role="radio"
                aria-checked=${l?"true":"false"}
                tabindex=${l?0:-1}
                ?disabled=${e}
                @click=${()=>{e||(this.planCategory=s.id)}}
              >
                <span class="cat-icon" aria-hidden="true">${s.icon}</span>
                <span>${s.label}</span>
              </button>
            `})}
        </div>

        ${this.planCategory===Et?u`
          <div style="margin-top: 8px;">
            <input
              type="text"
              class="form-input"
              maxlength=${An}
              .value=${this.customCategoryName}
              ?disabled=${e}
              aria-label=${o("ui.saveload.custom_category")}
              @input=${s=>this.customCategoryName=s.target.value}
              placeholder=${o("ui.saveload.custom_category_placeholder")}
            />
          </div>
        `:_}
      </div>

      ${!e&&i?u`
        <div class="banner banner-info">
          <span aria-hidden="true">ℹ️</span>
          <span class="banner-text">${o("ui.saveload.already_saved",{date:this.formatDate(i.updatedAt)})}</span>
        </div>
      `:_}

      ${!e&&a.length>0?u`
        <div class="banner banner-info">
          <span aria-hidden="true">🏢</span>
          <span class="banner-text">${o("ui.saveload.siblings",{category:Le(be(r)),plans:a.map(s=>Le(s.name)).join(", ")})}</span>
        </div>
      `:_}

      <!-- Résumé du contenu -->
      <div class="form-group">
        <span class="form-label" id="plan-contents-label">
          <span aria-hidden="true">📊</span>
          <span>${o("ui.saveload.contents_label")}</span>
        </span>
        <ul class="metrics-summary" aria-labelledby="plan-contents-label">
          ${this.renderMetric("🧱","ui.saveload.noun.walls",t?.walls?.length||0)}
          ${this.renderMetric("📐","ui.saveload.noun.rooms",t?.rooms?.length||0)}
          ${this.renderMetric("🚪","ui.saveload.noun.openings",t?.openings?.length||0)}
          ${this.renderMetric("⚡","ui.saveload.noun.ha_entities",t?.bindings?.length||0)}
          ${this.renderMetric("🛋️","ui.saveload.noun.furniture",t?.furniture?.length||0)}
        </ul>
      </div>
    `}renderRow(e){const t=e.id===this.project?.id,i=this.deletingId===e.id,r=this.pendingLoadId===e.id?this.loadWarning(e):null,a=this.pendingDeleteId===e.id,{walls:s,rooms:l,furniture:c,bindings:d}=e.counts,p=this.draftBadge(e),h=e.name||o("ui.saveload.untitled"),m=u`<span aria-hidden="true">•</span>`;let g;return e.onServer?g=o("ui.saveload.confirm_delete_server",{name:Le(h)}):this.listError?g=o("ui.saveload.confirm_delete_local_unreachable",{name:Le(h)}):g=o("ui.saveload.confirm_delete_local",{name:Le(h)}),t&&(g+=` ${o("ui.saveload.confirm_delete_open")}`),u`
      <li class="project-entry">
        <div class="project-item ${t?"current":""}">
          <div class="project-info">
            <div class="project-title-row">
              <span class="project-cat-badge">
                <span aria-hidden="true">${yd(e.category)}</span>
                <span>${be(e.category)}</span>
              </span>
              <span class="project-name" title=${e.name}>${h}</span>
              ${t?u`<span class="current-badge">${o("ui.saveload.open_badge")}</span>`:_}
            </div>
            <div class="project-meta-row">
              <span><span aria-hidden="true">📅</span> ${o("ui.saveload.modified",{date:this.formatDate(e.updatedAt)})}</span>
              ${m}
              <span><span aria-hidden="true">🧱</span> ${this.quantity("ui.saveload.noun.walls",s)}</span>
              ${m}
              <span><span aria-hidden="true">📐</span> ${this.quantity("ui.saveload.noun.rooms",l)}</span>
              ${m}
              <span><span aria-hidden="true">🛋️</span> ${this.quantity("ui.saveload.noun.furniture",c)}</span>
              ${m}
              <span><span aria-hidden="true">⚡</span> ${this.quantity("ui.saveload.noun.entities",d)}</span>
            </div>
            ${e.draftSavedAt?u`
              <div class="project-meta-row">
                <span class="local-badge" title=${p.title}><span aria-hidden="true">💾</span> ${p.text}</span>
              </div>
            `:_}
          </div>

          <div class="project-actions">
            <button
              type="button"
              class="btn-load"
              ?disabled=${i}
              @click=${()=>this.requestLoad(e)}
              title=${o(t?"ui.saveload.reload_tooltip":"ui.saveload.load_tooltip")}
              aria-label=${o(t?"ui.saveload.reload_plan":"ui.saveload.load_plan",{name:h})}
            >
              <span aria-hidden="true">⚡</span>
              <span>${o(t?"ui.saveload.reload":"ui.saveload.load")}</span>
            </button>
            ${this.canDelete(e)?u`
              <button
                type="button"
                class="btn-delete"
                ?disabled=${i}
                @click=${()=>this.requestDelete(e)}
                title=${o(e.onServer?"ui.saveload.delete_tooltip":"ui.saveload.delete_local_tooltip")}
                aria-label=${o(e.onServer?"ui.saveload.delete_plan":"ui.saveload.delete_local_plan",{name:h})}
              >
                <span aria-hidden="true">🗑️</span>
              </button>
            `:_}
          </div>
        </div>

        ${r?u`
          <div class="banner banner-warning" role="alert">
            <span aria-hidden="true">⚠️</span>
            <div class="banner-text">
              <div>${r}</div>
              <div class="banner-actions">
                <button type="button" class="btn-danger" @click=${()=>this.requestLoad(e)}>${o("ui.saveload.open_anyway")}</button>
                <button type="button" class="btn-link" @click=${()=>this.pendingLoadId=null}>${o("ui.common.cancel")}</button>
              </div>
            </div>
          </div>
        `:_}

        ${a?u`
          <div class="banner banner-error" role="alert">
            <span aria-hidden="true">🗑️</span>
            <div class="banner-text">
              <div>${g}</div>
              <div class="banner-actions">
                <button type="button" class="btn-danger" ?disabled=${i} @click=${()=>this.confirmDelete(e)}>
                  ${o(i?"ui.saveload.deleting":"ui.saveload.delete")}
                </button>
                <button type="button" class="btn-link" ?disabled=${i} @click=${()=>this.pendingDeleteId=null}>${o("ui.common.cancel")}</button>
              </div>
            </div>
          </div>
        `:_}
      </li>
    `}renderLoadTab(){const e=this.searchQuery.trim().toLowerCase(),t=e?this.rows.filter(i=>i.name.toLowerCase().includes(e)||be(i.category).toLowerCase().includes(e)||i.id.toLowerCase().includes(e)):this.rows;return u`
      <!-- Liste Ouvrir / Recharger -->
      <div class="search-bar list-toolbar">
        <input
          type="search"
          class="form-input"
          .value=${this.searchQuery}
          @input=${i=>this.searchQuery=i.target.value}
          placeholder=${o("ui.saveload.search_placeholder")}
          aria-label=${o("ui.saveload.search")}
        />
        <button
          type="button"
          class="btn-secondary"
          ?disabled=${this.listState==="loading"}
          @click=${()=>this.refreshList()}
          title=${o("ui.saveload.refresh")}
          aria-label=${o("ui.saveload.refresh")}
        >
          <span aria-hidden="true">🔄</span>
        </button>
      </div>

      ${this.listError?u`
        <div class="banner banner-error" role="alert">
          <span aria-hidden="true">⚠️</span>
          <div class="banner-text">
            <div>${o("ui.saveload.list_error",{error:this.listError})}</div>
            <div class="banner-actions">
              <button type="button" class="btn-link" @click=${()=>this.refreshList()}>${o("ui.saveload.retry")}</button>
            </div>
          </div>
        </div>
      `:_}

      ${this.actionError?u`
        <div class="banner banner-error" role="alert">
          <span aria-hidden="true">⚠️</span>
          <span class="banner-text">${this.actionError}</span>
        </div>
      `:_}

      ${this.listState==="loading"?u`
        <div class="empty-state" role="status">
          <span><span aria-hidden="true">⏳</span> ${o("ui.saveload.loading")}</span>
        </div>
      `:t.length===0?u`
        <div class="empty-state" role="status">
          <span class="empty-state-icon" aria-hidden="true">📂</span>
          <span>${o(e?"ui.saveload.no_match":"ui.saveload.no_plans")}</span>
          ${!e&&!this.isReadOnly?u`
            <button type="button" class="btn-primary" style="margin-top: 6px;" @click=${()=>this.selectTab("save")}>
              <span aria-hidden="true">💾</span>
              <span>${o("ui.saveload.save_current")}</span>
            </button>
          `:_}
        </div>
      `:u`
        <span class="visually-hidden" role="status">${ft("ui.saveload.results",t.length)}</span>
        <ul class="projects-list" aria-label=${o("ui.saveload.list_label")}>
          ${t.map(i=>this.renderRow(i))}
        </ul>
      `}
    `}renderTab(e,t,i){const r=this.activeTab===e;return u`
      <button
        type="button"
        id="save-load-tab-${e}"
        class="tab-btn ${r?"active":""}"
        role="tab"
        aria-selected=${r?"true":"false"}
        aria-controls=${Pn}
        tabindex=${r?0:-1}
        @click=${()=>this.selectTab(e)}
      >
        <span aria-hidden="true">${t}</span>
        <span>${i}</span>
      </button>
    `}render(){const e=this.isReadOnly,t=this.mode==="duplicate",i=this.activeTab==="save"||t,r=this.listState==="ready"?o("ui.saveload.tab_load_count",{count:R(this.rows.length)}):o("ui.saveload.tab_load");return u`
      <div
        class="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby=${br}
        aria-describedby="save-load-subtitle"
        @click=${a=>a.stopPropagation()}
      >
        <!-- Header -->
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="modal-icon" aria-hidden="true">${t?"📑":i?"💾":"📂"}</span>
            <div>
              <h2 class="modal-title" id=${br}>
                ${t?"Dupliquer le plan vers un autre étage":o(i?"ui.saveload.title_save":"ui.saveload.title_load")}
              </h2>
              <p class="modal-subtitle" id="save-load-subtitle">
                ${t?"Choisissez l’étage cible et le nom pour aménager ce nouveau niveau à partir du plan actuel.":o(i?"ui.saveload.subtitle_save":"ui.saveload.subtitle_load")}
              </p>
            </div>
          </div>
          <button
            type="button"
            class="btn-close"
            @click=${this.handleClose}
            title=${o("ui.common.close")}
            aria-label=${o("ui.common.close")}
          ><span aria-hidden="true">✕</span></button>
        </div>

        <!-- Onglets Navigation -->
        ${t?_:u`
          <div class="tabs-nav" role="tablist" aria-labelledby=${br} @keydown=${this.handleTabKeyDown}>
            ${this.renderTab("save","💾",o("ui.saveload.tab_save"))}
            ${this.renderTab("load","📂",r)}
          </div>
        `}

        <!-- Corps du modal -->
        <div class="modal-body" id=${Pn} role="tabpanel" aria-labelledby="save-load-tab-${this.activeTab}">
          ${i?this.renderSaveTab():this.renderLoadTab()}
        </div>

        <!-- Footer -->
        <div class="modal-footer">
          <button type="button" class="btn-secondary" @click=${this.handleClose}>
            ${o(i&&!e?"ui.common.cancel":"ui.common.close")}
          </button>
          ${t&&!e?u`
            <button
              type="button"
              class="btn-primary"
              @click=${()=>this.handleSave(!0)}
            >
              <span aria-hidden="true">📑</span>
              <span>Créer la copie pour cet étage</span>
            </button>
          `:i&&!e?u`
            <button
              type="button"
              class="btn-secondary"
              @click=${()=>this.handleSave(!0)}
              title=${o("ui.saveload.save_as_tooltip")}
            >
              <span aria-hidden="true">📑</span> ${o("ui.saveload.save_as")}
            </button>
            <button type="button" class="btn-primary" @click=${()=>this.handleSave(!1)}>
              <span aria-hidden="true">💾</span>
              <span>${o("ui.saveload.save")}</span>
            </button>
          `:_}
        </div>
      </div>
    `}};ia.styles=[Se,le`
    :host {
      /* Couleurs dérivées des jetons du thème (src/styles/theme.styles.ts) */
      --sl-accent-ink: color-mix(in srgb, var(--arch-ui-accent) 55%, var(--arch-ui-text));
      --sl-accent-soft: color-mix(in srgb, var(--arch-ui-accent) 14%, transparent);
      --sl-hover-bg: color-mix(in srgb, var(--arch-ui-accent) 10%, var(--arch-ui-surface));
      --sl-item-bg: color-mix(in srgb, var(--arch-ui-surface-2) 40%, var(--arch-ui-surface));
      --sl-success-ink: color-mix(in srgb, var(--arch-ui-success) 55%, var(--arch-ui-text));
      --sl-danger-ink: color-mix(in srgb, var(--arch-ui-danger) 65%, var(--arch-ui-text));
      /* Texte secondaire posé sur l'en-tête ou les lignes (fond plus foncé que la surface) : renforcé (4,5:1). */
      --sl-muted-ink: color-mix(in srgb, var(--arch-ui-text-muted) 75%, var(--arch-ui-text));

      position: fixed;
      inset: 0;
      background: var(--arch-ui-overlay);
      backdrop-filter: blur(12px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      font-family: var(--arch-ui-font);
      color: var(--arch-ui-text);
      animation: fadeIn 0.2s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: scale(0.98); }
      to { opacity: 1; transform: scale(1); }
    }

    /* « Réduire les animations » : la règle commune de uiThemeStyles ne vise pas l'hôte lui-même. */
    @media (prefers-reduced-motion: reduce) {
      :host {
        animation: none;
      }
    }

    .modal-card {
      background: var(--arch-ui-surface);
      border: 1px solid color-mix(in srgb, var(--arch-ui-accent) 35%, var(--arch-ui-border));
      border-radius: 16px;
      width: 580px;
      max-width: 94vw;
      max-height: 88vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
      overflow: hidden;
    }

    .modal-header {
      padding: 16px 22px;
      border-bottom: 1px solid var(--arch-ui-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: var(--arch-ui-surface-2);
      flex-shrink: 0;
    }

    .modal-title-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .modal-icon {
      font-size: 1.5rem;
    }

    .modal-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--arch-ui-text);
      margin: 0;
    }

    .modal-subtitle {
      font-size: 0.8rem;
      color: var(--sl-muted-ink);
      margin: 2px 0 0 0;
    }

    .btn-close {
      background: transparent;
      border: none;
      color: var(--arch-ui-text-muted);
      font-size: 20px;
      cursor: pointer;
      padding: 4px 8px;
      border-radius: 6px;
      transition: all 0.15s ease;
    }

    .btn-close:hover {
      color: var(--arch-ui-text);
      background: var(--sl-hover-bg);
    }

    .tabs-nav {
      display: flex;
      border-bottom: 1px solid var(--arch-ui-border);
      padding: 0 20px;
      gap: 10px;
      flex-shrink: 0;
    }

    .tab-btn {
      background: transparent;
      border: none;
      border-bottom: 2px solid transparent;
      color: var(--arch-ui-text-muted);
      padding: 12px 14px;
      font: inherit;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.15s ease;
    }

    .tab-btn:hover {
      color: var(--arch-ui-text);
    }

    .tab-btn.active {
      color: var(--sl-accent-ink);
      border-bottom-color: var(--arch-ui-accent);
    }

    .modal-body {
      padding: 20px 22px;
      display: flex;
      flex-direction: column;
      gap: 18px;
      overflow-y: auto;
      flex: 1;
      scrollbar-width: thin;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .form-label {
      font-size: 0.86rem;
      font-weight: 600;
      color: var(--arch-ui-text);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .form-input {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 10px 14px;
      color: var(--arch-ui-text);
      font: inherit;
      font-size: 0.92rem;
      outline: none;
      transition: all 0.2s ease;
      box-sizing: border-box;
      width: 100%;
    }

    .form-input::placeholder {
      color: var(--arch-ui-text-muted);
    }

    .form-input:focus {
      border-color: var(--arch-ui-accent);
      box-shadow: var(--arch-ui-focus-ring);
    }

    .categories-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 8px;
    }

    .category-card {
      background: var(--sl-item-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 10px 12px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.15s ease;
      color: var(--arch-ui-text);
      font: inherit;
      font-size: 0.84rem;
      font-weight: 600;
      text-align: left;
      user-select: none;
    }

    .category-card:hover:not(:disabled) {
      background: var(--sl-hover-bg);
      border-color: var(--arch-ui-accent);
      transform: translateY(-1px);
    }

    .category-card.selected {
      background: var(--sl-accent-soft);
      border-color: var(--arch-ui-accent);
      color: var(--sl-accent-ink);
      box-shadow: 0 0 12px color-mix(in srgb, var(--arch-ui-accent) 30%, transparent);
      font-weight: 700;
    }

    .category-card .cat-icon {
      font-size: 1.25rem;
    }

    .metrics-summary {
      background: var(--arch-ui-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 10px;
      padding: 12px 16px;
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      margin: 0;
      list-style: none;
      font-size: 0.82rem;
      color: var(--arch-ui-text-muted);
    }

    .metric-badge {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .metric-badge strong {
      color: var(--sl-accent-ink);
    }

    .modal-footer {
      padding: 14px 22px;
      border-top: 1px solid var(--arch-ui-border);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 12px;
      background: var(--arch-ui-surface-2);
      flex-shrink: 0;
    }

    .btn-secondary {
      background: var(--arch-ui-surface);
      color: var(--arch-ui-text);
      border: 1px solid var(--arch-ui-border);
      border-radius: 8px;
      padding: 8px 16px;
      font: inherit;
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .btn-secondary:hover:not(:disabled) {
      background: var(--sl-hover-bg);
    }

    .btn-primary {
      background: var(--arch-ui-accent);
      color: var(--arch-ui-accent-text);
      border: 1px solid var(--arch-ui-accent);
      border-radius: 8px;
      padding: 8px 20px;
      font: inherit;
      font-size: 0.86rem;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.15s ease;
      box-shadow: 0 0 14px color-mix(in srgb, var(--arch-ui-accent) 35%, transparent);
    }

    .btn-primary:hover:not(:disabled) {
      background: color-mix(in srgb, var(--arch-ui-accent) 85%, black);
      transform: translateY(-1px);
    }

    /* Styles pour la liste des projets sauvegardés */
    .search-bar {
      margin-bottom: 12px;
    }

    .projects-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 380px;
      overflow-y: auto;
      scrollbar-width: thin;
      padding: 2px 4px 2px 2px;
      margin: 0;
      list-style: none;
    }

    .project-item {
      background: var(--sl-item-bg);
      border: 1px solid var(--arch-ui-border);
      border-radius: 12px;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      transition: all 0.15s ease;
    }

    .project-item:hover {
      border-color: color-mix(in srgb, var(--arch-ui-accent) 50%, transparent);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
    }

    .project-item.current {
      border-color: var(--arch-ui-accent);
      background: var(--sl-accent-soft);
    }

    .project-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
      flex: 1;
    }

    .project-title-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .project-cat-badge {
      background: var(--sl-accent-soft);
      color: var(--sl-accent-ink);
      border: 1px solid color-mix(in srgb, var(--arch-ui-accent) 30%, transparent);
      padding: 2px 7px;
      border-radius: 6px;
      font-size: 0.74rem;
      font-weight: 700;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .project-name {
      font-weight: 700;
      font-size: 0.95rem;
      color: var(--arch-ui-text);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .project-meta-row {
      font-size: 0.78rem;
      color: var(--sl-muted-ink);
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 2px 12px;
    }

    .project-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-load {
      background: color-mix(in srgb, var(--arch-ui-success) 16%, transparent);
      color: var(--sl-success-ink);
      border: 1px solid color-mix(in srgb, var(--arch-ui-success) 45%, transparent);
      border-radius: 8px;
      padding: 6px 14px;
      font: inherit;
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s ease;
      white-space: nowrap;
    }

    .btn-load:hover:not(:disabled) {
      background: color-mix(in srgb, var(--arch-ui-success) 30%, transparent);
      color: var(--arch-ui-text);
    }

    .btn-delete {
      background: transparent;
      color: var(--sl-danger-ink);
      border: 1px solid color-mix(in srgb, var(--arch-ui-danger) 40%, transparent);
      border-radius: 8px;
      padding: 6px 10px;
      font: inherit;
      font-size: 0.82rem;
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .btn-delete:hover:not(:disabled) {
      background: color-mix(in srgb, var(--arch-ui-danger) 18%, transparent);
    }

    .empty-state {
      padding: 36px 20px;
      text-align: center;
      color: var(--arch-ui-text-muted);
      font-size: 0.9rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }

    .empty-state-icon {
      font-size: 2.2rem;
      opacity: 0.6;
    }

    .btn-primary:disabled,
    .btn-secondary:disabled,
    .btn-load:disabled,
    .btn-delete:disabled {
      opacity: 0.45;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    /* Bandeaux : texte du thème (contraste), couleur portée par la bordure et la teinte de fond. */
    .banner {
      border-radius: 10px;
      padding: 10px 14px;
      font-size: 0.84rem;
      line-height: 1.4;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      color: var(--arch-ui-text);
      border: 1px solid var(--banner-color);
      border-left-width: 4px;
      background: color-mix(in srgb, var(--banner-color) 12%, var(--arch-ui-surface));
    }

    .banner-error {
      --banner-color: var(--arch-ui-danger);
    }

    .banner-info {
      --banner-color: var(--arch-ui-info);
    }

    .banner-warning {
      --banner-color: var(--arch-ui-warning);
    }

    .banner-text {
      flex: 1;
      min-width: 0;
    }

    .banner-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 8px;
    }

    .btn-link {
      background: transparent;
      border: 1px solid currentColor;
      border-radius: 6px;
      color: inherit;
      padding: 3px 10px;
      font: inherit;
      font-size: 0.78rem;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
    }

    .btn-danger {
      background: color-mix(in srgb, var(--arch-ui-danger) 85%, black);
      border: 1px solid var(--arch-ui-danger);
      color: #ffffff;
      border-radius: 6px;
      padding: 3px 10px;
      font: inherit;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
    }

    .btn-danger:hover:not(:disabled) {
      background: color-mix(in srgb, var(--arch-ui-danger) 70%, black);
    }

    .btn-danger:disabled {
      opacity: 0.6;
      cursor: progress;
    }

    .project-entry {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .local-badge {
      background: color-mix(in srgb, var(--arch-ui-warning) 15%, transparent);
      color: var(--arch-ui-text);
      border: 1px solid color-mix(in srgb, var(--arch-ui-warning) 50%, transparent);
      padding: 1px 7px;
      border-radius: 6px;
      font-size: 0.72rem;
      font-weight: 700;
      white-space: nowrap;
    }

    .current-badge {
      font-size: 0.72rem;
      color: var(--sl-accent-ink);
      font-weight: 700;
      white-space: nowrap;
    }

    .list-toolbar {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .list-toolbar .form-input {
      flex: 1;
    }

    .form-input:disabled,
    .category-card:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }

    /* Focus clavier visible même sur les éléments qui portent déjà une ombre (catégorie choisie, bouton principal). */
    .category-card:focus-visible,
    .btn-primary:focus-visible,
    .btn-danger:focus-visible {
      outline: 2px solid var(--arch-ui-accent);
      outline-offset: 2px;
    }

    .visually-hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
      white-space: nowrap;
    }
  `];let J=ia;ae([j({type:Object})],J.prototype,"project");ae([j({type:Object})],J.prototype,"hass");ae([j({type:String})],J.prototype,"mode");ae([j({type:Boolean})],J.prototype,"readOnly");ae([j({attribute:!1})],J.prototype,"dirtyProjectIds");ae([$()],J.prototype,"activeTab");ae([$()],J.prototype,"planName");ae([$()],J.prototype,"planCategory");ae([$()],J.prototype,"customCategoryName");ae([$()],J.prototype,"rows");ae([$()],J.prototype,"listState");ae([$()],J.prototype,"listError");ae([$()],J.prototype,"actionError");ae([$()],J.prototype,"searchQuery");ae([$()],J.prototype,"pendingDeleteId");ae([$()],J.prototype,"deletingId");ae([$()],J.prototype,"pendingLoadId");Ce("home-architect-save-load-modal",J);const _d={"panel.common.apply":"Appliquer","panel.common.cancel":"Annuler","panel.common.close":"Fermer","panel.common.continue":"Continuer","panel.common.delete":"Supprimer","panel.common.yes":"Oui","panel.common.no":"Non","panel.common.pair":"{first} et {second}","panel.common.parenthesized":" ({text})","panel.common.quoted":"« {name} »","panel.common.reload":"Recharger","panel.common.retry":"Réessayer","panel.common.unknown_date":"date inconnue","panel.common.unsaved_changes":"Modifications non sauvegardées","panel.unit.meters":"{value} m","panel.unit.centimeters":"{value} cm","panel.unit.square_meters":"{value} m²","panel.thickness.partition":"Cloison {size}","panel.thickness.wall":"Mur {size}","panel.thickness.load_bearing":"Porteur {size}","panel.thickness.exterior":"Extérieur {size}","panel.opening_width.narrow":"{size} (Étroite)","panel.opening_width.bedroom":"{size} (Chambre)","panel.opening_width.standard":"{size} (Standard)","panel.opening_width.window":"{size} (Fenêtre)","panel.opening_width.double":"{size} (Double)","panel.opening_width.bay":"{size} (Baie)","panel.opening_width.large_bay":"{size} (Grande baie / Garage)","panel.opening_width.garage_large":"{size} (Garage large)","panel.opening_width.garage_double":"{size} (Double garage)","panel.ceiling.basement":"{size} (Sous-sol)","panel.ceiling.attic":"{size} (Combles)","panel.ceiling.standard":"{size} (Standard)","panel.ceiling.high":"{size} (Élevé)","panel.ceiling.haussmann":"{size} (Haussmann)","panel.ceiling.cathedral":"{size} (Cathédrale)","panel.measure.current":"{size} (actuelle)","panel.count.walls_one":"{count} mur","panel.count.walls_other":"{count} murs","panel.count.doors_one":"{count} porte","panel.count.doors_other":"{count} portes","panel.count.windows_one":"{count} fenêtre","panel.count.windows_other":"{count} fenêtres","panel.count.rooms_one":"{count} pièce","panel.count.rooms_other":"{count} pièces","panel.count.openings_one":"{count} ouverture","panel.count.openings_other":"{count} ouvertures","panel.count.sashes_one":"{count} ouvrant","panel.count.sashes_other":"{count} ouvrants","panel.count.entities_one":"{count} entité","panel.count.entities_other":"{count} entités","panel.count.furniture_one":"{count} meuble","panel.count.furniture_other":"{count} meubles","panel.header.ha_menu":"Menu Home Assistant","panel.header.ha_menu_aria":"Ouvrir la barre latérale de Home Assistant","panel.header.brand_title":"Home Architect Studio (Cliquez pour secret)","panel.header.about_title":"À propos de Home Architect (version, mises à jour, soutien)","panel.header.about_aria":"À propos de Home Architect, version {version}","panel.header.update_title":"Nouvelle version {version} disponible","panel.header.update_available":"Mise à jour dispo","panel.header.menus":"Menus du studio","panel.menu.file.label":"Fichier","panel.menu.file.new":"Nouveau plan... (Alt+N)","panel.menu.file.open":"Ouvrir / Recharger un plan...","panel.menu.file.save":"Sauvegarder le plan... (Ctrl+S)","panel.menu.file.save_all":"Sauvegarder tous les plans modifiés ({count})","panel.menu.file.import":"Importer un plan...","panel.menu.file.export":"Exporter Lovelace...","panel.menu.reset":"Effacer le plan (Reset)...","panel.menu.plan.label":"Plan","panel.menu.plan.rescale":"Mettre à l'échelle (S)","panel.menu.plan.view_3d_active":"Vue 3D (Active)","panel.menu.plan.view_2d_3d":"Vue 2D / 3D","panel.menu.plan.wizard":"Assistant Pièce","panel.menu.plan.dimensions":"Cotes dynamiques","panel.menu.plan.heatmap":"Carte thermique","panel.menu.plan.ghost":"Filigrane niveau inf.","panel.menu.plan.fit":"Ajuster à l'écran (Zoom auto)","panel.menu.plan.rotate":"Pivoter la vue de 90° à gauche","panel.menu.plan.orientation":"Orientation (Nord)...","panel.orientation.title":"Orientation du plan (Nord géographique)","panel.orientation.desc":"Définissez l'orientation du Nord géographique pour aligner votre plan avec son exposition réelle. Dans la vue 3D, le cycle solaire en direct (sun.sun) et les ombres portées à travers les fenêtres s'ajusteront à l'exposition réelle.","panel.orientation.angle_label":"Angle du Nord :","panel.orientation.compass_label":"Boussole sur le plan","panel.orientation.show_compass":"Afficher la boussole sur le plan","panel.orientation.apply":"Appliquer","panel.orientation.cancel":"Annuler","panel.orientation.drag_tip":"Glissez ou cliquez sur le cadran pour orienter le Nord","panel.orientation.preset_n":"Nord (0°)","panel.orientation.preset_ne":"Nord-Est (45°)","panel.orientation.preset_e":"Est (90°)","panel.orientation.preset_se":"Sud-Est (135°)","panel.orientation.preset_s":"Sud (180°)","panel.orientation.preset_sw":"Sud-Ouest (225°)","panel.orientation.preset_w":"Ouest (270°)","panel.orientation.preset_nw":"Nord-Ouest (315°)","panel.fullscreen.enter":"Plein écran","panel.fullscreen.exit":"Sortir du plein écran","panel.fullscreen.enter_title":"Passer en plein écran","panel.fullscreen.exit_title":"Sortir du plein écran (Échap)","panel.level.label":"Niveau","panel.level.prefix":"Niveau :","panel.level.trigger_aria":"Niveau et plan affichés : {level}, {name}","panel.level.trigger_aria_dirty":"Niveau et plan affichés : {level}, {name} (modifications non sauvegardées)","panel.level.name_with_full":"{label} ({full})","panel.level.not_saved":"non sauvegardé","panel.level.empty":"vide","panel.level.empty_title":"Aucun plan pour ce niveau : un plan vierge sera créé","panel.level.other_plans":"Autres plans","panel.history.group":"Historique","panel.history.undo":"Annuler","panel.history.redo":"Rétablir","panel.history.undo_title":"Annuler la dernière action (Ctrl+Z / Cmd+Z)","panel.history.redo_title":"Rétablir l'action (Ctrl+Y / Cmd+Shift+Z)","panel.controls.thickness":"Épaisseur :","panel.controls.thickness_aria":"Épaisseur des murs","panel.controls.width":"Largeur :","panel.controls.width_aria":"Largeur des ouvertures","panel.controls.ceiling":"Plafond 3D :","panel.controls.ceiling_title":"Hauteur sous plafond par défaut (3D)","panel.controls.background":"Fond :","panel.controls.background_opacity":"Opacité du plan de fond","panel.controls.scale":"1 m = {value} px","panel.controls.scale_title":"Échelle d'affichage : pixels par mètre","panel.drawer.label":"Entités HA","panel.drawer.toggle_title":"Afficher / Masquer le volet des entités et des meubles","panel.drawer.toggle_aria_one":"Entités HA : volet des entités et des meubles ({count} entité placée)","panel.drawer.toggle_aria_other":"Entités HA : volet des entités et des meubles ({count} entités placées)","panel.save.label":"Sauvegarder","panel.save.saving":"Sauvegarde…","panel.save.title":"Sauvegarder le plan (Ctrl+S / Cmd+S)","panel.save.title_dirty":"Modifications non sauvegardées (Ctrl+S / Cmd+S)","panel.hud.region":"Sélection","panel.hud.thickness":"Épaisseur :","panel.hud.thin":"Fin {size}","panel.hud.medium":"Moyen {size}","panel.hud.medium_title":"Standard {size}","panel.hud.thick":"Gros {size}","panel.hud.door":"Porte :","panel.hud.garage_door":"Garage :","panel.hud.garage_flip":"Inverser rails","panel.hud.garage_flip_title":"Inverser le côté d'ouverture / rails au plafond","panel.hud.sensor":"Capteur :","panel.hud.sensor_contact":"Contact :","panel.hud.sensor_cover":"Volet :","panel.hud.bind_sensor":"🔗 Lier un capteur","panel.hud.bind_sensor_title":"Associer un capteur d'ouverture ou volet","panel.hud.bind_opening_sensor":"🔗 Contact","panel.hud.bind_opening_sensor_title":"Associer un capteur d'ouverture (porte/fenêtre)","panel.hud.bind_cover_sensor":"🔗 Volet","panel.hud.bind_cover_sensor_title":"Associer un volet roulant ou store","panel.hud.unbind_sensor":"Délier le capteur","panel.hud.unbind_cover":"Délier le volet","panel.opening_modal.title":"Lier un capteur ou volet à l'ouvrant","panel.opening_modal.slot_opening":"🚪 Ouvrant (contact)","panel.opening_modal.slot_cover":"🪟 Volet roulant","panel.opening_modal.search":"Rechercher une entité...","panel.opening_modal.tab_all":"Toutes les entités","panel.opening_modal.tab_openings":"Recommandés (capteurs d'ouverture)","panel.opening_modal.tab_covers":"Recommandés (volets & stores)","panel.opening_modal.unbind":"Délier le capteur","panel.opening_modal.unbind_contact":"Délier le capteur de contact","panel.opening_modal.unbind_cover":"Délier le volet roulant","panel.opening_modal.none_contact":"Aucun capteur d'ouverture lié (contact magnétique, baie...)","panel.opening_modal.none_cover":"Aucun volet roulant ou store lié","panel.opening_modal.no_results":"Aucune entité trouvée","panel.hud.door_right_in":"Droite Int.","panel.hud.door_right_in_title":"Ouverture Droite Intérieure (Poussant Droit)","panel.hud.door_left_in":"Gauche Int.","panel.hud.door_left_in_title":"Ouverture Gauche Intérieure (Poussant Gauche)","panel.hud.door_left_out":"Gauche Ext.","panel.hud.door_left_out_title":"Ouverture Gauche Extérieure (Tirant Gauche)","panel.hud.door_right_out":"Droite Ext.","panel.hud.door_right_out_title":"Ouverture Droite Extérieure (Tirant Droit)","panel.hud.window":"Fenêtre :","panel.hud.window_single":"1 Ouvrant","panel.hud.window_single_title":"Fenêtre 1 ouvrant ({size})","panel.hud.window_double":"2 Battants","panel.hud.window_double_title":"Fenêtre 2 battants ({size})","panel.hud.window_bay":"Baie vitrée","panel.hud.window_bay_title":"Baie vitrée coulissante ({size})","panel.hud.opening_width":"Largeur :","panel.hud.opening_width_title":"Régler la largeur de l'ouverture","panel.hud.furniture":"Meuble :","panel.hud.room":"Pièce :","panel.hud.edit_room":"Renommer / Modifier","panel.hud.edit_room_title":"Modifier le nom, la couleur ou la hauteur de la pièce","panel.hud.rotate":"Pivoter 90° (R)","panel.hud.rotate_title":"Pivoter les meubles de 90° (Touche R)","panel.hud.color":"Couleur","panel.hud.color_title":"Couleur du meuble (plan, export et carte)","panel.hud.color_reset":"Revenir à la couleur du modèle","panel.hud.icon_picker":"Choisir l'icône","panel.hud.icon_picker_title":"Choisir l'icône pour le plan et la card Lovelace","panel.hud.icon_categories":"Catégories d'icônes","panel.hud.icon_active":"Icône active :","panel.hud.icon_default":"Défaut","panel.hud.icon_automatic":"Automatique","panel.hud.icon_free":"Saisie libre :","panel.hud.icon_free_placeholder":"Emoji","panel.hud.calibrate_radar":"Calibrer Radar","panel.hud.calibrate_radar_title":"Calibrer la pièce et ajuster les cibles X/Y de ce radar","panel.hud.delete_title":"Supprimer les éléments sélectionnés (Touche Suppr / Retour)","panel.hud.clear_selection":"Désélectionner tout (Échap)","panel.icons.light.title":"Éclairage & Luminaires","panel.icons.light.tab":"Éclairage","panel.icons.light.bulb":"Ampoule standard","panel.icons.light.living_lamp":"Lampe salon","panel.icons.light.recessed_spot":"Spot encastré","panel.icons.light.ceiling_light":"Plafonnier","panel.icons.light.outdoor_lantern":"Lanterne extérieure","panel.icons.light.candle":"Bougie / Ambiance","panel.icons.light.spotlight":"Projecteur","panel.icons.light.led_strip":"Bandeau LED RGB","panel.icons.light.string_lights":"Guirlande lumineuse","panel.icons.light.wall_sconce":"Applique murale","panel.icons.switch.title":"Prises & Interrupteurs","panel.icons.switch.tab":"Prises","panel.icons.switch.smart_plug":"Prise connectée","panel.icons.switch.wall_switch":"Interrupteur mural","panel.icons.switch.tv":"Télévision","panel.icons.switch.appliance":"Cafetière / Électroménager","panel.icons.switch.computer":"PC / Bureau","panel.icons.switch.speaker":"Enceinte / Chaîne Hi-Fi","panel.icons.switch.printer":"Imprimante","panel.icons.switch.console":"Console de jeu","panel.icons.switch.charger":"Chargeur batterie","panel.icons.switch.fan":"Ventilateur mobile","panel.icons.binary_sensor.title":"Détecteurs, Sécurité & Ouvrants","panel.icons.binary_sensor.tab":"Détecteurs","panel.icons.binary_sensor.pir_motion":"Mouvement PIR","panel.icons.binary_sensor.quick_pass":"Passage rapide","panel.icons.binary_sensor.presence_radar":"Radar présence","panel.icons.binary_sensor.door_sensor":"Capteur porte","panel.icons.binary_sensor.window_sensor":"Capteur fenêtre","panel.icons.binary_sensor.garage_door":"Porte garage","panel.icons.binary_sensor.siren":"Sirène / Alarme","panel.icons.binary_sensor.doorbell":"Sonnette / Carillon","panel.icons.binary_sensor.pet":"Présence animale","panel.icons.binary_sensor.water_leak":"Fuite d'eau","panel.icons.binary_sensor.smoke":"Détecteur fumée","panel.icons.binary_sensor.mailbox":"Boîte aux lettres","panel.icons.climate.title":"Thermostats & Climatisation","panel.icons.climate.tab":"Climat","panel.icons.climate.thermostat":"Thermostat principal","panel.icons.climate.air_conditioner":"Climatiseur (Froid)","panel.icons.climate.radiator":"Radiateur (Chaud)","panel.icons.climate.heat_pump":"Pompe à chaleur / ECS","panel.icons.climate.ventilation":"VMC / Aération","panel.icons.sensor.title":"Capteurs & Sondes","panel.icons.sensor.tab":"Sondes","panel.icons.sensor.temperature":"Sonde température","panel.icons.sensor.humidity":"Hygrométrie (Humidité)","panel.icons.sensor.illuminance":"Luminosité (Lux)","panel.icons.sensor.air_quality":"Qualité d'air (CO2/VOC)","panel.icons.sensor.power":"Consommation électrique","panel.icons.sensor.battery":"Batterie restante","panel.icons.sensor.noise":"Bruit / Décibels","panel.icons.sensor.pressure":"Pression barométrique","panel.icons.cover.title":"Volets, Stores & Motorisations","panel.icons.cover.tab":"Volets","panel.icons.cover.roller_shutter":"Volet roulant","panel.icons.cover.venetian_blind":"Store vénitien","panel.icons.cover.garage_door":"Porte garage motorisée","panel.icons.cover.awning":"Store banne terrasse","panel.icons.cover.sliding_door":"Motorisation baie","panel.icons.media_player.title":"Multimédia & Enceintes","panel.icons.media_player.tab":"Média","panel.icons.media_player.tv":"Téléviseur","panel.icons.media_player.smart_speaker":"Enceinte connectée","panel.icons.media_player.multiroom":"Musique multiroom","panel.icons.media_player.av_receiver":"Ampli Home-Cinema","panel.icons.media_player.projector":"Vidéoprojecteur","panel.icons.media_player.console":"Console jeux vidéo","panel.icons.camera.title":"Caméras & Vidéosurveillance","panel.icons.camera.tab":"Caméras","panel.icons.camera.indoor":"Caméra intérieure fixe","panel.icons.camera.ptz_dome":"Caméra dôme PTZ extérieure","panel.icons.camera.monitored_zone":"Zone sous surveillance","panel.icons.camera.video_doorbell":"Portier / Interphone vidéo","panel.icons.fan.title":"Ventilation & Brassage","panel.icons.fan.tab":"Ventilateur","panel.icons.fan.standing_fan":"Ventilateur colonne/pied","panel.icons.fan.extraction":"VMC extraction","panel.icons.fan.ceiling_fan":"Plafonnier ventilateur","panel.icons.vacuum.title":"Robots Aspirateurs & Nettoyage","panel.icons.vacuum.tab":"Robots","panel.icons.vacuum.robot_vacuum":"Robot aspirateur","panel.icons.vacuum.floor_washer":"Robot laveur de sol","panel.icons.lock.title":"Serrures & Contrôle d'accès","panel.icons.lock.tab":"Serrures","panel.icons.lock.smart_lock":"Serrure connectée","panel.icons.lock.intrusion_alarm":"Alarme intrusion","panel.icons.lock.electric_strike":"Gâche électrique","panel.toast.doors_updated_one":"🚪 {count} porte mise à jour","panel.toast.doors_updated_other":"🚪 {count} portes mises à jour","panel.toast.windows_adjusted_one":"{count} réduite pour tenir dans le mur","panel.toast.windows_adjusted_other":"{count} réduites pour tenir dans le mur","panel.toast.windows_refused_one":"{count} inchangée : mur trop court ou ouverture voisine","panel.toast.windows_refused_other":"{count} inchangées : mur trop court ou ouverture voisine","panel.toast.windows_updated_one":"🪟 {count} fenêtre mise à jour{notes}","panel.toast.windows_updated_other":"🪟 {count} fenêtres mises à jour{notes}","panel.toast.window_format_refused":"⚠️ Format non appliqué : {notes}.","panel.toast.walls_thickness_one":"🧱 Épaisseur de {count} mur mise à jour ({size})","panel.toast.walls_thickness_other":"🧱 Épaisseur de {count} murs mise à jour ({size})","panel.toast.door_direction":"🚪 Sens d'ouverture de porte mis à jour","panel.toast.wall_thickness":"🧱 Épaisseur de mur mise à jour ({size})","panel.toast.wizard_invalid":"❌ Dimensions de pièce invalides : vérifiez la largeur, la longueur et la hauteur.","panel.toast.room_created":"✨ Pièce « {name} » créée ({area})","panel.toast.room_created_too_small":"✨ Pièce « {name} » créée ({area}) : pièce trop petite pour y placer la porte ou la fenêtre.","panel.toast.image_unreadable":"❌ Image illisible.","panel.toast.pasted_image_unreadable":"❌ Image collée illisible.","panel.toast.pasted_url_loaded":"📋 Image chargée depuis l'URL collée ! Tracez un segment sur un mur mesuré pour étalonner l'échelle (📏).","panel.toast.image_url_unsupported":"❌ Adresse d'image non prise en charge : utilisez une URL http(s) ou importez le fichier.","panel.toast.image_load_error":"❌ Erreur lors du chargement de l'image.","panel.toast.import_scaled":"✅ Plan importé et mis à l'échelle ! Vous pouvez tracer vos murs (🧱).","panel.toast.import_calibrate":"📏 Plan importé ! Tracez un segment sur un mur mesuré pour étalonner l'échelle.","panel.toast.import_empty":"ℹ️ Aucun mur ni aucune pièce à importer.","panel.toast.svg_converted":"✨ Plan SVG converti : {walls}, {doors}, {windows} et {rooms} importés.","panel.toast.svg_converted_added":"✨ Plan SVG converti : {walls}, {doors}, {windows} et {rooms} ajoutés à côté du plan.","panel.toast.svg_layer_kept_existing":"Le calque du SVG n'a pas été repris : le plan a déjà une image de fond.","panel.toast.svg_layer_not_imported":"Calque de fond non importé.","panel.toast.calibration_refused":"❌ Étalonnage refusé : facteur d'échelle hors limites (×{min} à ×{max}).","panel.toast.no_background_to_calibrate":"ℹ️ Aucun calque de fond à étalonner.","panel.toast.background_calibrated":"📏 Calque de fond étalonné ({factor}) : le dessin existant n'est pas modifié.","panel.toast.rescale_refused":"❌ Mise à l'échelle refusée : facteur hors limites (×{min} à ×{max}).","panel.toast.scaled":"✅ {label} ({factor}) : {walls} et {rooms} recalculés ; épaisseurs, ouvertures et meubles gardent leurs dimensions.","panel.toast.scale_conflicts_one":"⚠️ {count} ouverture à vérifier (mur trop court ou chevauchement).","panel.toast.scale_conflicts_other":"⚠️ {count} ouvertures à vérifier (mur trop court ou chevauchement).","panel.toast.default_ceiling":"📐 Hauteur plafond 3D par défaut : {height}","panel.toast.ceiling_inherited":"📐 {items} suivent la hauteur par défaut.","panel.toast.room_updated":'✨ Pièce "{name}" mise à jour (H: {height}) !',"panel.toast.room_deleted":"🗑️ Pièce supprimée","panel.toast.undone":"↩️ Action annulée","panel.toast.redone":"↪️ Action rétablie","panel.toast.furniture_rotated":"🔄 Meuble pivoté de 90°","panel.toast.elements_deleted_one":"🗑️ {count} élément supprimé !","panel.toast.elements_deleted_other":"🗑️ {count} éléments supprimés !","panel.toast.icon_applied":"✨ Icône {icon} appliquée !","panel.toast.tap_to_place":"📍 Touchez le plan pour placer « {name} » (Échap pour annuler).","panel.toast.fullscreen_on":"⛶ Mode plein écran activé (Échap pour sortir)","panel.toast.fullscreen_off":"🗗 Sortie du plein écran","panel.toast.plan_reset":"🗑️ Plan effacé (Réinitialisé). Annulez avec Ctrl+Z si besoin.","panel.scale.calibrated":"Plan étalonné","panel.scale.rescaled":"Plan mis à l'échelle","panel.ceiling.ask.title":"Appliquer la nouvelle hauteur ?","panel.ceiling.ask.message":"{items} ont une hauteur de {previous}, l'ancienne valeur par défaut. Doivent-ils suivre la nouvelle hauteur par défaut ({next}) ?","panel.ceiling.ask.detail":"Les pièces et murs dont la hauteur a été réglée sur une autre valeur ne changent pas.","panel.ceiling.ask.keep":"Conserver leur hauteur","panel.import.new_plan_name":"Plan importé","panel.import.ask.title":"Le plan contient déjà des éléments","panel.import.ask.message":"Le SVG apporte {walls}, {openings} et {rooms}. Le plan actuel contient {current_walls} et {current_rooms}. Que faire ?","panel.import.ask.detail_replace":"Remplacer : les murs, ouvertures et pièces actuels sont remplacés ; entités, meubles et image de fond sont conservés (l'image est remplacée si le SVG fournit son calque).","panel.import.ask.detail_add":"Ajouter à côté : le dessin importé est placé à droite du plan actuel, sans rien supprimer.","panel.import.ask.detail_new":"Nouveau plan : le dessin est ouvert dans un nouveau plan distinct du niveau {level}, le plan actuel reste inchangé.","panel.import.ask.detail_undo":"Dans tous les cas, Annuler (Ctrl+Z) reste possible.","panel.import.ask.new":"Nouveau plan","panel.import.ask.add":"Ajouter à côté","panel.import.ask.replace":"Remplacer","panel.wizard.default_room_name":"Pièce","panel.new_plan.title":"Nouveau Plan","panel.new_plan.subtitle":"Créer une feuille de dessin vierge","panel.new_plan.name":"Nom du plan :","panel.new_plan.name_placeholder":"Ex: Mon Appartement, RDC...","panel.new_plan.category":"Catégorie / Niveau :","panel.new_plan.create":"Créer le plan","panel.new_plan.default_name":"Plan {level}","panel.new_plan.fallback_name":"Nouveau plan","panel.reset.title":"Effacer le Plan","panel.reset.subtitle":"Réinitialisation de l'espace de travail","panel.reset.confirm_before":"Êtes-vous sûr de vouloir ","panel.reset.confirm_strong":"effacer tout le contenu","panel.reset.confirm_after":" du plan actuel ","panel.reset.confirm_end":" ?","panel.reset.walls":"Murs :","panel.reset.openings":"Ouvrants :","panel.reset.rooms":"Pièces :","panel.reset.entities":"Entités HA :","panel.reset.furniture":"Meubles :","panel.reset.background":"Image de fond :","panel.reset.undo_hint":"ℹ️ Cette action est réversible avec le bouton Annuler (Ctrl+Z).","panel.reset.confirm":"Effacer tout","panel.drafts.title":"Copies locales non sauvegardées","panel.drafts.subtitle":"Modifications conservées dans ce navigateur et absentes du serveur","panel.drafts.meta":"{level} · enregistrée le {date}","panel.drafts.open":"Ouvrir","panel.drafts.open_title":"Ouvrir la copie locale dans le studio","panel.drafts.send":"Envoyer au serveur","panel.drafts.send_title":"Envoyer la copie locale au serveur","panel.drafts.discard_title":"Supprimer définitivement la copie locale de « {name} »","panel.drafts.hint":"ℹ️ Si vous modifiez l'un de ces plans sans ouvrir sa copie locale, celle-ci sera remplacée par vos nouvelles modifications.","panel.drafts.later":"Décider plus tard","panel.drafts.status.unsaved":"Plan jamais sauvegardé","panel.drafts.status.newer":"Plus récent que la version du serveur","panel.drafts.status.outdated":"Basé sur une ancienne version du serveur (conflit possible)","panel.drafts.status.deleted":"Le plan n'existe plus sur le serveur","panel.update.title":"Mise à jour de Home Architect","panel.update.subtitle":"Nouvelle version disponible","panel.update.installed":"Version installée","panel.update.latest":"Nouvelle version","panel.update.notes":"Notes de version","panel.update.notes_empty":"Consultez la page de la release pour le détail des nouveautés.","panel.update.how_to":"💡 La mise à jour s'installe en 1 clic ci-dessous ou depuis Paramètres › Mises à jour de Home Assistant.","panel.update.dirty_warning_one":"⚠️ {count} plan a des modifications non sauvegardées. Sauvegardez avant de quitter le studio : sinon elles ne seront conservées que comme copie locale dans ce navigateur.","panel.update.dirty_warning_other":"⚠️ {count} plans ont des modifications non sauvegardées. Sauvegardez avant de quitter le studio : sinon elles ne seront conservées que comme copie locale dans ce navigateur.","panel.update.view_release":"Voir la release","panel.update.open_updates":"Paramètres HA","panel.update.install_button":"⚡ Mettre à jour vers v{version}","panel.update.installing":"Installation de la mise à jour…","panel.update.installing_hint":"Téléchargement de la release GitHub et mise à jour des fichiers… Veuillez patienter.","panel.update.success_title":"Mise à jour installée avec succès !","panel.update.success_message":"La version v{version} a été installée.","panel.update.success_hint":"Redémarrez Home Assistant pour appliquer les modifications, puis rechargez votre page.","panel.update.restart_ha":"Redémarrer Home Assistant","panel.update.restarting":"Redémarrage de Home Assistant en cours…","panel.update.retry":"Réessayer la mise à jour","panel.update.error_title":"Échec de la mise à jour","panel.about.subtitle":"Plans interactifs pour Home Assistant","panel.about.studio_version":"Version du studio","panel.about.loaded_bundles":"Chargé dans la page : {bundles}","panel.about.bundle_version":"{bundle} {version}","panel.about.bundle.card":"carte","panel.about.bundle.panel":"studio","panel.about.updates_by_admin":"ℹ️ Les mises à jour sont installées par un administrateur depuis Paramètres › Mises à jour.","panel.about.updates_unknown":"ℹ️ État des mises à jour indisponible pour le moment.","panel.about.update_available":"🚀 Nouvelle version v{version} disponible.","panel.about.show_update":"Voir la mise à jour","panel.about.up_to_date":"✅ Home Architect est à jour.","panel.about.reload_required":"🔁 Une nouvelle version (v{version}) est installée : rechargez la page pour l'utiliser.","panel.about.release_notes":"Notes de version","panel.about.documentation":"Documentation et support","panel.about.support_hint":"Home Architect est développé bénévolement. Si le projet vous est utile :","panel.about.ha_updates":"Mises à jour de Home Assistant","panel.support.label":"☕ Soutenir le projet","panel.support.aria":"Soutenir le projet sur Buy Me A Coffee (ouvre un nouvel onglet)","panel.notice.dismiss":"Masquer","panel.notice.reload_required":"🔁 Nouvelle version installée (v{version}) : rechargez la page pour l'utiliser. Versions chargées : {bundles}.","panel.loading.plans":"Chargement des plans…","panel.loading.error_title":"Impossible de charger les plans","panel.loading.error_hint":"La sauvegarde est désactivée tant que les plans du serveur ne sont pas chargés.","panel.error.connection_lost":"connexion à Home Assistant perdue","panel.error.not_ready":"Home Architect n'est pas chargé sur le serveur","panel.error.save_failed":"échec d'écriture sur le serveur","panel.error.unknown_command":"intégration Home Architect à redémarrer après sa mise à jour","panel.background.invalid_svg":"Fichier SVG invalide.","panel.background.unreadable":"Image de fond illisible : {reason}","panel.background.rejected":"Image de fond refusée par le serveur : {reason}","panel.persist.read_only_toast":"🔒 Lecture seule : seuls les administrateurs peuvent modifier les plans.","panel.persist.read_only":"🔒 Lecture seule : seuls les administrateurs de Home Assistant peuvent modifier et sauvegarder les plans.","panel.persist.read_only_denied":"🔒 Lecture seule : le serveur a refusé la sauvegarde (action réservée aux administrateurs). Vos modifications non sauvegardées sont conservées dans ce navigateur.","panel.persist.loading_plan":"Chargement du plan…","panel.persist.draft_reason.unreachable":"serveur injoignable : {reason}","panel.persist.draft_reason.unsaved":"plan jamais enregistré sur le serveur","panel.persist.draft_reason.deleted":"plan supprimé du serveur","panel.persist.draft_opened_reason":"📂 Copie locale de « {name} » ouverte ({reason}) : sauvegardez-la pour l'envoyer au serveur.","panel.persist.open_failed":"Impossible d'ouvrir le plan : {reason}","panel.persist.reload_failed":"Impossible de recharger le plan : {reason}","panel.persist.plan_missing":"❌ Ce plan n'existe plus sur le serveur.","panel.persist.draft_opened":"📂 Copie locale ouverte : sauvegardez-la pour l'envoyer au serveur.","panel.persist.plan_loaded":'📂 Plan "{name}" chargé avec succès !',"panel.persist.draft_choice.title":"Copie locale non sauvegardée","panel.persist.draft_choice.message":"Ce navigateur conserve des modifications de ce plan qui n'ont pas été envoyées au serveur (copie du {date}). {status}.","panel.persist.draft_choice.detail_draft":"Copie locale : reprend vos modifications ; sauvegardez ensuite le plan pour les envoyer au serveur.","panel.persist.draft_choice.detail_server":"Version du serveur : la copie locale est conservée, mais elle sera remplacée dès que vous modifierez ce plan.","panel.persist.draft_choice.server":"Version du serveur","panel.persist.draft_choice.draft":"Copie locale","panel.persist.no_plan_for_level":"Aucun plan enregistré pour le niveau {level}.","panel.persist.level_blank":"Étage sélectionné : {name} (plan vierge)","panel.persist.plan_created":'📄 Nouveau plan "{name}" créé : pensez à le sauvegarder.',"panel.persist.backup_imported":"📥 « {name} » importé comme nouveau plan : sauvegardez-le pour le conserver sur le serveur.","panel.persist.additional.title":"Le niveau {level} a déjà un plan","panel.persist.additional.message":"Le niveau {level} contient déjà {plans}. « {name} » y sera ajouté comme plan distinct et deviendra le plan affiché pour ce niveau.","panel.persist.additional.detail":"Rien n'est écrasé : les plans existants restent enregistrés et se rouvrent depuis le sélecteur de niveau ou « Ouvrir ».","panel.persist.closed_during_save":"Plan fermé pendant la sauvegarde.","panel.persist.saved":'💾 Plan "{name}" ({level}) sauvegardé dans Home Assistant !',"panel.persist.save_too_large":"💾 « {name} » n'a pas été sauvegardé : {reason} Réduisez l'image de fond ou le nombre d'éléments.","panel.persist.save_too_many":"💾 « {name} » n'a pas été sauvegardé : nombre maximal de plans atteint ({max}). Supprimez des plans inutilisés depuis « Ouvrir ».","panel.persist.save_refused":"💾 « {name} » n'a pas été sauvegardé : {reason}","panel.persist.save_failed":"💾 « {name} » n'a pas été sauvegardé ({reason}).","panel.persist.unsynced":"💾 Copie locale non synchronisée : « {name} » n'a pas pu être envoyé au serveur ({reason}). Vos modifications sont conservées dans ce navigateur.","panel.persist.save_failed_no_draft":"💾 Échec de la sauvegarde de « {name} » ({reason}) et copie locale impossible : ne fermez pas cette page.","panel.persist.conflict.title":"Conflit de modification","panel.persist.conflict.deleted_title":"Plan supprimé sur le serveur","panel.persist.conflict.deleted_message":"Ce plan n'existe plus sur le serveur : il a été supprimé depuis un autre appareil ou un autre onglet.","panel.persist.conflict.same_id":"Un plan portant le même identifiant existe déjà sur le serveur (révision {revision}).","panel.persist.conflict.modified":"Ce plan a été modifié ailleurs depuis son ouverture (révision {server} sur le serveur, votre version part de la révision {local}).","panel.persist.conflict.detail_reload":"Recharger : affiche la version du serveur ; vos modifications locales sont abandonnées.","panel.persist.conflict.detail_recreate":"Recréer : enregistre votre version sous le même identifiant.","panel.persist.conflict.detail_overwrite":"Écraser : remplace la version du serveur par la vôtre ; les modifications faites ailleurs sont perdues.","panel.persist.conflict.detail_copy":"Enregistrer une copie : crée un nouveau plan avec votre version, sans toucher au serveur.","panel.persist.conflict.copy":"Enregistrer une copie","panel.persist.conflict.recreate":"Recréer","panel.persist.conflict.overwrite":"Écraser","panel.persist.conflict.pending":"⚠️ « {name} » n'est pas sauvegardé : sa version entre en conflit avec celle du serveur. Vos modifications sont conservées dans ce navigateur.","panel.persist.conflict.resolve":"Résoudre…","panel.persist.copy_name":"{name} (copie)","panel.persist.bg_refused.title":"Image de fond refusée","panel.persist.bg_refused.message":"L'image de fond de ce plan ne peut pas être enregistrée sur le serveur. {reason}","panel.persist.bg_refused.detail_remove":"Retirer l'image de fond permet de sauvegarder le reste du plan (murs, pièces, entités, meubles).","panel.persist.bg_refused.detail_reimport":"Vous pourrez ensuite réimporter une image PNG, JPEG, WebP ou un SVG simple.","panel.persist.bg_refused.remove":"Retirer l'image et sauvegarder","panel.persist.bg_refused.not_saved":"💾 « {name} » n'a pas été sauvegardé : son image de fond est refusée par le serveur.","panel.persist.deleted_remote":"🗑️ « {name} » a été supprimé depuis un autre appareil. Il reste ouvert ici comme plan non sauvegardé : sauvegardez-le pour le recréer.","panel.persist.deleted_local":"🗑️ « {name} » a été supprimé du serveur. Il reste ouvert comme plan non sauvegardé : sauvegardez-le pour le recréer, ou ouvrez un autre plan.","panel.persist.deleted_background_lost":"⚠️ L'image de fond du plan supprimé n'a pas pu être conservée.","panel.persist.remote_changed":"⚠️ « {name} » a été modifié sur un autre appareil (révision {revision}). Vos modifications locales entreront en conflit à la sauvegarde.","panel.persist.reload_server":"Recharger la version du serveur","panel.persist.remote_refreshed":'🔄 Plan "{name}" mis à jour depuis un autre appareil.',"panel.persist.confirm_reload.title":"Recharger la version du serveur ?","panel.persist.confirm_reload.message":"Vos modifications non sauvegardées de ce plan seront définitivement perdues.","panel.persist.discard_draft.title":"Supprimer la copie locale ?","panel.persist.discard_draft.message":"Les modifications enregistrées dans ce navigateur pour ce plan seront définitivement perdues.","panel.persist.uploading_background":"Téléversement de l'image de fond…","panel.persist.background_pending":"⚠️ Image de fond non téléversée ({reason}) : elle est gardée dans le plan et sera envoyée au serveur à la prochaine sauvegarde.","panel.persist.upload_failed":"Téléversement de l'image de fond impossible : {reason}"},kd={"panel.common.apply":"Apply","panel.common.cancel":"Cancel","panel.common.close":"Close","panel.common.continue":"Continue","panel.common.delete":"Delete","panel.common.yes":"Yes","panel.common.no":"No","panel.common.pair":"{first} and {second}","panel.common.parenthesized":" ({text})","panel.common.quoted":"“{name}”","panel.common.reload":"Reload","panel.common.retry":"Retry","panel.common.unknown_date":"unknown date","panel.common.unsaved_changes":"Unsaved changes","panel.unit.meters":"{value} m","panel.unit.centimeters":"{value} cm","panel.unit.square_meters":"{value} m²","panel.thickness.partition":"Partition {size}","panel.thickness.wall":"Wall {size}","panel.thickness.load_bearing":"Load-bearing {size}","panel.thickness.exterior":"Exterior {size}","panel.opening_width.narrow":"{size} (Narrow)","panel.opening_width.bedroom":"{size} (Bedroom)","panel.opening_width.standard":"{size} (Standard)","panel.opening_width.window":"{size} (Window)","panel.opening_width.double":"{size} (Double)","panel.opening_width.bay":"{size} (Bay)","panel.opening_width.large_bay":"{size} (Large bay / Garage)","panel.opening_width.garage_large":"{size} (Wide garage)","panel.opening_width.garage_double":"{size} (Double garage)","panel.ceiling.basement":"{size} (Basement)","panel.ceiling.attic":"{size} (Attic)","panel.ceiling.standard":"{size} (Standard)","panel.ceiling.high":"{size} (High)","panel.ceiling.haussmann":"{size} (Haussmann)","panel.ceiling.cathedral":"{size} (Cathedral)","panel.measure.current":"{size} (current)","panel.count.walls_one":"{count} wall","panel.count.walls_other":"{count} walls","panel.count.doors_one":"{count} door","panel.count.doors_other":"{count} doors","panel.count.windows_one":"{count} window","panel.count.windows_other":"{count} windows","panel.count.rooms_one":"{count} room","panel.count.rooms_other":"{count} rooms","panel.count.openings_one":"{count} opening","panel.count.openings_other":"{count} openings","panel.count.sashes_one":"{count} door or window","panel.count.sashes_other":"{count} doors and windows","panel.count.entities_one":"{count} entity","panel.count.entities_other":"{count} entities","panel.count.furniture_one":"{count} furniture item","panel.count.furniture_other":"{count} furniture items","panel.header.ha_menu":"Home Assistant menu","panel.header.ha_menu_aria":"Open the Home Assistant sidebar","panel.header.brand_title":"Home Architect Studio (click for a secret)","panel.header.about_title":"About Home Architect (version, updates, support)","panel.header.about_aria":"About Home Architect, version {version}","panel.header.update_title":"New version {version} available","panel.header.update_available":"Update available","panel.header.menus":"Studio menus","panel.menu.file.label":"File","panel.menu.file.new":"New plan… (Alt+N)","panel.menu.file.open":"Open / reload a plan…","panel.menu.file.save":"Save plan… (Ctrl+S)","panel.menu.file.save_all":"Save all modified plans ({count})","panel.menu.file.import":"Import a plan…","panel.menu.file.export":"Export to a dashboard…","panel.menu.reset":"Clear plan (reset)…","panel.menu.plan.label":"Plan","panel.menu.plan.rescale":"Rescale (S)","panel.menu.plan.view_3d_active":"3D view (active)","panel.menu.plan.view_2d_3d":"2D / 3D view","panel.menu.plan.wizard":"Room wizard","panel.menu.plan.dimensions":"Live dimensions","panel.menu.plan.heatmap":"Heat map","panel.menu.plan.ghost":"Floor below overlay","panel.menu.plan.fit":"Fit to screen (auto zoom)","panel.menu.plan.rotate":"Rotate view 90° left","panel.menu.plan.orientation":"Orientation (North)...","panel.orientation.title":"Floor Plan Orientation (Geographic North)","panel.orientation.desc":"Set geographic North to align your floor plan with its real-world exposure. In 3D view, real-time solar simulation (sun.sun) and natural shadows cast through windows will adjust automatically.","panel.orientation.angle_label":"North Angle:","panel.orientation.compass_label":"Compass on plan","panel.orientation.show_compass":"Show compass rose on floor plan","panel.orientation.apply":"Apply","panel.orientation.cancel":"Cancel","panel.orientation.drag_tip":"Drag or click on the dial to orient North","panel.orientation.preset_n":"North (0°)","panel.orientation.preset_ne":"North-East (45°)","panel.orientation.preset_e":"East (90°)","panel.orientation.preset_se":"South-East (135°)","panel.orientation.preset_s":"South (180°)","panel.orientation.preset_sw":"South-West (225°)","panel.orientation.preset_w":"West (270°)","panel.orientation.preset_nw":"North-West (315°)","panel.fullscreen.enter":"Full screen","panel.fullscreen.exit":"Exit full screen","panel.fullscreen.enter_title":"Switch to full screen","panel.fullscreen.exit_title":"Exit full screen (Esc)","panel.level.label":"Floor","panel.level.prefix":"Floor:","panel.level.trigger_aria":"Displayed floor and plan: {level}, {name}","panel.level.trigger_aria_dirty":"Displayed floor and plan: {level}, {name} (unsaved changes)","panel.level.name_with_full":"{label} ({full})","panel.level.not_saved":"not saved","panel.level.empty":"empty","panel.level.empty_title":"No plan for this floor: a blank plan will be created","panel.level.other_plans":"Other plans","panel.history.group":"History","panel.history.undo":"Undo","panel.history.redo":"Redo","panel.history.undo_title":"Undo the last action (Ctrl+Z / Cmd+Z)","panel.history.redo_title":"Redo the action (Ctrl+Y / Cmd+Shift+Z)","panel.controls.thickness":"Thickness:","panel.controls.thickness_aria":"Wall thickness","panel.controls.width":"Width:","panel.controls.width_aria":"Opening width","panel.controls.ceiling":"3D ceiling:","panel.controls.ceiling_title":"Default ceiling height (3D)","panel.controls.background":"Background:","panel.controls.background_opacity":"Background plan opacity","panel.controls.scale":"1 m = {value} px","panel.controls.scale_title":"Display scale: pixels per meter","panel.drawer.label":"HA entities","panel.drawer.toggle_title":"Show / hide the entities and furniture panel","panel.drawer.toggle_aria_one":"HA entities: entities and furniture panel ({count} entity placed)","panel.drawer.toggle_aria_other":"HA entities: entities and furniture panel ({count} entities placed)","panel.save.label":"Save","panel.save.saving":"Saving…","panel.save.title":"Save the plan (Ctrl+S / Cmd+S)","panel.save.title_dirty":"Unsaved changes (Ctrl+S / Cmd+S)","panel.hud.region":"Selection","panel.hud.thickness":"Thickness:","panel.hud.thin":"Thin {size}","panel.hud.medium":"Medium {size}","panel.hud.medium_title":"Standard {size}","panel.hud.thick":"Thick {size}","panel.hud.door":"Door:","panel.hud.garage_door":"Garage:","panel.hud.garage_flip":"Flip tracks","panel.hud.garage_flip_title":"Flip ceiling track / opening side","panel.hud.sensor":"Sensor:","panel.hud.sensor_contact":"Contact:","panel.hud.sensor_cover":"Shutter:","panel.hud.bind_sensor":"🔗 Link sensor","panel.hud.bind_sensor_title":"Bind an opening sensor or cover","panel.hud.bind_opening_sensor":"🔗 Contact","panel.hud.bind_opening_sensor_title":"Bind an opening/contact sensor","panel.hud.bind_cover_sensor":"🔗 Shutter","panel.hud.bind_cover_sensor_title":"Bind a roller shutter or cover","panel.hud.unbind_sensor":"Unbind sensor","panel.hud.unbind_cover":"Unbind shutter","panel.opening_modal.title":"Link sensor or cover to opening","panel.opening_modal.slot_opening":"🚪 Opening (contact)","panel.opening_modal.slot_cover":"🪟 Roller shutter","panel.opening_modal.search":"Search entity...","panel.opening_modal.tab_all":"All entities","panel.opening_modal.tab_openings":"Recommended (opening sensors)","panel.opening_modal.tab_covers":"Recommended (shutters & covers)","panel.opening_modal.unbind":"Unlink sensor","panel.opening_modal.unbind_contact":"Unlink contact sensor","panel.opening_modal.unbind_cover":"Unlink roller shutter","panel.opening_modal.none_contact":"No opening sensor bound (magnetic contact, window...)","panel.opening_modal.none_cover":"No roller shutter or blind bound","panel.opening_modal.no_results":"No entity found","panel.hud.door_right_in":"Right, in","panel.hud.door_right_in_title":"Right-hand, opens inward (push, right)","panel.hud.door_left_in":"Left, in","panel.hud.door_left_in_title":"Left-hand, opens inward (push, left)","panel.hud.door_left_out":"Left, out","panel.hud.door_left_out_title":"Left-hand, opens outward (pull, left)","panel.hud.door_right_out":"Right, out","panel.hud.door_right_out_title":"Right-hand, opens outward (pull, right)","panel.hud.window":"Window:","panel.hud.window_single":"1 sash","panel.hud.window_single_title":"Single-sash window ({size})","panel.hud.window_double":"2 sashes","panel.hud.window_double_title":"Double-sash window ({size})","panel.hud.window_bay":"Patio door","panel.hud.window_bay_title":"Sliding patio door ({size})","panel.hud.opening_width":"Width:","panel.hud.opening_width_title":"Adjust opening width","panel.hud.furniture":"Furniture:","panel.hud.room":"Room:","panel.hud.edit_room":"Rename / Edit","panel.hud.edit_room_title":"Edit room name, color, or ceiling height","panel.hud.rotate":"Rotate 90° (R)","panel.hud.rotate_title":"Rotate the furniture by 90° (R key)","panel.hud.color":"Color","panel.hud.color_title":"Furniture color (plan, export and card)","panel.hud.color_reset":"Restore the default color","panel.hud.icon_picker":"Choose icon","panel.hud.icon_picker_title":"Choose the icon for the plan and the dashboard card","panel.hud.icon_categories":"Icon categories","panel.hud.icon_active":"Active icon:","panel.hud.icon_default":"Default","panel.hud.icon_automatic":"Automatic","panel.hud.icon_free":"Custom:","panel.hud.icon_free_placeholder":"Emoji","panel.hud.calibrate_radar":"Calibrate Radar","panel.hud.calibrate_radar_title":"Calibrate room and adjust X/Y target tracking for this radar","panel.hud.delete_title":"Delete the selected items (Delete / Backspace key)","panel.hud.clear_selection":"Deselect all (Esc)","panel.icons.light.title":"Lighting & fixtures","panel.icons.light.tab":"Lighting","panel.icons.light.bulb":"Standard bulb","panel.icons.light.living_lamp":"Living room lamp","panel.icons.light.recessed_spot":"Recessed spotlight","panel.icons.light.ceiling_light":"Ceiling light","panel.icons.light.outdoor_lantern":"Outdoor lantern","panel.icons.light.candle":"Candle / ambience","panel.icons.light.spotlight":"Spotlight","panel.icons.light.led_strip":"RGB LED strip","panel.icons.light.string_lights":"String lights","panel.icons.light.wall_sconce":"Wall sconce","panel.icons.switch.title":"Plugs & switches","panel.icons.switch.tab":"Plugs","panel.icons.switch.smart_plug":"Smart plug","panel.icons.switch.wall_switch":"Wall switch","panel.icons.switch.tv":"Television","panel.icons.switch.appliance":"Coffee maker / appliance","panel.icons.switch.computer":"PC / desk","panel.icons.switch.speaker":"Speaker / hi-fi","panel.icons.switch.printer":"Printer","panel.icons.switch.console":"Game console","panel.icons.switch.charger":"Battery charger","panel.icons.switch.fan":"Portable fan","panel.icons.binary_sensor.title":"Sensors, security & openings","panel.icons.binary_sensor.tab":"Sensors","panel.icons.binary_sensor.pir_motion":"PIR motion","panel.icons.binary_sensor.quick_pass":"Walk-by","panel.icons.binary_sensor.presence_radar":"Presence radar","panel.icons.binary_sensor.door_sensor":"Door sensor","panel.icons.binary_sensor.window_sensor":"Window sensor","panel.icons.binary_sensor.garage_door":"Garage door","panel.icons.binary_sensor.siren":"Siren / alarm","panel.icons.binary_sensor.doorbell":"Doorbell / chime","panel.icons.binary_sensor.pet":"Pet presence","panel.icons.binary_sensor.water_leak":"Water leak","panel.icons.binary_sensor.smoke":"Smoke detector","panel.icons.binary_sensor.mailbox":"Mailbox","panel.icons.climate.title":"Thermostats & air conditioning","panel.icons.climate.tab":"Climate","panel.icons.climate.thermostat":"Main thermostat","panel.icons.climate.air_conditioner":"Air conditioner (cooling)","panel.icons.climate.radiator":"Radiator (heating)","panel.icons.climate.heat_pump":"Heat pump / hot water","panel.icons.climate.ventilation":"Ventilation / air exchange","panel.icons.sensor.title":"Sensors & probes","panel.icons.sensor.tab":"Probes","panel.icons.sensor.temperature":"Temperature probe","panel.icons.sensor.humidity":"Humidity","panel.icons.sensor.illuminance":"Illuminance (lux)","panel.icons.sensor.air_quality":"Air quality (CO2/VOC)","panel.icons.sensor.power":"Power consumption","panel.icons.sensor.battery":"Battery level","panel.icons.sensor.noise":"Noise / decibels","panel.icons.sensor.pressure":"Barometric pressure","panel.icons.cover.title":"Shutters, blinds & motorized covers","panel.icons.cover.tab":"Covers","panel.icons.cover.roller_shutter":"Roller shutter","panel.icons.cover.venetian_blind":"Venetian blind","panel.icons.cover.garage_door":"Motorized garage door","panel.icons.cover.awning":"Patio awning","panel.icons.cover.sliding_door":"Motorized sliding door","panel.icons.media_player.title":"Media & speakers","panel.icons.media_player.tab":"Media","panel.icons.media_player.tv":"TV","panel.icons.media_player.smart_speaker":"Smart speaker","panel.icons.media_player.multiroom":"Multi-room audio","panel.icons.media_player.av_receiver":"Home cinema receiver","panel.icons.media_player.projector":"Projector","panel.icons.media_player.console":"Video game console","panel.icons.camera.title":"Cameras & video surveillance","panel.icons.camera.tab":"Cameras","panel.icons.camera.indoor":"Fixed indoor camera","panel.icons.camera.ptz_dome":"Outdoor PTZ dome camera","panel.icons.camera.monitored_zone":"Monitored zone","panel.icons.camera.video_doorbell":"Video doorbell / intercom","panel.icons.fan.title":"Ventilation & air circulation","panel.icons.fan.tab":"Fans","panel.icons.fan.standing_fan":"Tower / pedestal fan","panel.icons.fan.extraction":"Extractor fan","panel.icons.fan.ceiling_fan":"Ceiling fan","panel.icons.vacuum.title":"Robot vacuums & cleaning","panel.icons.vacuum.tab":"Robots","panel.icons.vacuum.robot_vacuum":"Robot vacuum","panel.icons.vacuum.floor_washer":"Floor-washing robot","panel.icons.lock.title":"Locks & access control","panel.icons.lock.tab":"Locks","panel.icons.lock.smart_lock":"Smart lock","panel.icons.lock.intrusion_alarm":"Intrusion alarm","panel.icons.lock.electric_strike":"Electric strike","panel.toast.doors_updated_one":"🚪 {count} door updated","panel.toast.doors_updated_other":"🚪 {count} doors updated","panel.toast.windows_adjusted_one":"{count} narrowed to fit the wall","panel.toast.windows_adjusted_other":"{count} narrowed to fit the wall","panel.toast.windows_refused_one":"{count} unchanged: wall too short or adjacent opening","panel.toast.windows_refused_other":"{count} unchanged: wall too short or adjacent opening","panel.toast.windows_updated_one":"🪟 {count} window updated{notes}","panel.toast.windows_updated_other":"🪟 {count} windows updated{notes}","panel.toast.window_format_refused":"⚠️ Format not applied: {notes}.","panel.toast.walls_thickness_one":"🧱 Thickness of {count} wall updated ({size})","panel.toast.walls_thickness_other":"🧱 Thickness of {count} walls updated ({size})","panel.toast.door_direction":"🚪 Door opening direction updated","panel.toast.wall_thickness":"🧱 Wall thickness updated ({size})","panel.toast.wizard_invalid":"❌ Invalid room dimensions: check the width, length and height.","panel.toast.room_created":"✨ Room “{name}” created ({area})","panel.toast.room_created_too_small":"✨ Room “{name}” created ({area}): the room is too small to fit the door or window.","panel.toast.image_unreadable":"❌ Unreadable image.","panel.toast.pasted_image_unreadable":"❌ The pasted image is unreadable.","panel.toast.pasted_url_loaded":"📋 Image loaded from the pasted URL! Draw a segment along a measured wall to calibrate the scale (📏).","panel.toast.image_url_unsupported":"❌ Unsupported image address: use an http(s) URL or import the file.","panel.toast.image_load_error":"❌ Error while loading the image.","panel.toast.import_scaled":"✅ Plan imported and scaled! You can now draw your walls (🧱).","panel.toast.import_calibrate":"📏 Plan imported! Draw a segment along a measured wall to calibrate the scale.","panel.toast.import_empty":"ℹ️ No walls or rooms to import.","panel.toast.svg_converted":"✨ SVG plan converted: {walls}, {doors}, {windows} and {rooms} imported.","panel.toast.svg_converted_added":"✨ SVG plan converted: {walls}, {doors}, {windows} and {rooms} added next to the plan.","panel.toast.svg_layer_kept_existing":"The SVG's background layer was not used: the plan already has a background image.","panel.toast.svg_layer_not_imported":"Background layer not imported.","panel.toast.calibration_refused":"❌ Calibration rejected: scale factor out of range (×{min} to ×{max}).","panel.toast.no_background_to_calibrate":"ℹ️ No background layer to calibrate.","panel.toast.background_calibrated":"📏 Background layer calibrated ({factor}): the existing drawing is unchanged.","panel.toast.rescale_refused":"❌ Rescaling rejected: factor out of range (×{min} to ×{max}).","panel.toast.scaled":"✅ {label} ({factor}): {walls} and {rooms} recalculated; thicknesses, openings and furniture keep their dimensions.","panel.toast.scale_conflicts_one":"⚠️ {count} opening to check (wall too short or overlap).","panel.toast.scale_conflicts_other":"⚠️ {count} openings to check (wall too short or overlap).","panel.toast.default_ceiling":"📐 Default 3D ceiling height: {height}","panel.toast.ceiling_inherited":"📐 {items} now follow the default height.","panel.toast.room_updated":"✨ Room “{name}” updated (H: {height})!","panel.toast.room_deleted":"🗑️ Room deleted","panel.toast.undone":"↩️ Action undone","panel.toast.redone":"↪️ Action redone","panel.toast.furniture_rotated":"🔄 Furniture rotated by 90°","panel.toast.elements_deleted_one":"🗑️ {count} item deleted!","panel.toast.elements_deleted_other":"🗑️ {count} items deleted!","panel.toast.icon_applied":"✨ Icon {icon} applied!","panel.toast.tap_to_place":"📍 Tap the plan to place “{name}” (Esc to cancel).","panel.toast.fullscreen_on":"⛶ Full screen on (Esc to exit)","panel.toast.fullscreen_off":"🗗 Exited full screen","panel.toast.plan_reset":"🗑️ Plan cleared (reset). Undo with Ctrl+Z if needed.","panel.scale.calibrated":"Plan calibrated","panel.scale.rescaled":"Plan rescaled","panel.ceiling.ask.title":"Apply the new height?","panel.ceiling.ask.message":"{items} have a height of {previous}, the former default value. Should they follow the new default height ({next})?","panel.ceiling.ask.detail":"Rooms and walls whose height was set to another value are not changed.","panel.ceiling.ask.keep":"Keep their height","panel.import.new_plan_name":"Imported plan","panel.import.ask.title":"The plan already contains elements","panel.import.ask.message":"The SVG brings {walls}, {openings} and {rooms}. The current plan contains {current_walls} and {current_rooms}. What would you like to do?","panel.import.ask.detail_replace":"Replace: the current walls, openings and rooms are replaced; entities, furniture and the background image are kept (the image is replaced if the SVG provides its own layer).","panel.import.ask.detail_add":"Add alongside: the imported drawing is placed to the right of the current plan, without deleting anything.","panel.import.ask.detail_new":"New plan: the drawing opens in a separate new plan for {level}; the current plan is left unchanged.","panel.import.ask.detail_undo":"In every case, Undo (Ctrl+Z) remains available.","panel.import.ask.new":"New plan","panel.import.ask.add":"Add alongside","panel.import.ask.replace":"Replace","panel.wizard.default_room_name":"Room","panel.new_plan.title":"New plan","panel.new_plan.subtitle":"Create a blank drawing sheet","panel.new_plan.name":"Plan name:","panel.new_plan.name_placeholder":"E.g. My apartment, Ground floor…","panel.new_plan.category":"Category / floor:","panel.new_plan.create":"Create plan","panel.new_plan.default_name":"{level} plan","panel.new_plan.fallback_name":"New plan","panel.reset.title":"Clear the plan","panel.reset.subtitle":"Workspace reset","panel.reset.confirm_before":"Are you sure you want to ","panel.reset.confirm_strong":"erase all content","panel.reset.confirm_after":" of the current plan ","panel.reset.confirm_end":"?","panel.reset.walls":"Walls:","panel.reset.openings":"Doors and windows:","panel.reset.rooms":"Rooms:","panel.reset.entities":"HA entities:","panel.reset.furniture":"Furniture:","panel.reset.background":"Background image:","panel.reset.undo_hint":"ℹ️ This action can be reverted with the Undo button (Ctrl+Z).","panel.reset.confirm":"Erase everything","panel.drafts.title":"Unsaved local copies","panel.drafts.subtitle":"Changes kept in this browser that are not on the server","panel.drafts.meta":"{level} · saved on {date}","panel.drafts.open":"Open","panel.drafts.open_title":"Open the local copy in the studio","panel.drafts.send":"Send to server","panel.drafts.send_title":"Send the local copy to the server","panel.drafts.discard_title":"Permanently delete the local copy of “{name}”","panel.drafts.hint":"ℹ️ If you edit one of these plans without opening its local copy, the copy will be replaced by your new changes.","panel.drafts.later":"Decide later","panel.drafts.status.unsaved":"Plan never saved","panel.drafts.status.newer":"Newer than the server version","panel.drafts.status.outdated":"Based on an older server version (possible conflict)","panel.drafts.status.deleted":"The plan no longer exists on the server","panel.update.title":"Home Architect update","panel.update.subtitle":"New version available","panel.update.installed":"Installed version","panel.update.latest":"New version","panel.update.notes":"Release notes","panel.update.notes_empty":"See the release page for details on what is new.","panel.update.how_to":"💡 Install the update in 1 click below or from Home Assistant Settings › Updates.","panel.update.dirty_warning_one":"⚠️ {count} plan has unsaved changes. Save before leaving the studio: otherwise they will only be kept as a local copy in this browser.","panel.update.dirty_warning_other":"⚠️ {count} plans have unsaved changes. Save before leaving the studio: otherwise they will only be kept as a local copy in this browser.","panel.update.view_release":"View release","panel.update.open_updates":"HA Settings","panel.update.install_button":"⚡ Update to v{version}","panel.update.installing":"Installing update…","panel.update.installing_hint":"Downloading GitHub release and updating files… Please wait.","panel.update.success_title":"Update installed successfully!","panel.update.success_message":"Version v{version} has been installed.","panel.update.success_hint":"Restart Home Assistant to apply changes, then reload your page.","panel.update.restart_ha":"Restart Home Assistant","panel.update.restarting":"Restarting Home Assistant…","panel.update.retry":"Retry update","panel.update.error_title":"Update failed","panel.about.subtitle":"Interactive floor plans for Home Assistant","panel.about.studio_version":"Studio version","panel.about.loaded_bundles":"Loaded in this page: {bundles}","panel.about.bundle_version":"{bundle} {version}","panel.about.bundle.card":"card","panel.about.bundle.panel":"studio","panel.about.updates_by_admin":"ℹ️ Updates are installed by an administrator from Settings › Updates.","panel.about.updates_unknown":"ℹ️ Update status is currently unavailable.","panel.about.update_available":"🚀 New version v{version} available.","panel.about.show_update":"View update","panel.about.up_to_date":"✅ Home Architect is up to date.","panel.about.reload_required":"🔁 A new version (v{version}) is installed: reload the page to use it.","panel.about.release_notes":"Release notes","panel.about.documentation":"Documentation and support","panel.about.support_hint":"Home Architect is developed on a volunteer basis. If you find the project useful:","panel.about.ha_updates":"Home Assistant updates","panel.support.label":"☕ Support the project","panel.support.aria":"Support the project on Buy Me A Coffee (opens in a new tab)","panel.notice.dismiss":"Dismiss","panel.notice.reload_required":"🔁 New version installed (v{version}): reload the page to use it. Loaded versions: {bundles}.","panel.loading.plans":"Loading plans…","panel.loading.error_title":"Unable to load the plans","panel.loading.error_hint":"Saving is disabled until the plans are loaded from the server.","panel.error.connection_lost":"connection to Home Assistant lost","panel.error.not_ready":"Home Architect is not loaded on the server","panel.error.save_failed":"write failure on the server","panel.error.unknown_command":"the Home Architect integration must be restarted after its update","panel.background.invalid_svg":"Invalid SVG file.","panel.background.unreadable":"Unreadable background image: {reason}","panel.background.rejected":"Background image rejected by the server: {reason}","panel.persist.read_only_toast":"🔒 Read-only: only administrators can edit plans.","panel.persist.read_only":"🔒 Read-only: only Home Assistant administrators can edit and save plans.","panel.persist.read_only_denied":"🔒 Read-only: the server refused to save (administrators only). Your unsaved changes are kept in this browser.","panel.persist.loading_plan":"Loading plan…","panel.persist.draft_reason.unreachable":"server unreachable: {reason}","panel.persist.draft_reason.unsaved":"plan never saved to the server","panel.persist.draft_reason.deleted":"plan deleted from the server","panel.persist.draft_opened_reason":"📂 Local copy of “{name}” opened ({reason}): save it to send it to the server.","panel.persist.open_failed":"Unable to open the plan: {reason}","panel.persist.reload_failed":"Unable to reload the plan: {reason}","panel.persist.plan_missing":"❌ This plan no longer exists on the server.","panel.persist.draft_opened":"📂 Local copy opened: save it to send it to the server.","panel.persist.plan_loaded":"📂 Plan “{name}” loaded successfully!","panel.persist.draft_choice.title":"Unsaved local copy","panel.persist.draft_choice.message":"This browser holds changes to this plan that were not sent to the server (copy from {date}). {status}.","panel.persist.draft_choice.detail_draft":"Local copy: restores your changes; then save the plan to send them to the server.","panel.persist.draft_choice.detail_server":"Server version: the local copy is kept, but it will be replaced as soon as you edit this plan.","panel.persist.draft_choice.server":"Server version","panel.persist.draft_choice.draft":"Local copy","panel.persist.no_plan_for_level":"No plan saved for {level}.","panel.persist.level_blank":"Floor selected: {name} (blank plan)","panel.persist.plan_created":"📄 New plan “{name}” created: remember to save it.","panel.persist.backup_imported":"📥 “{name}” imported as a new plan: save it to keep it on the server.","panel.persist.additional.title":"{level} already has a plan","panel.persist.additional.message":"{level} already contains {plans}. “{name}” will be added as a separate plan and become the plan displayed for this floor.","panel.persist.additional.detail":"Nothing is overwritten: existing plans stay saved and can be reopened from the floor selector or “Open”.","panel.persist.closed_during_save":"Plan closed during the save.","panel.persist.saved":"💾 Plan “{name}” ({level}) saved to Home Assistant!","panel.persist.save_too_large":"💾 “{name}” was not saved: {reason} Reduce the background image or the number of elements.","panel.persist.save_too_many":"💾 “{name}” was not saved: maximum number of plans reached ({max}). Delete unused plans from “Open”.","panel.persist.save_refused":"💾 “{name}” was not saved: {reason}","panel.persist.save_failed":"💾 “{name}” was not saved ({reason}).","panel.persist.unsynced":"💾 Local copy not synced: “{name}” could not be sent to the server ({reason}). Your changes are kept in this browser.","panel.persist.save_failed_no_draft":"💾 Saving “{name}” failed ({reason}) and no local copy could be made: do not close this page.","panel.persist.conflict.title":"Edit conflict","panel.persist.conflict.deleted_title":"Plan deleted on the server","panel.persist.conflict.deleted_message":"This plan no longer exists on the server: it was deleted from another device or tab.","panel.persist.conflict.same_id":"A plan with the same ID already exists on the server (revision {revision}).","panel.persist.conflict.modified":"This plan was changed elsewhere since you opened it (revision {server} on the server; your version is based on revision {local}).","panel.persist.conflict.detail_reload":"Reload: shows the server version; your local changes are discarded.","panel.persist.conflict.detail_recreate":"Recreate: saves your version under the same ID.","panel.persist.conflict.detail_overwrite":"Overwrite: replaces the server version with yours; changes made elsewhere are lost.","panel.persist.conflict.detail_copy":"Save a copy: creates a new plan with your version, without touching the server one.","panel.persist.conflict.copy":"Save a copy","panel.persist.conflict.recreate":"Recreate","panel.persist.conflict.overwrite":"Overwrite","panel.persist.conflict.pending":"⚠️ “{name}” is not saved: its version conflicts with the server one. Your changes are kept in this browser.","panel.persist.conflict.resolve":"Resolve…","panel.persist.copy_name":"{name} (copy)","panel.persist.bg_refused.title":"Background image rejected","panel.persist.bg_refused.message":"This plan's background image cannot be saved on the server. {reason}","panel.persist.bg_refused.detail_remove":"Removing the background image lets you save the rest of the plan (walls, rooms, entities, furniture).","panel.persist.bg_refused.detail_reimport":"You can then re-import a PNG, JPEG or WebP image, or a simple SVG.","panel.persist.bg_refused.remove":"Remove the image and save","panel.persist.bg_refused.not_saved":"💾 “{name}” was not saved: its background image is rejected by the server.","panel.persist.deleted_remote":"🗑️ “{name}” was deleted from another device. It stays open here as an unsaved plan: save it to recreate it.","panel.persist.deleted_local":"🗑️ “{name}” was deleted from the server. It stays open as an unsaved plan: save it to recreate it, or open another plan.","panel.persist.deleted_background_lost":"⚠️ The deleted plan's background image could not be kept.","panel.persist.remote_changed":"⚠️ “{name}” was changed on another device (revision {revision}). Your local changes will conflict when you save.","panel.persist.reload_server":"Reload the server version","panel.persist.remote_refreshed":"🔄 Plan “{name}” updated from another device.","panel.persist.confirm_reload.title":"Reload the server version?","panel.persist.confirm_reload.message":"Your unsaved changes to this plan will be permanently lost.","panel.persist.discard_draft.title":"Delete the local copy?","panel.persist.discard_draft.message":"The changes stored in this browser for this plan will be permanently lost.","panel.persist.uploading_background":"Uploading the background image…","panel.persist.background_pending":"⚠️ Background image not uploaded ({reason}): it is kept in the plan and will be sent to the server on the next save.","panel.persist.upload_failed":"Unable to upload the background image: {reason}"};st("fr",_d);st("en",kd);var $d=Object.defineProperty,ri=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&$d(e,t,r),r};const ra=class ra extends ke{constructor(){super(...arguments),this.activeSlot="opening",this.searchQuery="",this.activeTab="recommended",this.focusTrap=new ti(this),this.i18n=new $e(this)}firstUpdated(e){super.firstUpdated(e),this.renderRoot.querySelector(".search-input")?.focus()}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}selectEntity(e){if(!this.opening)return;const t=this.activeSlot;t==="cover"?this.opening={...this.opening,coverEntityId:e}:this.opening={...this.opening,entityId:e},this.dispatchEvent(new CustomEvent("bind-entity",{detail:{openingId:this.opening.id,role:t,entityId:e},bubbles:!0,composed:!0}))}unbind(e){if(!this.opening)return;const t={...this.opening};e==="cover"?delete t.coverEntityId:delete t.entityId,this.opening=t,this.dispatchEvent(new CustomEvent("bind-entity",{detail:{openingId:this.opening.id,role:e,entityId:void 0},bubbles:!0,composed:!0}))}getCandidates(){const e=this.hass?.states;if(!e)return[];const t=this.searchQuery.trim().toLowerCase(),i=[],r=this.activeSlot==="cover";for(const a of Object.keys(e)){const s=e[a];if(!s)continue;const l=Ri(a),c=r?l==="cover":l==="binary_sensor"||l==="lock";if(this.activeTab==="recommended"&&!c)continue;const d=s.attributes?.friendly_name||a;t&&!d.toLowerCase().includes(t)&&!a.toLowerCase().includes(t)||i.push({entityId:a,name:d,domain:l,state:s.state,isRecommended:c})}return i.sort((a,s)=>a.isRecommended!==s.isRecommended?a.isRecommended?-1:1:a.name.localeCompare(s.name))}getDomainIcon(e){switch(e){case"binary_sensor":return"🚪";case"cover":return"🪟";case"lock":return"🔒";default:return"⚡"}}handleKeyDown(e){e.key==="Escape"&&(e.preventDefault(),this.close())}render(){if(!this.opening)return null;const e=this.getCandidates(),t=this.activeSlot==="cover",i=t?this.opening.coverEntityId:this.opening.entityId,a=(i?this.hass?.states?.[i]:void 0)?.attributes?.friendly_name||i,s=!!this.opening.entityId,l=!!this.opening.coverEntityId;return u`
      <div class="modal-backdrop" @click=${c=>{c.target===c.currentTarget&&this.close()}}>
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="opening-modal-title" @keydown=${this.handleKeyDown} tabindex="-1">
          <div class="modal-header">
            <div class="title-group">
              <span class="modal-icon" aria-hidden="true">${this.opening.type.includes("window")?"🪟":"🚪"}</span>
              <div>
                <h3 class="modal-title" id="opening-modal-title">${o("panel.opening_modal.title")}</h3>
                <span class="modal-subtitle">
                  ${this.opening.width.toFixed(2)} m · ${o("panel.opening_modal.search")}
                </span>
              </div>
            </div>
            <button
              type="button"
              class="btn-close"
              aria-label=${o("panel.common.close")}
              title=${o("panel.common.close")}
              @click=${this.close}
            ><span aria-hidden="true">✕</span></button>
          </div>

          <div class="modal-body">
            <!-- Sélecteur de rôle : Capteur d'ouvrant vs Volet roulant -->
            <div class="slot-nav" role="tablist">
              <button
                type="button"
                role="tab"
                class="slot-btn ${t?"":"active"}"
                aria-selected=${String(!t)}
                @click=${()=>{this.activeSlot="opening",this.searchQuery=""}}
              >
                <span>${o("panel.opening_modal.slot_opening")}</span>
                ${s?u`<span class="slot-badge-check">✓ lié</span>`:_}
              </button>
              <button
                type="button"
                role="tab"
                class="slot-btn ${t?"active":""}"
                aria-selected=${String(t)}
                @click=${()=>{this.activeSlot="cover",this.searchQuery=""}}
              >
                <span>${o("panel.opening_modal.slot_cover")}</span>
                ${l?u`<span class="slot-badge-check">✓ lié</span>`:_}
              </button>
            </div>

            <!-- Entité actuellement liée pour ce slot -->
            ${i?u`
              <div class="current-binding">
                <div class="current-binding-info">
                  <span class="current-binding-label">
                    ${t?o("panel.hud.sensor_cover"):o("panel.hud.sensor_contact")}
                  </span>
                  <span class="current-binding-name">${a}</span>
                  <span class="current-binding-id">${i}</span>
                </div>
                <button type="button" class="btn-unlink" @click=${()=>this.unbind(this.activeSlot)}>
                  ${t?o("panel.opening_modal.unbind_cover"):o("panel.opening_modal.unbind_contact")}
                </button>
              </div>
            `:u`
              <div class="current-binding empty">
                <span>${t?o("panel.opening_modal.none_cover"):o("panel.opening_modal.none_contact")}</span>
              </div>
            `}

            <div class="search-box">
              <span class="search-icon" aria-hidden="true">🔍</span>
              <input
                type="text"
                class="search-input"
                placeholder=${o("panel.opening_modal.search")}
                .value=${this.searchQuery}
                @input=${c=>this.searchQuery=c.target.value}
              />
            </div>

            <div class="filter-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                class="filter-tab ${this.activeTab==="recommended"?"active":""}"
                aria-selected=${String(this.activeTab==="recommended")}
                @click=${()=>this.activeTab="recommended"}
              >
                ${t?o("panel.opening_modal.tab_covers"):o("panel.opening_modal.tab_openings")}
              </button>
              <button
                type="button"
                role="tab"
                class="filter-tab ${this.activeTab==="all"?"active":""}"
                aria-selected=${String(this.activeTab==="all")}
                @click=${()=>this.activeTab="all"}
              >
                ${o("panel.opening_modal.tab_all")}
              </button>
            </div>

            <div class="entity-list" role="listbox">
              ${e.length===0?u`
                <div class="no-results">${o("panel.opening_modal.no_results")}</div>
              `:e.slice(0,60).map(c=>u`
                <button
                  type="button"
                  class="entity-row ${c.entityId===i?"selected":""}"
                  role="option"
                  aria-selected=${String(c.entityId===i)}
                  @click=${()=>this.selectEntity(c.entityId)}
                >
                  <div class="entity-main">
                    <span class="entity-icon">${this.getDomainIcon(c.domain)}</span>
                    <div class="entity-text">
                      <span class="entity-name">${c.name}</span>
                      <span class="entity-sub">${c.entityId}</span>
                    </div>
                  </div>
                  <span class="entity-badge">${c.state}</span>
                </button>
              `)}
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn-dialog-cancel" @click=${this.close}>
              ${o("panel.common.close")}
            </button>
          </div>
        </div>
      </div>
    `}};ra.styles=[Se,ii,le`
      .modal-card {
        width: 540px;
        max-width: calc(100vw - 32px);
        max-height: 85vh;
        display: flex;
        flex-direction: column;
      }

      .modal-body {
        overflow-y: auto;
        padding: 16px 20px;
        flex: 1;
      }

      .slot-nav {
        display: flex;
        gap: 6px;
        margin-bottom: 16px;
        background: var(--arch-ui-surface-2, rgba(255, 255, 255, 0.04));
        padding: 4px;
        border-radius: 8px;
        border: 1px solid var(--arch-ui-border, rgba(255, 255, 255, 0.08));
      }

      .slot-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 8px 12px;
        border-radius: 6px;
        border: none;
        background: transparent;
        color: var(--arch-ui-muted, #94a3b8);
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.15s;
      }

      .slot-btn:hover {
        color: var(--arch-ui-text, #f8fafc);
        background: rgba(255, 255, 255, 0.04);
      }

      .slot-btn.active {
        background: var(--arch-ui-surface-1, #1e293b);
        color: var(--arch-ui-accent, #38bdf8);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
      }

      .slot-badge-check {
        font-size: 10px;
        padding: 2px 6px;
        border-radius: 8px;
        background: rgba(16, 185, 129, 0.2);
        color: #10b981;
        font-weight: 600;
      }

      .current-binding {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 14px;
        background: var(--arch-ui-surface-2, rgba(255, 255, 255, 0.05));
        border: 1px solid var(--arch-ui-border, rgba(255, 255, 255, 0.1));
        border-radius: 8px;
        margin-bottom: 16px;
      }

      .current-binding.empty {
        opacity: 0.8;
        border-style: dashed;
        color: var(--arch-ui-muted, #94a3b8);
        font-size: 12px;
      }

      .current-binding-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .current-binding-label {
        font-size: 11px;
        color: var(--arch-ui-muted, #94a3b8);
        text-transform: uppercase;
        letter-spacing: 0.5px;
      }

      .current-binding-name {
        font-size: 14px;
        font-weight: 500;
        color: var(--arch-ui-text, #f8fafc);
      }

      .current-binding-id {
        font-size: 12px;
        color: var(--arch-ui-muted, #94a3b8);
        font-family: monospace;
      }

      .btn-unlink {
        padding: 6px 12px;
        border-radius: 6px;
        border: 1px solid var(--arch-ui-border, rgba(255, 255, 255, 0.15));
        background: transparent;
        color: var(--arch-ui-danger, #ef4444);
        cursor: pointer;
        font-size: 12px;
        font-weight: 500;
        transition: background 0.15s, border-color 0.15s;
      }

      .btn-unlink:hover {
        background: rgba(239, 68, 68, 0.1);
        border-color: var(--arch-ui-danger, #ef4444);
      }

      .search-box {
        position: relative;
        margin-bottom: 12px;
      }

      .search-input {
        width: 100%;
        box-sizing: border-box;
        padding: 8px 12px 8px 34px;
        border-radius: 6px;
        border: 1px solid var(--arch-ui-border, rgba(255, 255, 255, 0.15));
        background: var(--arch-ui-surface-2, rgba(255, 255, 255, 0.05));
        color: var(--arch-ui-text, #f8fafc);
        font-size: 13px;
      }

      .search-input:focus {
        outline: none;
        border-color: var(--arch-ui-accent, #38bdf8);
        box-shadow: 0 0 0 1px var(--arch-ui-accent, #38bdf8);
      }

      .search-icon {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none;
        opacity: 0.6;
        font-size: 13px;
      }

      .filter-tabs {
        display: flex;
        gap: 6px;
        margin-bottom: 12px;
      }

      .filter-tab {
        padding: 4px 10px;
        border-radius: 14px;
        border: 1px solid var(--arch-ui-border, rgba(255, 255, 255, 0.15));
        background: transparent;
        color: var(--arch-ui-muted, #94a3b8);
        font-size: 12px;
        cursor: pointer;
        transition: all 0.15s;
      }

      .filter-tab.active {
        background: var(--arch-ui-accent, #38bdf8);
        border-color: var(--arch-ui-accent, #38bdf8);
        color: #0f172a;
        font-weight: 500;
      }

      .entity-list {
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-height: 260px;
        overflow-y: auto;
      }

      .entity-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 12px;
        border-radius: 6px;
        background: transparent;
        border: 1px solid transparent;
        cursor: pointer;
        text-align: left;
        width: 100%;
        box-sizing: border-box;
        transition: background 0.15s;
      }

      .entity-row:hover,
      .entity-row:focus-visible {
        background: var(--arch-ui-surface-2, rgba(255, 255, 255, 0.08));
        outline: none;
      }

      .entity-row.selected {
        background: rgba(56, 189, 248, 0.12);
        border-color: var(--arch-ui-accent, #38bdf8);
      }

      .entity-main {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      .entity-icon {
        font-size: 16px;
        flex-shrink: 0;
      }

      .entity-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      .entity-name {
        font-size: 13px;
        font-weight: 500;
        color: var(--arch-ui-text, #f8fafc);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .entity-sub {
        font-size: 11px;
        color: var(--arch-ui-muted, #94a3b8);
        font-family: monospace;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .entity-badge {
        font-size: 11px;
        padding: 2px 8px;
        border-radius: 10px;
        background: var(--arch-ui-surface-3, rgba(255, 255, 255, 0.1));
        color: var(--arch-ui-text, #f8fafc);
        flex-shrink: 0;
      }

      .no-results {
        text-align: center;
        padding: 24px;
        color: var(--arch-ui-muted, #94a3b8);
        font-size: 13px;
      }
    `];let ot=ra;ri([j({attribute:!1})],ot.prototype,"hass");ri([j({attribute:!1})],ot.prototype,"opening");ri([j({type:String})],ot.prototype,"activeSlot");ri([$()],ot.prototype,"searchQuery");ri([$()],ot.prototype,"activeTab");Ce("home-architect-opening-modal",ot);var Sd=Object.defineProperty,It=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&Sd(e,t,r),r};const Cd=[{id:"n",angle:0,icon:"⬆️"},{id:"ne",angle:45,icon:"↗️"},{id:"e",angle:90,icon:"➡️"},{id:"se",angle:135,icon:"↘️"},{id:"s",angle:180,icon:"⬇️"},{id:"sw",angle:225,icon:"↙️"},{id:"w",angle:270,icon:"⬅️"},{id:"nw",angle:315,icon:"↖️"}],aa=class aa extends ke{constructor(){super(...arguments),this.northAngle=0,this.showCompass=!0,this.currentAngle=0,this.currentShowCompass=!0,this.isDragging=!1,this.focusCtrl=new ti(this),this.localizeCtrl=new $e(this)}willUpdate(e){e.has("northAngle")&&(this.currentAngle=(Math.round(this.northAngle)%360+360)%360),e.has("showCompass")&&(this.currentShowCompass=this.showCompass),e.has("hass")&&Ge(this,this.hass?.themes?.darkMode)}firstUpdated(){this.renderRoot.querySelector(".btn-primary")?.focus()}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}apply(){const e={northAngle:this.currentAngle,showCompass:this.currentShowCompass};this.dispatchEvent(new CustomEvent("orientation-applied",{detail:e,bubbles:!0,composed:!0})),this.close()}handleKeydown(e){e.stopPropagation(),e.key==="Escape"?(e.preventDefault(),this.close()):e.key==="Tab"&&this.focusCtrl.trapTab(e)}updateAngleFromPointer(e){const t=this.shadowRoot?.querySelector(".compass-dial");if(!t)return;const i=t.getBoundingClientRect(),r=i.left+i.width/2,a=i.top+i.height/2,s=e.clientX-r,l=e.clientY-a,c=Math.atan2(s,-l),d=Math.round((c*180/Math.PI+360)%360);this.currentAngle=d}handleDialPointerDown(e){const t=We(e);t instanceof Element&&t.setPointerCapture?.(e.pointerId),this.isDragging=!0,this.updateAngleFromPointer(e)}handleDialPointerMove(e){this.isDragging&&this.updateAngleFromPointer(e)}handleDialPointerUp(e){if(!this.isDragging)return;this.isDragging=!1;const t=We(e);if(t instanceof Element)try{t.releasePointerCapture?.(e.pointerId)}catch{}}setPreset(e){this.currentAngle=(Math.round(e)%360+360)%360}handleSliderInput(e){const t=Number(e.target.value);Number.isFinite(t)&&(this.currentAngle=(Math.round(t)%360+360)%360)}handleNumberInput(e){const t=Number(e.target.value);Number.isFinite(t)&&(this.currentAngle=(Math.round(t)%360+360)%360)}render(){const e=this.currentAngle,t=ss(e);return u`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="orient-title" @keydown=${this.handleKeydown} tabindex="-1">
        <div class="modal-header">
          <div class="modal-title-group">
            <span class="modal-icon" aria-hidden="true">🧭</span>
            <h2 class="modal-title" id="orient-title">${o("panel.orientation.title")}</h2>
          </div>
          <button
            type="button"
            class="btn-close"
            aria-label=${o("geometry.close")}
            title=${o("geometry.close")}
            @click=${this.close}
          ><span aria-hidden="true">✕</span></button>
        </div>

        <div class="modal-body">
          <div class="compass-dial-container">
            <div
              class="compass-dial"
              @pointerdown=${this.handleDialPointerDown}
              @pointermove=${this.handleDialPointerMove}
              @pointerup=${this.handleDialPointerUp}
              @pointercancel=${this.handleDialPointerUp}
              title=${o("panel.orientation.drag_tip")}
            >
              <svg viewBox="0 0 200 200" class="compass-dial-svg" aria-hidden="true">
                <!-- Cercle extérieur et graduations -->
                <circle cx="100" cy="100" r="94" fill="var(--arch-surface-card)" stroke="var(--arch-border)" stroke-width="2.5" />
                <circle cx="100" cy="100" r="88" fill="none" stroke="var(--arch-border-subtle, rgba(255,255,255,0.08))" stroke-width="1" />
                <circle cx="100" cy="100" r="76" fill="var(--arch-hud-bg)" stroke="none" />

                <!-- Graduations tous les 15° et points cardinaux -->
                ${Array.from({length:24}).map((i,r)=>{const a=r*15,s=a%45===0,l=a%90===0;return He`
                    <line
                      x1="100"
                      y1="${88-(l?10:s?7:4)}"
                      x2="100"
                      y2="88"
                      stroke="${l?"var(--arch-surface-text)":"var(--arch-border)"}"
                      stroke-width="${l?2:1}"
                      transform="rotate(${a} 100 100)"
                    />
                  `})}

                <!-- Repères cardinaux fixes du cadran -->
                <text x="100" y="24" text-anchor="middle" font-size="12" font-weight="800" fill="#ef4444">N</text>
                <text x="178" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--arch-surface-text)">E</text>
                <text x="100" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="var(--arch-surface-text)">S</text>
                <text x="22" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--arch-surface-text)">O</text>

                <!-- Aiguille tournante pointant vers currentAngle -->
                <g transform="rotate(${e} 100 100)">
                  <!-- Pointe Nord (Rouge vif) -->
                  <polygon points="100,32 91,100 100,92" fill="#ef4444" />
                  <polygon points="100,32 109,100 100,92" fill="#dc2626" />
                  <!-- Lettrage N sur la pointe Nord -->
                  <circle cx="100" cy="46" r="6" fill="#ef4444" />
                  <text x="100" y="50" text-anchor="middle" font-size="9" font-weight="900" fill="#ffffff">N</text>

                  <!-- Pointe Sud (Gris / Argenté) -->
                  <polygon points="100,168 91,100 100,108" fill="#94a3b8" />
                  <polygon points="100,168 109,100 100,108" fill="#64748b" />

                  <!-- Pivot central chromé -->
                  <circle cx="100" cy="100" r="9" fill="var(--arch-surface-card)" stroke="var(--arch-border)" stroke-width="2" />
                  <circle cx="100" cy="100" r="4" fill="var(--arch-primary)" />
                </g>
              </svg>
            </div>

            <div class="compass-readout">
              <span>${e}°</span>
              <span class="compass-readout-cardinal">${t}</span>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="orient-slider">${o("panel.orientation.angle_label")}</label>
            <div class="slider-row">
              <input
                id="orient-slider"
                type="range"
                min="0"
                max="359"
                step="1"
                class="slider-input"
                .value=${String(e)}
                @input=${this.handleSliderInput}
                aria-label=${o("panel.orientation.angle_label")}
              />
              <input
                type="number"
                min="0"
                max="359"
                class="degree-input"
                .value=${String(e)}
                @input=${this.handleNumberInput}
                aria-label="Angle en degrés"
              />
            </div>
          </div>

          <div class="presets-grid">
            ${Cd.map(i=>{const r=Math.abs(e-i.angle)<2;return u`
                <button
                  type="button"
                  class="preset-btn ${r?"active":""}"
                  @click=${()=>this.setPreset(i.angle)}
                >
                  <span class="preset-icon" aria-hidden="true">${i.icon}</span>
                  <span>${o(`panel.orientation.preset_${i.id}`)}</span>
                </button>
              `})}
          </div>

          <div class="options-row">
            <label class="check-row">
              <input
                type="checkbox"
                .checked=${this.currentShowCompass}
                @change=${i=>{this.currentShowCompass=i.target.checked}}
              />
              <span>${o("panel.orientation.show_compass")}</span>
            </label>
          </div>

          <div class="info-callout">
            <span class="info-callout-icon" aria-hidden="true">☀️</span>
            <div>${o("panel.orientation.desc")}</div>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-modal btn-cancel" @click=${this.close}>
            ${o("panel.orientation.cancel")}
          </button>
          <button type="button" class="btn-modal btn-primary" @click=${this.apply}>
            ${o("panel.orientation.apply")}
          </button>
        </div>
      </div>
    `}};aa.styles=[Se,ii,le`
      .modal-card {
        width: 500px;
        max-width: calc(100vw - 32px);
      }

      .compass-dial-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin: 8px 0 16px;
        user-select: none;
      }

      .compass-dial {
        position: relative;
        width: 190px;
        height: 190px;
        cursor: grab;
        touch-action: none;
      }

      .compass-dial:active {
        cursor: grabbing;
      }

      .compass-dial-svg {
        width: 100%;
        height: 100%;
        filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.25));
      }

      .compass-readout {
        margin-top: 10px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 18px;
        font-weight: 700;
        color: var(--arch-surface-text);
      }

      .compass-readout-cardinal {
        font-size: 14px;
        font-weight: 600;
        color: var(--arch-primary);
        background: var(--arch-primary-faint, rgba(59, 130, 246, 0.12));
        padding: 2px 8px;
        border-radius: 6px;
      }

      .presets-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 6px;
        margin-top: 10px;
      }

      .preset-btn {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        padding: 6px 4px;
        border-radius: 8px;
        border: 1px solid var(--arch-border);
        background: var(--arch-surface-card);
        color: var(--arch-surface-text);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .preset-btn:hover {
        background: var(--arch-surface-hover);
        border-color: var(--arch-primary);
      }

      .preset-btn.active {
        background: var(--arch-primary);
        color: #ffffff;
        border-color: var(--arch-primary);
        box-shadow: 0 2px 8px rgba(59, 130, 246, 0.4);
      }

      .preset-icon {
        font-size: 14px;
      }

      .slider-row {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-top: 12px;
      }

      .slider-input {
        flex: 1;
        accent-color: var(--arch-primary);
        cursor: pointer;
      }

      .degree-input {
        width: 72px;
        text-align: right;
        padding: 6px 10px;
        border-radius: 8px;
        border: 1px solid var(--arch-border);
        background: var(--arch-input-bg);
        color: var(--arch-surface-text);
        font-size: 14px;
        font-weight: 600;
      }

      .info-callout {
        display: flex;
        gap: 10px;
        background: var(--arch-surface-card);
        border: 1px solid var(--arch-border);
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 12px;
        line-height: 1.45;
        color: var(--arch-text-muted);
        margin-top: 14px;
      }

      .info-callout-icon {
        font-size: 18px;
        flex-shrink: 0;
      }

      .options-row {
        margin-top: 14px;
      }
    `];let tt=aa;It([j({type:Number})],tt.prototype,"northAngle");It([j({type:Boolean})],tt.prototype,"showCompass");It([j({type:Object})],tt.prototype,"hass");It([$()],tt.prototype,"currentAngle");It([$()],tt.prototype,"currentShowCompass");It([$()],tt.prototype,"isDragging");Ce("home-architect-orientation-modal",tt);var Md=Object.defineProperty,De=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&Md(e,t,r),r};const Bt=520,Ut=380,jn=32,Td=["le 1er angle de la pièce (ex. supérieur gauche)","le 2e angle de la pièce (ex. supérieur droit)","le 3e angle de la pièce (ex. inférieur droit)","le 4e angle de la pièce (ex. inférieur gauche)"],na=class na extends ke{constructor(){super(...arguments),this.config=ga(),this.currentStep=1,this.wizardFinished=!1,this.capturedCorners=[],this.activeCornerDragIndex=-1,this.lastCapturedRadarMm={x:0,y:0},this.lastDistanceMm=0,this.isLiveTargetDetected=!1,this.focusCtrl=new ti(this),this.localizeCtrl=new $e(this),this.handleKeyDown=e=>{e.stopPropagation(),e.key==="Escape"?(e.preventDefault(),this.close()):e.key==="Tab"&&this.focusCtrl.trapTab(e)},this.zoneSyncFeedback=null}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this.handleKeyDown),this.initConfig()}disconnectedCallback(){this.removeEventListener("keydown",this.handleKeyDown),super.disconnectedCallback()}willUpdate(e){e.has("binding")&&this.binding&&this.initConfig(),e.has("hass")&&(Ge(this,this.hass),this.pollLiveTarget())}initConfig(){const e=this.binding?.radarConfig;if(e){if(this.config=JSON.parse(JSON.stringify(e)),!this.config.targets||this.config.targets.length===0){const t=fa(this.binding?.entityId||"",this.hass?.states,this.hass?.entities);t.targets.length>0&&(this.config.targets=t.targets),!this.config.thresholdEntityId&&t.thresholdEntityId&&(this.config.thresholdEntityId=t.thresholdEntityId)}this.capturedCorners=this.config.calibrationPoints.map(t=>({id:t.id,label:t.label,radarMm:{...t.radarMm}})),this.currentStep=this.capturedCorners.length+1,this.wizardFinished=this.capturedCorners.length>=3}else{const t=fa(this.binding?.entityId||"",this.hass?.states,this.hass?.entities);this.config={...ga(),targets:t.targets,thresholdEntityId:t.thresholdEntityId},this.capturedCorners=[],this.currentStep=1,this.wizardFinished=!1}this.pollLiveTarget()}pollLiveTarget(){const e=this.config.targets[0];if(!e||!this.hass?.states){this.isLiveTargetDetected=!1;return}const t=ls(e,this.config,this.hass.states);this.isLiveTargetDetected=t.active,this.lastCapturedRadarMm=t.radarMm,this.lastDistanceMm=t.distanceMm}close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}apply(){let e=this.config.affineMatrix;this.config.calibrationPoints.length>=2&&(e=Gi(this.config.calibrationPoints));const t={...this.config,affineMatrix:e};this.dispatchEvent(new CustomEvent("radar-calibrated",{detail:{radarConfig:t},bubbles:!0,composed:!0})),this.close()}recordCurrentCorner(){this.pollLiveTarget();const e=`Coin ${this.currentStep}`,t=`corner_${Date.now()}_${this.currentStep}`,i=this.isLiveTargetDetected&&this.lastDistanceMm>0?{...this.lastCapturedRadarMm}:{x:this.currentStep%2===1?-1500:1500,y:this.currentStep<=2?3e3:1e3},r=[...this.capturedCorners,{id:t,label:e,radarMm:i}];this.capturedCorners=r,this.refreshCalibrationPoints(r),this.currentStep=r.length+1}finishWizardSteps(){this.wizardFinished=!0}resumeWizardSteps(){this.wizardFinished=!1,this.currentStep=this.capturedCorners.length+1}refreshCalibrationPoints(e){const t=cs(e,this.binding.position,this.config,this.room);this.config={...this.config,calibrationPoints:t,affineMatrix:t.length>=2?Gi(t):void 0}}autoSnapAllCorners(){this.capturedCorners.length!==0&&this.refreshCalibrationPoints(this.capturedCorners)}deleteCorner(e){const t=[...this.capturedCorners];t.splice(e,1),this.capturedCorners=t,this.refreshCalibrationPoints(t),this.currentStep=t.length+1,t.length<2&&(this.wizardFinished=!1)}resetCalibration(){this.capturedCorners=[],this.config={...this.config,calibrationPoints:[],affineMatrix:void 0},this.currentStep=1,this.wizardFinished=!1}updateTargetEntity(e,t,i){const r=[...this.config.targets];r[e]||(r[e]={label:`Cible ${e+1}`,xEntityId:"",yEntityId:"",color:ba[e%ba.length]}),r[e]={...r[e],[t]:i.trim()||void 0},this.config={...this.config,targets:r},this.pollLiveTarget()}updateThresholdEntity(e){this.config={...this.config,thresholdEntityId:e.trim()||void 0},this.pollLiveTarget()}getSvgTransform(){let e=this.binding.position.x-2.5,t=this.binding.position.x+2.5,i=this.binding.position.y-2.5,r=this.binding.position.y+2.5;if(this.room?.polygon&&this.room.polygon.length>=3)for(const m of this.room.polygon)m.x<e&&(e=m.x),m.x>t&&(t=m.x),m.y<i&&(i=m.y),m.y>r&&(r=m.y);for(const m of this.config.calibrationPoints)m.planMeters.x<e&&(e=m.planMeters.x),m.planMeters.x>t&&(t=m.planMeters.x),m.planMeters.y<i&&(i=m.planMeters.y),m.planMeters.y>r&&(r=m.planMeters.y);const a=Math.max(1,t-e),s=Math.max(1,r-i),l=Bt-2*jn,c=Ut-2*jn,d=Math.min(l/a,c/s),p=(Bt-a*d)/2-e*d,h=(Ut-s*d)/2-i*d;return{ppm:d,toSvg:m=>({x:m.x*d+p,y:m.y*d+h}),toPlan:(m,g)=>({x:(m-p)/d,y:(g-h)/d})}}handleSvgPointerDown(e,t){t.stopPropagation(),this.activeCornerDragIndex=e;const i=We(t);i instanceof Element&&i.setPointerCapture?.(t.pointerId)}handleSvgPointerMove(e){if(this.activeCornerDragIndex<0)return;const t=this.shadowRoot?.querySelector(".canvas-preview-svg");if(!t)return;const i=t.getBoundingClientRect();if(i.width<=0||i.height<=0)return;const r=Math.min(i.width/Bt,i.height/Ut),a=(i.width-Bt*r)/2,s=(i.height-Ut*r)/2,l=(e.clientX-i.left-a)/r,c=(e.clientY-i.top-s)/r,{toPlan:d}=this.getSvgTransform(),p=d(l,c),h=[...this.config.calibrationPoints];h[this.activeCornerDragIndex]&&(h[this.activeCornerDragIndex]={...h[this.activeCornerDragIndex],planMeters:{x:Math.round(p.x*100)/100,y:Math.round(p.y*100)/100}},this.config={...this.config,calibrationPoints:h,affineMatrix:h.length>=2?Gi(h):void 0})}handleSvgPointerUp(){this.activeCornerDragIndex=-1}render(){const{ppm:e,toSvg:t}=this.getSvgTransform(),i=t(this.binding.position),r=(this.config.maxRangeMeters||6)*e,a=ds(i.x,i.y,r,this.config.orientationDeg,this.config.fovDeg),s=this.isLiveTargetDetected?us(this.lastCapturedRadarMm,this.binding.position,this.config):null,l=s?t(s):null,c=Td[this.currentStep-1]||`le ${this.currentStep}e angle de la pièce`;return u`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="radar-dialog-title" tabindex="-1">
        <div class="modal-header">
          <div class="modal-title-group">
            <span style="font-size: 22px;" aria-hidden="true">🎯</span>
            <div>
              <h3 class="modal-title" id="radar-dialog-title">Calibrage Spatial du Radar</h3>
              <p style="font-size: 12px; margin: 2px 0 0; color: var(--arch-ui-text-muted);">
                ${this.binding.customName||this.binding.entityId} · ${this.room?.name||"Pièce non assignée"}
              </p>
            </div>
          </div>
          <button type="button" class="btn-close" @click=${this.close} aria-label="Fermer">✕</button>
        </div>

        <div class="radar-dialog-grid">
          <!-- Colonne Gauche : Assistant et Canevas interactif -->
          <div style="display: flex; flex-direction: column; gap: 14px;">
            <div class="wizard-card">
              ${this.wizardFinished?u`
                <div class="wizard-step-banner finished">
                  <span class="wizard-step-badge" aria-hidden="true">✅</span>
                  <div style="flex: 1;">
                    <h4 class="wizard-step-title">
                      ${this.config.calibrationPoints.length} coins positionnés sur le plan
                    </h4>
                    <p class="wizard-step-instruction">
                      Ajustez les poignées orange aux angles de la pièce si nécessaire, ou ajoutez un coin supplémentaire (pièce en L).
                    </p>
                  </div>
                  <div class="wizard-actions">
                    <button type="button" class="btn-ghost" @click=${this.resumeWizardSteps}>
                      ➕ Ajouter un coin
                    </button>
                  </div>
                </div>
              `:u`
                <div class="wizard-step-banner">
                  <span class="wizard-step-badge" aria-hidden="true">🚶</span>
                  <div style="flex: 1;">
                    <h4 class="wizard-step-title">
                      Étape ${this.currentStep} : Allez dans ${c} et validez
                    </h4>
                    <p class="wizard-step-instruction">
                      ${this.capturedCorners.length>=2?"Attendez que la Cible 1 se stabilise puis validez ce coin, ou cliquez sur « Fin » si tous les angles ont été relevés.":"Placez-vous physiquement dans l’angle, attendez que la Cible 1 se stabilise, puis cliquez sur Valider."}
                    </p>
                  </div>
                  <div class="wizard-actions">
                    <button type="button" class="btn-primary" @click=${this.recordCurrentCorner} style="padding: 8px 14px; font-size: 13px;">
                      📍 Valider Coin ${this.currentStep}
                    </button>
                    ${this.capturedCorners.length>=2?u`
                      <button type="button" class="btn-ghost" @click=${this.finishWizardSteps} style="padding: 8px 12px;">
                        ✓ Fin
                      </button>
                    `:null}
                  </div>
                </div>
              `}

              <!-- État de détection en direct -->
              <div class="live-hud">
                <div class="live-target-status">
                  <span class="status-dot ${this.isLiveTargetDetected?"active":""}"></span>
                  <span>${this.isLiveTargetDetected?"Cible 1 Détectée":"En attente de détection..."}</span>
                </div>
                <div>
                  Distance : <strong>${(this.lastDistanceMm/1e3).toFixed(2)} m</strong>
                  (X: ${this.lastCapturedRadarMm.x} mm, Y: ${this.lastCapturedRadarMm.y} mm)
                </div>
              </div>
            </div>

            <!-- Aperçu SVG interactif (coordonnées pixels 520x380) -->
            <div class="canvas-preview-container">
              <svg
                class="canvas-preview-svg"
                viewBox="0 0 ${Bt} ${Ut}"
                @pointermove=${this.handleSvgPointerMove}
                @pointerup=${this.handleSvgPointerUp}
                @pointercancel=${this.handleSvgPointerUp}
              >
                <!-- Pièce polygonale -->
                ${this.room?.polygon&&this.room.polygon.length>=3?u`
                  <polygon
                    class="room-polygon-preview"
                    points=${this.room.polygon.map(d=>{const p=t(d);return`${p.x.toFixed(1)},${p.y.toFixed(1)}`}).join(" ")}
                  ></polygon>
                `:null}

                <!-- Cône de détection radar -->
                ${this.config.showCone?u`
                  <path class="radar-cone-preview" d=${a}></path>
                `:null}

                <!-- Capteur radar (position + flèche d'orientation) -->
                <circle class="radar-pin-preview" cx=${i.x} cy=${i.y} r="7"></circle>
                <line
                  class="radar-direction-arrow"
                  x1=${i.x}
                  y1=${i.y}
                  x2=${i.x+26*Math.sin(this.config.orientationDeg*Math.PI/180)}
                  y2=${i.y-26*Math.cos(this.config.orientationDeg*Math.PI/180)}
                ></line>

                <!-- Cible 1 en temps réel sur le plan -->
                ${l?u`
                  <circle class="live-target-dot" cx=${l.x} cy=${l.y} r="6.5"></circle>
                `:null}

                <!-- Poignées interactives des coins étalonnés (déplaçables par glisser) -->
                ${this.config.calibrationPoints.map((d,p)=>{const h=t(d.planMeters);return u`
                    <g
                      class="corner-handle ${this.activeCornerDragIndex===p?"active":""}"
                      transform="translate(${h.x.toFixed(1)}, ${h.y.toFixed(1)})"
                      @pointerdown=${m=>this.handleSvgPointerDown(p,m)}
                    >
                      <circle class="corner-circle" cx="0" cy="0" r="8"></circle>
                      <text class="corner-label" x="0" y="-12">${d.label}</text>
                    </g>
                  `})}
              </svg>
            </div>
          </div>

          <!-- Colonne Droite : Paramètres, Coins et Entités X/Y -->
          <div class="settings-sidebar">
            <h4 class="form-section-title">Orientation & Pose</h4>

            <div class="form-field">
              <label>Orientation du Radar : ${Math.round(this.config.orientationDeg)}°</label>
              <div class="form-row">
                <input
                  type="range"
                  min="0"
                  max="359"
                  step="5"
                  .value=${String(this.config.orientationDeg)}
                  @input=${d=>{this.config={...this.config,orientationDeg:Number(d.target.value)}}}
                  style="flex: 1;"
                />
                <input
                  type="number"
                  class="form-input"
                  style="width: 65px;"
                  min="0"
                  max="359"
                  .value=${String(Math.round(this.config.orientationDeg))}
                  @change=${d=>{this.config={...this.config,orientationDeg:(Number(d.target.value)%360+360)%360}}}
                />
              </div>
            </div>

            <div class="form-field">
              <label>Hauteur de pose : ${this.config.heightMeters.toFixed(2)} m</label>
              <input
                type="number"
                class="form-input"
                step="0.05"
                min="0.2"
                max="4.0"
                .value=${String(this.config.heightMeters)}
                @change=${d=>{this.config={...this.config,heightMeters:Number(d.target.value)}}}
              />
            </div>

            <div class="form-row" style="margin-top: 2px; flex-wrap: wrap;">
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer;">
                <input
                  type="checkbox"
                  ?checked=${this.config.showCone}
                  @change=${d=>{this.config={...this.config,showCone:d.target.checked}}}
                />
                Afficher le cône (120°)
              </label>

              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer;">
                <input
                  type="checkbox"
                  ?checked=${this.config.invertX}
                  @change=${d=>{this.config={...this.config,invertX:d.target.checked}}}
                />
                Inverser Gauche/Droite
              </label>

              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; cursor: pointer;" title="Filtre exponentiel adaptatif réduisant le sautillement mmWave des cibles immobiles">
                <input
                  type="checkbox"
                  ?checked=${this.config.smoothing!==!1}
                  @change=${d=>{this.config={...this.config,smoothing:d.target.checked}}}
                />
                Lissage anti-bruit (EMA)
              </label>
            </div>

            <hr style="border: 0; border-top: 1px solid var(--arch-ui-border); margin: 4px 0;" />

            <div style="display: flex; align-items: center; justify-content: space-between;">
              <h4 class="form-section-title" style="margin: 0;">Coins Enregistrés (${this.config.calibrationPoints.length})</h4>
              ${this.room?.polygon&&this.config.calibrationPoints.length>0?u`
                <button type="button" class="btn-ghost" @click=${this.autoSnapAllCorners} title="Recaler automatiquement les coins sur les sommets de la pièce">
                  ⚡ Auto-Snap
                </button>
              `:null}
            </div>

            <div class="corner-chips-list">
              ${this.config.calibrationPoints.length===0?u`
                <div style="font-size: 12px; color: var(--arch-ui-text-muted); font-style: italic; padding: 6px 0;">
                  Aucun coin enregistré. Suivez l'assistant ci-contre pour calibrer la pièce.
                </div>
              `:this.config.calibrationPoints.map((d,p)=>u`
                <div class="corner-chip">
                  <div>
                    <strong>${d.label}</strong>
                    <div class="corner-chip-coords">
                      Plan: (${d.planMeters.x.toFixed(2)}m, ${d.planMeters.y.toFixed(2)}m)
                    </div>
                  </div>
                  <button type="button" class="btn-chip-delete" @click=${()=>this.deleteCorner(p)} title="Supprimer ce coin">
                    ✕
                  </button>
                </div>
              `)}
            </div>

            ${this.config.affineMatrix?u`
              <div style="background: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.4); border-radius: 6px; padding: 6px 10px; font-size: 11px; color: #4ade80;">
                ✓ Matrice affine active (${this.config.calibrationPoints.length} points)
              </div>
            `:null}

            <!-- Synchronisation bidirectionnelle des Zones LD2450 (ESPHome) -->
            <details class="entity-mapping-details">
              <summary>📡 Zones Matérielles LD2450 (ESPHome)</summary>
              <div class="entity-mapping-grid">
                <p style="font-size: 11px; margin: 0; color: var(--arch-ui-text-muted); line-height: 1.35;">
                  Calcule l'emprise en millimètres de la pièce (ou des coins calibrés) dans le repère du radar et l'envoie aux entités <code>number.*_zone_N_x1/y1/x2/y2</code>.
                </p>
                <div class="form-row">
                  ${[1,2,3].map(d=>u`
                    <button
                      type="button"
                      class="btn-ghost"
                      style="flex: 1; padding: 6px 8px; font-size: 11px;"
                      @click=${()=>{this.syncZoneToEsphome(d)}}
                    >
                      📡 Zone ${d}
                    </button>
                  `)}
                </div>
                ${this.zoneSyncFeedback?u`
                  <div style="font-size: 11px; color: var(--arch-accent);">${this.zoneSyncFeedback}</div>
                `:null}
              </div>
            </details>

            <!-- Sélection Auto / Manuelle des entités X/Y des cibles -->
            <details class="entity-mapping-details">
              <summary>Capteurs Cibles X/Y & Seuil (Auto / Manuel)</summary>
              <div class="entity-mapping-grid">
                <datalist id="radar-sensor-options">
                  ${Object.keys(this.hass?.states||{}).filter(d=>d.startsWith("sensor.")&&(d.includes("cible")||d.includes("target")||d.includes("_x")||d.includes("_y")||d.includes("dist")||d.includes("radar"))).slice(0,100).map(d=>u`<option value=${d}></option>`)}
                </datalist>
                <datalist id="radar-number-options">
                  ${Object.keys(this.hass?.states||{}).filter(d=>(d.startsWith("number.")||d.startsWith("input_number."))&&(d.includes("seuil")||d.includes("threshold")||d.includes("radar")||d.includes("humain"))).slice(0,50).map(d=>u`<option value=${d}></option>`)}
                </datalist>

                ${[0,1,2].map(d=>{const p=this.config.targets[d]||{xEntityId:"",yEntityId:""};return u`
                    <div class="form-field">
                      <label>Cible ${d+1} (X / Y)</label>
                      <input
                        type="text"
                        class="form-input"
                        list="radar-sensor-options"
                        placeholder="sensor.*_cible_${d+1}_x"
                        .value=${p.xEntityId||""}
                        @change=${h=>this.updateTargetEntity(d,"xEntityId",h.target.value)}
                      />
                      <input
                        type="text"
                        class="form-input"
                        list="radar-sensor-options"
                        placeholder="sensor.*_cible_${d+1}_y"
                        .value=${p.yEntityId||""}
                        @change=${h=>this.updateTargetEntity(d,"yEntityId",h.target.value)}
                      />
                    </div>
                  `})}

                <div class="form-field" style="grid-column: 1 / -1;">
                  <label>Seuil de distinction Humain / Animal</label>
                  <input
                    type="text"
                    class="form-input"
                    list="radar-number-options"
                    placeholder="number.*_seuil_de_resolution_humain"
                    .value=${this.config.thresholdEntityId||""}
                    @change=${d=>this.updateThresholdEntity(d.target.value)}
                  />
                </div>
              </div>
            </details>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn-ghost" @click=${this.resetCalibration} ?disabled=${this.config.calibrationPoints.length===0}>
            ↺ Réinitialiser les coins
          </button>
          <div class="footer-actions">
            <button type="button" class="btn-dialog-cancel" @click=${this.close}>Annuler</button>
            <button type="button" class="btn-primary" @click=${this.apply}>
              💾 Enregistrer le calibrage
            </button>
          </div>
        </div>
      </div>
    `}async syncZoneToEsphome(e){const t=this.config.calibrationPoints.length>=2?this.config.calibrationPoints.map(m=>m.planMeters):this.room?.polygon&&this.room.polygon.length>=3?this.room.polygon:[];if(t.length<2){this.zoneSyncFeedback="Calibrez au moins 2 coins ou assignez une pièce au radar.";return}const i=Math.min(...t.map(m=>m.x)),r=Math.max(...t.map(m=>m.x)),a=Math.min(...t.map(m=>m.y)),s=Math.max(...t.map(m=>m.y)),c=ps(this.binding.entityId,this.hass?.states,this.binding.position,this.config).find(m=>m.index===e),d={index:e,name:`Zone ${e}`,enabled:!0,p1:{x:i,y:a},p2:{x:r,y:s},x1EntityId:c?.x1EntityId,y1EntityId:c?.y1EntityId,x2EntityId:c?.x2EntityId,y2EntityId:c?.y2EntityId},p=hs(d,this.binding.position,this.config),h=(this.config.zones??[]).filter(m=>m.index!==e);if(this.config={...this.config,zones:[...h,d]},c&&typeof this.hass?.callService=="function"){const m=[[c.x1EntityId,p.x1],[c.y1EntityId,p.y1],[c.x2EntityId,p.x2],[c.y2EntityId,p.y2]];let g=0;for(const[v,w]of m)v&&(await this.hass.callService("number","set_value",{entity_id:v,value:w}),g++);this.zoneSyncFeedback=g>0?`✓ Zone ${e} envoyée à ESPHome : X[${p.x1}..${p.x2}] Y[${p.y1}..${p.y2}] mm`:`Zone ${e} calculée : X[${p.x1}..${p.x2}] Y[${p.y1}..${p.y2}] mm`}else this.zoneSyncFeedback=`Zone ${e} enregistrée : X[${p.x1}..${p.x2}] Y[${p.y1}..${p.y2}] mm`}};na.styles=[Se,ii,le`
      .modal-card {
        width: 880px;
        max-width: calc(100vw - 32px);
        max-height: calc(100vh - 40px);
      }

      .radar-dialog-grid {
        display: grid;
        grid-template-columns: 1fr 330px;
        gap: 16px;
        padding: 16px 20px;
        overflow-y: auto;
      }

      @media (max-width: 768px) {
        .radar-dialog-grid {
          grid-template-columns: 1fr;
        }
      }

      .wizard-card {
        background: var(--arch-ui-surface-2, rgba(255, 255, 255, 0.04));
        border: 1px solid var(--arch-ui-border);
        border-radius: 12px;
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .wizard-step-banner {
        display: flex;
        align-items: center;
        gap: 12px;
        background: var(--arch-primary-faint, rgba(59, 130, 246, 0.12));
        border: 1px solid var(--arch-primary, #3b82f6);
        border-radius: 10px;
        padding: 10px 14px;
      }

      .wizard-step-banner.finished {
        background: rgba(34, 197, 94, 0.12);
        border-color: rgba(34, 197, 94, 0.5);
      }

      .wizard-step-badge {
        font-size: 20px;
        flex-shrink: 0;
      }

      .wizard-step-title {
        font-weight: 700;
        font-size: 14px;
        color: var(--arch-ui-text);
        margin: 0;
      }

      .wizard-step-instruction {
        font-size: 12.5px;
        color: var(--arch-ui-text-muted);
        margin: 2px 0 0;
      }

      .wizard-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      .live-hud {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: var(--arch-ui-surface);
        border: 1px solid var(--arch-ui-border);
        border-radius: 8px;
        padding: 8px 12px;
        font-family: var(--modal-mono, monospace);
        font-size: 12px;
      }

      .live-target-status {
        display: flex;
        align-items: center;
        gap: 6px;
        font-weight: 600;
      }

      .status-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #94a3b8;
      }

      .status-dot.active {
        background: #22c55e;
        box-shadow: 0 0 8px #22c55e;
      }

      /* Canevas SVG interactif de calibrage (coordonnées en pixels SVG 520x380) */
      .canvas-preview-container {
        position: relative;
        width: 100%;
        height: 380px;
        background: #0b1120;
        border: 1px solid var(--arch-ui-border);
        border-radius: 10px;
        overflow: hidden;
        user-select: none;
        touch-action: none;
      }

      .canvas-preview-svg {
        width: 100%;
        height: 100%;
        cursor: crosshair;
        display: block;
      }

      .room-polygon-preview {
        fill: rgba(56, 189, 248, 0.08);
        stroke: #38bdf8;
        stroke-width: 2px;
      }

      .radar-cone-preview {
        fill: rgba(59, 130, 246, 0.15);
        stroke: rgba(59, 130, 246, 0.5);
        stroke-width: 1.5px;
        stroke-dasharray: 5 4;
      }

      .radar-pin-preview {
        fill: #3b82f6;
        stroke: #ffffff;
        stroke-width: 2px;
      }

      .radar-direction-arrow {
        stroke: #60a5fa;
        stroke-width: 2.5px;
        stroke-linecap: round;
      }

      .corner-handle {
        cursor: grab;
      }

      .corner-handle:active {
        cursor: grabbing;
      }

      .corner-circle {
        fill: #f59e0b;
        stroke: #ffffff;
        stroke-width: 2px;
        transition: fill 0.15s ease;
      }

      .corner-handle:hover .corner-circle,
      .corner-handle.active .corner-circle {
        fill: #ef4444;
      }

      .corner-label {
        font-size: 11px;
        font-weight: 700;
        fill: #ffffff;
        text-anchor: middle;
        paint-order: stroke;
        stroke: #000000;
        stroke-width: 3px;
        pointer-events: none;
      }

      .live-target-dot {
        fill: #00bcd4;
        stroke: #ffffff;
        stroke-width: 2px;
        filter: drop-shadow(0 0 6px #00bcd4);
      }

      /* Barre latérale des réglages */
      .settings-sidebar {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .form-section-title {
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--arch-ui-text-muted);
        margin: 0 0 4px;
      }

      .form-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .form-field label {
        font-size: 12px;
        font-weight: 600;
        color: var(--arch-ui-text);
      }

      .form-input, .form-select {
        padding: 6px 10px;
        border-radius: 6px;
        border: 1px solid var(--arch-ui-border);
        background: var(--arch-input-bg, rgba(255, 255, 255, 0.05));
        color: var(--arch-ui-text);
        font-size: 12.5px;
      }

      .form-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .btn-ghost {
        background: transparent;
        border: 1px solid var(--arch-ui-border);
        color: var(--arch-ui-text);
        padding: 6px 12px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 12px;
        font-weight: 600;
        transition: all 0.15s ease;
      }

      .btn-ghost:hover:not(:disabled) {
        background: var(--arch-ui-surface-2);
        border-color: var(--arch-primary, #3b82f6);
      }

      .btn-ghost:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }

      .corner-chips-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 150px;
        overflow-y: auto;
      }

      .corner-chip {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: var(--arch-ui-surface);
        border: 1px solid var(--arch-ui-border);
        border-radius: 6px;
        padding: 6px 10px;
        font-size: 11.5px;
      }

      .corner-chip-coords {
        font-family: var(--modal-mono, monospace);
        color: var(--arch-ui-text-muted);
      }

      .btn-chip-delete {
        background: transparent;
        border: none;
        color: #ef4444;
        cursor: pointer;
        padding: 2px 4px;
      }

      .entity-mapping-details {
        border: 1px solid var(--arch-ui-border);
        border-radius: 8px;
        padding: 8px 10px;
        background: var(--arch-ui-surface);
        font-size: 12px;
      }

      .entity-mapping-details summary {
        cursor: pointer;
        font-weight: 600;
        color: var(--arch-ui-text);
        user-select: none;
      }

      .entity-mapping-grid {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 8px;
      }

      .modal-footer {
        border-top: 1px solid var(--arch-ui-border);
        padding: 12px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        background: var(--arch-ui-surface-2);
      }

      .footer-actions {
        display: flex;
        gap: 8px;
      }
    `];let pe=na;De([j({type:Object})],pe.prototype,"binding");De([j({type:Object})],pe.prototype,"room");De([j({type:Object})],pe.prototype,"hass");De([$()],pe.prototype,"config");De([$()],pe.prototype,"currentStep");De([$()],pe.prototype,"wizardFinished");De([$()],pe.prototype,"capturedCorners");De([$()],pe.prototype,"activeCornerDragIndex");De([$()],pe.prototype,"lastCapturedRadarMm");De([$()],pe.prototype,"lastDistanceMm");De([$()],pe.prototype,"isLiveTargetDetected");De([$()],pe.prototype,"zoneSyncFeedback");Ce("home-architect-radar-modal",pe);const Id=1500,Ed=["id","name","category","revision","publish","created_at","updated_at","schema_version","exportFrame","grid","showDimensions","showThermalHeatmap","showGhostLevel","ghostLevelId"];function Ln(n,e){const t={...n},i=e;for(const r of Ed)i[r]===void 0?delete t[r]:t[r]=i[r];return t}class Dd{constructor(){this.stacks=new Map}stacksFor(e){let t=this.stacks.get(e);return t||(t={undo:[],redo:[],coalesceKey:null,coalescedAt:0},this.stacks.set(e,t)),t}record(e,t){const i=this.stacksFor(e.id),r=Date.now();if(t&&i.coalesceKey===t&&r-i.coalescedAt<Id){i.coalescedAt=r;return}i.undo=[...i.undo.slice(-39),e],i.redo=[],i.coalesceKey=t??null,i.coalescedAt=r}canUndo(e){return(this.stacks.get(e)?.undo.length??0)>0}canRedo(e){return(this.stacks.get(e)?.redo.length??0)>0}undo(e){const t=this.stacks.get(e.id);if(!t||t.undo.length===0)return null;const i=t.undo[t.undo.length-1];return t.undo=t.undo.slice(0,-1),t.redo=[...t.redo.slice(-39),e],t.coalesceKey=null,Ln(i,e)}redo(e){const t=this.stacks.get(e.id);if(!t||t.redo.length===0)return null;const i=t.redo[t.redo.length-1];return t.redo=t.redo.slice(0,-1),t.undo=[...t.undo.slice(-39),e],t.coalesceKey=null,Ln(i,e)}rewrite(e,t){const i=this.stacks.get(e);i&&(i.undo=i.undo.map(t),i.redo=i.redo.map(t))}clear(e){this.stacks.delete(e)}}function $i(n){return n.walls.length===0&&n.openings.length===0&&n.rooms.length===0&&n.bindings.length===0&&(n.furniture?.length??0)===0&&!n.background}function Fn(n){const e=n?Date.parse(n):NaN;return Number.isFinite(e)?e:0}class zd{constructor(e,t){this.onChange=t,this.history=new Dd,this.projects=new Map,this.dirty=new Set,this._summaries=[],this.lastByCategory=new Map,this.projects.set(e.id,e),this._activeId=e.id}get activeId(){return this._activeId}get active(){return this.projects.get(this._activeId)}get summaries(){return this._summaries}get(e){return this.projects.get(e)}has(e){return this.projects.has(e)}isDirty(e){return this.dirty.has(e)}hasDirty(){return this.dirty.size>0}dirtyIds(){return[...this.dirty]}reset(e){for(const t of this.projects.keys())this.history.clear(t);this.projects.clear(),this.dirty.clear(),this.lastByCategory.clear(),this.projects.set(e.id,e),this.setActive(e.id),this.onChange()}open(e,t={}){this.projects.set(e.id,e),this.history.clear(e.id),t.dirty?this.dirty.add(e.id):this.dirty.delete(e.id),this.onChange()}close(e){if(!(e===this._activeId||!this.projects.has(e))){this.projects.delete(e),this.dirty.delete(e),this.history.clear(e);for(const[t,i]of this.lastByCategory)i===e&&this.lastByCategory.delete(t);this.onChange()}}activate(e){this.projects.has(e)&&(this.setActive(e),this.onChange())}setActive(e){this._activeId=e;const t=this.projects.get(e)?.category;t&&this.lastByCategory.set(t,e)}commit(e,t){const i=this.projects.get(e.id);!i||i===e||(this.history.record(i,t),this.projects.set(e.id,e),this.dirty.add(e.id),this.onChange())}replace(e){this.projects.has(e.id)&&(this.projects.set(e.id,e),e.id===this._activeId&&e.category&&this.lastByCategory.set(e.category,e.id),this.onChange())}markDirty(e){!this.projects.has(e)||this.dirty.has(e)||(this.dirty.add(e),this.onChange())}markClean(e){this.dirty.delete(e)&&this.onChange()}canUndo(){return this.history.canUndo(this._activeId)}canRedo(){return this.history.canRedo(this._activeId)}undo(){return this.restore(this.history.undo(this.active))}redo(){return this.restore(this.history.redo(this.active))}restore(e){return e?(this.projects.set(e.id,e),this.dirty.add(e.id),this.onChange(),e):null}setSummaries(e){this._summaries=[...e],this.onChange()}upsertSummary(e){const t=this._summaries.find(r=>r.id===e.id),i={id:e.id,name:e.name,category:e.category,created_at:e.created_at,updated_at:e.updated_at,revision:e.revision??0,has_background:!!e.background,publish:e.publish??null,counts:{walls:e.walls.length,rooms:e.rooms.length,bindings:e.bindings.length,furniture:e.furniture?.length??0}};this._summaries=t?this._summaries.map(r=>r.id===e.id?i:r):[...this._summaries,i],this.onChange()}removeSummary(e){const t=this._summaries.filter(i=>i.id!==e);t.length!==this._summaries.length&&(this._summaries=t,this.onChange())}summary(e){return this._summaries.find(t=>t.id===e)}entries(){const e=new Map;for(const t of this._summaries)e.set(t.id,{id:t.id,name:t.name,category:t.category,open:!1,dirty:!1,stored:!0,updatedAt:t.updated_at??""});for(const t of this.projects.values())e.set(t.id,{id:t.id,name:t.name,category:t.category,open:!0,dirty:this.dirty.has(t.id),stored:t.revision!==void 0,updatedAt:t.updated_at});return[...e.values()]}plansForCategory(e){return this.entries().filter(t=>t.category===e).sort((t,i)=>Fn(i.updatedAt)-Fn(t.updatedAt)||t.name.localeCompare(i.name))}customPlans(){return this.entries().filter(e=>!Jt(e.category)).sort((e,t)=>e.name.localeCompare(t.name))}projectIdForLevel(e){const t=this.lastByCategory.get(e);if(t&&this.projects.get(t)?.category===e)return t;const i=this.plansForCategory(e);return(i.find(r=>r.open)??i[0])?.id??null}}const Gr="image/svg+xml";class vt extends Error{constructor(e){super(e),this.name="BackgroundRejectedError"}}function Po(n){return n instanceof Error?n.message:String(n)}function ei(n){return typeof n=="string"&&/^data:/i.test(n)}function Ad(n){const e=new DOMParser().parseFromString(n,Gr),t=e.documentElement;if(!t||t.localName!=="svg"||e.getElementsByTagName("parsererror").length>0)throw new Error(o("panel.background.invalid_svg"));return new XMLSerializer().serializeToString(t)}async function Ro(n){return new Blob([Ad(await n.text())],{type:Gr})}async function Pd(n){try{if(n.type===Gr)return{blob:await Ro(n)};const e=await ao(n);return{blob:e.blob,width:e.width,height:e.height}}catch(e){throw new vt(o("panel.background.unreadable",{reason:Po(e)}))}}async function Oo(n,e,t){try{const i=await fs(n,e,t);return{assetId:i.assetId,mimeType:i.mimeType}}catch(i){throw i instanceof Nr?new vt(i.message):i instanceof qe&&(i.code==="invalid_image"||i.code==="unsupported_media_type")?new vt(o("panel.background.rejected",{reason:i.message})):i}}async function Rd(n,e){const t=e.background;if(!t||!ei(t.imageUrl))return null;let i;try{i=Mi(t.imageUrl)}catch(s){throw new vt(o("panel.background.unreadable",{reason:Po(s)}))}const r=await Pd(i),a=await Oo(n,e.id,r.blob);return{...t,imageUrl:"",assetId:a.assetId,mimeType:a.mimeType}}class Od{constructor(e){this.onChange=e,this.heldAssetId=null,this.failedAssetId=null,this.token=0}sync(e,t){const i=t?.background,r=i?.assetId??null;if(!r||!t){this.dropHeld(),this.failedAssetId=null,this.setSrc(i?.imageUrl||void 0);return}if(r===this.heldAssetId||r===this.failedAssetId||!e)return;this.dropHeld(),this.failedAssetId=null,this.setSrc(void 0),this.heldAssetId=r;const a=this.token;ms(e,t.id,r).then(s=>{a===this.token&&this.setSrc(s)},s=>{a===this.token&&(this.heldAssetId=null,this.failedAssetId=r,console.warn(`[home-architect] Image de fond ${r} indisponible :`,s),this.setSrc(void 0))})}objectUrlFor(e){return this.heldAssetId===e?this.src:void 0}release(){this.dropHeld(),this.failedAssetId=null,this.setSrc(void 0)}dropHeld(){this.heldAssetId&&(this.token++,gs(this.heldAssetId),this.heldAssetId=null)}setSrc(e){e!==this.src&&(this.src=e,this.onChange())}}function jo(n){return o(`panel.drafts.status.${n}`)}function jr(n,e){if(!e)return{draft:n,status:n.baseRevision===null?"unsaved":"deleted",serverRevision:null};const t={draft:n,status:n.baseRevision===e.revision?"newer":"outdated",serverRevision:e.revision};return e.publish&&(t.serverPublish=e.publish),t}function jd(n,e){return n.map(t=>jr(t,e.find(i=>i.id===t.projectId)??null))}function Ld(n){const e={...n.draft.project};return delete e.publish,n.serverPublish&&(e.publish=n.serverPublish),n.draft.baseRevision===null?delete e.revision:e.revision=n.draft.baseRevision,e}const Lo="https://github.com/SocrateMobile/home-architect/releases",Fd="/config/updates",Nd=/^https:\/\/github\.com\/SocrateMobile\/home-architect(?:[/?#][^\s"'<>]*)?$/i,Bd=/^v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)$/;function Nn(n){const e=n?Bd.exec(n.trim()):null;return e?e[1]:null}function Fo(){return Object.entries(xs()).map(([n,e])=>o("panel.about.bundle_version",{bundle:n==="card"||n==="panel"?o(`panel.about.bundle.${n}`):n,version:e})).join(", ")}async function Ud(n){let e;try{e=await bs(n)}catch(r){if(r instanceof xi)return null;throw r}const t=Nn(e.latest_version),i=e.release_url&&Nd.test(e.release_url)?e.release_url:Lo;return{available:e.update_available&&t!==null,installedVersion:Nn(e.installed_version)??e.installed_version,latestVersion:t,releaseUrl:i,releaseNotes:e.release_notes.trim(),entityId:e.update_entity_id,reloadRequired:vs(e.installed_version)}}function Bn(n,e){const t=e?n?.states?.[e]:void 0;if(!t)return null;const i=t.attributes??{};return[t.state,i.installed_version,i.latest_version,i.skipped_version,i.in_progress].map(String).join("|")}function Hd(n){history.pushState(null,"",n),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}const bi=new Map;function qd(n){const e=it();if(!bi.has(e))try{bi.set(e,new Intl.PluralRules(e))}catch{bi.set(e,null)}const t=bi.get(e);return t?t.select(n)==="one"?"one":"other":n===1||e==="fr"&&n===0?"one":"other"}function Y(n,e,t={}){return o(`${n}_${qd(e)}`,{...t,count:R(e)})}function No(n,e){return R(n,{minimumFractionDigits:e,maximumFractionDigits:e})}function et(n,e=2){return o("panel.unit.meters",{value:No(n,e)})}function Be(n){return o("panel.unit.centimeters",{value:R(Math.round(n*100))})}function ht(n){return n<1?Be(n):et(n)}function Wd(n){return o("panel.unit.square_meters",{value:R(n,{maximumFractionDigits:2})})}function Un(n){return`×${No(n,3)}`}function Bo(n){const e=Date.parse(n);if(!Number.isFinite(e))return o("panel.common.unknown_date");try{return new Date(e).toLocaleString(it()==="fr"?"fr-FR":"en-US",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}catch{return new Date(e).toISOString()}}const Gd="https://github.com/SocrateMobile/home-architect",Vd="https://www.buymeacoffee.com/Socrate";function Hn(n){return typeof n=="function"?n():n}function Hi(n){const e=o("panel.common.close");return u`<button class="btn-dialog-close" title=${e} aria-label=${e} @click=${n}><span aria-hidden="true">✕</span></button>`}function Uo(){return u`
    <a class="support-link" href=${Vd} target="_blank" rel="noopener noreferrer"
      aria-label=${o("panel.support.aria")}>${o("panel.support.label")}</a>
  `}function qi(n){return e=>{e.target===e.currentTarget&&n()}}function Yd(n,e){const t=n.tone??"default",i=n.cancelLabel===void 0?o("panel.common.cancel"):n.cancelLabel,r=i?null:(n.actions.find(a=>a.kind!=="danger")??n.actions[0])?.id;return u`
    <div class="modal-backdrop choice-backdrop" @click=${qi(()=>e(null))}>
      <div class="modal-dialog ${t}" data-modal tabindex="-1" role="alertdialog" aria-modal="true"
        aria-labelledby="choice-title" aria-describedby="choice-message">
        <div class="modal-dialog-header ${t}">
          <div class="modal-dialog-title-group">
            <span class="modal-dialog-icon" aria-hidden="true">${n.icon}</span>
            <div>
              <h3 class="modal-dialog-title" id="choice-title">${n.title}</h3>
              ${n.subtitle?u`<p class="modal-dialog-subtitle">${n.subtitle}</p>`:_}
            </div>
          </div>
          ${Hi(()=>e(null))}
        </div>
        <div class="modal-dialog-body">
          <p class="choice-message" id="choice-message">${n.message}</p>
          ${n.details?.length?u`
            <ul class="choice-details">${n.details.map(a=>u`<li>${a}</li>`)}</ul>
          `:_}
        </div>
        <div class="modal-dialog-footer wrap">
          ${i?u`
            <button class="btn-dialog-cancel" data-initial-focus @click=${()=>e(null)}>${i}</button>
          `:_}
          ${n.actions.map(a=>u`
            <button class="btn-dialog-confirm ${a.kind??"primary"}" ?data-initial-focus=${a.id===r}
              @click=${()=>e(a.id)}>
              ${a.icon?u`<span aria-hidden="true">${a.icon}</span>`:_}
              <span>${a.label}</span>
            </button>
          `)}
        </div>
      </div>
    </div>
  `}function Kd(n,e){return u`
    <div class="modal-backdrop" @click=${qi(e.onClose)}>
      <div class="modal-dialog warning wide" data-modal tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="drafts-title">
        <div class="modal-dialog-header warning">
          <div class="modal-dialog-title-group">
            <span class="modal-dialog-icon" aria-hidden="true">🗂️</span>
            <div>
              <h3 class="modal-dialog-title" id="drafts-title">${o("panel.drafts.title")}</h3>
              <p class="modal-dialog-subtitle">${o("panel.drafts.subtitle")}</p>
            </div>
          </div>
          ${Hi(e.onClose)}
        </div>
        <div class="modal-dialog-body">
          <ul class="draft-list">
            ${n.map(t=>{const i=t.draft.project,r=o("panel.drafts.discard_title",{name:i.name});return u`
                <li class="draft-item status-${t.status}">
                  <div class="draft-info">
                    <strong>${i.name}</strong>
                    <span class="draft-meta">${o("panel.drafts.meta",{level:be(i.category),date:Bo(t.draft.savedAt)})}</span>
                    <span class="draft-status">${jo(t.status)}</span>
                  </div>
                  <div class="draft-actions">
                    <button class="btn-dialog-confirm secondary" title=${o("panel.drafts.open_title")} @click=${()=>e.onOpen(t)}>
                      <span aria-hidden="true">📂</span> ${o("panel.drafts.open")}
                    </button>
                    <button class="btn-dialog-confirm primary" title=${o("panel.drafts.send_title")} @click=${()=>e.onSend(t)}>
                      <span aria-hidden="true">☁️</span> ${o("panel.drafts.send")}
                    </button>
                    <button class="btn-dialog-confirm danger" title=${r} aria-label=${r} @click=${()=>e.onDiscard(t)}>
                      <span aria-hidden="true">🗑️</span>
                    </button>
                  </div>
                </li>
              `})}
          </ul>
          <p class="dialog-hint">${o("panel.drafts.hint")}</p>
        </div>
        <div class="modal-dialog-footer">
          <button class="btn-dialog-cancel" @click=${e.onClose}>${o("panel.drafts.later")}</button>
        </div>
      </div>
    </div>
  `}function Xd(n,e,t,i={}){const{canManageUpdates:r=!0,installStatus:a="idle",installError:s=null}=i,l=a==="installing",c=a==="success",d=a==="error";let p,h;return l?(p=u`
      <div class="update-progress-box" role="status" aria-live="polite">
        <span class="spinner" aria-hidden="true"></span>
        <h4>${o("panel.update.installing")}</h4>
        <p class="dialog-hint">${o("panel.update.installing_hint")}</p>
      </div>
    `,h=u`
      <button class="btn-dialog-cancel" disabled>${o("panel.common.close")}</button>
    `):c?(p=u`
      <div class="update-success-box" role="status">
        <span class="update-success-icon" aria-hidden="true">✅</span>
        <h4>${o("panel.update.success_title")}</h4>
        <p class="update-success-msg">${o("panel.update.success_message",{version:n.latestVersion??""})}</p>
        <p class="dialog-hint">${o("panel.update.success_hint")}</p>
      </div>
    `,h=u`
      <button class="btn-dialog-cancel" @click=${t.onClose}>${o("panel.common.close")}</button>
      ${t.onRestartHa?u`
        <button class="btn-dialog-confirm primary" data-initial-focus @click=${t.onRestartHa}>
          <span aria-hidden="true">🔄</span>
          <span>${o("panel.update.restart_ha")}</span>
        </button>
      `:_}
    `):d?(p=u`
      <div class="update-error-box" role="alert">
        <span class="update-error-icon" aria-hidden="true">⚠️</span>
        <h4>${o("panel.update.error_title")}</h4>
        <p class="dialog-warning">${s||o("panel.update.error_title")}</p>
        <p class="dialog-hint">${o("panel.update.how_to")}</p>
      </div>
    `,h=u`
      <button class="btn-dialog-cancel" @click=${t.onClose}>${o("panel.common.close")}</button>
      <button class="btn-dialog-confirm secondary" @click=${t.onOpenUpdates}>
        <span aria-hidden="true">⚙️</span>
        <span>${o("panel.update.open_updates")}</span>
      </button>
      ${t.onInstallUpdate&&r?u`
        <button class="btn-dialog-confirm primary" data-initial-focus @click=${t.onInstallUpdate}>
          <span aria-hidden="true">⚡</span>
          <span>${o("panel.update.retry")}</span>
        </button>
      `:_}
    `):(p=u`
      <div class="version-compare">
        <div>
          <div class="version-label">${o("panel.update.installed")}</div>
          <div class="version-value">v${n.installedVersion||Xt}</div>
        </div>
        <div class="version-arrow" aria-hidden="true">➔</div>
        <div>
          <div class="version-label new">${o("panel.update.latest")}</div>
          <div class="version-value new">v${n.latestVersion}</div>
        </div>
      </div>
      <div>
        <div class="update-notes-title"><span aria-hidden="true">📋</span> ${o("panel.update.notes")}</div>
        <div class="update-notes">${n.releaseNotes||o("panel.update.notes_empty")}</div>
      </div>
      <p class="dialog-hint">${o("panel.update.how_to")}</p>
      ${e>0?u`
        <p class="dialog-warning">${Y("panel.update.dirty_warning",e)}</p>
      `:_}
    `,h=u`
      <button class="btn-dialog-cancel" @click=${t.onClose}>${o("panel.common.close")}</button>
      <button class="btn-dialog-confirm secondary" @click=${t.onOpenUpdates}>
        <span aria-hidden="true">⚙️</span>
        <span>${o("panel.update.open_updates")}</span>
      </button>
      ${t.onInstallUpdate&&r?u`
        <button class="btn-dialog-confirm primary" data-initial-focus @click=${t.onInstallUpdate}>
          <span aria-hidden="true">⚡</span>
          <span>${o("panel.update.install_button",{version:n.latestVersion??""})}</span>
        </button>
      `:_}
    `),u`
    <div class="modal-backdrop" @click=${l?void 0:qi(t.onClose)}>
      <div class="modal-dialog update" data-modal tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="update-title">
        <div class="modal-dialog-header update">
          <div class="modal-dialog-title-group">
            <span class="modal-dialog-icon update-icon" aria-hidden="true">🚀</span>
            <div>
              <h3 class="modal-dialog-title" id="update-title">${o("panel.update.title")}</h3>
              <p class="modal-dialog-subtitle">${o("panel.update.subtitle")}</p>
            </div>
          </div>
          ${l?_:Hi(t.onClose)}
        </div>
        <div class="modal-dialog-body">
          ${p}
        </div>
        <div class="modal-dialog-footer spread">
          <div class="footer-links">
            <a class="release-link" href=${n.releaseUrl} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">🔗</span> ${o("panel.update.view_release")}
            </a>
            ${Uo()}
          </div>
          <div class="footer-buttons">
            ${h}
          </div>
        </div>
      </div>
    </div>
  `}function Zd(n){const{info:e}=n;return n.canManageUpdates?e?u`
    ${e.available?u`
      <div class="about-status update" role="status">
        <span>${o("panel.about.update_available",{version:e.latestVersion??""})}</span>
        <button class="btn-dialog-confirm primary" @click=${n.onShowUpdate}>${o("panel.about.show_update")}</button>
      </div>
    `:u`<div class="about-status" role="status">${o("panel.about.up_to_date")}</div>`}
    ${e.reloadRequired?u`
      <p class="dialog-warning">${o("panel.about.reload_required",{version:e.installedVersion})}</p>
    `:_}
  `:u`<p class="dialog-hint">${o("panel.about.updates_unknown")}</p>`:u`<p class="dialog-hint">${o("panel.about.updates_by_admin")}</p>`}function Jd(n){const e=n.info?.releaseUrl??Lo,t=n.info?Fo():"";return u`
    <div class="modal-backdrop" @click=${qi(n.onClose)}>
      <div class="modal-dialog" data-modal tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="about-title">
        <div class="modal-dialog-header">
          <div class="modal-dialog-title-group">
            <span class="modal-dialog-icon" aria-hidden="true">📐</span>
            <div>
              <h3 class="modal-dialog-title" id="about-title">Home Architect Studio</h3>
              <p class="modal-dialog-subtitle">${o("panel.about.subtitle")}</p>
            </div>
          </div>
          ${Hi(n.onClose)}
        </div>
        <div class="modal-dialog-body">
          <div class="about-version">
            <span class="version-label">${o("panel.about.studio_version")}</span>
            <span class="version-value">v${Xt}</span>
            ${t?u`<span class="dialog-hint">${o("panel.about.loaded_bundles",{bundles:t})}</span>`:_}
          </div>
          ${Zd(n)}
          <div class="about-links">
            <a class="release-link" href=${e} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">🔗</span> ${o("panel.about.release_notes")}
            </a>
            <a class="release-link" href=${Gd} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">📘</span> ${o("panel.about.documentation")}
            </a>
          </div>
          <div class="about-support">
            <span class="dialog-hint">${o("panel.about.support_hint")}</span>
            ${Uo()}
          </div>
        </div>
        <div class="modal-dialog-footer spread">
          ${n.canManageUpdates?u`
            <button class="btn-dialog-confirm secondary" @click=${n.onOpenUpdates}>
              <span aria-hidden="true">⚙️</span> ${o("panel.about.ha_updates")}
            </button>
          `:u`<span></span>`}
          <button class="btn-dialog-cancel" data-initial-focus @click=${n.onClose}>${o("panel.common.close")}</button>
        </div>
      </div>
    </div>
  `}function qn(n){return u`
    <div class="loading-overlay" role="status" aria-live="polite">
      <div class="loading-box">
        <span class="spinner" aria-hidden="true"></span>
        <span>${n}</span>
      </div>
    </div>
  `}function Qd(n,e){return u`
    <div class="loading-overlay" role="alert">
      <div class="loading-box error">
        <strong><span aria-hidden="true">⚠️</span> ${o("panel.loading.error_title")}</strong>
        <span>${n}</span>
        <span class="dialog-hint">${o("panel.loading.error_hint")}</span>
        <button class="btn-dialog-confirm primary" @click=${e}>
          <span aria-hidden="true">🔄</span> ${o("panel.common.retry")}
        </button>
      </div>
    </div>
  `}function eu(n,e){if(n.length===0)return _;const t=o("panel.notice.dismiss");return u`
    <div class="notice-stack">
      ${n.map(i=>u`
        <div class="notice ${i.kind}" role=${i.kind==="error"?"alert":"status"}>
          <span class="notice-message">${Hn(i.message)}</span>
          ${i.actions?.map(r=>u`<button class="notice-action" @click=${r.run}>${Hn(r.label)}</button>`)}
          ${i.dismissible===!1?_:u`
            <button class="notice-close" title=${t} aria-label=${t} @click=${()=>e(i.key)}>
              <span aria-hidden="true">✕</span>
            </button>
          `}
        </div>
      `)}
    </div>
  `}const tu=2e3,iu=3e4,ru=new Set(["connection_lost","not_connected","network_error","not_ready","save_failed","unknown_error","http_error"]);function Si(n){return n instanceof Error?n.message:String(n)}function mt(n){if(n instanceof qe)switch(n.code){case"connection_lost":case"not_connected":case"network_error":return o("panel.error.connection_lost");case"not_ready":return o("panel.error.not_ready");case"save_failed":return o("panel.error.save_failed");case"unknown_command":return o("panel.error.unknown_command")}return Si(n)}function _t(n){return o("panel.common.quoted",{name:n})}const au=new Set(["publish","revision","updated_at"]);function nu(n,e){if(n===e)return!0;const t=n,i=e,r=new Set([...Object.keys(t),...Object.keys(i)]);for(const a of r)if(!au.has(a)&&t[a]!==i[a])return!1;return!0}function Wn(n){const e=Date.parse(n.updated_at??"");return Number.isFinite(e)?e:0}class ou{constructor(e,t){this.host=e,this.ui=t,this.loadStateValue="idle",this.loadFailure=null,this.busyMessage=null,this.savingIds=new Set,this.permissionDenied=!1,this.notices=[],this.choiceDialog=null,this.choiceResolve=null,this.draftReviews=null,this.draftTimers=new Map,this.placeholderIds=new Set,this.pendingRemoteEvents=new Map,this.unsubscribeProject=null,this.subscribedProjectId=null,this.subscriptionToken=0,this.ghostCache=new Map,this.ghostLoading=new Set,this.ghostFailedAt=new Map,this.readOnlyToastAt=0,this.onBeforeUnload=i=>{this.ws.hasDirty()&&(this.flushDrafts(),i.preventDefault(),i.returnValue="")},this.onVisibilityChange=()=>{document.visibilityState==="hidden"&&this.flushDrafts()},this.ws=new zd(oi({category:we}),()=>e.requestUpdate()),this.background=new Od(()=>e.requestUpdate()),e.addController(this)}hostConnected(){window.addEventListener("beforeunload",this.onBeforeUnload),document.addEventListener("visibilitychange",this.onVisibilityChange),this.ready&&this.syncActiveResources()}hostDisconnected(){this.flushDrafts(),this.unsubscribeActive(),this.background.release(),window.removeEventListener("beforeunload",this.onBeforeUnload),document.removeEventListener("visibilitychange",this.onVisibilityChange)}hostUpdate(){this.host.isConnected&&this.background.sync(this.host.hass,this.ws.active)}get project(){return this.ws.active}get ready(){return this.loadStateValue==="ready"}get readOnly(){return!Mt(this.host.hass)||this.permissionDenied}isSaving(e){return this.savingIds.has(e)}isBlocking(){return!this.ready||this.busyMessage!==null||this.choiceDialog!==null||this.draftReviews!==null}handleBlockingKey(e){return this.isBlocking()?(e.key==="Escape"&&(this.choiceDialog?this.resolveChoice(null):this.draftReviews&&this.setDraftReviews(null)),!0):!1}setLoadState(e,t=null){this.loadStateValue=e,this.loadFailure=t,this.host.requestUpdate()}setDraftReviews(e){this.draftReviews=e&&e.length>0?e:null,this.host.requestUpdate()}setSaving(e,t){t?this.savingIds.add(e):this.savingIds.delete(e),this.host.requestUpdate()}commit(e,t={}){if(!this.ready)return!1;if(this.readOnly)return this.notifyReadOnly(),!1;const i=this.ws.active;return e===i||e.id!==i.id?!1:(this.ws.commit(e,t.coalesceKey),this.placeholderIds.delete(e.id),this.scheduleDraft(e.id),!0)}undo(){return this.restore(()=>this.ws.undo())}redo(){return this.restore(()=>this.ws.redo())}restore(e){if(!this.ready)return null;if(this.readOnly)return this.notifyReadOnly(),null;const t=e();return t&&this.scheduleDraft(t.id),t}notifyReadOnly(){const e=Date.now();e-this.readOnlyToastAt<4e3||(this.readOnlyToastAt=e,this.ui.toast(o("panel.persist.read_only_toast")))}setExportFrame(e){if(!e||this.readOnly||!this.ready)return;const{minX:t,minY:i,maxX:r,maxY:a}=e;if(![t,i,r,a].every(Number.isFinite)||r<=t||a<=i)return;const s=this.ws.active,l=s.exportFrame;l&&l.minX===t&&l.minY===i&&l.maxX===r&&l.maxY===a||(this.ws.replace({...s,exportFrame:{minX:t,minY:i,maxX:r,maxY:a}}),this.ws.markDirty(s.id),this.placeholderIds.delete(s.id),this.scheduleDraft(s.id))}setPreferences(e){if(!this.ready)return!1;const t=this.ws.active,i=t,r=Object.entries(e).filter(([s,l])=>l!==void 0&&i[s]!==l);if(r.length===0)return!1;const a={...t,...Object.fromEntries(r)};return this.ws.replace(a),this.readOnly||(this.ws.markDirty(t.id),this.placeholderIds.delete(t.id),this.scheduleDraft(t.id)),!0}setPublish(e){const t=ys(e);if(!t)return;const i={...this.ws.active,publish:t};this.ws.replace(i),i.revision!==void 0&&this.ws.upsertSummary(i)}clearPublish(e){const t=this.ws.get(e);if(!t?.publish)return;const i={...t};delete i.publish,this.ws.replace(i),i.revision!==void 0&&this.ws.upsertSummary(i)}start(){this.loadStateValue==="idle"&&this.loadInitial()}async loadInitial(){const e=this.host.hass;if(!(!e||this.loadStateValue==="loading")){this.setLoadState("loading");try{await this.migrateLegacyLocalProjects();const t=await Sr(e),i=this.pickInitialProjectId(t),r=i?await Dt(e,i):null,a=r?this.adoptLoaded(r):oi({category:we});this.ws.setSummaries(t),this.ws.reset(a),this.placeholderIds.clear(),r||this.placeholderIds.add(a.id),this.ghostCache.clear(),this.ghostFailedAt.clear(),this.setLoadState("ready"),this.ui.activeProjectChanged(),this.syncActiveResources(),this.reviewLocalDrafts()}catch(t){this.setLoadState("error",t)}}}pickInitialProjectId(e){const t=[...e].sort((i,r)=>Wn(r)-Wn(i));return(t.find(i=>i.category===we)??t[0])?.id??null}async migrateLegacyLocalProjects(){for(const{key:e,project:t}of ws())(await Dn(t.id)||await En(t,null))&&_s(e)}adoptLoaded(e){return ks(e,this.host.hass?.states)}async refreshSummaries(){if(this.ready)try{this.ws.setSummaries(await Sr(this.host.hass))}catch(e){console.debug("[home-architect] Liste des plans indisponible :",e)}}async openPlan(e,t={}){if(!this.ready)return;const i=this.ws.get(e);if(i){this.activateProject(e),t.reload&&i.revision!==void 0&&await this.reloadFromServer(e);return}let r=null,a=null;try{r=await this.withBusy(o("panel.persist.loading_plan"),()=>Dt(this.host.hass,e))}catch(l){a=l}const s=this.readOnly?null:await Dn(e);if(this.ws.has(e)){this.activateProject(e);return}if(!r){if(a===null&&this.ws.removeSummary(e),s){const l=jr(s,a===null?null:this.ws.summary(e)??null);let c;a!==null?c=o("panel.persist.draft_reason.unreachable",{reason:mt(a)}):l.status==="unsaved"?c=o("panel.persist.draft_reason.unsaved"):c=o("panel.persist.draft_reason.deleted"),this.openDraft(l),this.ui.toast(o("panel.persist.draft_opened_reason",{name:s.project.name,reason:c}))}else if(a!==null){const l=mt(a);this.showError(()=>o("panel.persist.open_failed",{reason:l}))}else this.ui.toast(o("panel.persist.plan_missing"));return}if(s){const l=jr(s,{revision:r.revision??0,publish:r.publish}),c=await this.askDraftOrServer(l);if(c===null)return;if(this.ws.has(e)){this.activateProject(e);return}if(c==="draft"){this.openDraft(l),this.ui.toast(o("panel.persist.draft_opened"));return}}this.ws.open(this.adoptLoaded(r)),this.ws.upsertSummary(r),this.activateProject(e),this.ui.toast(o("panel.persist.plan_loaded",{name:r.name}))}async askDraftOrServer(e){const{draft:t}=e,i=await this.ask({icon:"🗂️",title:o("panel.persist.draft_choice.title"),subtitle:_t(t.project.name),message:o("panel.persist.draft_choice.message",{date:Bo(t.savedAt),status:jo(e.status)}),details:[o("panel.persist.draft_choice.detail_draft"),o("panel.persist.draft_choice.detail_server")],actions:[{id:"server",label:o("panel.persist.draft_choice.server"),icon:"☁️",kind:"secondary"},{id:"draft",label:o("panel.persist.draft_choice.draft"),icon:"📂",kind:"primary"}],tone:"warning"});return i==="draft"||i==="server"?i:null}async switchToLevel(e){if(!this.ready||this.ws.active.category===e)return;const t=this.ws.projectIdForLevel(e);if(t){await this.openPlan(t);return}if(this.readOnly){this.ui.toast(o("panel.persist.no_plan_for_level",{level:be(e)}));return}const i=oi({category:e});this.ws.open(i),this.placeholderIds.add(i.id),this.activateProject(i.id),this.ui.toast(o("panel.persist.level_blank",{name:i.name}))}async createPlan(e,t,i={}){if(this.readOnly||!this.ready||!i.confirmed&&!await this.confirmAdditionalPlan(t,e))return!1;const r=oi({name:e,category:t});return this.ws.open(r),this.activateProject(r.id),this.ui.toast(o("panel.persist.plan_created",{name:r.name})),!0}async importProject(e){if(this.readOnly)return this.notifyReadOnly(),!1;if(!this.ready)return!1;const t=new Date().toISOString(),i={...Oi(e),id:_r(),created_at:t,updated_at:t};return delete i.revision,delete i.publish,i.category&&!await this.confirmAdditionalPlan(i.category,i.name)?!1:(this.ws.open(i,{dirty:!0}),this.activateProject(i.id),this.scheduleDraft(i.id),ei(i.background?.imageUrl)&&await this.uploadInlineBackgroundNow(i.id),this.ui.toast(o("panel.persist.backup_imported",{name:i.name})),!0)}async confirmAdditionalPlan(e,t,i){if(!Jt(e))return!0;const r=this.ws.plansForCategory(e).filter(l=>l.id!==i&&!(this.placeholderIds.has(l.id)&&!l.dirty));if(r.length===0)return!0;const a=be(e);return await this.ask({icon:"🏢",title:o("panel.persist.additional.title",{level:a}),message:o("panel.persist.additional.message",{level:a,plans:r.map(l=>_t(l.name)).join(", "),name:t}),details:[o("panel.persist.additional.detail")],actions:[{id:"confirm",label:o("panel.common.continue"),icon:"✨",kind:"primary"}],tone:"warning"})==="confirm"}activateProject(e){const t=this.ws.active;t.id!==e&&(this.ws.activate(e),this.placeholderIds.has(t.id)&&!this.ws.isDirty(t.id)&&$i(t)&&this.discardProject(t.id)),this.ui.activeProjectChanged(),this.syncActiveResources();const i=this.ws.active,r=this.ws.summary(e);r&&i.revision!==void 0&&r.revision>i.revision&&this.handleRemoteEvent({project_id:e,revision:r.revision})}syncActiveResources(){this.background.sync(this.host.hass,this.ws.active),this.subscribeActive()}async reloadFromServer(e){let t;try{t=await this.withBusy(o("panel.persist.loading_plan"),()=>Dt(this.host.hass,e))}catch(i){const r=mt(i);return this.showError(()=>o("panel.persist.reload_failed",{reason:r})),!1}return t?(this.adoptServerVersion(t),!0):(this.projectDeleted(e,{remote:!0}),!1)}adoptServerVersion(e){const t=e.id;this.ws.open(this.adoptLoaded(e)),this.ws.upsertSummary(e),this.cancelDraft(t),Vt(t),this.clearProjectNotices(t),this.placeholderIds.delete(t),t===this.ws.activeId&&(this.ui.activeProjectChanged(),this.subscribeActive())}discardProject(e){e!==this.ws.activeId&&(this.ws.close(e),this.cancelDraft(e),Vt(e),this.clearProjectNotices(e),this.placeholderIds.delete(e),this.pendingRemoteEvents.delete(e))}ghostProject(e){const t=e?this.ws.projectIdForLevel(e):null;return t?this.ws.get(t)??this.ghostCache.get(t)?.project??null:null}prefetchGhost(e){const t=e?this.ws.projectIdForLevel(e):null;if(!t||this.ws.has(t)||this.ghostLoading.has(t)||!this.host.hass||!this.ready)return;const i=this.ws.summary(t)?.revision??0;if(this.ghostCache.get(t)?.revision===i)return;const r=this.ghostFailedAt.get(t);r!==void 0&&Date.now()-r<iu||(this.ghostLoading.add(t),Dt(this.host.hass,t).then(a=>{if(this.ghostFailedAt.delete(t),a){this.ghostCache.set(t,{revision:i,project:a});return}this.ghostCache.delete(t),this.ws.removeSummary(t)},a=>{this.ghostFailedAt.set(t,Date.now()),console.warn(`[home-architect] Filigrane ${t} indisponible :`,a)}).finally(()=>{this.ghostLoading.delete(t),this.host.requestUpdate()}))}async saveAllDirty(){for(const e of this.ws.dirtyIds())if(!await this.save(e))return}async saveFromDialog(e){if(this.readOnly){this.notifyReadOnly();return}if(!this.ready)return;const t=this.ws.active,i=(e?.name??"").trim()||t.name,r=(e?.category??"").trim()||t.category||we;if(e?.saveAs){if(!await this.confirmAdditionalPlan(r,i))return;await this.saveAsCopy(t.id,i,r);return}if(r!==t.category&&!await this.confirmAdditionalPlan(r,i,t.id))return;const a=this.ws.get(t.id);a&&((i!==a.name||r!==a.category)&&(this.ws.replace({...a,name:i,category:r}),this.ws.markDirty(a.id),this.scheduleDraft(a.id)),await this.save(a.id))}async saveAsCopy(e,t,i){const r=this.ws.get(e);if(!r)return!1;const a=new Date().toISOString(),s={...$s(r),id:_r(),name:t,category:i,created_at:a,updated_at:a};return delete s.revision,delete s.publish,s.category===void 0&&delete s.category,this.ws.open(s,{dirty:!0}),this.ws.activeId===e&&this.activateProject(s.id),this.discardProject(e),this.save(s.id)}async save(e,t={}){if(this.readOnly)return this.notifyReadOnly(),!1;if(!this.ready||this.savingIds.has(e)||!this.ws.has(e))return!1;this.setSaving(e,!0);let i=null;try{const a=await this.uploadPendingBackground(e),s=await Ss(this.host.hass,a,{expectedRevision:a.revision,force:t.force});this.applySaveResult(a,s)}catch(a){i=a}finally{this.setSaving(e,!1)}const r=this.pendingRemoteEvents.get(e);return r&&(this.pendingRemoteEvents.delete(e),this.handleRemoteEvent(r)),i===null?!0:this.handleSaveError(e,i)}async uploadPendingBackground(e){const t=this.ws.get(e);if(!t)throw new qe("not_found",o("panel.persist.closed_during_save"));const i=t.background?.imageUrl;if(!ei(i))return t;const r=await Rd(this.host.hass,t);if(!r)return t;const a=c=>c.background&&c.background.imageUrl===i?{...c,background:{...c.background,imageUrl:"",assetId:r.assetId,mimeType:r.mimeType}}:c;this.ws.history.rewrite(e,a);const s=this.ws.get(e);if(!s)throw new qe("not_found",o("panel.persist.closed_during_save"));const l=a(s);return l!==s&&this.ws.replace(l),l}applySaveResult(e,t){const i=e.id,r=this.ws.get(i);if(!r)return;let a={...r,revision:t.revision,updated_at:t.updated_at};const s=e.background,l=t.assetId;if(l&&s&&s.assetId!==l){const c=d=>d.background&&d.background.assetId===s.assetId&&d.background.imageUrl===s.imageUrl?{...d,background:{...d.background,assetId:l,imageUrl:""}}:d;a=c(a),this.ws.history.rewrite(i,c)}this.ws.replace(a),this.ws.upsertSummary(a),this.clearProjectNotices(i),this.placeholderIds.delete(i),nu(r,e)&&(this.ws.markClean(i),this.cancelDraft(i),Vt(i)),i===this.ws.activeId&&this.subscribeActive(),this.ui.toast(o("panel.persist.saved",{name:a.name,level:be(a.category)}))}async handleSaveError(e,t){const i=this.ws.get(e)?.name??e;if(t instanceof Cs)return this.resolveConflict(e,t);if(t instanceof vt||t instanceof qe&&t.code==="invalid_project"&&/background/i.test(t.message))return this.offerBackgroundRemoval(e,Si(t));if(t instanceof xi)return this.enterReadOnly(),!1;if(t instanceof Nr){this.flushDraft(e);const a=t.message;return this.showError(()=>o("panel.persist.save_too_large",{name:i,reason:a}),`save:${e}`),!1}if(t instanceof qe&&t.code==="too_many_projects")return this.flushDraft(e),this.showError(()=>o("panel.persist.save_too_many",{name:i,max:100}),`save:${e}`),!1;if(t instanceof qe&&!ru.has(t.code)){this.flushDraft(e);const a=t.message;return this.showError(()=>o("panel.persist.save_refused",{name:i,reason:a}),`save:${e}`),!1}const r=()=>mt(t);return this.ws.isDirty(e)?(this.cancelDraft(e),await this.writeDraft(e)?this.setNotice({key:`unsynced:${e}`,kind:"warning",message:()=>o("panel.persist.unsynced",{name:i,reason:r()}),actions:[{label:()=>o("panel.common.retry"),run:()=>{this.save(e)}}]}):this.showError(()=>o("panel.persist.save_failed_no_draft",{name:i,reason:r()}),`save:${e}`),!1):(this.showError(()=>o("panel.persist.save_failed",{name:i,reason:r()}),`save:${e}`),!1)}async resolveConflict(e,t){const i=this.ws.get(e);if(!i)return!1;const r=t.serverRevision===0,a=t.serverRevision??"?";let s;r?s=o("panel.persist.conflict.deleted_message"):i.revision===void 0?s=o("panel.persist.conflict.same_id",{revision:a}):s=o("panel.persist.conflict.modified",{server:a,local:i.revision});const l=await this.ask({icon:"⚠️",title:o(r?"panel.persist.conflict.deleted_title":"panel.persist.conflict.title"),subtitle:_t(i.name),message:s,details:[...r?[]:[o("panel.persist.conflict.detail_reload")],o(r?"panel.persist.conflict.detail_recreate":"panel.persist.conflict.detail_overwrite"),o("panel.persist.conflict.detail_copy")],actions:[...r?[]:[{id:"reload",label:o("panel.common.reload"),icon:"🔄",kind:"secondary"}],{id:"copy",label:o("panel.persist.conflict.copy"),icon:"📄",kind:"secondary"},{id:"overwrite",label:o(r?"panel.persist.conflict.recreate":"panel.persist.conflict.overwrite"),icon:"⚠️",kind:"danger"}],tone:"warning"}),c=this.ws.get(e);if(!c)return!1;switch(l){case"reload":return await this.reloadFromServer(e),!1;case"overwrite":return this.save(e,{force:!0});case"copy":return this.saveAsCopy(e,o("panel.persist.copy_name",{name:c.name}),c.category);default:{this.flushDraft(e);const d=c.name;return this.setNotice({key:`save:${e}`,kind:"warning",message:()=>o("panel.persist.conflict.pending",{name:d}),actions:[{label:()=>o("panel.persist.conflict.resolve"),run:()=>{this.save(e)}}]}),!1}}}async offerBackgroundRemoval(e,t){const i=this.ws.get(e);if(!i)return!1;const r=await this.ask({icon:"🖼️",title:o("panel.persist.bg_refused.title"),subtitle:_t(i.name),message:o("panel.persist.bg_refused.message",{reason:t}),details:[o("panel.persist.bg_refused.detail_remove"),o("panel.persist.bg_refused.detail_reimport")],actions:[{id:"remove",label:o("panel.persist.bg_refused.remove"),icon:"🗑️",kind:"danger"}],tone:"warning"}),a=this.ws.get(e);if(!a)return!1;if(r!=="remove"){this.flushDraft(e);const s=a.name;return this.showError(()=>o("panel.persist.bg_refused.not_saved",{name:s}),`save:${e}`),!1}return a.background&&(this.ws.commit({...a,background:void 0}),this.scheduleDraft(e)),this.save(e)}enterReadOnly(){this.permissionDenied=!0,this.host.requestUpdate();for(const e of this.ws.dirtyIds())this.flushDraft(e)}projectDeleted(e,t){this.ws.removeSummary(e),this.ghostCache.delete(e);const i=this.ws.get(e);if(!i)return;if(e!==this.ws.activeId&&!this.ws.isDirty(e)){this.discardProject(e);return}const r={...i};delete r.revision,delete r.publish,this.ws.replace(r),this.ws.markDirty(e),this.scheduleDraft(e),e===this.ws.activeId&&this.unsubscribeActive(),r.background?.assetId&&this.keepDeletedBackground(e,r.background.assetId),this.clearProjectNotices(e);const a=i.name;this.setNotice({key:`deleted:${e}`,kind:"warning",message:()=>o(t.remote?"panel.persist.deleted_remote":"panel.persist.deleted_local",{name:a})})}async keepDeletedBackground(e,t){const i=this.background.objectUrlFor(t);let r=null;if(i)try{r=await Kt(await(await fetch(i)).blob())}catch{r=null}const a=c=>{if(!c.background||c.background.assetId!==t)return c;if(!r)return{...c,background:void 0};const d={...c.background,imageUrl:r};return delete d.assetId,{...c,background:d}},s=this.ws.get(e);if(!s)return;this.ws.history.rewrite(e,a);const l=a(s);l!==s&&this.ws.replace(l),r||this.ui.toast(o("panel.persist.deleted_background_lost"))}async subscribeActive(){const e=this.ws.active,t=e.id;if(!this.host.isConnected||!this.ready||this.subscribedProjectId===t||(this.unsubscribeActive(),e.revision===void 0||!this.host.hass?.connection))return;this.subscribedProjectId=t;const i=++this.subscriptionToken;try{const r=await Ms(this.host.hass,t,a=>this.handleRemoteEvent(a));if(i!==this.subscriptionToken){r();return}this.unsubscribeProject=r}catch(r){i===this.subscriptionToken&&(this.subscribedProjectId=null),console.debug(`[home-architect] Abonnement au plan ${t} impossible :`,r)}}unsubscribeActive(){this.subscriptionToken++,this.unsubscribeProject?.(),this.unsubscribeProject=null,this.subscribedProjectId=null}handleRemoteEvent(e){const t=e.project_id;if(this.savingIds.has(t)){this.pendingRemoteEvents.set(t,e);return}const i=this.ws.get(t);if(!i)return;if(e.deleted){this.projectDeleted(t,{remote:!0});return}if(i.revision===void 0||e.revision<=i.revision)return;if(!this.ws.isDirty(t)){this.refreshFromServer(t,i);return}const r=i.name,a=e.revision;this.setNotice({key:`remote:${t}`,kind:"warning",message:()=>o("panel.persist.remote_changed",{name:r,revision:a}),actions:[{label:()=>o("panel.persist.reload_server"),run:()=>{this.confirmReload(t)}}]})}async refreshFromServer(e,t){let i;try{i=await Dt(this.host.hass,e)}catch(r){console.warn(`[home-architect] Mise à jour du plan ${e} impossible :`,r);return}if(!(this.ws.get(e)!==t||this.ws.isDirty(e))){if(!i){this.projectDeleted(e,{remote:!0});return}i.revision!==t.revision&&(this.adoptServerVersion(i),this.ui.toast(o("panel.persist.remote_refreshed",{name:i.name})))}}async confirmReload(e){const t=this.ws.get(e);t&&(this.ws.isDirty(e)&&await this.ask({icon:"🔄",title:o("panel.persist.confirm_reload.title"),subtitle:_t(t.name),message:o("panel.persist.confirm_reload.message"),actions:[{id:"reload",label:o("panel.common.reload"),icon:"🔄",kind:"danger"}],tone:"warning"})!=="reload"||await this.reloadFromServer(e))}scheduleDraft(e){this.cancelDraft(e),this.draftTimers.set(e,setTimeout(()=>{this.draftTimers.delete(e),this.writeDraft(e)},tu))}cancelDraft(e){const t=this.draftTimers.get(e);t!==void 0&&(clearTimeout(t),this.draftTimers.delete(e))}flushDrafts(){for(const e of[...this.draftTimers.keys()])this.flushDraft(e)}flushDraft(e){this.cancelDraft(e),this.writeDraft(e)}async writeDraft(e){const t=this.ws.get(e);return!t||!this.ws.isDirty(e)?!1:En(t,t.revision??null)}async reviewLocalDrafts(){const t=jd(await Ao(),this.ws.summaries).filter(i=>!this.ws.isDirty(i.draft.projectId));this.setDraftReviews(this.readOnly?null:t)}removeDraftReview(e){this.draftReviews&&this.setDraftReviews(this.draftReviews.filter(t=>t.draft.projectId!==e))}openDraft(e){const t=Ld(e);return this.removeDraftReview(t.id),this.ws.open(t,{dirty:!0}),this.clearProjectNotices(t.id),this.placeholderIds.delete(t.id),this.activateProject(t.id),t.id}async discardDraft(e){await this.ask({icon:"🗑️",title:o("panel.persist.discard_draft.title"),subtitle:_t(e.draft.project.name),message:o("panel.persist.discard_draft.message"),actions:[{id:"discard",label:o("panel.common.delete"),icon:"🗑️",kind:"danger"}],tone:"danger"})==="discard"&&(await Vt(e.draft.projectId),this.removeDraftReview(e.draft.projectId))}async uploadInlineBackgroundNow(e){try{await this.withBusy(o("panel.persist.uploading_background"),()=>this.uploadPendingBackground(e))}catch(t){if(t instanceof xi){this.enterReadOnly();return}const i=()=>t instanceof vt?t.message:mt(t);this.setNotice({key:`background:${e}`,kind:"warning",message:()=>o("panel.persist.background_pending",{reason:i()})})}}async uploadImportedBackground(e,t,i){let r=t.blob;if(t.isSvg)try{r=await Ro(r)}catch(a){const s=Si(a);return this.showError(()=>o("panel.background.unreadable",{reason:s})),null}return this.uploadNewBackground(e,r,{widthPx:t.widthPx,heightPx:t.heightPx,opacity:i})}async uploadNewBackground(e,t,i){const r={imageUrl:"",opacity:i.opacity,visible:!0,offset:{x:0,y:0},scale:1,rotation:0,widthPx:i.widthPx,heightPx:i.heightPx};try{const a=await Oo(this.host.hass,e,t);return{...r,assetId:a.assetId,mimeType:a.mimeType}}catch(a){if(a instanceof vt)return this.showError(a.message),null;if(a instanceof xi)return this.enterReadOnly(),null;try{const s=await Kt(t);return this.setNotice({key:`background:${e}`,kind:"warning",message:()=>o("panel.persist.background_pending",{reason:mt(a)})}),{...r,imageUrl:s,...t.type?{mimeType:t.type}:{}}}catch{const s=Si(a);return this.showError(()=>o("panel.persist.upload_failed",{reason:s})),null}}}ask(e){return this.resolveChoice(null),new Promise(t=>{this.choiceDialog=e,this.choiceResolve=t,this.host.requestUpdate()})}resolveChoice(e){const t=this.choiceResolve;!t&&!this.choiceDialog||(this.choiceResolve=null,this.choiceDialog=null,this.host.requestUpdate(),t?.(e))}async withBusy(e,t){const i=this.busyMessage;this.busyMessage=e,this.host.requestUpdate();try{return await t()}finally{this.busyMessage=i,this.host.requestUpdate()}}setNotice(e){this.notices=[...this.notices.filter(t=>t.key!==e.key),e],this.host.requestUpdate()}dismissNotice(e){this.notices.some(t=>t.key===e)&&(this.notices=this.notices.filter(t=>t.key!==e),this.host.requestUpdate())}clearProjectNotices(e){const t=`:${e}`;this.notices.some(i=>i.key.endsWith(t))&&(this.notices=this.notices.filter(i=>!i.key.endsWith(t)),this.host.requestUpdate())}showError(e,t="error"){this.setNotice({key:t,kind:"error",message:e})}renderBanners(e=[]){const t=[];return this.host.hass&&this.readOnly&&t.push({key:"read-only",kind:"info",dismissible:!1,message:o(this.permissionDenied?"panel.persist.read_only_denied":"panel.persist.read_only")}),eu([...t,...e,...this.notices],i=>this.dismissNotice(i))}renderOverlays(){const e=[];return this.loadStateValue==="error"?e.push(Qd(mt(this.loadFailure),()=>{this.loadInitial()})):this.ready?this.busyMessage!==null&&e.push(qn(this.busyMessage)):e.push(qn(o("panel.loading.plans"))),this.draftReviews&&this.ready&&e.push(Kd(this.draftReviews,{onOpen:t=>{this.openDraft(t),this.ui.toast(o("panel.persist.draft_opened"))},onSend:t=>{this.save(this.openDraft(t))},onDiscard:t=>{this.discardDraft(t)},onClose:()=>this.setDraftReviews(null)})),this.choiceDialog&&e.push(Yd(this.choiceDialog,t=>this.resolveChoice(t))),e}}const su=le`
  /* Dans le flux de la zone de contenu de HA, comme les panneaux natifs : HA place déjà cette zone
     à côté de sa barre latérale (aucune lecture de son DOM interne, constats F37 et F135).
     Hauteur : ha-panel-custom, parent du panneau, n'a pas de hauteur définie (HA donne lui-même
     100vh / 100dvh à ses panneaux iframe) : un pourcentage n'y serait pas résolu et le studio
     s'écraserait. Hauteur de la fenêtre, moins les marges de zone sûre que ha-panel-custom applique. */
  :host {
    --studio-accent-text: color-mix(in srgb, var(--arch-ui-accent) 55%, var(--arch-ui-text));
    --studio-accent-strong: color-mix(in srgb, var(--arch-ui-accent) 70%, #000000);
    --studio-accent-soft: color-mix(in srgb, var(--arch-ui-accent) 16%, transparent);
    --studio-accent-border: color-mix(in srgb, var(--arch-ui-accent) 50%, transparent);
    --studio-danger-text: color-mix(in srgb, var(--arch-ui-danger) 70%, var(--arch-ui-text));
    --studio-danger-strong: color-mix(in srgb, var(--arch-ui-danger) 85%, #000000);
    --studio-danger-soft: color-mix(in srgb, var(--arch-ui-danger) 12%, transparent);
    --studio-danger-border: color-mix(in srgb, var(--arch-ui-danger) 45%, transparent);
    --studio-warning-text: color-mix(in srgb, var(--arch-ui-warning) 50%, var(--arch-ui-text));
    --studio-warning-soft: color-mix(in srgb, var(--arch-ui-warning) 14%, transparent);
    --studio-warning-border: color-mix(in srgb, var(--arch-ui-warning) 45%, transparent);
    --studio-on-warning: #1a1300;
    --studio-success-text: color-mix(in srgb, var(--arch-ui-success) 65%, var(--arch-ui-text));
    --studio-success-soft: color-mix(in srgb, var(--arch-ui-success) 12%, transparent);
    --studio-success-border: color-mix(in srgb, var(--arch-ui-success) 40%, transparent);
    --studio-info-text: color-mix(in srgb, var(--arch-ui-info) 62%, var(--arch-ui-text));
    --studio-info-soft: color-mix(in srgb, var(--arch-ui-info) 12%, transparent);
    --studio-hover: color-mix(in srgb, var(--arch-ui-text) 8%, transparent);
    --studio-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);

    display: flex;
    flex-direction: column;
    position: relative;
    width: 100%;
    height: 100vh;
    height: calc(100dvh - var(--safe-area-inset-top, 0px) - var(--safe-area-inset-bottom, 0px));
    min-height: 0;
    overflow: hidden;
    background: var(--arch-ui-bg);
    color: var(--arch-ui-text);
    font-family: var(--arch-ui-font);
    box-sizing: border-box;
    outline: none;
  }

  /* Plein écran de repli (API Fullscreen indisponible, ex. iPhone) : le studio recouvre la page. */
  :host(.is-fullscreen) {
    position: fixed !important;
    inset: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    height: 100dvh !important;
    max-width: 100vw !important;
    max-height: 100dvh !important;
    z-index: 99999 !important;
  }

  /* Règles séparées : un sélecteur inconnu d'un navigateur invaliderait toute la liste. */
  :host(:fullscreen) {
    width: 100vw;
    height: 100vh;
    background: var(--arch-ui-bg);
  }

  :host(:-webkit-full-screen) {
    width: 100vw;
    height: 100vh;
    background: var(--arch-ui-bg);
  }

  /* Colonne du studio : ne dépend pas du display imposé à l'hôte par la page qui l'insère. */
  .studio {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  header.top-bar {
    min-height: 56px;
    max-width: 100%;
    background: var(--arch-ui-surface);
    border-bottom: 1px solid var(--arch-ui-border);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    padding: 6px 14px;
    position: relative;
    z-index: 85;
    flex-shrink: 0;
    overflow: visible;
    box-sizing: border-box;
    gap: 8px 10px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--arch-ui-text);
    cursor: pointer;
  }

  .brand-icon {
    display: inline-flex;
    font-size: 1.4rem;
  }

  .brand-icon svg {
    vertical-align: middle;
    border-radius: 7px;
    overflow: hidden;
  }

  .brand-tag {
    font-size: 0.75rem;
    padding: 2px 8px;
    background: var(--studio-accent-soft);
    color: var(--studio-accent-text);
    border-radius: 9999px;
    border: 1px solid var(--studio-accent-border);
    font-weight: 600;
  }

  .brand-version {
    font-size: 0.72rem;
    padding: 2px 7px;
    background: transparent;
    color: var(--arch-ui-text-muted);
    border-radius: 6px;
    font-family: monospace;
    font-weight: 600;
    border: 1px solid var(--arch-ui-border);
  }

  /* Bouton « mise à jour disponible » : halo animé par transform et opacity (composité, constat F133) */
  .btn-update-auto {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    background: var(--arch-ui-warning);
    color: var(--studio-on-warning);
    border: 1px solid var(--studio-warning-border);
    padding: 5px 12px;
    border-radius: 9999px;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    white-space: nowrap;
  }

  .btn-update-auto::after {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: inherit;
    border: 2px solid var(--arch-ui-warning);
    opacity: 0;
    pointer-events: none;
    animation: pulse-update-btn 2.2s ease-out 6;
  }

  .btn-update-auto:hover {
    transform: translateY(-1px) scale(1.02);
  }

  .btn-update-auto:active {
    transform: translateY(1px);
  }

  .btn-update-auto .update-version-tag {
    background: rgba(255, 255, 255, 0.4);
    padding: 1px 6px;
    border-radius: 6px;
    font-size: 0.72rem;
    font-weight: 800;
  }

  @keyframes pulse-update-btn {
    0% { opacity: 0.8; transform: scale(1); }
    70% { opacity: 0; transform: scale(1.18, 1.45); }
    100% { opacity: 0; transform: scale(1.18, 1.45); }
  }

  .top-controls {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .control-group {
    display: flex;
    align-items: center;
    background: transparent;
    border: 1px solid var(--arch-ui-border);
    border-radius: 8px;
    padding: 2px 8px;
    gap: 6px;
    font-size: 0.85rem;
  }

  .control-group.compact {
    padding: 2px 4px;
    gap: 4px;
  }

  .control-group label {
    color: var(--arch-ui-text-muted);
    font-size: 0.8rem;
  }

  select, input[type="range"] {
    background: transparent;
    color: var(--arch-ui-text);
    border: none;
    font-size: 0.85rem;
    font-family: inherit;
    cursor: pointer;
  }

  input[type="range"] {
    width: 70px;
    accent-color: var(--arch-ui-accent);
  }

  select option {
    background: var(--arch-ui-surface);
    color: var(--arch-ui-text);
  }

  select:disabled, input[type="range"]:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Boutons de la barre supérieure */
  .btn-dropdown-trigger, button.btn-history, button.btn-drawer, button.btn-fullscreen {
    background: transparent;
    color: var(--arch-ui-text);
    border: 1px solid var(--arch-ui-border);
    border-radius: 8px;
    padding: 6px 12px;
    font-size: 0.85rem;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
    white-space: nowrap;
  }

  .btn-dropdown-trigger:hover, button.btn-history:hover:not(:disabled), button.btn-drawer:hover, button.btn-fullscreen:hover {
    background: var(--studio-hover);
    border-color: var(--studio-accent-border);
  }

  .btn-dropdown-trigger.active, button.btn-drawer.active, button.btn-fullscreen.active {
    background: var(--studio-accent-soft);
    border-color: var(--arch-ui-accent);
    color: var(--studio-accent-text);
  }

  /* Infobulles instantanées sur les boutons de la barre supérieure et du HUD de sélection */
  header.top-bar button[title]:not([title=""]),
  .selection-hud button[title]:not([title=""]) {
    position: relative;
  }

  header.top-bar button[title]:not([title=""]):not([aria-expanded="true"]):hover::after,
  header.top-bar button[title]:not([title=""]):not([aria-expanded="true"]):focus-visible::after,
  .selection-hud button[title]:not([title=""]):hover::after,
  .selection-hud button[title]:not([title=""]):focus-visible::after {
    content: attr(title);
    position: absolute;
    left: 50%;
    top: calc(100% + 8px);
    transform: translateX(-50%);
    background: var(--arch-ui-surface);
    color: var(--arch-ui-text);
    border: 1px solid var(--arch-ui-border);
    border-radius: 7px;
    padding: 5px 10px;
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32);
    pointer-events: none;
    z-index: 120;
  }

  .selection-hud button[title]:not([title=""]):hover::after,
  .selection-hud button[title]:not([title=""]):focus-visible::after {
    top: auto;
    bottom: calc(100% + 8px);
  }

  button.btn-history {
    padding: 6px 10px;
    gap: 5px;
    font-size: 0.84rem;
  }

  button.btn-history:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .btn-dropdown-trigger {
    user-select: none;
  }

  .btn-dropdown-trigger .chevron {
    font-size: 0.75rem;
    transition: transform 0.2s ease;
    color: var(--arch-ui-text-muted);
  }

  .btn-dropdown-trigger.active .chevron {
    transform: rotate(180deg);
    color: var(--studio-accent-text);
  }

  .fullscreen-icon {
    font-size: 1.05rem;
    line-height: 1;
  }

  button.btn-primary {
    background: var(--studio-accent-strong);
    color: var(--arch-ui-accent-text);
    border: 1px solid var(--studio-accent-strong);
    border-radius: 8px;
    padding: 6px 14px;
    font-size: 0.85rem;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: filter 0.15s ease;
  }

  button.btn-primary:hover:not(:disabled) {
    filter: brightness(1.1);
  }

  .workspace {
    flex: 1;
    display: flex;
    flex-direction: row;
    width: 100%;
    min-height: 0;
    min-width: 0;
    overflow: hidden;
    position: relative;
    box-sizing: border-box;
    z-index: 1;
  }

  .canvas-area {
    flex: 1;
    min-width: 0;
    height: 100%;
    position: relative;
    overflow: hidden;
  }

  .scale-indicator {
    font-size: 0.8rem;
    color: var(--studio-accent-text);
    font-family: ui-monospace, SFMono-Regular, monospace;
    padding: 2px 6px;
  }

  /* HUD de sélection (bas du canevas) */
  .selection-hud {
    position: absolute;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--arch-ui-surface);
    color: var(--arch-ui-text);
    border: 1.5px solid var(--arch-ui-accent);
    border-radius: 14px;
    padding: 8px 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    box-shadow: var(--studio-shadow);
    z-index: 60;
    animation: popSelectionBottom 0.2s ease-out;
    max-width: min(92vw, calc(100% - 24px));
    box-sizing: border-box;
    touch-action: none;
  }

  .selection-hud .hud-drag-handle {
    background: transparent;
    border: none;
    color: var(--arch-ui-text-muted, #94a3b8);
    cursor: grab;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
    height: 30px;
    border-radius: 6px;
    user-select: none;
    touch-action: none;
    font-size: 13px;
    line-height: 1;
    opacity: 0.65;
    transition: opacity 0.15s ease, background-color 0.15s ease, color 0.15s ease;
  }

  .selection-hud .hud-drag-handle:hover,
  .selection-hud .hud-drag-handle.dragging {
    opacity: 1;
    color: var(--arch-ui-accent, #3b82f6);
    background: rgba(255, 255, 255, 0.08);
  }

  .selection-hud .hud-drag-handle.dragging {
    cursor: grabbing;
  }

  .selection-hud .hud-drag-handle:focus-visible {
    outline: 2px solid var(--arch-ui-accent, #3b82f6);
    outline-offset: 1px;
    opacity: 1;
  }

  .selection-hud .grip-dots {
    letter-spacing: -1.5px;
    font-weight: bold;
    user-select: none;
  }

  @keyframes popSelectionBottom {
    from { opacity: 0; transform: translate(-50%, 15px); }
    to { opacity: 1; transform: translate(-50%, 0); }
  }

  .selection-hud-main {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;
    white-space: nowrap;
  }

  .selection-info {
    font-size: 0.88rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .btn-delete-selection {
    background: var(--studio-danger-strong);
    color: #ffffff;
    border: 1px solid var(--studio-danger-strong);
    border-radius: 8px;
    padding: 6px 13px;
    font-size: 0.84rem;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 5px;
    transition: filter 0.15s ease, transform 0.15s ease;
  }

  .btn-delete-selection:hover:not(:disabled) {
    filter: brightness(1.1);
    transform: scale(1.03);
  }

  .btn-clear-selection {
    background: transparent;
    color: var(--arch-ui-text-muted);
    border: 1px solid var(--arch-ui-border);
    border-radius: 8px;
    padding: 6px 10px;
    font-size: 0.84rem;
    font-family: inherit;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  .btn-clear-selection:hover {
    color: var(--arch-ui-text);
    background: var(--studio-hover);
  }

  .hud-options-group {
    display: flex;
    align-items: center;
    gap: 6px;
    padding-left: 8px;
    border-left: 1px solid var(--arch-ui-border);
  }

  .hud-label {
    font-size: 0.78rem;
    color: var(--arch-ui-text-muted);
    font-weight: 600;
  }

  .hud-opt-btn {
    background: var(--arch-ui-surface-2);
    color: var(--arch-ui-text);
    border: 1px solid var(--arch-ui-border);
    border-radius: 6px;
    padding: 4px 8px;
    font-size: 0.78rem;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    transition: background-color 0.15s ease, border-color 0.15s ease;
    white-space: nowrap;
    display: flex;
    align-items: center;
    gap: 5px;
  }

  .hud-opt-btn:hover:not(:disabled) {
    background: var(--studio-accent-soft);
    border-color: var(--arch-ui-accent);
  }

  .hud-opt-btn.active {
    background: var(--studio-accent-strong);
    border-color: var(--studio-accent-strong);
    color: var(--arch-ui-accent-text);
  }

  /* Palette « Choisir l'icône » du HUD */
  .hud-icon-picker-panel {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-top: 8px;
    border-top: 1px solid var(--arch-ui-border);
    width: 100%;
    max-width: 650px;
    box-sizing: border-box;
  }

  .icon-category-tabs {
    display: flex;
    align-items: center;
    gap: 6px;
    overflow-x: auto;
    scrollbar-width: none;
    padding-bottom: 2px;
    max-width: 100%;
  }

  .icon-category-tabs::-webkit-scrollbar {
    display: none;
  }

  .icon-category-tab {
    background: var(--arch-ui-surface-2);
    border: 1px solid var(--arch-ui-border);
    color: var(--arch-ui-text);
    border-radius: 6px;
    padding: 3px 8px;
    font-size: 0.75rem;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color 0.15s ease, border-color 0.15s ease;
  }

  .icon-category-tab:hover {
    background: var(--studio-accent-soft);
    border-color: var(--arch-ui-accent);
  }

  .icon-category-tab.active {
    background: var(--studio-accent-strong);
    color: var(--arch-ui-accent-text);
    border-color: var(--studio-accent-strong);
  }

  .icon-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    max-height: 140px;
    overflow-y: auto;
    padding: 2px;
    scrollbar-width: thin;
  }

  .icon-item-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    background: var(--arch-ui-surface-2);
    border: 1px solid var(--arch-ui-border);
    border-radius: 8px;
    padding: 4px 8px;
    color: var(--arch-ui-text);
    font-size: 0.78rem;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
    white-space: nowrap;
  }

  .icon-item-btn:hover {
    background: var(--studio-accent-soft);
    border-color: var(--arch-ui-accent);
    transform: translateY(-1px);
  }

  .icon-item-btn.active {
    background: var(--studio-accent-soft);
    border-color: var(--arch-ui-accent);
    color: var(--studio-accent-text);
    font-weight: 700;
  }

  .icon-item-emoji {
    font-size: 1.15rem;
    line-height: 1;
  }

  .icon-picker-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    font-size: 0.78rem;
    color: var(--arch-ui-text-muted);
    border-top: 1px solid var(--arch-ui-border);
    padding-top: 4px;
  }

  .icon-picker-footer strong {
    color: var(--studio-accent-text);
  }

  .icon-free-input {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .icon-free-input input {
    width: 55px;
    background: var(--arch-ui-surface-2);
    border: 1px solid var(--arch-ui-border);
    border-radius: 6px;
    color: var(--arch-ui-text);
    padding: 2px 4px;
    font-size: 0.85rem;
    text-align: center;
  }

  /* Menus déroulants de la barre supérieure */
  .dropdown-menu-wrapper {
    position: relative;
    display: inline-block;
    z-index: 100;
  }

  .dropdown-menu-popup {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    background: var(--arch-ui-surface);
    color: var(--arch-ui-text);
    border: 1px solid var(--arch-ui-border);
    border-radius: 12px;
    padding: 6px;
    min-width: 220px;
    box-shadow: var(--studio-shadow);
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 3px;
    animation: popDropdown 0.15s ease-out;
  }

  .dropdown-menu-popup.wide {
    min-width: 250px;
  }

  @keyframes popDropdown {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .dropdown-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px;
    border-radius: 8px;
    background: transparent;
    border: none;
    color: var(--arch-ui-text);
    font-size: 0.85rem;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    text-align: left;
    width: 100%;
    box-sizing: border-box;
    transition: background-color 0.15s ease, color 0.15s ease;
    white-space: nowrap;
  }

  .dropdown-item:hover, .dropdown-item:focus-visible {
    background: var(--studio-accent-soft);
    color: var(--studio-accent-text);
  }

  .dropdown-item.active {
    background: var(--studio-accent-soft);
    color: var(--studio-accent-text);
    font-weight: 700;
  }

  .dropdown-item.danger:hover, .dropdown-item.danger:focus-visible {
    background: var(--studio-danger-soft);
    color: var(--studio-danger-text);
  }

  .dropdown-divider {
    height: 1px;
    background: var(--arch-ui-border);
    margin: 4px 6px;
  }

  .dropdown-item-check {
    margin-left: auto;
    font-size: 0.85rem;
    color: var(--studio-accent-text);
    font-weight: 700;
  }

  /* Toast (région annoncée par les lecteurs d'écran) */
  .toast-region {
    position: absolute;
    top: 20px;
    left: 12px;
    right: 12px;
    display: flex;
    justify-content: center;
    z-index: 80;
    pointer-events: none;
  }

  .toast-notification {
    background: var(--arch-ui-surface);
    color: var(--arch-ui-text);
    border: 1px solid var(--arch-ui-accent);
    box-shadow: var(--studio-shadow);
    border-radius: 12px;
    padding: 10px 22px;
    font-size: 0.88rem;
    font-weight: 600;
    animation: popToast 0.25s ease-out;
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: 100%;
    box-sizing: border-box;
    text-align: center;
  }

  @keyframes popToast {
    from { transform: translateY(-12px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }

  /* Dialogues du panneau (nouveau plan, effacement, choix, brouillons, mise à jour, à propos) */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: var(--arch-ui-overlay);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 120;
    animation: modalFadeIn 0.2s ease-out;
  }

  @keyframes modalFadeIn {
    from { opacity: 0; transform: scale(0.98); }
    to { opacity: 1; transform: scale(1); }
  }

  .modal-dialog {
    background: var(--arch-ui-surface);
    color: var(--arch-ui-text);
    border: 1px solid var(--arch-ui-border);
    border-radius: var(--arch-ui-radius);
    width: 520px;
    max-width: 92vw;
    box-shadow: var(--studio-shadow);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    outline: none;
  }

  .modal-dialog.danger {
    border-color: var(--studio-danger-border);
  }

  .modal-dialog-header {
    padding: 16px 20px;
    border-bottom: 1px solid var(--arch-ui-border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: var(--arch-ui-surface);
  }

  .modal-dialog-header.danger {
    background: var(--studio-danger-soft);
    border-bottom-color: var(--studio-danger-border);
  }

  .modal-dialog-title-group {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .modal-dialog-icon {
    font-size: 1.5rem;
  }

  .modal-dialog-title {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--arch-ui-text);
    margin: 0;
  }

  .modal-dialog-title.danger {
    color: var(--studio-danger-text);
  }

  .modal-dialog-subtitle {
    font-size: 0.8rem;
    color: var(--arch-ui-text-muted);
    margin: 2px 0 0 0;
  }

  .btn-dialog-close {
    background: transparent;
    border: none;
    color: var(--arch-ui-text-muted);
    font-size: 1.2rem;
    cursor: pointer;
    padding: 4px;
    border-radius: 6px;
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  .btn-dialog-close:hover {
    color: var(--arch-ui-text);
    background: var(--studio-hover);
  }

  .modal-dialog-body {
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .dialog-text {
    margin: 0;
    line-height: 1.5;
    font-size: 0.92rem;
  }

  .dialog-form-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 0;
    padding: 0;
    border: none;
    min-width: 0;
  }

  .dialog-label {
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--arch-ui-text);
    padding: 0;
  }

  .dialog-input {
    background: var(--arch-ui-bg);
    border: 1px solid var(--arch-ui-border);
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 0.92rem;
    font-family: inherit;
    color: var(--arch-ui-text);
    transition: border-color 0.2s ease;
  }

  .dialog-input:focus {
    border-color: var(--arch-ui-accent);
  }

  .category-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 8px;
  }

  .category-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 8px 6px;
    background: var(--arch-ui-surface-2);
    border: 1px solid var(--arch-ui-border);
    border-radius: 8px;
    color: var(--arch-ui-text);
    cursor: pointer;
    transition: background-color 0.15s ease, border-color 0.15s ease;
    font-size: 0.8rem;
    font-family: inherit;
  }

  .category-btn:hover {
    border-color: var(--studio-accent-border);
  }

  .category-btn.active {
    background: var(--studio-accent-soft);
    border-color: var(--arch-ui-accent);
    color: var(--studio-accent-text);
    font-weight: 600;
  }

  .reset-summary-box {
    background: var(--arch-ui-surface-2);
    border: 1px solid var(--studio-danger-border);
    border-radius: 10px;
    padding: 12px 16px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    font-size: 0.85rem;
    margin: 0;
  }

  .reset-summary-box dt {
    font-weight: 700;
  }

  .reset-summary-box div {
    display: flex;
    gap: 6px;
  }

  .reset-summary-box dd {
    margin: 0;
  }

  .modal-dialog-footer {
    padding: 14px 20px;
    border-top: 1px solid var(--arch-ui-border);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
    background: var(--arch-ui-surface-2);
  }

  .btn-dialog-cancel {
    padding: 8px 16px;
    background: transparent;
    border: 1px solid var(--arch-ui-border);
    border-radius: 8px;
    color: var(--arch-ui-text);
    font-size: 0.88rem;
    font-family: inherit;
    cursor: pointer;
    transition: background-color 0.15s ease;
  }

  .btn-dialog-cancel:hover {
    background: var(--studio-hover);
  }

  .btn-dialog-confirm {
    padding: 8px 18px;
    border: 1px solid transparent;
    border-radius: 8px;
    font-size: 0.88rem;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: filter 0.15s ease, background-color 0.15s ease;
  }

  .btn-dialog-confirm.primary {
    background: var(--studio-accent-strong);
    color: var(--arch-ui-accent-text);
  }

  .btn-dialog-confirm.danger {
    background: var(--studio-danger-strong);
    color: #ffffff;
  }

  .btn-dialog-confirm.primary:hover, .btn-dialog-confirm.danger:hover {
    filter: brightness(1.1);
  }
`,lu=le`
  /* Indicateur « modifications non sauvegardées » */
  .dirty-dot {
    color: var(--studio-warning-text);
    font-size: 0.75rem;
    line-height: 1;
  }

  button.btn-primary.is-dirty {
    box-shadow: 0 0 0 2px var(--studio-warning-border);
  }

  /* L'anneau « modifié » remplace celui du focus (même propriété) : les deux sont combinés. */
  button.btn-primary.is-dirty:focus-visible {
    box-shadow: 0 0 0 2px var(--studio-warning-border), 0 0 0 4px var(--arch-ui-accent);
  }

  button.btn-primary:disabled,
  .dropdown-item:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    box-shadow: none;
    filter: none;
  }

  .dropdown-item:disabled:hover {
    background: transparent;
    color: var(--arch-ui-text);
  }

  .level-plan-name {
    max-width: 180px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: var(--arch-ui-text-muted);
    font-weight: 500;
  }

  /* Sélecteur de plans par niveau */
  .dropdown-menu-popup.level-menu {
    min-width: 260px;
    max-height: min(70vh, 560px);
    overflow-y: auto;
  }

  /* Groupe d'un niveau à plusieurs plans (role=group) : même empilement que le menu */
  .dropdown-menu-popup [role="group"] {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .dropdown-group-label {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 12px 2px;
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--arch-ui-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .dropdown-item.sub {
    padding-left: 34px;
  }

  .dropdown-item-meta {
    color: var(--arch-ui-text-muted);
    font-size: 0.75rem;
    font-style: italic;
  }

  /* Bandeaux persistants */
  .notice-stack {
    display: flex;
    flex-direction: column;
    gap: 1px;
    flex-shrink: 0;
    position: relative;
    z-index: 84;
  }

  .notice {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 12px;
    padding: 7px 14px;
    font-size: 0.84rem;
    line-height: 1.4;
    border-bottom: 1px solid var(--arch-ui-border);
    background: var(--arch-ui-surface);
  }

  .notice.info {
    background-image: linear-gradient(var(--studio-info-soft), var(--studio-info-soft));
    color: var(--studio-info-text);
  }

  .notice.warning {
    background-image: linear-gradient(var(--studio-warning-soft), var(--studio-warning-soft));
    color: var(--studio-warning-text);
  }

  .notice.error {
    background-image: linear-gradient(var(--studio-danger-soft), var(--studio-danger-soft));
    color: var(--studio-danger-text);
  }

  .notice-message {
    flex: 1 1 260px;
  }

  .notice-action {
    background: var(--arch-ui-surface);
    color: var(--arch-ui-text);
    border: 1px solid var(--arch-ui-border);
    border-radius: 6px;
    padding: 3px 10px;
    font-size: 0.8rem;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
    white-space: nowrap;
  }

  .notice-action:hover {
    border-color: var(--arch-ui-accent);
  }

  .notice-close {
    background: transparent;
    border: none;
    color: inherit;
    cursor: pointer;
    font-size: 0.9rem;
    padding: 2px 4px;
    opacity: 0.8;
  }

  .notice-close:hover {
    opacity: 1;
  }

  /* Chargement initial, opérations bloquantes et erreur de chargement */
  .loading-overlay {
    position: absolute;
    inset: 0;
    z-index: 115;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    background: var(--arch-ui-overlay);
    backdrop-filter: blur(6px);
  }

  .loading-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    max-width: 440px;
    padding: 22px 26px;
    text-align: center;
    background: var(--arch-ui-surface);
    border: 1px solid var(--studio-accent-border);
    border-radius: 14px;
    box-shadow: var(--studio-shadow);
    color: var(--arch-ui-text);
    font-size: 0.92rem;
  }

  .loading-box.error {
    border-color: var(--studio-danger-border);
  }

  .spinner {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    border: 3px solid var(--studio-accent-soft);
    border-top-color: var(--arch-ui-accent);
    animation: ha-spin 0.9s linear infinite;
  }

  /* « Réduire les animations » : la règle commune de uiThemeStyles immobilise l'anneau (le message reste affiché). */
  @keyframes ha-spin {
    to { transform: rotate(360deg); }
  }

  /* Dialogues (complètent .modal-dialog du panneau) */
  .modal-backdrop.choice-backdrop {
    z-index: 130;
  }

  .modal-dialog.wide {
    width: 640px;
  }

  .modal-dialog.warning,
  .modal-dialog.update {
    border-color: var(--studio-warning-border);
  }

  .modal-dialog-header.warning,
  .modal-dialog-header.update {
    background: var(--studio-warning-soft);
    border-bottom-color: var(--studio-warning-border);
  }

  /* Sous-titre sur un en-tête teinté : plus proche du texte principal (contraste ≥ 4,5:1 en palette claire) */
  .modal-dialog-header.warning .modal-dialog-subtitle,
  .modal-dialog-header.update .modal-dialog-subtitle,
  .modal-dialog-header.danger .modal-dialog-subtitle {
    color: color-mix(in srgb, var(--arch-ui-text-muted) 60%, var(--arch-ui-text));
  }

  .update-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: var(--arch-ui-warning);
  }

  .modal-dialog-body {
    max-height: min(70vh, 640px);
    overflow-y: auto;
  }

  .modal-dialog-footer.wrap {
    flex-wrap: wrap;
  }

  .modal-dialog-footer.spread {
    justify-content: space-between;
    flex-wrap: wrap;
  }

  .footer-buttons {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .btn-dialog-confirm.secondary {
    background: var(--arch-ui-surface);
    color: var(--arch-ui-text);
    border: 1px solid var(--arch-ui-border);
  }

  .btn-dialog-confirm.secondary:hover {
    background: var(--studio-hover);
    border-color: var(--arch-ui-accent);
  }

  .choice-message {
    margin: 0;
    font-size: 0.92rem;
    line-height: 1.5;
  }

  .choice-details {
    margin: 0;
    padding-left: 18px;
    color: var(--arch-ui-text-muted);
    font-size: 0.84rem;
    line-height: 1.55;
  }

  .dialog-hint {
    margin: 0;
    color: var(--arch-ui-text-muted);
    font-size: 0.8rem;
    line-height: 1.45;
  }

  .dialog-warning {
    margin: 0;
    padding: 9px 12px;
    border-radius: 10px;
    background: var(--studio-warning-soft);
    border: 1px solid var(--studio-warning-border);
    color: var(--studio-warning-text);
    font-size: 0.82rem;
    line-height: 1.45;
  }

  .draft-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .draft-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--arch-ui-surface);
    border: 1px solid var(--arch-ui-border);
  }

  .draft-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    font-size: 0.88rem;
  }

  .draft-meta {
    color: var(--arch-ui-text-muted);
    font-size: 0.78rem;
  }

  .draft-status {
    font-size: 0.78rem;
    color: var(--studio-accent-text);
  }

  .draft-item.status-outdated .draft-status,
  .draft-item.status-deleted .draft-status {
    color: var(--studio-warning-text);
  }

  .draft-actions {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }

  .draft-actions .btn-dialog-confirm {
    padding: 6px 10px;
    font-size: 0.8rem;
  }

  .version-compare {
    display: flex;
    align-items: center;
    justify-content: space-around;
    padding: 12px;
    border-radius: 12px;
    background: var(--arch-ui-surface);
    border: 1px solid var(--arch-ui-border);
    text-align: center;
  }

  .version-label {
    margin-bottom: 4px;
    color: var(--arch-ui-text-muted);
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
  }

  .version-label.new {
    color: var(--studio-warning-text);
  }

  .version-value {
    color: var(--arch-ui-text);
    font-family: monospace;
    font-size: 16px;
    font-weight: 800;
  }

  .version-value.new {
    color: var(--studio-success-text);
  }

  .version-arrow {
    color: var(--studio-warning-text);
    font-size: 18px;
    font-weight: 800;
  }

  .update-notes-title {
    margin-bottom: 6px;
    font-size: 12px;
    font-weight: 700;
  }

  .update-notes {
    max-height: 180px;
    overflow-y: auto;
    padding: 12px;
    border-radius: 10px;
    background: var(--arch-ui-surface-2);
    border: 1px solid var(--arch-ui-border);
    color: var(--arch-ui-text);
    font-size: 12px;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .release-link {
    color: var(--studio-accent-text);
    font-size: 12px;
    text-decoration: none;
  }

  .release-link:hover,
  .release-link:focus-visible {
    text-decoration: underline;
  }

  .update-progress-box,
  .update-success-box,
  .update-error-box {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 24px 16px;
    gap: 12px;
  }

  .update-progress-box .spinner {
    width: 32px;
    height: 32px;
    border-width: 3px;
    margin-bottom: 6px;
  }

  .update-success-icon,
  .update-error-icon {
    font-size: 36px;
    line-height: 1;
    margin-bottom: 4px;
  }

  .update-progress-box h4,
  .update-success-box h4,
  .update-error-box h4 {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 700;
  }

  .update-success-msg {
    margin: 0;
    font-size: 0.92rem;
    font-weight: 600;
    color: var(--studio-success-text);
  }

  .footer-links {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 14px;
  }

  /* Lien de soutien (Buy Me A Coffee) : style local, aucune image externe chargée (acquis P8).
     Jaune de la marque et texte noir dans les deux palettes (contraste 14:1). */
  .support-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    border-radius: 9999px;
    background: #ffdd00;
    color: #000000;
    font-size: 12px;
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
    border: 1px solid rgba(0, 0, 0, 0.25);
  }

  .support-link:hover {
    background: #ffe94d;
  }

  .support-link:focus-visible {
    background: #ffe94d;
    box-shadow: 0 0 0 2px var(--arch-ui-surface), 0 0 0 4px var(--arch-ui-text);
  }

  /* Dialogue « À propos » */
  .about-version {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .about-status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px 12px;
    padding: 9px 12px;
    border-radius: 10px;
    background: var(--studio-success-soft);
    border: 1px solid var(--studio-success-border);
    color: var(--studio-success-text);
    font-size: 0.86rem;
  }

  .about-status.update {
    background: var(--studio-warning-soft);
    border-color: var(--studio-warning-border);
    color: var(--studio-warning-text);
  }

  .about-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
  }

  .about-support {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px 12px;
    padding-top: 10px;
    border-top: 1px solid var(--arch-ui-border);
  }
`,cu=le`
  /* Bouton de la barre latérale de HA (mode étroit ou barre « toujours masquée ») */
  .ha-menu-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    margin-left: -6px;
    padding: 0;
    background: transparent;
    border: none;
    border-radius: 50%;
    color: var(--arch-ui-text);
    cursor: pointer;
  }

  .ha-menu-btn:hover,
  .ha-menu-btn:focus-visible {
    background: var(--studio-hover);
  }

  /* Barre supérieure : les groupes passent à la ligne au lieu d'être coupés */
  .menu-group {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 8px;
  }

  .top-controls {
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  /* Badge de version : ouvre le dialogue « À propos » */
  button.brand-version {
    cursor: pointer;
    line-height: inherit;
  }

  button.brand-version:hover,
  button.brand-version:focus-visible {
    border-color: var(--arch-ui-accent);
    color: var(--arch-ui-text);
  }

  /* HUD : couleur des meubles, commandes désactivées en lecture seule */
  .hud-color {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
  }

  .hud-color input[type="color"] {
    width: 28px;
    height: 22px;
    padding: 0;
    border: 1px solid var(--arch-ui-border);
    border-radius: 4px;
    background: transparent;
    cursor: pointer;
  }

  .hud-opt-btn:disabled,
  .btn-delete-selection:disabled,
  .hud-color input:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  /* Mode étroit (mobile) : icônes seules ; plein écran et échelle restent dans le menu Plan */
  :host([narrow]) header.top-bar {
    min-height: 52px;
    padding: 4px 8px;
    gap: 6px;
    justify-content: flex-start;
  }

  :host([narrow]) .brand {
    gap: 6px;
  }

  :host([narrow]) .brand-name,
  :host([narrow]) .brand-tag,
  :host([narrow]) .btn-label,
  :host([narrow]) .control-group label,
  :host([narrow]) .level-plan-name,
  :host([narrow]) .scale-indicator,
  :host([narrow]) .btn-fullscreen {
    display: none;
  }

  :host([narrow]) .top-controls {
    flex: 1 1 auto;
    gap: 6px;
  }

  :host([narrow]) .btn-dropdown-trigger,
  :host([narrow]) .btn-drawer,
  :host([narrow]) button.btn-primary,
  :host([narrow]) .btn-history {
    padding: 6px 9px;
  }

  :host([narrow]) .dropdown-menu-popup {
    max-width: calc(100vw - 16px);
    max-height: 70vh;
    overflow-y: auto;
  }

  :host([narrow]) .selection-hud {
    bottom: 12px;
    max-width: calc(100% - 16px);
    padding: 6px 10px;
  }

  :host([narrow]) .selection-hud-main {
    white-space: normal;
  }

  :host([narrow]) .hud-options-group {
    flex-wrap: wrap;
    border-left: none;
    padding-left: 0;
  }
`,Ht={light:{tabIcon:"💡",icons:[{id:"bulb",icon:"💡",mdi:"mdi:lightbulb"},{id:"living_lamp",icon:"🛋️",mdi:"mdi:lamp"},{id:"recessed_spot",icon:"🌟",mdi:"mdi:ceiling-light"},{id:"ceiling_light",icon:"🔆",mdi:"mdi:ceiling-light-outline"},{id:"outdoor_lantern",icon:"🏮",mdi:"mdi:outdoor-lamp"},{id:"candle",icon:"🕯️",mdi:"mdi:candle"},{id:"spotlight",icon:"🔦",mdi:"mdi:spotlight-beam"},{id:"led_strip",icon:"🪩",mdi:"mdi:led-strip-variant"},{id:"string_lights",icon:"✨",mdi:"mdi:string-lights"},{id:"wall_sconce",icon:"🛋",mdi:"mdi:wall-sconce-flat"}]},switch:{tabIcon:"🔌",icons:[{id:"smart_plug",icon:"🔌",mdi:"mdi:power-socket-fr"},{id:"wall_switch",icon:"⚡",mdi:"mdi:toggle-switch"},{id:"tv",icon:"📺",mdi:"mdi:television"},{id:"appliance",icon:"☕",mdi:"mdi:coffee-maker"},{id:"computer",icon:"💻",mdi:"mdi:laptop"},{id:"speaker",icon:"🔊",mdi:"mdi:speaker"},{id:"printer",icon:"🖨️",mdi:"mdi:printer"},{id:"console",icon:"🎮",mdi:"mdi:gamepad-variant"},{id:"charger",icon:"🔋",mdi:"mdi:battery-charging"},{id:"fan",icon:"🪭",mdi:"mdi:fan"}]},binary_sensor:{tabIcon:"📡",icons:[{id:"pir_motion",icon:"🚶",mdi:"mdi:motion-sensor"},{id:"quick_pass",icon:"🏃",mdi:"mdi:walk"},{id:"presence_radar",icon:"👁️",mdi:"mdi:radar"},{id:"door_sensor",icon:"🚪",mdi:"mdi:door"},{id:"window_sensor",icon:"🪟",mdi:"mdi:window-closed"},{id:"garage_door",icon:"🚗",mdi:"mdi:garage"},{id:"siren",icon:"🚨",mdi:"mdi:alarm-light"},{id:"doorbell",icon:"🔔",mdi:"mdi:doorbell"},{id:"pet",icon:"🐾",mdi:"mdi:paw"},{id:"water_leak",icon:"💧",mdi:"mdi:water-alert"},{id:"smoke",icon:"🔥",mdi:"mdi:smoke-detector"},{id:"mailbox",icon:"📬",mdi:"mdi:mailbox"}]},climate:{tabIcon:"🌡️",icons:[{id:"thermostat",icon:"🌡️",mdi:"mdi:thermostat"},{id:"air_conditioner",icon:"❄️",mdi:"mdi:air-conditioner"},{id:"radiator",icon:"🔥",mdi:"mdi:radiator"},{id:"heat_pump",icon:"♨️",mdi:"mdi:water-boiler"},{id:"ventilation",icon:"💨",mdi:"mdi:fan"}]},sensor:{tabIcon:"📊",icons:[{id:"temperature",icon:"🌡️",mdi:"mdi:thermometer"},{id:"humidity",icon:"💧",mdi:"mdi:water-percent"},{id:"illuminance",icon:"☀️",mdi:"mdi:weather-sunny"},{id:"air_quality",icon:"💨",mdi:"mdi:air-filter"},{id:"power",icon:"⚡",mdi:"mdi:flash"},{id:"battery",icon:"🔋",mdi:"mdi:battery"},{id:"noise",icon:"🔊",mdi:"mdi:volume-high"},{id:"pressure",icon:"⚖️",mdi:"mdi:gauge"}]},cover:{tabIcon:"🪟",icons:[{id:"roller_shutter",icon:"🪟",mdi:"mdi:window-shutter"},{id:"venetian_blind",icon:"🚪",mdi:"mdi:blinds"},{id:"garage_door",icon:"🚗",mdi:"mdi:garage"},{id:"awning",icon:"⛺",mdi:"mdi:awning"},{id:"sliding_door",icon:"↕️",mdi:"mdi:arrow-up-down"}]},media_player:{tabIcon:"📺",icons:[{id:"tv",icon:"📺",mdi:"mdi:television"},{id:"smart_speaker",icon:"📻",mdi:"mdi:speaker"},{id:"multiroom",icon:"🎵",mdi:"mdi:music"},{id:"av_receiver",icon:"🔊",mdi:"mdi:speaker-wireless"},{id:"projector",icon:"🎬",mdi:"mdi:projector"},{id:"console",icon:"🎮",mdi:"mdi:gamepad-variant"}]},camera:{tabIcon:"📷",icons:[{id:"indoor",icon:"📷",mdi:"mdi:camera"},{id:"ptz_dome",icon:"📹",mdi:"mdi:cctv"},{id:"monitored_zone",icon:"👁️",mdi:"mdi:eye"},{id:"video_doorbell",icon:"🎥",mdi:"mdi:video"}]},fan:{tabIcon:"💨",icons:[{id:"standing_fan",icon:"💨",mdi:"mdi:fan"},{id:"extraction",icon:"🌀",mdi:"mdi:fan-chevron-up"},{id:"ceiling_fan",icon:"🌪️",mdi:"mdi:ceiling-fan"}]},vacuum:{tabIcon:"🤖",icons:[{id:"robot_vacuum",icon:"🤖",mdi:"mdi:robot-vacuum"},{id:"floor_washer",icon:"🧹",mdi:"mdi:broom"}]},lock:{tabIcon:"🔒",icons:[{id:"smart_lock",icon:"🔒",mdi:"mdi:lock"},{id:"intrusion_alarm",icon:"🛡️",mdi:"mdi:shield-home"},{id:"electric_strike",icon:"🗝️",mdi:"mdi:key"}]}};function Gn(n){return o(`panel.icons.${n}.title`)}function du(n){return o(`panel.icons.${n}.tab`)}function uu(n,e){return o(`panel.icons.${n}.${e.id}`)}const pu=2.5,Ho=.5,Vn={min:.5,max:50},hu={min:1.5,max:10},mu={min:.02,max:1.5},gu=.2,fu=.9,bu=1.2,vu=3;function oe(n){return at.roundMeters(n,vu)}function qo(n){return{x:oe(n.x),y:oe(n.y)}}function xu(n,e){return Math.ceil(n/e-1e-9)*e}function vi(n,e){return typeof n=="number"&&Number.isFinite(n)&&n>=e.min&&n<=e.max}function Q(n,e){let t=!1;const i=n.map(r=>{const a=e(r);return a!==r&&(t=!0),a});return t?i:null}function Yt(n){const e=n.defaultCeilingHeight;return typeof e=="number"&&Number.isFinite(e)&&e>0?e:pu}function Vr(n,e){return Math.abs(n-e)<1e-6}function Pi(n,e){if(typeof n.height!="number"||!Vr(n.height,e))return n;const t={...n};return delete t.height,t}function yu(n,e){const t=i=>typeof i.height=="number"&&Vr(i.height,e);return{rooms:n.rooms.filter(t).length,walls:n.walls.filter(t).length}}function wu(n,e){const t=Q(n.rooms,r=>Pi(r,e)),i=Q(n.walls,r=>Pi(r,e));return!t&&!i?n:{...n,rooms:t??n.rooms,walls:i??n.walls}}function Lr(n){let e=null;const t=(i,r,a=0)=>{if(!(!Number.isFinite(i)||!Number.isFinite(r))){if(!e){e={minX:i-a,minY:r-a,maxX:i+a,maxY:r+a};return}e.minX=Math.min(e.minX,i-a),e.minY=Math.min(e.minY,r-a),e.maxX=Math.max(e.maxX,i+a),e.maxY=Math.max(e.maxY,r+a)}};for(const i of n.walls){const r=(i.thickness||0)/2;t(i.start.x,i.start.y,r),t(i.end.x,i.end.y,r)}for(const i of n.rooms)for(const r of i.polygon)t(r.x,r.y);for(const i of n.furniture??[]){const r=ro(i);t(r.minX,r.minY),t(r.maxX,r.maxY)}for(const i of n.bindings)t(i.position.x,i.position.y);return e}function Yn(n,e){if(n.roomId===e)return n;const t={...n};return e?t.roomId=e:delete t.roomId,t}function _u(n){const e=r=>de.findRoomContainingPoint(r,n.rooms)?.id,t=Q(n.bindings,r=>Yn(r,e(r.position))),i=Q(n.furniture??[],r=>Yn(r,e(r.position)));return!t&&!i?n:{...n,...t?{bindings:t}:{},...i?{furniture:i}:{}}}function ku(n){if(typeof n!="object"||n===null)return null;const e=n;return!vi(e.width,Vn)||!vi(e.length,Vn)||!vi(e.height,hu)?null:{name:typeof e.name=="string"&&e.name.trim()!==""?e.name.trim():o("panel.wizard.default_room_name"),width:e.width,length:e.length,thickness:vi(e.thickness,mu)?e.thickness:gu,height:e.height,color:typeof e.color=="string"?e.color:void 0,icon:typeof e.icon=="string"?e.icon:void 0,addDoor:e.addDoor===!0,addWindow:e.addWindow===!0}}function $u(n,e,t){const i=n.grid&&n.grid.size>0?n.grid.size:.5,r=e.thickness/2,a=Lr(n);return a?{x:oe(xu(a.maxX+Ho+r,i)),y:oe(at.quantize(a.minY+r,i))}:t&&Number.isFinite(t.x)&&Number.isFinite(t.y)?{x:oe(at.quantize(t.x-(e.width+e.thickness)/2,i)),y:oe(at.quantize(t.y-(e.length+e.thickness)/2,i))}:{x:2,y:2}}function Su(n,e,t){const i=e.thickness,r=t.x,a=t.y,s=oe(r+e.width+i),l=oe(a+e.length+i),c={x:r,y:a},d={x:s,y:a},p={x:s,y:l},h={x:r,y:l},m=Vr(e.height,Yt(n)),g=(M,I)=>({id:bt("w"),start:M,end:I,thickness:i,type:"standard",...m?{}:{height:e.height}}),v=g(c,d),w=g(d,p),k=g(p,h),f=g(h,c),S=[v,w,k,f],b=[],z=(M,I,E)=>{const y=at.fitOpening(M,at.wallLength(M)/2,E,{walls:S,openings:b});y.fits&&b.push({id:bt("op"),wallId:M.id,type:I,offset:y.offset,width:y.width,flipSide:!1,flipDirection:!1})};e.addDoor&&z(k,"door",fu),e.addWindow&&z(v,"window",bu);const P=[c,d,p,h],O={id:bt("room"),name:e.name,polygon:P,areaM2:de.computeInteriorArea(P,S).areaM2,...e.color?{color:e.color}:{},...e.icon?{icon:e.icon}:{},...m?{}:{height:e.height}};return{walls:S,openings:b,room:O}}function Cu(n,e,t,i){const r=de.computeInteriorArea(n.polygon,e);return r.matchedEdges>0&&Math.abs(n.areaM2-r.areaM2)<Math.abs(n.areaM2-r.axisAreaM2)?de.computeInteriorArea(t,i).areaM2:de.computeArea(t)}function Mu(n,e,t){const i=v=>qo({x:v.x*e,y:v.y*e}),r=t.scaleElements??!0,a=n.walls.map(v=>({...v,start:i(v.start),end:i(v.end),...r?{thickness:Math.max(.01,oe(v.thickness*e))}:{}})),s=new Map(a.map(v=>[v.id,v])),l=n.openings.map(v=>({...v,offset:oe(v.offset*e),...r?{width:Math.max(.1,oe(v.width*e)),...v.height?{height:Math.max(.1,oe(v.height*e))}:{}}:{}}));let c=0;for(let v=0;v<l.length;v++){const w=l[v],k=s.get(w.wallId);if(!k)continue;const f=at.fitOpening(k,w.offset,w.width,{walls:a,openings:l,ignoreOpeningId:w.id});(!f.fits||f.overlaps.length>0)&&c++,f.fits&&f.adjusted&&(l[v]={...w,offset:f.offset,width:f.width})}const d=n.rooms.map(v=>{const w=v.polygon.map(i);return{...v,polygon:w,areaM2:Cu(v,n.walls,w,a)}}),p=n.bindings.map(v=>{const w=i(v.position);if(!v.radarConfig)return{...v,position:w};const k=v.radarConfig,f=k.calibrationPoints.map(z=>({...z,planMeters:i(z.planMeters)})),S=k.zones?.map(z=>({...z,p1:i(z.p1),p2:i(z.p2)})),b=k.affineMatrix?{a:k.affineMatrix.a*e,b:k.affineMatrix.b*e,tx:k.affineMatrix.tx*e,c:k.affineMatrix.c*e,d:k.affineMatrix.d*e,ty:k.affineMatrix.ty*e}:void 0;return{...v,position:w,radarConfig:{...k,calibrationPoints:f,...S?{zones:S}:{},...b?{affineMatrix:b}:{}}}}),h=(n.furniture??[]).map(v=>({...v,position:i(v.position),...r?{width:Math.max(.05,oe(v.width*e)),length:Math.max(.05,oe(v.length*e))}:{}})),m=n.background,g=m&&t.adjustBackground?{...m,scale:m.scale*e,offset:i(m.offset)}:m;return{project:{...n,walls:a,openings:l,rooms:d,bindings:p,furniture:h,background:g},openingConflicts:c}}function Tu(n,e){return{...n,scale:n.scale*e}}function Iu(n,e){const t=new Set(n.walls.map(i=>i.id));return{walls:n.walls.map(i=>Pi(i,e)),openings:n.openings.filter(i=>t.has(i.wallId)),rooms:n.rooms.map(i=>Pi(i,e))}}function Kn(n){const e=n.openings.filter(t=>t.type==="window"||t.type==="french_window").length;return{walls:n.walls.length,doors:n.openings.length-e,windows:e,rooms:n.rooms.length}}function Eu(n,e){return{x:oe(n.maxX+Ho-e.minX),y:oe(n.minY-e.minY)}}function Du(n,e){if(e.x===0&&e.y===0)return n;const t=i=>qo({x:i.x+e.x,y:i.y+e.y});return{walls:n.walls.map(i=>({...i,start:t(i.start),end:t(i.end)})),openings:n.openings,rooms:n.rooms.map(i=>({...i,polygon:i.polygon.map(t)}))}}function Xn(n,e,t){const i=new Map(n.walls.map(c=>[c.id,c])),r=[...n.openings];let a=0,s=0,l=0;for(let c=0;c<r.length;c++){const d=r[c];if(!e.includes(d.id))continue;const p=t(d);if(p===d)continue;const h=i.get(d.wallId);if(!h)continue;const m=at.fitOpening(h,p.offset,p.width,{walls:n.walls,openings:r,ignoreOpeningId:d.id});if(!m.fits||m.overlaps.length>0){s++;continue}m.adjusted&&l++,r[c]={...p,offset:m.offset,width:m.width},a++}return{openings:a>0?r:null,updated:a,refused:s,adjusted:l}}var zu=Object.defineProperty,B=(n,e,t,i)=>{for(var r=void 0,a=n.length-1,s;a>=0;a--)(s=n[a])&&(r=s(e,t,r)||r);return r&&zu(e,t,r),r};const Au=/^(?:https?:\/\/|\/)[^\s\p{Cc}]*$/iu,Pu=2048,Wo="home-architect:drawer-collapsed",Ru=["home-architect-canvas","home-architect-entity-drawer","home-architect-export-modal","home-architect-save-load-modal","home-architect-room-modal","home-architect-import-modal","home-architect-calibrate-modal","home-architect-rescale-modal","home-architect-orientation-modal","home-architect-radar-modal"].join(", "),Zn="socrate",Jn={min:.01,max:100},Ou=[{value:.1,key:"panel.thickness.partition"},{value:.15,key:"panel.thickness.wall"},{value:.2,key:"panel.thickness.load_bearing"},{value:.3,key:"panel.thickness.exterior"}],ju=[{value:.73,key:"panel.opening_width.narrow"},{value:.83,key:"panel.opening_width.bedroom"},{value:.9,key:"panel.opening_width.standard"},{value:1.2,key:"panel.opening_width.window"},{value:1.4,key:"panel.opening_width.double"},{value:2,key:"panel.opening_width.bay"},{value:2.4,key:"panel.opening_width.large_bay"},{value:3,key:"panel.opening_width.garage_large"},{value:5,key:"panel.opening_width.garage_double"}],Lu=[{value:2.1,key:"panel.ceiling.basement"},{value:2.3,key:"panel.ceiling.attic"},{value:2.5,key:"panel.ceiling.standard"},{value:2.7,key:"panel.ceiling.high"},{value:3,key:"panel.ceiling.haussmann"},{value:3.5,key:"panel.ceiling.cathedral"}];function vr(n,e,t){const i=a=>Math.abs(a-e)<1e-6,r=n.map(a=>({value:a.value,label:o(a.key,{size:t(a.value)})}));return Number.isFinite(e)&&!n.some(a=>i(a.value))&&(r.push({value:e,label:o("panel.measure.current",{size:t(e)})}),r.sort((a,s)=>a.value-s.value)),r.map(a=>u`<option value=${String(a.value)} .selected=${i(a.value)}>${a.label}</option>`)}const Go=/^#[0-9a-f]{6}$/i;function Fu(n){const e=n?.color??(n?Os(n.type)?.defaultColor:void 0);return e&&Go.test(e)?e:"#94a3b8"}function xr(n){return n.wallIds.length+n.openingIds.length+n.roomIds.length+n.bindingIds.length+(n.furnitureIds?.length??0)}function Nu(n){const e=Object.entries(Fe).find(([,t])=>t===n);return e?e[0]:null}function Bu(n){return n.startsWith("<svg")||n.startsWith("<?xml")&&n.includes("<svg")}function Uu(n,e){const t=n.metersPerPixel;if(typeof t=="number"&&Number.isFinite(t)&&t>0)return t;const i=n.totalWidthMeters;return typeof i=="number"&&Number.isFinite(i)&&i>0&&e.widthPx?i/e.widthPx:null}function Hu(n){return n.length===2?o("panel.common.pair",{first:n[0],second:n[1]}):n.join(", ")}function qu(n){return o("panel.common.quoted",{name:n})}function Wu(){try{const n=localStorage.getItem(Wo);return n==="true"?!0:n==="false"?!1:null}catch{return null}}function Gu(n){try{localStorage.setItem(Wo,String(n))}catch{}}const oa=class oa extends ke{constructor(){super(...arguments),this.narrow=!1,this.activeTool="wall",this.currentThickness=.2,this.currentOpeningWidth=.9,this.doorFlipSide=!1,this.doorFlipDirection=!0,this.windowSashCount=1,this.is3DMode=!1,this.isFullscreen=!1,this.isDrawerCollapsed=!1,this.pendingPlacement=null,this.isWizardOpen=!1,this.isImportModalOpen=!1,this.importInitialFile=null,this.importInitialSvg=null,this.isAboutOpen=!1,this.isExportModalOpen=!1,this.isSaveLoadModalOpen=!1,this.isNewPlanModalOpen=!1,this.newPlanName="",this.newPlanCategory=we,this.isResetModalOpen=!1,this.saveLoadModalTab="save",this.isCalibrateModalOpen=!1,this.calibrationData=null,this.isRescaleModalOpen=!1,this.isOrientationModalOpen=!1,this.isRadarModalOpen=!1,this.selectedRadarBindingForCalibrate=null,this.rescaleMeasuredMeters=0,this.selectedRoomForEdit=null,this.selectedOpeningForEdit=null,this.selectedOpeningSlotForEdit="opening",this.selectedElements={wallIds:[],openingIds:[],roomIds:[],bindingIds:[],furnitureIds:[]},this.activeDropdown=null,this.pendingMenuFocus=null,this.selectedTypologyTab="",this.isIconPickerOpen=!0,this.updateInfo=null,this.isUpdateModalOpen=!1,this.updateInstallStatus="idle",this.updateInstallError=null,this.logoClickTimes=[],this.secretKeySequence="",this.easterEggCleanup=null,this.updateCheckStarted=!1,this.updateEntitySig=null,this.drawerPreference=null,this.explicitUpdateRequested=!1,this.appliedDarkMode=void 0,this.onDocumentKeyDown=e=>this.handleKeyDown(e),this.onDocumentPaste=e=>this.handlePaste(e),this.onWindowClick=e=>this.closeDropdownOnOutsideClick(e),this.onFullscreenChange=()=>this.syncFullscreenState(),this.onHostPointerDown=()=>{this.matches(":focus-within")||this.focus({preventScroll:!0})},this.i18n=new $e(this),this.modalFocus=new qs(this),this.persistence=new ou(this,{toast:e=>this.showToast(e),activeProjectChanged:()=>{this.clearSelection(),this.pendingPlacement=null}}),this.toastMessage=null,this.toastTimeout=null,this.selectionHudDrag=new Ts(()=>this.renderRoot.querySelector(".selection-hud"),()=>this.renderRoot.querySelector(".canvas-area")||this,{storageKey:"home_architect_selection_hud_pos",onPositionChanged:()=>this.requestUpdate()})}get project(){return this.persistence.project}get activeLevel(){const e=this.project.category;return e&&Jt(e)?e:null}get readOnly(){return this.persistence.readOnly}get showDimensions(){return this.project.showDimensions??!0}get showThermalHeatmap(){return this.project.showThermalHeatmap??!1}get showGhostLevel(){return this.project.showGhostLevel??!1}setPreferences(e){this.persistence.setPreferences(e)}handleGridConfigChanged(e){const t=e.detail?.grid;if(!t||typeof t!="object")return;const i=this.project.grid,r={...i};typeof t.size=="number"&&Number.isFinite(t.size)&&(r.size=Math.min(2,Math.max(.05,t.size)));for(const s of["snapToGrid","snapToAngles","snapToElements"]){const l=t[s];typeof l=="boolean"&&(r[s]=l)}(r.size!==i.size||r.snapToGrid!==i.snapToGrid||r.snapToAngles!==i.snapToAngles||r.snapToElements!==i.snapToElements)&&this.setPreferences({grid:r})}handleToolSelected(e){this.selectTool(e.detail.tool)}selectTool(e){this.activeTool=e,e==="door"?this.currentOpeningWidth=.9:e==="window"?this.currentOpeningWidth=this.windowSashCount===2?1.4:.9:e==="french_window"?this.currentOpeningWidth=2:e==="garage_door"&&(this.currentOpeningWidth=2.4)}handleDoorConfigChanged(e){if(this.doorFlipSide=e.detail.flipSide,this.doorFlipDirection=e.detail.flipDirection,this.activeTool="door",this.selectedElements.openingIds.length>0&&!this.readOnly){let t=0;const i=Q(this.project.openings,r=>this.selectedElements.openingIds.includes(r.id)&&r.type==="door"&&(r.flipSide!==e.detail.flipSide||r.flipDirection!==e.detail.flipDirection)?(t++,{...r,flipSide:e.detail.flipSide,flipDirection:e.detail.flipDirection}):r);i&&this.commitProject({...this.project,openings:i})&&this.showToast(Y("panel.toast.doors_updated",t))}}handleOpeningConfigChanged(e){const{flipSide:t,flipDirection:i}=e.detail??{};typeof t=="boolean"&&(this.doorFlipSide=t),typeof i=="boolean"&&(this.doorFlipDirection=i)}handleWindowConfigChanged(e){const{type:t,sashCount:i,width:r}=e.detail;this.activeTool=t,this.currentOpeningWidth=r,this.windowSashCount=i,this.selectedElements.openingIds.length>0&&!this.readOnly&&this.applyWindowFormat(t,i,r)}applyWindowFormat(e,t,i){const r=Xn(this.project,this.selectedElements.openingIds,l=>(l.type==="window"||l.type==="french_window")&&(l.type!==e||l.width!==i||l.sashCount!==t)?{...l,type:e,width:i,sashCount:t}:l),a=!!r.openings&&this.commitProject({...this.project,openings:r.openings}),s=[];r.adjusted>0&&s.push(Y("panel.toast.windows_adjusted",r.adjusted)),r.refused>0&&s.push(Y("panel.toast.windows_refused",r.refused)),a?this.showToast(Y("panel.toast.windows_updated",r.updated,{notes:s.length?o("panel.common.parenthesized",{text:s.join(", ")}):""})):r.refused>0&&this.showToast(o("panel.toast.window_format_refused",{notes:s.join(", ")}))}handleWallThicknessChanged(e){if(this.currentThickness=e.detail.thickness,this.activeTool="wall",this.selectedElements.wallIds.length>0&&!this.readOnly){const t=this.wallsWithThickness(e.detail.thickness);t&&this.commitProject({...this.project,walls:t})&&this.showToast(Y("panel.toast.walls_thickness",this.selectedElements.wallIds.length,{size:Be(e.detail.thickness)}))}}wallsWithThickness(e){return Q(this.project.walls,t=>this.selectedElements.wallIds.includes(t.id)&&t.thickness!==e?{...t,thickness:e}:t)}updateSelectedDoorConfig(e,t){this.doorFlipSide=e,this.doorFlipDirection=t;const i=Q(this.project.openings,r=>this.selectedElements.openingIds.includes(r.id)&&r.type==="door"&&(r.flipSide!==e||r.flipDirection!==t)?{...r,flipSide:e,flipDirection:t}:r);i&&this.commitProject({...this.project,openings:i})&&this.showToast(o("panel.toast.door_direction"))}updateSelectedWindowConfig(e,t,i){this.windowSashCount=t,this.currentOpeningWidth=i,this.applyWindowFormat(e,t,i)}updateSelectedOpeningsWidth(e){this.currentOpeningWidth=e;const t=Xn(this.project,this.selectedElements.openingIds,a=>a.width!==e?{...a,width:e}:a),i=!!t.openings&&this.commitProject({...this.project,openings:t.openings}),r=[];t.adjusted>0&&r.push(Y("panel.toast.windows_adjusted",t.adjusted)),t.refused>0&&r.push(Y("panel.toast.windows_refused",t.refused)),i?this.showToast(Y("panel.toast.doors_updated",t.updated,{notes:r.length?o("panel.common.parenthesized",{text:r.join(", ")}):""})):t.refused>0&&this.showToast(o("panel.toast.window_format_refused",{notes:r.join(", ")}))}updateSelectedWallsThickness(e){this.currentThickness=e;const t=this.wallsWithThickness(e);t&&this.commitProject({...this.project,walls:t})&&this.showToast(o("panel.toast.wall_thickness",{size:Be(e)}))}handleProjectChanged(e){const t=e.detail?.project;if(!t||t===this.project||t.id!==this.project.id)return;if(!this.commitProject({...t,furniture:t.furniture||[]})&&this.readOnly){const r=this.shadowRoot?.querySelector("home-architect-canvas");r&&(r.project=this.project)}}commitProject(e,t={}){const i=e.rooms!==this.project.rooms?_u(e):e;return this.persistence.commit(i,t)}notifyReadOnly(){this.persistence.notifyReadOnly()}handleThicknessChange(e){const t=parseFloat(e.target.value);Number.isFinite(t)&&t>0&&(this.currentThickness=t)}handleOpeningWidthChange(e){const t=parseFloat(e.target.value);Number.isFinite(t)&&t>0&&(this.currentOpeningWidth=t)}get canvas(){return this.renderRoot.querySelector("home-architect-canvas")}async fitCanvasAfterUpdate(){await this.updateComplete;const e=this.canvas;e&&(await e.updateComplete,e.fitToScreen())}viewCenter(){const e=this.canvas;if(!e||this.is3DMode)return null;const t=e.getBoundingClientRect();return t.width<=0||t.height<=0?null:e.clientToWorld(t.left+t.width/2,t.top+t.height/2)}handleCreateRoomFromWizard(e){if(this.readOnly){this.isWizardOpen=!1,this.notifyReadOnly();return}const t=ku(e.detail);if(!t){this.showToast(o("panel.toast.wizard_invalid"));return}const i=$u(this.project,t,this.viewCenter()),{walls:r,openings:a,room:s}=Su(this.project,t,i),l=this.commitProject({...this.project,walls:[...this.project.walls,...r],openings:[...this.project.openings,...a],rooms:[...this.project.rooms,s]});if(this.isWizardOpen=!1,!l)return;this.activeTool="select";const c=(t.addDoor?1:0)+(t.addWindow?1:0)-a.length;this.showToast(o(c>0?"panel.toast.room_created_too_small":"panel.toast.room_created",{name:s.name,area:Wd(s.areaM2)})),this.fitCanvasAfterUpdate()}connectedCallback(){super.connectedCallback(),this.hass&&this.applyHassEnvironment(),this.hasAttribute("tabindex")||this.setAttribute("tabindex","-1"),this.addEventListener("pointerdown",this.onHostPointerDown),document.addEventListener("keydown",this.onDocumentKeyDown),document.addEventListener("paste",this.onDocumentPaste),window.addEventListener("click",this.onWindowClick),document.addEventListener("fullscreenchange",this.onFullscreenChange),document.addEventListener("webkitfullscreenchange",this.onFullscreenChange),this.drawerPreference=Wu(),this.isDrawerCollapsed=this.drawerPreference??this.narrow}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("pointerdown",this.onHostPointerDown),document.removeEventListener("keydown",this.onDocumentKeyDown),document.removeEventListener("paste",this.onDocumentPaste),window.removeEventListener("click",this.onWindowClick),document.removeEventListener("fullscreenchange",this.onFullscreenChange),document.removeEventListener("webkitfullscreenchange",this.onFullscreenChange),this.toastTimeout&&clearTimeout(this.toastTimeout),this.toastTimeout=null,this.toastMessage=null,this.easterEggCleanup?.(),this.easterEggCleanup=null,this.secretKeySequence=""}shouldUpdate(e){e.has("hass")&&this.hass&&this.applyHassEnvironment();const t=e.has(Fr);if(this.hasUpdated&&!this.explicitUpdateRequested&&!t&&e.size===1&&e.has("hass")){const i=e.get("hass");if(i&&this.hass&&!this.hassAffectsPanel(i,this.hass)&&(this.propagateHass(),this.handleHassChange(),!this.explicitUpdateRequested&&e.size===1))return!1}return this.explicitUpdateRequested=!1,super.shouldUpdate(e)}requestUpdate(...e){e[0]===void 0&&(this.explicitUpdateRequested=!0),super.requestUpdate(...e)}applyHassEnvironment(){Is(this.hass.locale?.language??this.hass.language);const e=this.hass.themes?.darkMode;(e!==this.appliedDarkMode||!this.hasAttribute("scheme"))&&(this.appliedDarkMode=e,Ge(this,this.hass))}hassAffectsPanel(e,t){if(Mt(e)!==Mt(t)||e.dockedSidebar!==t.dockedSidebar||e.language!==t.language)return!0;const i=this.selectedElements.bindingIds[0],r=i?this.project.bindings.find(a=>a.id===i)?.entityId:void 0;return r!==void 0&&e.states?.[r]!==t.states?.[r]}propagateHass(){for(const e of this.renderRoot.querySelectorAll(Ru))e.hass=this.hass}handleHassChange(){this.persistence.start(),this.maybeRefreshUpdateInfo()}willUpdate(e){super.willUpdate(e),this.hass&&this.readOnly&&(this.activeTool!=="select"&&(this.activeTool="select"),this.pendingPlacement&&(this.pendingPlacement=null)),e.has("narrow")&&this.drawerPreference===null&&(this.isDrawerCollapsed=this.narrow),this.isConnected&&this.persistence.prefetchGhost(this.ghostLevel())}updated(e){if(super.updated(e),e.has("hass")&&this.hass&&this.handleHassChange(),this.pendingMenuFocus&&this.activeDropdown){const t=this.renderRoot.querySelector(`#menu-${this.activeDropdown}`);t&&Ii(t,this.pendingMenuFocus),this.pendingMenuFocus=null}this.selectionHudDrag.applyStoredPosition()}syncFullscreenState(){const e=!!(document.fullscreenElement||document.webkitFullscreenElement);this.isFullscreen=e,this.classList.toggle("is-fullscreen",e)}closeDropdownOnOutsideClick(e){if(!this.activeDropdown)return;e.composedPath().some(i=>i instanceof HTMLElement&&i.classList.contains("dropdown-menu-wrapper"))||this.closeDropdown({restoreFocus:!1})}maybeRefreshUpdateInfo(){if(!Mt(this.hass))return;const e=Bn(this.hass,this.updateInfo?.entityId??null);this.updateCheckStarted&&e===this.updateEntitySig||(this.updateCheckStarted=!0,this.updateEntitySig=e,this.refreshUpdateInfo())}async refreshUpdateInfo(){try{const e=await Ud(this.hass);this.updateInfo=e,this.updateEntitySig=Bn(this.hass,e?.entityId??null),e?.available||(this.isUpdateModalOpen=!1)}catch(e){console.debug("[home-architect] Vérification des mises à jour impossible :",e)}}openHaUpdates(){this.isUpdateModalOpen=!1,this.isAboutOpen=!1,this.persistence.flushDrafts(),Hd(Fd)}reloadPage(){this.persistence.flushDrafts(),window.location.reload()}async triggerEasterEgg(){try{const{launchSocrateRulesEasterEgg:e}=await Es(async()=>{const{launchSocrateRulesEasterEgg:t}=await import("./chunks/easter-egg-DOsyp40w.js");return{launchSocrateRulesEasterEgg:t}},[],import.meta.url);if(!this.isConnected)return;this.easterEggCleanup=e(this.shadowRoot??this)}catch(e){console.debug("[home-architect] Easter egg indisponible :",e)}}handleLogoClick(){const e=Date.now();this.logoClickTimes=this.logoClickTimes.filter(t=>e-t<2500),this.logoClickTimes.push(e),this.logoClickTimes.length>=5&&(this.logoClickTimes=[],this.triggerEasterEgg())}trackSecretWord(e){e.key.length===1&&(this.secretKeySequence=(this.secretKeySequence+e.key.toLowerCase()).slice(-Zn.length),this.secretKeySequence===Zn&&(this.secretKeySequence="",this.triggerEasterEgg()))}openUpdateModal(){this.isUpdateModalOpen=!0}closeUpdateModal(){this.isUpdateModalOpen=!1,this.updateInstallStatus="idle",this.updateInstallError=null}async handleInstallUpdate(){if(this.updateInfo?.latestVersion){this.updateInstallStatus="installing",this.updateInstallError=null;try{this.persistence.flushDrafts(),(await Ds(this.hass,this.updateInfo.latestVersion)).success?(this.updateInstallStatus="success",this.showToast(o("panel.update.success_title"))):(this.updateInstallStatus="error",this.updateInstallError=o("panel.update.error_title"))}catch(e){console.error("[home-architect] Update installation error:",e),this.updateInstallStatus="error",this.updateInstallError=e?.message||String(e)}}}async handleRestartHa(){try{this.showToast(o("panel.update.restarting")),await this.hass.callService("homeassistant","restart"),this.closeUpdateModal()}catch(e){console.error("[home-architect] Failed to restart Home Assistant:",e),this.showToast(e?.message||"Erreur lors du redémarrage")}}openAbout(e){e.stopPropagation(),this.closeDropdown({restoreFocus:!1}),this.isAboutOpen=!0}toggleHaSidebar(){this.dispatchEvent(new CustomEvent("hass-toggle-menu",{bubbles:!0,composed:!0}))}get showMenuButton(){return this.narrow||this.hass?.dockedSidebar==="always_hidden"}toggleDrawer(){this.isDrawerCollapsed=!this.isDrawerCollapsed,this.drawerPreference=this.isDrawerCollapsed,Gu(this.isDrawerCollapsed)}showToast(e){this.toastMessage=e,this.toastTimeout&&clearTimeout(this.toastTimeout),this.toastTimeout=setTimeout(()=>{this.toastMessage=null,this.toastTimeout=null},4500)}openImportModal(e={}){if(this.readOnly){this.notifyReadOnly();return}this.importInitialFile=e.file??null,this.importInitialSvg=e.svg??null,this.isImportModalOpen=!0}closeImportModal(){this.isImportModalOpen=!1,this.importInitialFile=null,this.importInitialSvg=null}handleBackgroundDropped(e){const{file:t,dataUrl:i}=e.detail??{};let r=t instanceof Blob?t:null;if(!r&&ei(i))try{r=Mi(i)}catch{r=null}r?this.openImportModal({file:r}):this.showToast(o("panel.toast.image_unreadable"))}isStudioEvent(e){if(va(e,this))return!0;const t=We(e);return(t===document.body||t===document.documentElement)&&this.isConnected&&this.getClientRects().length>0}handlePaste(e){if(e.defaultPrevented||!e.clipboardData||this.isModalOpen()||wr(e)||!this.isStudioEvent(e))return;const i=Array.from(e.clipboardData.items).find(a=>a.kind==="file"&&a.type.startsWith("image/"))?.getAsFile()??null;if(i){e.preventDefault(),this.openImportModal({file:i});return}const r=e.clipboardData.getData("text/plain")?.trim()??"";if(Bu(r))e.preventDefault(),this.openImportModal({svg:r});else if(ei(r)&&/^data:image\//i.test(r)){e.preventDefault();try{this.openImportModal({file:Mi(r)})}catch{this.showToast(o("panel.toast.pasted_image_unreadable"))}}else/\.(png|jpe?g|gif|svg|webp)(\?.*)?$/i.test(r)&&(e.preventDefault(),this.loadExternalBackground(r))}async loadExternalBackground(e){if(!this.persistence.ready)return;if(this.readOnly){this.notifyReadOnly();return}const t=this.project.id,i=await this.externalBackground(e);!i||this.project.id!==t||this.commitProject({...this.project,background:i,grid:{...this.project.grid,snapToGrid:!1}})&&(this.activeTool="calibrate",this.showToast(o("panel.toast.pasted_url_loaded")))}externalBackground(e){return e.length>Pu||!Au.test(e)?(this.showToast(o("panel.toast.image_url_unsupported")),Promise.resolve(null)):new Promise(t=>{const i=new Image;i.onload=()=>t({imageUrl:e,opacity:.4,visible:!0,offset:{x:0,y:0},scale:1,rotation:0,widthPx:i.naturalWidth,heightPx:i.naturalHeight}),i.onerror=()=>{this.showToast(o("panel.toast.image_load_error")),t(null)},i.src=e})}uploadImportBackground(e,t,i){const r=t.background;if(!r)return Promise.resolve(null);const a=Number.isFinite(t.opacity)?t.opacity:i;return this.persistence.withBusy(o("panel.persist.uploading_background"),()=>this.persistence.uploadImportedBackground(e,r,a))}async handleImportConfirmed(e){this.closeImportModal();const t=e.detail;if(!t)return;if(this.readOnly){this.notifyReadOnly();return}const i=t.isSvgVectorized&&t.svgInterpretation?.success?t.svgInterpretation:null;if(i){await this.importVectorizedPlan(t,i);return}const r=this.project.id,a=await this.uploadImportBackground(r,t,.4);if(!a||this.project.id!==r)return;const s=t.mode==="auto_dimension"?Uu(t,a):null,l=s!==null?{...a,scale:s*this.project.pixelsPerMeter}:a;this.commitProject({...this.project,background:l,grid:{...this.project.grid,snapToGrid:!1}})&&(s!==null?(this.activeTool="wall",this.showToast(o("panel.toast.import_scaled"))):(this.activeTool="calibrate",this.showToast(o("panel.toast.import_calibrate"))),this.fitCanvasAfterUpdate())}async importVectorizedPlan(e,t){const i=Iu(t,Yt(this.project)),r=!!e.background&&e.keepSvgBackground!==!1;if(i.walls.length+i.rooms.length===0&&!r){this.showToast(o("panel.toast.import_empty"));return}let a="replace";if(!$i(this.project)){const f=await this.askVectorizedImportMode(i,e.targetLevel);if(f===null)return;a=f}if(a==="new"){const f=e.targetLevel||this.project.category||we;if(!await this.persistence.createPlan(o("panel.import.new_plan_name"),f,{confirmed:!0}))return}const s=this.project.id,l=a==="add"&&!!this.project.background,c=r&&!l?await this.uploadImportBackground(s,e,.25):null;if(this.project.id!==s)return;const d=this.project;let p={x:0,y:0};if(a==="add"){const f=Lr(d),S=Lr({walls:i.walls,rooms:i.rooms,bindings:[],furniture:[]});f&&S&&(p=Eu(f,S))}const h=Du(i,p),m=Number.isFinite(e.metersPerPixel)&&e.metersPerPixel>0?e.metersPerPixel:t.metersPerUnit,g=c&&Number.isFinite(m)&&m>0?{...c,scale:m*d.pixelsPerMeter,offset:p}:c??d.background,v=a==="add"?{walls:[...d.walls,...h.walls],openings:[...d.openings,...h.openings],rooms:[...d.rooms,...h.rooms]}:h;if(!this.commitProject({...d,...v,background:g}))return;this.activeTool="select";const w=Kn(h),k=[o(a==="add"?"panel.toast.svg_converted_added":"panel.toast.svg_converted",{walls:Y("panel.count.walls",w.walls),doors:Y("panel.count.doors",w.doors),windows:Y("panel.count.windows",w.windows),rooms:Y("panel.count.rooms",w.rooms)})];r&&l?k.push(o("panel.toast.svg_layer_kept_existing")):r&&!c&&k.push(o("panel.toast.svg_layer_not_imported")),this.showToast(k.join(" ")),this.fitCanvasAfterUpdate()}async askVectorizedImportMode(e,t){const i=Kn(e),r=be(t||this.project.category),a=await this.persistence.ask({icon:"📐",title:o("panel.import.ask.title"),subtitle:qu(this.project.name),message:o("panel.import.ask.message",{walls:Y("panel.count.walls",i.walls),openings:Y("panel.count.openings",i.doors+i.windows),rooms:Y("panel.count.rooms",i.rooms),current_walls:Y("panel.count.walls",this.project.walls.length),current_rooms:Y("panel.count.rooms",this.project.rooms.length)}),details:[o("panel.import.ask.detail_replace"),o("panel.import.ask.detail_add"),o("panel.import.ask.detail_new",{level:r}),o("panel.import.ask.detail_undo")],actions:[{id:"new",label:o("panel.import.ask.new"),icon:"📄",kind:"secondary"},{id:"add",label:o("panel.import.ask.add"),icon:"➕",kind:"secondary"},{id:"replace",label:o("panel.import.ask.replace"),icon:"♻️",kind:"danger"}],tone:"warning"});return a==="replace"||a==="add"||a==="new"?a:null}async handleImportProjectBackup(e){this.closeImportModal();const t=e.detail?.project;t&&await this.persistence.importProject(t)}handleRequestCalibration(e){const{worldDistance:t,defaultMeters:i}=e.detail??{};Number.isFinite(t)&&t>0&&(this.calibrationData={worldDistance:t,defaultMeters:Number.isFinite(i)&&i>0?i:t},this.isCalibrateModalOpen=!0)}closeCalibrateModal(){this.isCalibrateModalOpen=!1,this.calibrationData=null}handleCalibrateConfirmed(e){const t=e.detail;if(this.closeCalibrateModal(),!t)return;const i=Number.isFinite(t.scaleFactor)&&t.scaleFactor>0?t.scaleFactor:this.project.pixelsPerMeter/t.pixelsPerMeter;if(!Er(i)){this.showToast(o("panel.toast.calibration_refused",this.scaleLimits()));return}if(Math.abs(i-1)>=1e-4)if(t.mode==="project"){if(!this.applyScale(i,!0,o("panel.scale.calibrated")))return}else{const r=this.project.background;if(!r){this.showToast(o("panel.toast.no_background_to_calibrate"));return}if(!this.commitProject({...this.project,background:Tu(r,i)}))return;this.showToast(o("panel.toast.background_calibrated",{factor:Un(i)}))}this.activeTool="wall"}handleRequestRescale(e){const t=e.detail?.measuredMeters;Number.isFinite(t)&&t>0&&(this.rescaleMeasuredMeters=t,this.isRescaleModalOpen=!0)}handleRescaleConfirmed(e){const{scaleFactor:t,adjustBackground:i,scaleElements:r}=e.detail??{};if(this.isRescaleModalOpen=!1,!Er(t)){this.showToast(o("panel.toast.rescale_refused",this.scaleLimits()));return}Math.abs(t-1)<1e-4||this.applyScale(t,i===!0,o("panel.scale.rescaled"),r!==!1)&&(this.activeTool="select")}openOrientationModal(){this.closeDropdown({restoreFocus:!1}),this.isOrientationModalOpen=!0}handleOrientationApplied(e){const{northAngle:t,showCompass:i}=e.detail??{};this.isOrientationModalOpen=!1,this.setPreferences({northAngle:t,showCompass:i})}openRadarModal(e){this.selectedRadarBindingForCalibrate=e,this.isRadarModalOpen=!0}closeRadarModal(){this.isRadarModalOpen=!1,this.selectedRadarBindingForCalibrate=null}handleRadarCalibrated(e){const t=e.detail?.radarConfig,i=this.selectedRadarBindingForCalibrate;if(this.closeRadarModal(),!t||!i)return;const r=Q(this.project.bindings,a=>a.id!==i.id?a:{...a,radarConfig:t});r&&this.commitProject({...this.project,bindings:r})&&this.showToast("Calibrage radar enregistré.")}scaleLimits(){return{min:R(Jn.min),max:R(Jn.max)}}applyScale(e,t,i,r=!0){const{project:a,openingConflicts:s}=Mu(this.project,e,{adjustBackground:t,scaleElements:r});if(!this.commitProject(a))return!1;const l=o("panel.toast.scaled",{label:i,factor:Un(e),walls:Y("panel.count.walls",a.walls.length),rooms:Y("panel.count.rooms",a.rooms.length)});return this.showToast(s>0?`${l} ${Y("panel.toast.scale_conflicts",s)}`:l),this.fitCanvasAfterUpdate(),!0}handleOpacityChange(e){const t=parseFloat(e.target.value),i=this.project.background;i&&Number.isFinite(t)&&t!==i.opacity&&this.commitProject({...this.project,background:{...i,opacity:t}},{coalesceKey:"background-opacity"})}async handleDefaultCeilingChange(e){const t=Yt(this.project);if(!Number.isFinite(e)||e<=0||Math.abs(e-t)<1e-6||!this.commitProject({...this.project,defaultCeilingHeight:e}))return;this.showToast(o("panel.toast.default_ceiling",{height:et(e)}));const i=yu(this.project,t);if(i.rooms+i.walls===0)return;const r=Hu([...i.rooms>0?[Y("panel.count.rooms",i.rooms)]:[],...i.walls>0?[Y("panel.count.walls",i.walls)]:[]]);if(await this.persistence.ask({icon:"📐",title:o("panel.ceiling.ask.title"),message:o("panel.ceiling.ask.message",{items:r,previous:et(t),next:et(e)}),details:[o("panel.ceiling.ask.detail")],actions:[{id:"apply",label:o("panel.common.apply"),icon:"✅",kind:"primary"}],cancelLabel:o("panel.ceiling.ask.keep")})!=="apply")return;const s=wu(this.project,t);s!==this.project&&this.commitProject(s)&&this.showToast(o("panel.toast.ceiling_inherited",{items:r}))}handleSaveRoom(e){const t=e.detail;if(this.selectedRoomForEdit=null,!t)return;const i=Q(this.project.rooms,r=>{if(t.applyToAllRooms&&t.texture){if(r.id===t.roomId){const l={...r,name:t.name,color:t.color,texture:t.texture};return t.inheritHeight?delete l.height:l.height=t.height,t.area_id?l.area_id=t.area_id:delete l.area_id,l}return{...r,texture:t.texture}}if(r.id!==t.roomId)return r;const a={...r,name:t.name,color:t.color};return t.inheritHeight?delete a.height:a.height=t.height,t.area_id?a.area_id=t.area_id:delete a.area_id,t.texture&&t.texture!=="none"?a.texture=t.texture:delete a.texture,a.name===r.name&&a.color===r.color&&a.height===r.height&&a.area_id===r.area_id&&(a.texture??"none")===(r.texture??"none")?r:a});i&&this.commitProject({...this.project,rooms:i})&&this.showToast(o("panel.toast.room_updated",{name:t.name,height:et(t.height)}))}handleDeleteRoom(e){const t=e.detail?.roomId;this.selectedRoomForEdit=null;const i=this.project.rooms.filter(r=>r.id!==t);i.length===this.project.rooms.length||!this.commitProject({...this.project,rooms:i})||(this.selectedElements.roomIds.includes(t)&&(this.selectedElements={...this.selectedElements,roomIds:this.selectedElements.roomIds.filter(r=>r!==t)}),this.showToast(o("panel.toast.room_deleted")))}openSelectedRoomModal(e){const t=this.project.rooms.find(i=>i.id===e);t&&(this.selectedRoomForEdit=t)}openOpeningModal(e,t="opening"){this.selectedOpeningSlotForEdit=t,this.selectedOpeningForEdit=e}handleBindOpeningEntity(e){const{openingId:t,role:i="opening",entityId:r}=e.detail;let a;const s=this.project.openings.map(c=>{if(c.id!==t)return c;const d={...c};return i==="cover"?(r?d.coverEntityId=r:delete d.coverEntityId,a=r&&(this.hass?.states?.[r]?.attributes?.friendly_name||r)):(r?d.entityId=r:delete d.entityId,a=r&&(this.hass?.states?.[r]?.attributes?.friendly_name||r)),this.selectedOpeningForEdit?.id===t&&(this.selectedOpeningForEdit=d),d});this.commitProject({...this.project,openings:s});const l=i==="cover"?r?`Volet « ${a} » lié à l'ouvrant`:"Volet délié de l'ouvrant":r?`Capteur « ${a} » lié à l'ouvrant`:"Capteur délié de l'ouvrant";this.showToast(l)}handleUndo(){this.persistence.undo()&&(this.clearSelection(),this.showToast(o("panel.toast.undone")))}handleRedo(){this.persistence.redo()&&(this.clearSelection(),this.showToast(o("panel.toast.redone")))}ghostLevel(){if(!this.showGhostLevel)return null;const e=this.project.ghostLevelId;return e&&Jt(e)&&e!==this.activeLevel?e:zs(this.activeLevel)}rotateSelectedFurniture(){const e=this.selectedElements.furnitureIds??[];if(e.length===0)return;const t=Q(this.project.furniture??[],i=>e.includes(i.id)?{...i,rotation:((i.rotation||0)%360+450)%360}:i);t&&this.commitProject({...this.project,furniture:t})&&this.showToast(o("panel.toast.furniture_rotated"))}updateSelectedFurnitureColor(e){const t=this.selectedElements.furnitureIds??[];if(t.length===0||e!==null&&!Go.test(e))return;const i=Q(this.project.furniture??[],r=>{if(!t.includes(r.id)||(r.color??null)===e)return r;const a={...r};return e?a.color=e:delete a.color,a});i&&this.commitProject({...this.project,furniture:i},{coalesceKey:"furniture-color"})}updateSelectedRoomTexture(e){const t=this.selectedElements.roomIds??[];if(t.length===0)return;const i=Q(this.project.rooms,r=>{if(!t.includes(r.id)||(r.texture??"none")===e)return r;const a={...r};return e&&e!=="none"?a.texture=e:delete a.texture,a});i&&this.commitProject({...this.project,rooms:i})}updateSelectedWallsTexture(e){const t=this.selectedElements.wallIds??[];if(t.length===0)return;const i=Q(this.project.walls,r=>{if(!t.includes(r.id)||(r.texture??"paint")===e)return r;const a={...r};return e&&e!=="paint"?a.texture=e:delete a.texture,a});i&&this.commitProject({...this.project,walls:i})}updateSelectedWallsHeight(e){const t=this.selectedElements.wallIds??[];if(t.length===0)return;const i=Q(this.project.walls,r=>{if(!t.includes(r.id)||r.height===e)return r;const a={...r};return e!==void 0&&e>0?a.height=e:delete a.height,a});i&&this.commitProject({...this.project,walls:i})&&this.showToast(e?`Hauteur de mur définie à ${et(e)}`:"Hauteur de mur réinitialisée (plafond)")}applyWallTextureToAll(e){const t=Q(this.project.walls,i=>{if((i.texture??"paint")===e)return i;const r={...i};return e&&e!=="paint"?r.texture=e:delete r.texture,r});t&&this.commitProject({...this.project,walls:t})&&this.showToast("Parement appliqué à tous les murs du plan")}updateSelectedFurnitureMaterial(e){const t=this.selectedElements.furnitureIds??[];if(t.length===0)return;const i=Q(this.project.furniture??[],r=>{if(!t.includes(r.id)||(r.material??"default")===e)return r;const a={...r};return e&&e!=="default"?a.material=e:delete a.material,a});i&&this.commitProject({...this.project,furniture:i})}liveSelection(){const{walls:e,openings:t,rooms:i,bindings:r,furniture:a=[]}=this.project,s=this.selectedElements,l=c=>{const d=new Set(c.map(p=>p.id));return p=>d.has(p)};return{wallIds:s.wallIds.filter(l(e)),openingIds:s.openingIds.filter(l(t)),roomIds:s.roomIds.filter(l(i)),bindingIds:s.bindingIds.filter(l(r)),furnitureIds:(s.furnitureIds??[]).filter(l(a))}}handleDeleteSelected(){const e=this.liveSelection(),t=xr(e);if(t===0){this.clearSelection();return}const{wallIds:i,openingIds:r,roomIds:a,bindingIds:s}=e,l=e.furnitureIds??[];this.commitProject({...this.project,walls:this.project.walls.filter(d=>!i.includes(d.id)),openings:this.project.openings.filter(d=>!r.includes(d.id)&&!i.includes(d.wallId)),rooms:this.project.rooms.filter(d=>!a.includes(d.id)),bindings:this.project.bindings.filter(d=>!s.includes(d.id)),furniture:(this.project.furniture||[]).filter(d=>!l.includes(d.id))})&&(this.clearSelection(),this.showToast(Y("panel.toast.elements_deleted",t)))}clearSelection(){this.selectedElements={wallIds:[],openingIds:[],roomIds:[],bindingIds:[],furnitureIds:[]}}toggleDropdown(e,t,i="first"){if(t?.stopPropagation(),this.activeDropdown===e){this.closeDropdown({restoreFocus:!1});return}this.activeDropdown=e,this.pendingMenuFocus=e==="level"&&i==="first"?"checked":i,e==="level"&&this.persistence.refreshSummaries()}closeDropdown(e){const t=this.activeDropdown;t&&(e.restoreFocus&&this.renderRoot.querySelector(`#menu-${t}-trigger`)?.focus(),this.activeDropdown=null,this.pendingMenuFocus=null)}menuAction(e){return()=>{this.closeDropdown({restoreFocus:!0}),e()}}handleTriggerKeydown(e,t){if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();const i=e.key==="ArrowUp"?"last":"first";if(this.activeDropdown!==t){this.toggleDropdown(t,void 0,i);return}const r=this.renderRoot.querySelector(`#menu-${t}`);r&&Ii(r,i)}handleMenuKeydown(e){const t=e.currentTarget;lo(e,t,i=>this.closeDropdown(i))}getActiveTypology(){if(this.selectedTypologyTab)return this.selectedTypologyTab;if(this.selectedElements.bindingIds.length>0){const e=this.project.bindings.find(t=>t.id===this.selectedElements.bindingIds[0]);if(e){const t=e.entityId.split(".")[0];if(Ht[t])return t}}return"light"}updateSelectedBindingIcon(e,t){if(!this.selectedElements.bindingIds||this.selectedElements.bindingIds.length===0)return;const i=this.selectedElements.bindingIds[0],r=this.project.bindings.find(c=>c.id===i);let a=r?.icon||"⚡",s=t??r?.mdiIcon;if(t!==void 0)a=e,s=t;else{const c=e.trim();/^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(c)?s=c.toLowerCase():a=c}const l=Q(this.project.bindings,c=>c.id===i&&(c.icon!==a||c.mdiIcon!==s)?{...c,icon:a,mdiIcon:s}:c);l&&this.commitProject({...this.project,bindings:l})&&this.showToast(o("panel.toast.icon_applied",{icon:s||a}))}updateSelectedBindingElevation(e){if(!this.selectedElements.bindingIds||this.selectedElements.bindingIds.length===0)return;const t=this.selectedElements.bindingIds[0],i=Q(this.project.bindings,r=>{if(r.id!==t||r.elevation===e)return r;const a={...r};return e!==void 0&&e>=0?a.elevation=e:delete a.elevation,a});i&&this.commitProject({...this.project,bindings:i})&&this.showToast(e?`Altitude définie à ${et(e)}`:"Altitude réinitialisée (défaut 1.20 m)")}getSelectedSummary(e){const t=[];if(e.wallIds.length>0&&t.push(Y("panel.count.walls",e.wallIds.length)),e.openingIds.length>0&&t.push(Y("panel.count.sashes",e.openingIds.length)),e.roomIds.length>0&&t.push(Y("panel.count.rooms",e.roomIds.length)),e.bindingIds.length===1){const r=this.project.bindings.find(a=>a.id===e.bindingIds[0]);t.push(r?xa(r,this.hass?.states):Y("panel.count.entities",1))}else e.bindingIds.length>1&&t.push(Y("panel.count.entities",e.bindingIds.length));const i=e.furnitureIds??[];if(i.length===1){const r=(this.project.furniture??[]).find(a=>a.id===i[0]);t.push(r?ya(r):Y("panel.count.furniture",1))}else i.length>1&&t.push(Y("panel.count.furniture",i.length));return t.join(", ")}handleKeyDown(e){if(typeof e.key!="string"||e.defaultPrevented||!va(e,this)&&!wa(e,{host:this,allowWhenModalOpen:!0}))return;const t=e.key.toLowerCase();if(_a(e)&&!e.shiftKey&&t==="s"){e.preventDefault(),this.isModalOpen()||this.quickSave();return}if(this.persistence.handleBlockingKey(e))return;if(e.key==="Escape"){this.handleEscape(e);return}if(!wa(e,{host:this,modalOpen:this.isModalOpen()}))return;if(_a(e)){t==="z"&&!e.shiftKey?(e.preventDefault(),this.handleUndo()):(t==="y"||t==="z"&&e.shiftKey)&&(e.preventDefault(),this.handleRedo());return}if(e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.code==="KeyN"){e.preventDefault(),this.openNewPlanModal();return}if(As(e))return;if(this.trackSecretWord(e),e.key==="Delete"||e.key==="Backspace"){xr(this.liveSelection())>0&&(e.preventDefault(),this.handleDeleteSelected());return}if(e.shiftKey)return;const i=Nu(t);if(i&&(e.preventDefault(),!e.repeat)){if(i!=="select"&&this.readOnly){this.notifyReadOnly();return}this.selectTool(i)}}handleEscape(e){if(this.closeTopModal()){e.preventDefault();return}if(this.activeDropdown){e.preventDefault(),this.closeDropdown({restoreFocus:!0});return}if(!wr(e)){if(this.pendingPlacement){e.preventDefault(),this.pendingPlacement=null;return}this.isFullscreen&&this.toggleFullscreen(),this.activeTool!=="select"&&(this.activeTool="select",this.canvas?.resetToolState()),this.clearSelection()}}closeTopModal(){if(this.isUpdateModalOpen)this.updateInstallStatus!=="installing"&&this.closeUpdateModal();else if(this.isAboutOpen)this.isAboutOpen=!1;else if(this.isNewPlanModalOpen)this.isNewPlanModalOpen=!1;else if(this.isResetModalOpen)this.isResetModalOpen=!1;else if(this.isWizardOpen)this.isWizardOpen=!1;else if(this.isExportModalOpen)this.isExportModalOpen=!1;else if(this.isSaveLoadModalOpen)this.isSaveLoadModalOpen=!1;else if(this.selectedRoomForEdit)this.selectedRoomForEdit=null;else if(this.isCalibrateModalOpen)this.closeCalibrateModal();else if(this.isRadarModalOpen)this.closeRadarModal();else if(this.isRescaleModalOpen)this.isRescaleModalOpen=!1;else if(this.isOrientationModalOpen)this.isOrientationModalOpen=!1;else if(this.isImportModalOpen)this.closeImportModal();else return!1;return!0}handleDrawerItemPicked(e){const t=e.detail?.payload;if(t){if(this.readOnly){this.notifyReadOnly();return}this.pendingPlacement=t,this.is3DMode=!1,this.narrow&&(this.isDrawerCollapsed=!0),this.showToast(o("panel.toast.tap_to_place",{name:this.placementLabel(t)}))}}placementLabel(e){return e.kind==="furniture"?e.customTemplate?.name||ya({type:e.furnitureType,name:""}):xa({entityId:e.entityId},this.hass?.states)}handlePlacementDone(){this.pendingPlacement=null}async toggleFullscreen(){const e=!!(document.fullscreenElement||document.webkitFullscreenElement||document.mozFullScreenElement||document.msFullscreenElement);if(!this.isFullscreen&&!e){try{const t=this||document.documentElement;t.requestFullscreen?await t.requestFullscreen():t.webkitRequestFullscreen?await t.webkitRequestFullscreen():t.mozRequestFullScreen?await t.mozRequestFullScreen():t.msRequestFullscreen&&await t.msRequestFullscreen()}catch(t){console.warn("Mode plein écran natif indisponible, utilisation du mode étendu:",t)}this.isFullscreen=!0,this.classList.add("is-fullscreen"),this.showToast(o("panel.toast.fullscreen_on"))}else{try{const t=document;(t.fullscreenElement||t.webkitFullscreenElement||t.mozFullScreenElement||t.msFullscreenElement)&&(t.exitFullscreen?await t.exitFullscreen():t.webkitExitFullscreen?await t.webkitExitFullscreen():t.mozCancelFullScreen?await t.mozCancelFullScreen():t.msExitFullscreen&&await t.msExitFullscreen())}catch(t){console.warn("Erreur lors de la sortie du mode plein écran:",t)}this.isFullscreen=!1,this.classList.remove("is-fullscreen"),this.showToast(o("panel.toast.fullscreen_off"))}}openNewPlanModal(){if(this.readOnly){this.notifyReadOnly();return}const e=this.activeLevel??we;this.newPlanName=o("panel.new_plan.default_name",{level:be(e)}),this.newPlanCategory=e,this.isNewPlanModalOpen=!0}async handleConfirmNewPlan(){const e=this.newPlanName.trim()||o("panel.new_plan.fallback_name"),t=this.newPlanCategory||we;await this.persistence.createPlan(e,t)&&(this.isNewPlanModalOpen=!1)}openResetModal(){if(this.readOnly){this.notifyReadOnly();return}this.isResetModalOpen=!0}handleConfirmResetPlan(){this.isResetModalOpen=!1,!($i(this.project)||!this.commitProject({...this.project,walls:[],openings:[],rooms:[],bindings:[],furniture:[],background:void 0}))&&(this.clearSelection(),this.showToast(o("panel.toast.plan_reset")),this.fitCanvasAfterUpdate())}openWizard(){if(this.readOnly){this.notifyReadOnly();return}this.isWizardOpen=!0}openSaveModal(){if(this.readOnly){this.notifyReadOnly();return}this.saveLoadModalTab="save",this.isSaveLoadModalOpen=!0}openDuplicateModal(){if(this.readOnly){this.notifyReadOnly();return}this.saveLoadModalTab="duplicate",this.isSaveLoadModalOpen=!0}openLoadModal(){this.saveLoadModalTab="load",this.isSaveLoadModalOpen=!0}get placedEntityIds(){return new Set(this.project.bindings.map(e=>e.entityId))}async handleLoadProject(e){this.isSaveLoadModalOpen=!1;const t=e.detail?.projectId;typeof t!="string"||t===""||await this.persistence.openPlan(t,{reload:!0})}async handleSaveConfirmed(e){this.isSaveLoadModalOpen=!1,await this.persistence.saveFromDialog(e.detail)}async quickSave(){if(this.readOnly){this.notifyReadOnly();return}if(this.persistence.ready){if(this.project.revision===void 0){this.openSaveModal();return}await this.persistence.save(this.project.id)}}async saveAllDirty(){await this.persistence.saveAllDirty()}handleExportFrameChanged(e){this.persistence.setExportFrame(e.detail?.frame)}handleProjectPublished(e){this.persistence.setPublish(e.detail?.publish)}handleProjectUnpublished(e){const t=e.detail?.projectId;typeof t=="string"&&this.persistence.clearPublish(t)}handleExportSaveRequested(){if(this.project.revision===void 0){this.isExportModalOpen=!1,this.openSaveModal();return}this.persistence.save(this.project.id)}isModalOpen(){return this.isWizardOpen||this.isImportModalOpen||this.isExportModalOpen||this.isSaveLoadModalOpen||this.isNewPlanModalOpen||this.isResetModalOpen||this.isCalibrateModalOpen||this.isRadarModalOpen||this.isRescaleModalOpen||this.isOrientationModalOpen||this.isUpdateModalOpen||this.isAboutOpen||this.selectedRoomForEdit!==null||this.persistence.isBlocking()}updateBanners(){if(!this.updateInfo?.reloadRequired)return[];const e=this.updateInfo.installedVersion;return[{key:"reload-required",kind:"info",dismissible:!1,message:()=>o("panel.notice.reload_required",{version:e,bundles:Fo()||Xt}),actions:[{label:()=>o("panel.common.reload"),run:()=>this.reloadPage()}]}]}renderDirtyDot(){const e=o("panel.common.unsaved_changes");return u`<span class="dirty-dot" title=${e}><span aria-hidden="true">●</span><span class="visually-hidden">${e}</span></span>`}levelMenuName(e){const t=be(e.id);return e.fullLabel&&e.fullLabel!==t?o("panel.level.name_with_full",{label:t,full:e.fullLabel}):t}renderLevelMenu(){const e=this.project.id,t=(r,a)=>u`
      <button
        role="menuitemradio"
        aria-checked=${r.id===e?"true":"false"}
        class="dropdown-item ${a.sub?"sub":""} ${r.id===e?"active":""}"
        @click=${this.menuAction(()=>{this.persistence.openPlan(r.id)})}
      >
        ${a.icon?u`<span aria-hidden="true">${a.icon}</span>`:_}
        ${a.levelName?u`<span>${a.levelName}</span>`:_}
        <span class="level-plan-name" title=${r.name}>${r.name}</span>
        ${r.dirty?this.renderDirtyDot():_}
        ${r.stored?_:u`<span class="dropdown-item-meta">${o("panel.level.not_saved")}</span>`}
        ${r.id===e?u`<span class="dropdown-item-check" aria-hidden="true">✓</span>`:_}
      </button>
    `,i=this.persistence.ws.customPlans();return u`
      <div id="menu-level" class="dropdown-menu-popup level-menu" role="menu" aria-labelledby="menu-level-trigger"
        @keydown=${this.handleMenuKeydown}>
        ${$r.map(r=>{const a=this.levelMenuName(r),s=this.persistence.ws.plansForCategory(r.id);return s.length===0?u`
              <button
                role="menuitem"
                class="dropdown-item"
                ?disabled=${this.readOnly}
                title=${o("panel.level.empty_title")}
                @click=${this.menuAction(()=>{this.persistence.switchToLevel(r.id)})}
              >
                <span aria-hidden="true">${r.icon}</span>
                <span>${a}</span>
                <span class="dropdown-item-meta">${o("panel.level.empty")}</span>
              </button>
            `:s.length===1?t(s[0],{sub:!1,icon:r.icon,levelName:a}):u`
            <div role="group" aria-labelledby="level-group-${r.id}">
              <div class="dropdown-group-label" id="level-group-${r.id}">
                <span aria-hidden="true">${r.icon}</span><span>${a}</span>
              </div>
              ${s.map(l=>t(l,{sub:!0}))}
            </div>
          `})}
        ${i.length>0?u`
          <div class="dropdown-divider" role="separator"></div>
          <div role="group" aria-labelledby="level-group-custom">
            <div class="dropdown-group-label" id="level-group-custom">
              <span aria-hidden="true">${Ti.icon}</span><span>${o("panel.level.other_plans")}</span>
            </div>
            ${i.map(r=>t(r,{sub:!0}))}
          </div>
        `:_}
      </div>
    `}renderMenuTrigger(e,t,i,r,a){const s=this.activeDropdown===e;return u`
      <button
        id="menu-${e}-trigger"
        class="btn-dropdown-trigger ${s?"active":""}"
        aria-haspopup="menu"
        aria-expanded=${s?"true":"false"}
        aria-controls=${s?`menu-${e}`:_}
        aria-label=${a??i}
        title=${a??i}
        @click=${l=>this.toggleDropdown(e,l)}
        @keydown=${l=>this.handleTriggerKeydown(l,e)}
      >
        <span aria-hidden="true">${t}</span>
        ${r??u`<span class="btn-label">${i}</span>`}
        <span class="chevron" aria-hidden="true">▾</span>
      </button>
    `}renderMenuItem(e){const t=e.checked!==void 0;return u`
      <button
        role=${t?"menuitemcheckbox":"menuitem"}
        aria-checked=${t?e.checked?"true":"false":_}
        class="dropdown-item ${e.checked?"active":""} ${e.danger?"danger":""}"
        ?disabled=${e.disabled===!0}
        @click=${this.menuAction(e.run)}
      >
        <span aria-hidden="true">${e.icon}</span>
        <span>${e.label}</span>
        ${e.checked?u`<span class="dropdown-item-check" aria-hidden="true">✓</span>`:_}
      </button>
    `}renderFileMenu(e,t,i){return u`
      <div id="menu-file" class="dropdown-menu-popup" role="menu" aria-labelledby="menu-file-trigger" @keydown=${this.handleMenuKeydown}>
        ${this.renderMenuItem({icon:"📄",label:o("panel.menu.file.new"),disabled:this.readOnly,run:()=>this.openNewPlanModal()})}
        ${this.renderMenuItem({icon:"📂",label:o("panel.menu.file.open"),run:()=>this.openLoadModal()})}
        ${this.renderMenuItem({icon:"💾",label:o("panel.menu.file.save"),disabled:this.readOnly||!e,run:()=>this.openSaveModal()})}
        ${this.renderMenuItem({icon:"📑",label:"Dupliquer vers un autre étage...",disabled:this.readOnly||!e,run:()=>this.openDuplicateModal()})}
        ${t>1||t===1&&!i?this.renderMenuItem({icon:"🗂️",label:o("panel.menu.file.save_all",{count:R(t)}),disabled:this.readOnly||!e,run:()=>{this.saveAllDirty()}}):_}
        <div class="dropdown-divider" role="separator"></div>
        ${this.renderMenuItem({icon:"📥",label:o("panel.menu.file.import"),disabled:this.readOnly,run:()=>this.openImportModal()})}
        ${this.renderMenuItem({icon:"📤",label:o("panel.menu.file.export"),run:()=>{this.isExportModalOpen=!0}})}
        <div class="dropdown-divider" role="separator"></div>
        ${this.renderMenuItem({icon:"🗑️",label:o("panel.menu.reset"),danger:!0,disabled:this.readOnly,run:()=>this.openResetModal()})}
      </div>
    `}renderPlanMenu(){return u`
      <div id="menu-plan" class="dropdown-menu-popup wide" role="menu" aria-labelledby="menu-plan-trigger" @keydown=${this.handleMenuKeydown}>
        ${this.renderMenuItem({icon:"📐",label:o("panel.menu.plan.rescale"),checked:this.activeTool==="rescale",disabled:this.readOnly,run:()=>{this.activeTool="rescale"}})}
        ${this.renderMenuItem({icon:this.is3DMode?"🧊":"📐",label:o(this.is3DMode?"panel.menu.plan.view_3d_active":"panel.menu.plan.view_2d_3d"),checked:this.is3DMode,run:()=>{this.is3DMode=!this.is3DMode}})}
        ${this.renderMenuItem({icon:"🪄",label:o("panel.menu.plan.wizard"),disabled:this.readOnly,run:()=>this.openWizard()})}
        <div class="dropdown-divider" role="separator"></div>
        <!-- Préférences d'affichage enregistrées avec le plan (reprises par la carte, constat F104) -->
        ${this.renderMenuItem({icon:"📏",label:o("panel.menu.plan.dimensions"),checked:this.showDimensions,run:()=>this.setPreferences({showDimensions:!this.showDimensions})})}
        ${this.renderMenuItem({icon:"🌡️",label:o("panel.menu.plan.heatmap"),checked:this.showThermalHeatmap,run:()=>this.setPreferences({showThermalHeatmap:!this.showThermalHeatmap})})}
        ${this.renderMenuItem({icon:"👁️",label:o("panel.menu.plan.ghost"),checked:this.showGhostLevel,run:()=>this.setPreferences({showGhostLevel:!this.showGhostLevel})})}
        ${this.renderMenuItem({icon:"🧭",label:o("panel.menu.plan.orientation"),run:()=>this.openOrientationModal()})}
        <div class="dropdown-divider" role="separator"></div>
        ${this.renderMenuItem({icon:"⛶",label:o("panel.menu.plan.fit"),run:()=>this.canvas?.fitToScreen()})}
        <!-- Quart de tour de la vue 2D (acquis 1.0.28 / 1.0.29 : rotation gérée par le canevas) -->
        ${this.renderMenuItem({icon:"↺",label:o("panel.menu.plan.rotate"),run:()=>this.canvas?.rotateQuarterTurn()})}
        ${this.renderMenuItem({icon:this.isFullscreen?"🗗":"⛶",label:o(this.isFullscreen?"panel.fullscreen.exit":"panel.fullscreen.enter"),checked:this.isFullscreen,run:()=>{this.toggleFullscreen()}})}
        <div class="dropdown-divider" role="separator"></div>
        ${this.renderMenuItem({icon:"🗑️",label:o("panel.menu.reset"),danger:!0,disabled:this.readOnly,run:()=>this.openResetModal()})}
      </div>
    `}renderSelectionHud(e){if(xr(e)===0)return _;const t=e.bindingIds.length>0?this.project.bindings.find(f=>f.id===e.bindingIds[0]):null,i=e.roomIds.length===1?this.project.rooms.find(f=>f.id===e.roomIds[0]):null,r=(e.furnitureIds??[]).length>0?(this.project.furniture??[]).find(f=>f.id===e.furnitureIds?.[0]):void 0,a=e.wallIds.length>0?this.project.walls.find(f=>f.id===e.wallIds[0]):void 0,s=e.openingIds.some(f=>this.project.openings.find(S=>S.id===f)?.type==="door"),l=e.openingIds.some(f=>this.project.openings.find(S=>S.id===f)?.type==="garage_door"),c=(f,S)=>{const b=this.project.openings.filter(z=>e.openingIds.includes(z.id)&&f.includes(z.type));return b.length>0&&b.every(S)},d=(f,S)=>c(["door"],b=>!!b.flipSide===f&&!!b.flipDirection===S),p=f=>c(["window","french_window"],f),h=f=>S=>Math.abs(S.width-f)<.005,m=e.openingIds.some(f=>{const S=this.project.openings.find(b=>b.id===f);return S&&(S.type==="window"||S.type==="french_window")}),g=e.openingIds.length===1?this.project.openings.find(f=>f.id===e.openingIds[0]):void 0,v=(f,S,b,z)=>u`
      <button class="hud-opt-btn ${f?"active":""}" aria-pressed=${f?"true":"false"} title=${b} @click=${z}>${S}</button>
    `,w=this.getActiveTypology(),k=o("panel.hud.clear_selection");return u`
      <div
        class="selection-hud"
        role="region"
        aria-label=${o("panel.hud.region")}
        style=${this.selectionHudDrag.styleString}
        @pointerdown=${this.selectionHudDrag.handlePointerDown}
        @pointermove=${this.selectionHudDrag.handlePointerMove}
        @pointerup=${this.selectionHudDrag.handlePointerUp}
        @pointercancel=${this.selectionHudDrag.handlePointerUp}
      >
        <div class="selection-hud-main">
          ${Ps(this.selectionHudDrag,"Déplacer la barre de sélection")}
          <span class="selection-info">
            <span aria-hidden="true">🎯</span>
            <span>${this.getSelectedSummary(e)}</span>
          </span>

          ${i?u`
            <div class="hud-options-group" role="group" aria-labelledby="hud-room-label">
              <span class="hud-label" id="hud-room-label">${o("panel.hud.room")}</span>
              <button
                class="hud-opt-btn"
                ?disabled=${this.readOnly}
                @click=${()=>this.openSelectedRoomModal(i.id)}
                title=${o("panel.hud.edit_room_title")}
              >
                <span aria-hidden="true">✏️</span> ${o("panel.hud.edit_room")}
              </button>
              <label class="hud-color" title="Revêtement / Texture du sol (2D &amp; 3D)">
                <span class="hud-label">Sol</span>
                <select
                  class="hud-texture-select"
                  ?disabled=${this.readOnly}
                  .value=${i.texture??"none"}
                  @change=${f=>this.updateSelectedRoomTexture(f.target.value)}
                >
                  ${oo.map(f=>u`
                    <option value=${f.id} ?selected=${(i.texture??"none")===f.id}>${f.icon} ${yi(f)}</option>
                  `)}
                </select>
              </label>
            </div>
          `:_}

          ${e.wallIds.length>0?u`
            <div class="hud-options-group" role="group" aria-labelledby="hud-thickness-label">
              <span class="hud-label" id="hud-thickness-label">${o("panel.hud.thickness")}</span>
              ${v(this.currentThickness===.1,o("panel.hud.thin",{size:Be(.1)}),o("panel.thickness.partition",{size:Be(.1)}),()=>this.updateSelectedWallsThickness(.1))}
              ${v(this.currentThickness===.2,o("panel.hud.medium",{size:Be(.2)}),o("panel.hud.medium_title",{size:Be(.2)}),()=>this.updateSelectedWallsThickness(.2))}
              ${v(this.currentThickness===.3,o("panel.hud.thick",{size:Be(.3)}),o("panel.thickness.load_bearing",{size:Be(.3)}),()=>this.updateSelectedWallsThickness(.3))}
              <label class="hud-color" title="Hauteur du mur (2.50 m plafond, 1.20 m mi-hauteur / escalier, 1.00 m muret)">
                <span class="hud-label">Hauteur</span>
                <select
                  class="hud-texture-select"
                  ?disabled=${this.readOnly}
                  .value=${a?.height!==void 0?String(a.height):"default"}
                  @change=${f=>{const S=f.target.value;this.updateSelectedWallsHeight(S==="default"?void 0:parseFloat(S))}}
                >
                  <option value="default" ?selected=${a?.height===void 0}>Plafond (${et(Yt(this.project))})</option>
                  <option value="1.20" ?selected=${a?.height===1.2}>1.20 m (Mi-hauteur / Escalier)</option>
                  <option value="1.00" ?selected=${a?.height===1}>1.00 m (Muret)</option>
                  <option value="0.50" ?selected=${a?.height===.5}>0.50 m (Garde-corps bas)</option>
                  <option value="1.80" ?selected=${a?.height===1.8}>1.80 m (Séparation)</option>
                </select>
              </label>
              <label class="hud-color" title="Revêtement / Texture des murs sélectionnés (2D &amp; 3D)">
                <span class="hud-label">Parement</span>
                <select
                  class="hud-texture-select"
                  ?disabled=${this.readOnly}
                  .value=${a?.texture??"paint"}
                  @change=${f=>this.updateSelectedWallsTexture(f.target.value)}
                >
                  ${Ls.map(f=>u`
                    <option value=${f.id} ?selected=${(a?.texture??"paint")===f.id}>${f.icon} ${yi(f)}</option>
                  `)}
                </select>
              </label>
              <button
                type="button"
                class="hud-opt-btn"
                style="padding: 2px 6px; font-size: 11px;"
                title="Appliquer ce parement à tous les murs du plan"
                @click=${()=>this.applyWallTextureToAll(a?.texture??"paint")}
              >
                <span>Tout l'étage</span>
              </button>
            </div>
          `:_}

          ${s?u`
            <div class="hud-options-group" role="group" aria-labelledby="hud-door-label">
              <span class="hud-label" id="hud-door-label">${o("panel.hud.door")}</span>
              ${v(d(!1,!0),o("panel.hud.door_right_in"),o("panel.hud.door_right_in_title"),()=>this.updateSelectedDoorConfig(!1,!0))}
              ${v(d(!1,!1),o("panel.hud.door_left_in"),o("panel.hud.door_left_in_title"),()=>this.updateSelectedDoorConfig(!1,!1))}
              ${v(d(!0,!1),o("panel.hud.door_left_out"),o("panel.hud.door_left_out_title"),()=>this.updateSelectedDoorConfig(!0,!1))}
              ${v(d(!0,!0),o("panel.hud.door_right_out"),o("panel.hud.door_right_out_title"),()=>this.updateSelectedDoorConfig(!0,!0))}
            </div>
            <div class="hud-options-group" role="group" aria-label=${o("panel.hud.opening_width")}>
              <span class="hud-label">${o("panel.hud.opening_width")}</span>
              ${[.73,.83,.9,1.2].map(f=>v(c(["door"],h(f)),ht(f),o("panel.hud.opening_width_title"),()=>this.updateSelectedOpeningsWidth(f)))}
            </div>
          `:_}

          ${l?u`
            <div class="hud-options-group" role="group" aria-labelledby="hud-garage-label">
              <span class="hud-label" id="hud-garage-label">${o("panel.hud.garage_door")}</span>
              ${v(!1,o("panel.hud.garage_flip"),o("panel.hud.garage_flip_title"),()=>{const f=Q(this.project.openings,S=>this.selectedElements.openingIds.includes(S.id)&&S.type==="garage_door"?{...S,flipSide:!S.flipSide}:S);f&&this.commitProject({...this.project,openings:f})})}
            </div>
            <div class="hud-options-group" role="group" aria-label=${o("panel.hud.opening_width")}>
              <span class="hud-label">${o("panel.hud.opening_width")}</span>
              ${[2.4,2.5,3,4,5].map(f=>v(c(["garage_door"],h(f)),ht(f),o("panel.hud.opening_width_title"),()=>this.updateSelectedOpeningsWidth(f)))}
            </div>
          `:_}

          ${m?u`
            <div class="hud-options-group" role="group" aria-labelledby="hud-window-label">
              <span class="hud-label" id="hud-window-label">${o("panel.hud.window")}</span>
              ${v(p(f=>f.type==="window"&&ka(f)===1),o("panel.hud.window_single"),o("panel.hud.window_single_title",{size:ht(.9)}),()=>this.updateSelectedWindowConfig("window",1,.9))}
              ${v(p(f=>f.type==="window"&&ka(f)===2),o("panel.hud.window_double"),o("panel.hud.window_double_title",{size:ht(1.4)}),()=>this.updateSelectedWindowConfig("window",2,1.4))}
              ${v(p(f=>f.type==="french_window"),o("panel.hud.window_bay"),o("panel.hud.window_bay_title",{size:ht(2)}),()=>this.updateSelectedWindowConfig("french_window",2,2))}
            </div>
            <div class="hud-options-group" role="group" aria-label=${o("panel.hud.opening_width")}>
              <span class="hud-label">${o("panel.hud.opening_width")}</span>
              ${[.8,1,1.2,1.4,1.8,2,2.4].map(f=>v(p(h(f)),ht(f),o("panel.hud.opening_width_title"),()=>this.updateSelectedOpeningsWidth(f)))}
            </div>
          `:_}

          ${g?u`
            <div class="hud-options-group" role="group" aria-labelledby="hud-contact-label">
              <span class="hud-label" id="hud-contact-label">${o("panel.hud.sensor_contact")}</span>
              ${g.entityId?u`
                <button
                  type="button"
                  class="hud-opt-btn active"
                  style="max-width: 130px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px;"
                  title="${g.entityId}"
                  @click=${()=>this.openOpeningModal(g,"opening")}
                >
                  <span>🚪 ${this.hass?.states?.[g.entityId]?.attributes?.friendly_name||g.entityId}</span>
                </button>
                <button
                  type="button"
                  class="hud-opt-btn"
                  style="padding: 2px 6px;"
                  title=${o("panel.hud.unbind_sensor")}
                  @click=${()=>this.handleBindOpeningEntity(new CustomEvent("bind-entity",{detail:{openingId:g.id,role:"opening",entityId:void 0}}))}
                >
                  <span aria-hidden="true">✕</span>
                </button>
              `:u`
                <button
                  type="button"
                  class="hud-opt-btn"
                  style="padding: 2px 8px; font-size: 11px;"
                  title=${o("panel.hud.bind_opening_sensor_title")}
                  @click=${()=>this.openOpeningModal(g,"opening")}
                >
                  <span>${o("panel.hud.bind_opening_sensor")}</span>
                </button>
              `}
            </div>

            <div class="hud-options-group" role="group" aria-labelledby="hud-cover-label">
              <span class="hud-label" id="hud-cover-label">${o("panel.hud.sensor_cover")}</span>
              ${g.coverEntityId?u`
                <button
                  type="button"
                  class="hud-opt-btn active"
                  style="max-width: 130px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px;"
                  title="${g.coverEntityId}"
                  @click=${()=>this.openOpeningModal(g,"cover")}
                >
                  <span>🪟 ${this.hass?.states?.[g.coverEntityId]?.attributes?.friendly_name||g.coverEntityId}</span>
                </button>
                <button
                  type="button"
                  class="hud-opt-btn"
                  style="padding: 2px 6px;"
                  title=${o("panel.hud.unbind_cover")}
                  @click=${()=>this.handleBindOpeningEntity(new CustomEvent("bind-entity",{detail:{openingId:g.id,role:"cover",entityId:void 0}}))}
                >
                  <span aria-hidden="true">✕</span>
                </button>
              `:u`
                <button
                  type="button"
                  class="hud-opt-btn"
                  style="padding: 2px 8px; font-size: 11px;"
                  title=${o("panel.hud.bind_cover_sensor_title")}
                  @click=${()=>this.openOpeningModal(g,"cover")}
                >
                  <span>${o("panel.hud.bind_cover_sensor")}</span>
                </button>
              `}
            </div>
          `:_}

          ${r?u`
            <div class="hud-options-group" role="group" aria-labelledby="hud-furniture-label">
              <span class="hud-label" id="hud-furniture-label">${o("panel.hud.furniture")}</span>
              <button class="hud-opt-btn" ?disabled=${this.readOnly} @click=${this.rotateSelectedFurniture} title=${o("panel.hud.rotate_title")}>
                <span aria-hidden="true">🔄</span> ${o("panel.hud.rotate")}
              </button>
              <label class="hud-color" title=${o("panel.hud.color_title")}>
                <span class="hud-label">${o("panel.hud.color")}</span>
                <input
                  type="color"
                  .value=${Fu(r)}
                  ?disabled=${this.readOnly}
                  @input=${f=>this.updateSelectedFurnitureColor(f.target.value)}
                />
              </label>
              ${r.color?u`
                <button class="hud-opt-btn" ?disabled=${this.readOnly} @click=${()=>this.updateSelectedFurnitureColor(null)}
                  title=${o("panel.hud.color_reset")} aria-label=${o("panel.hud.color_reset")}>
                  <span aria-hidden="true">↺</span>
                </button>
              `:_}
              <label class="hud-color" title="Matériau / Texture du mobilier (2D &amp; 3D)">
                <span class="hud-label">Matériau</span>
                <select
                  class="hud-texture-select"
                  ?disabled=${this.readOnly}
                  .value=${r.material??"default"}
                  @change=${f=>this.updateSelectedFurnitureMaterial(f.target.value)}
                >
                  ${Fs.map(f=>u`
                    <option value=${f.id} ?selected=${(r.material??"default")===f.id}>${f.icon} ${yi(f)}</option>
                  `)}
                </select>
              </label>
            </div>
          `:_}

          ${t?u`
            <div class="hud-options-group">
              <button
                class="hud-opt-btn ${this.isIconPickerOpen?"active":""}"
                aria-expanded=${this.isIconPickerOpen?"true":"false"}
                aria-controls="hud-icon-picker"
                @click=${()=>{this.isIconPickerOpen=!this.isIconPickerOpen}}
                title=${o("panel.hud.icon_picker_title")}
              >
                <span class="fullscreen-icon" aria-hidden="true">${t.icon||"🎨"}</span>
                <span>${o("panel.hud.icon_picker")}</span>
                <span aria-hidden="true">${this.isIconPickerOpen?"▴":"▾"}</span>
              </button>

              <label class="hud-color" title="Altitude / Hauteur au-dessus du sol en 3D">
                <span class="hud-label">Altitude</span>
                <select
                  class="hud-texture-select"
                  ?disabled=${this.readOnly}
                  .value=${t.elevation!==void 0?String(t.elevation):"default"}
                  @change=${f=>{const S=f.target.value,b=S==="default"?void 0:parseFloat(S);this.updateSelectedBindingElevation(b)}}
                >
                  <option value="default" ?selected=${t.elevation===void 0}>Auto (1.20 m)</option>
                  <option value="0.30" ?selected=${t.elevation===.3}>0.30 m (Prise basse / multiprise)</option>
                  <option value="0.90" ?selected=${t.elevation===.9}>0.90 m (Plan de travail)</option>
                  <option value="1.10" ?selected=${t.elevation===1.1}>1.10 m (Interrupteur)</option>
                  <option value="1.60" ?selected=${t.elevation===1.6}>1.60 m (Applique / Yeux)</option>
                  <option value="2.40" ?selected=${t.elevation===2.4}>2.40 m (Plafond / Suspension)</option>
                </select>
              </label>

              ${Rs(t,this.hass?.states)?u`
                <button
                  class="hud-opt-btn"
                  @click=${()=>this.openRadarModal(t)}
                  title=${o("panel.hud.calibrate_radar_title")}
                >
                  <span aria-hidden="true">🎯</span>
                  <span>${o("panel.hud.calibrate_radar")}</span>
                </button>
              `:_}
            </div>
          `:_}

          <button class="btn-delete-selection" ?disabled=${this.readOnly} @click=${this.handleDeleteSelected} title=${o("panel.hud.delete_title")}>
            <span aria-hidden="true">🗑️</span>
            <span>${o("panel.common.delete")}</span>
          </button>
          <button class="btn-clear-selection" @click=${this.clearSelection} title=${k} aria-label=${k}>
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <!-- Palette « Choisir l'icône » de l'entité sélectionnée -->
        ${t&&this.isIconPickerOpen?u`
          <div class="hud-icon-picker-panel" id="hud-icon-picker">
            <div class="icon-category-tabs" role="group" aria-label=${o("panel.hud.icon_categories")}>
              ${Object.entries(Ht).map(([f,S])=>u`
                <button
                  class="icon-category-tab ${w===f?"active":""}"
                  aria-pressed=${w===f?"true":"false"}
                  title=${Gn(f)}
                  @click=${()=>{this.selectedTypologyTab=f}}
                >
                  <span aria-hidden="true">${S.tabIcon}</span> ${du(f)}
                </button>
              `)}
            </div>

            <div class="icon-grid" role="group" aria-label=${Gn(w)}>
              ${(Ht[w]??Ht.light).icons.map(f=>{const S=uu(w,f);return u`
                  <button
                    class="icon-item-btn ${t.icon===f.icon?"active":""}"
                    aria-pressed=${t.icon===f.icon?"true":"false"}
                    @click=${()=>this.updateSelectedBindingIcon(f.icon,f.mdi)}
                    title="${S} (${f.mdi})"
                  >
                    <span class="icon-item-emoji" aria-hidden="true">${f.icon}</span>
                    <span>${S}</span>
                  </button>
                `})}
            </div>

            <div class="icon-picker-footer">
              <span>${o("panel.hud.icon_active")} <strong>${t.icon||o("panel.hud.icon_default")}</strong>
                (${t.mdiIcon||o("panel.hud.icon_automatic")})</span>
              <label class="icon-free-input">
                <span>${o("panel.hud.icon_free")}</span>
                <input
                  type="text"
                  placeholder="mdi:water-pump, 💡..."
                  maxlength="64"
                  .value=${t.mdiIcon||t.icon||""}
                  @keydown=${f=>{if(f.key==="Enter"){const S=f.target.value.trim();S&&this.updateSelectedBindingIcon(S)}}}
                  @change=${f=>{const S=f.target.value.trim();S&&this.updateSelectedBindingIcon(S)}}
                />
              </label>
            </div>
          </div>
        `:_}
      </div>
    `}renderNewPlanDialog(){const e=()=>{this.isNewPlanModalOpen=!1},t=o("panel.common.close");return u`
      <div class="modal-backdrop" @click=${i=>{i.target===i.currentTarget&&e()}}>
        <div class="modal-dialog" data-modal tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="new-plan-title" aria-describedby="new-plan-subtitle">
          <div class="modal-dialog-header">
            <div class="modal-dialog-title-group">
              <span class="modal-dialog-icon" aria-hidden="true">📄</span>
              <div>
                <h3 class="modal-dialog-title" id="new-plan-title">${o("panel.new_plan.title")}</h3>
                <p class="modal-dialog-subtitle" id="new-plan-subtitle">${o("panel.new_plan.subtitle")}</p>
              </div>
            </div>
            <button class="btn-dialog-close" title=${t} aria-label=${t} @click=${e}><span aria-hidden="true">✕</span></button>
          </div>
          <div class="modal-dialog-body">
            <div class="dialog-form-group">
              <label class="dialog-label" for="new-plan-name">${o("panel.new_plan.name")}</label>
              <input
                id="new-plan-name"
                type="text"
                class="dialog-input"
                data-initial-focus
                .value=${this.newPlanName}
                @input=${i=>{this.newPlanName=i.target.value}}
                @keydown=${i=>{i.key==="Enter"&&!i.isComposing&&this.handleConfirmNewPlan()}}
                placeholder=${o("panel.new_plan.name_placeholder")}
              />
            </div>

            <fieldset class="dialog-form-group">
              <legend class="dialog-label">${o("panel.new_plan.category")}</legend>
              <div class="category-grid">
                ${[...$r,Ti].map(i=>u`
                  <button
                    type="button"
                    class="category-btn ${this.newPlanCategory===i.id?"active":""}"
                    aria-pressed=${this.newPlanCategory===i.id?"true":"false"}
                    @click=${()=>{this.newPlanCategory=i.id}}
                  >
                    <span aria-hidden="true">${i.icon}</span>
                    <span>${be(i.id)}</span>
                  </button>
                `)}
              </div>
            </fieldset>
          </div>
          <div class="modal-dialog-footer">
            <button class="btn-dialog-cancel" @click=${e}>${o("panel.common.cancel")}</button>
            <button class="btn-dialog-confirm primary" @click=${()=>{this.handleConfirmNewPlan()}}>
              <span aria-hidden="true">✨</span>
              <span>${o("panel.new_plan.create")}</span>
            </button>
          </div>
        </div>
      </div>
    `}renderResetDialog(){const e=()=>{this.isResetModalOpen=!1},t=o("panel.common.close"),i=this.project,r=(a,s,l)=>u`
      <div><dt><span aria-hidden="true">${a}</span> ${o(s)}</dt><dd>${typeof l=="number"?R(l):l}</dd></div>
    `;return u`
      <div class="modal-backdrop" @click=${a=>{a.target===a.currentTarget&&e()}}>
        <div class="modal-dialog danger" data-modal tabindex="-1" role="alertdialog" aria-modal="true" aria-labelledby="reset-title" aria-describedby="reset-message">
          <div class="modal-dialog-header danger">
            <div class="modal-dialog-title-group">
              <span class="modal-dialog-icon" aria-hidden="true">🗑️</span>
              <div>
                <h3 class="modal-dialog-title danger" id="reset-title">${o("panel.reset.title")}</h3>
                <p class="modal-dialog-subtitle">${o("panel.reset.subtitle")}</p>
              </div>
            </div>
            <button class="btn-dialog-close" title=${t} aria-label=${t} @click=${e}><span aria-hidden="true">✕</span></button>
          </div>
          <div class="modal-dialog-body">
            <p class="dialog-text" id="reset-message">
              ${o("panel.reset.confirm_before")}<strong>${o("panel.reset.confirm_strong")}</strong>${o("panel.reset.confirm_after")}
              (<strong>${i.name||be(i.category)}</strong>)${o("panel.reset.confirm_end")}
            </p>

            <dl class="reset-summary-box">
              ${r("🧱","panel.reset.walls",i.walls.length)}
              ${r("🚪","panel.reset.openings",i.openings.length)}
              ${r("🏷️","panel.reset.rooms",i.rooms.length)}
              ${r("⚡","panel.reset.entities",i.bindings.length)}
              ${r("🛋️","panel.reset.furniture",i.furniture?.length||0)}
              ${r("🖼️","panel.reset.background",o(i.background?"panel.common.yes":"panel.common.no"))}
            </dl>

            <p class="dialog-hint">${o("panel.reset.undo_hint")}</p>
          </div>
          <div class="modal-dialog-footer">
            <button class="btn-dialog-cancel" data-initial-focus @click=${e}>${o("panel.common.cancel")}</button>
            <button class="btn-dialog-confirm danger" @click=${()=>this.handleConfirmResetPlan()}>
              <span aria-hidden="true">🗑️</span>
              <span>${o("panel.reset.confirm")}</span>
            </button>
          </div>
        </div>
      </div>
    `}render(){const e=!!this.project.background,t=this.persistence.ws,i=this.persistence.ready,r=t.isDirty(this.project.id),a=t.dirtyIds(),s=a.length,l=this.persistence.isSaving(this.project.id),c=this.isModalOpen(),d=this.liveSelection(),p=be(this.project.category),h=o("panel.history.undo"),m=o("panel.history.redo"),g=o(this.isFullscreen?"panel.fullscreen.exit":"panel.fullscreen.enter"),v=o("panel.save.label"),w=o(r?"panel.save.title_dirty":"panel.save.title"),k=o("panel.drawer.toggle_title"),f=o("panel.controls.background_opacity");return u`
      <div class="studio">
        <header class="top-bar">
          ${this.showMenuButton?u`
            <button class="ha-menu-btn" title=${o("panel.header.ha_menu")} aria-label=${o("panel.header.ha_menu_aria")} @click=${this.toggleHaSidebar}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z" /></svg>
            </button>
          `:_}
          <!-- Logo (5 clics : easter egg, aussi accessible au clavier en tapant le mot secret) -->
          <div class="brand" title=${o("panel.header.brand_title")} @click=${this.handleLogoClick}>
            <span class="brand-icon" aria-hidden="true">
              <!-- Logo de l'application : couleurs de la marque, identiques dans les deux palettes -->
              <svg viewBox="0 0 512 512" width="28" height="28">
                <rect width="512" height="512" rx="108" fill="#0f172a" stroke="#38bdf8" stroke-width="14" />
                <g stroke="rgba(56, 189, 248, 0.15)" stroke-width="6">
                  <line x1="0" y1="170" x2="512" y2="170" />
                  <line x1="0" y1="340" x2="512" y2="340" />
                  <line x1="170" y1="0" x2="170" y2="512" />
                  <line x1="340" y1="0" x2="340" y2="512" />
                </g>
                <polygon points="120,310 256,230 392,310 256,390" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" stroke-width="8" stroke-dasharray="8,8" />
                <polygon points="120,310 120,250 256,170 256,230" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" stroke-width="10" stroke-linejoin="round" />
                <polygon points="256,230 256,170 392,250 392,310" fill="rgba(30, 41, 59, 0.9)" stroke="#0284c7" stroke-width="10" stroke-linejoin="round" />
                <polygon points="120,310 120,250 200,298 200,358" fill="rgba(30, 41, 59, 0.9)" stroke="#38bdf8" stroke-width="8" />
                <polygon points="200,358 200,298 256,330 256,390" fill="rgba(15, 23, 42, 0.9)" stroke="#38bdf8" stroke-width="8" />
                <line x1="195" y1="255" x2="235" y2="280" stroke="#f59e0b" stroke-width="5" stroke-dasharray="6,6" />
                <circle cx="195" cy="255" r="14" fill="#f59e0b" stroke="#ffffff" stroke-width="5" />
                <line x1="235" y1="280" x2="295" y2="245" stroke="#38bdf8" stroke-width="5" stroke-dasharray="6,6" />
                <circle cx="235" cy="280" r="18" fill="#06b6d4" stroke="#ffffff" stroke-width="6" />
                <circle cx="295" cy="245" r="14" fill="#38bdf8" stroke="#ffffff" stroke-width="5" />
              </svg>
            </span>
            <span class="brand-name">Home Architect</span>
            <span class="brand-tag">Studio</span>
            <button class="brand-version" title=${o("panel.header.about_title")}
              aria-label=${o("panel.header.about_aria",{version:Xt})} @click=${this.openAbout}>v${Xt}</button>
          </div>

          ${this.updateInfo?.available&&!this.readOnly?u`
            <button class="btn-update-auto" @click=${()=>this.openUpdateModal()}
              title=${o("panel.header.update_title",{version:this.updateInfo.latestVersion??""})}
              aria-label=${o("panel.header.update_title",{version:this.updateInfo.latestVersion??""})}>
              <span aria-hidden="true">🚀</span>
              <span class="btn-label">${o("panel.header.update_available")}</span>
              <span class="update-version-tag">v${this.updateInfo.latestVersion}</span>
            </button>
          `:_}

          <!-- Menus déroulants principaux : Fichier, Plan, Niveau (constat F110 : « Pièce » renommé « Niveau ») -->
          <nav class="menu-group" aria-label=${o("panel.header.menus")}>
            <div class="dropdown-menu-wrapper">
              ${this.renderMenuTrigger("file","📁",o("panel.menu.file.label"))}
              ${this.activeDropdown==="file"?this.renderFileMenu(i,s,r):_}
            </div>

            <div class="dropdown-menu-wrapper">
              ${this.renderMenuTrigger("plan","📐",o("panel.menu.plan.label"))}
              ${this.activeDropdown==="plan"?this.renderPlanMenu():_}
            </div>

            <!-- Sélecteur de niveau : plans rangés par niveau (catégorie), puis plans « Autre » -->
            <div class="dropdown-menu-wrapper">
              ${this.renderMenuTrigger("level","🏢",o("panel.level.label"),u`
                <span><span class="btn-label">${o("panel.level.prefix")} </span><strong>${p}</strong></span>
                <span class="level-plan-name" title=${this.project.name}>${this.project.name}</span>
                ${r?this.renderDirtyDot():_}
              `,o(r?"panel.level.trigger_aria_dirty":"panel.level.trigger_aria",{level:p,name:this.project.name}))}
              ${this.activeDropdown==="level"?this.renderLevelMenu():_}
            </div>
          </nav>

          <div class="top-controls">
            <!-- Historique Annuler / Rétablir -->
            <div class="control-group compact" role="group" aria-label=${o("panel.history.group")}>
              <button
                class="btn-history"
                @click=${this.handleUndo}
                ?disabled=${this.readOnly||!t.canUndo()}
                title=${o("panel.history.undo_title")}
                aria-label=${h}
              >
                <span aria-hidden="true">↩️</span><span class="btn-label"> ${h}</span>
              </button>
              <button
                class="btn-history"
                @click=${this.handleRedo}
                ?disabled=${this.readOnly||!t.canRedo()}
                title=${o("panel.history.redo_title")}
                aria-label=${m}
              >
                <span aria-hidden="true">↪️</span><span class="btn-label"> ${m}</span>
              </button>
            </div>

            <!-- Épaisseur mur contextuelle : reflète la valeur réellement utilisée (constat F134) -->
            ${this.activeTool==="wall"?u`
              <div class="control-group">
                <label for="ctl-thickness">${o("panel.controls.thickness")}</label>
                <select id="ctl-thickness" aria-label=${o("panel.controls.thickness_aria")} @change=${this.handleThicknessChange}>
                  ${vr(Ou,this.currentThickness,Be)}
                </select>
              </div>
            `:_}

            <!-- Largeur ouvrant contextuelle -->
            ${this.activeTool==="door"||this.activeTool==="garage_door"||this.activeTool==="window"||this.activeTool==="french_window"?u`
              <div class="control-group">
                <label for="ctl-opening-width">${o("panel.controls.width")}</label>
                <select id="ctl-opening-width" aria-label=${o("panel.controls.width_aria")} @change=${this.handleOpeningWidthChange}>
                  ${vr(ju,this.currentOpeningWidth,ht)}
                </select>
              </div>
            `:_}

            <!-- Hauteur sous plafond globale en mode 3D -->
            ${this.is3DMode?u`
              <div class="control-group" title=${o("panel.controls.ceiling_title")}>
                <label for="ctl-ceiling">${o("panel.controls.ceiling")}</label>
                <select id="ctl-ceiling" aria-label=${o("panel.controls.ceiling_title")} ?disabled=${this.readOnly}
                  @change=${S=>{this.handleDefaultCeilingChange(parseFloat(S.target.value))}}>
                  ${vr(Lu,Yt(this.project),S=>et(S))}
                </select>
              </div>
            `:_}

            <!-- Opacité du fond -->
            ${e?u`
              <div class="control-group">
                <label for="ctl-opacity">${o("panel.controls.background")}</label>
                <input
                  id="ctl-opacity"
                  type="range"
                  min="0.05"
                  max="1.0"
                  step="0.05"
                  .value=${String(this.project.background?.opacity??.4)}
                  ?disabled=${this.readOnly}
                  @input=${this.handleOpacityChange}
                  title=${f}
                  aria-label=${f}
                  aria-valuetext=${R(this.project.background?.opacity??.4,{style:"percent"})}
                />
              </div>
            `:_}

            <!-- Volet Entités HA -->
            <button
              class="btn-drawer ${this.isDrawerCollapsed?"":"active"}"
              aria-pressed=${this.isDrawerCollapsed?"false":"true"}
              aria-label=${Y("panel.drawer.toggle_aria",this.project.bindings.length)}
              @click=${this.toggleDrawer}
              title=${k}
            >
              <span aria-hidden="true">⚡</span><span class="btn-label"> ${o("panel.drawer.label")}</span> (${R(this.project.bindings.length)})
            </button>

            <div class="scale-indicator" title=${o("panel.controls.scale_title")}>
              ${o("panel.controls.scale",{value:R(this.project.pixelsPerMeter,{maximumFractionDigits:2})})}
            </div>

            <!-- Bouton Plein Écran -->
            <button
              class="btn-fullscreen ${this.isFullscreen?"active":""}"
              aria-pressed=${this.isFullscreen?"true":"false"}
              @click=${()=>{this.toggleFullscreen()}}
              title=${o(this.isFullscreen?"panel.fullscreen.exit_title":"panel.fullscreen.enter_title")}
            >
              <span class="fullscreen-icon" aria-hidden="true">${this.isFullscreen?"🗗":"⛶"}</span>
              <span class="btn-label">${g}</span>
            </button>

            <!-- Sauvegarde (indicateur des modifications non sauvegardées) -->
            <button
              class="btn-primary ${r?"is-dirty":""}"
              ?disabled=${this.readOnly||!i||l}
              aria-label=${l?o("panel.save.saving"):v}
              aria-describedby=${r?"save-dirty-hint":_}
              @click=${this.openSaveModal}
              title=${w}
            >
              ${l?u`<span aria-hidden="true">⏳</span><span class="btn-label"> ${o("panel.save.saving")}</span>`:u`<span aria-hidden="true">💾</span><span class="btn-label"> ${v}</span>${r?u` <span class="dirty-dot" aria-hidden="true">●</span>`:_}`}
            </button>
            ${r?u`<span id="save-dirty-hint" class="visually-hidden">${o("panel.common.unsaved_changes")}</span>`:_}
          </div>
        </header>

        ${this.persistence.renderBanners(this.updateBanners())}

        <div class="workspace">
          <div class="canvas-area">
            <home-architect-toolbar
              .activeTool=${this.activeTool}
              .currentThickness=${this.currentThickness}
              .doorFlipSide=${this.doorFlipSide}
              .doorFlipDirection=${this.doorFlipDirection}
              .windowSashCount=${this.windowSashCount}
              .canUndo=${!this.readOnly&&t.canUndo()}
              .canRedo=${!this.readOnly&&t.canRedo()}
              .grid=${this.project.grid}
              .narrow=${this.narrow}
              .readOnly=${this.readOnly}
              @undo=${this.handleUndo}
              @redo=${this.handleRedo}
              @tool-selected=${this.handleToolSelected}
              @door-config-changed=${this.handleDoorConfigChanged}
              @window-config-changed=${this.handleWindowConfigChanged}
              @wall-thickness-changed=${this.handleWallThicknessChanged}
              @grid-config-changed=${this.handleGridConfigChanged}
              @open-wizard=${()=>this.openWizard()}
              @open-import-modal=${()=>this.openImportModal()}
            ></home-architect-toolbar>

            <home-architect-canvas
              .hass=${this.hass}
              .project=${this.project}
              .backgroundSrc=${this.persistence.background.src}
              .readOnly=${this.readOnly}
              .modalOpen=${c}
              .pendingPlacement=${this.pendingPlacement}
              .activeTool=${this.activeTool}
              .currentWallThickness=${this.currentThickness}
              .currentOpeningWidth=${this.currentOpeningWidth}
              .openingFlipSide=${this.doorFlipSide}
              .openingFlipDirection=${this.doorFlipDirection}
              .windowSashCount=${this.windowSashCount}
              .is3DMode=${this.is3DMode}
              .selectedElements=${this.selectedElements}
              .showDimensions=${this.showDimensions}
              .showThermalHeatmap=${this.showThermalHeatmap}
              .ghostProject=${this.persistence.ghostProject(this.ghostLevel())}
              ?has-toast=${!!this.toastMessage}
              @selection-changed=${S=>{if(this.selectedElements=S.detail.selectedElements,this.selectedElements.bindingIds.length>0){const b=this.project.bindings.find(z=>z.id===this.selectedElements.bindingIds[0]);if(b){const z=b.entityId.split(".")[0];Ht[z]&&(this.selectedTypologyTab=z)}this.isIconPickerOpen=!0}}}
              @toggle-3d=${S=>{this.is3DMode=S.detail.is3DMode}}
              @opening-config-changed=${this.handleOpeningConfigChanged}
              @room-selected=${S=>{this.selectedRoomForEdit=S.detail.room}}
              @project-changed=${this.handleProjectChanged}
              @request-calibration=${this.handleRequestCalibration}
              @request-rescale=${this.handleRequestRescale}
              @background-image-loaded=${this.handleBackgroundDropped}
              @placement-done=${this.handlePlacementDone}
              @open-orientation=${()=>this.openOrientationModal()}
              @tool-change=${S=>{this.activeTool=S.detail.tool}}
            ></home-architect-canvas>

            ${this.renderSelectionHud(d)}

            <!-- Notification (région annoncée par les lecteurs d'écran, toujours présente) -->
            <div class="toast-region" role="status" aria-live="polite">
              ${this.toastMessage?u`<div class="toast-notification">${this.toastMessage}</div>`:_}
            </div>
          </div>

          <!-- Volet des entités HA et des meubles : colonne, ou tiroir superposé sur écran étroit -->
          <home-architect-entity-drawer
            .hass=${this.hass}
            .placedEntityIds=${this.placedEntityIds}
            ?collapsed=${this.isDrawerCollapsed}
            @toggle-collapse=${this.toggleDrawer}
            @drawer-item-picked=${this.handleDrawerItemPicked}
          ></home-architect-entity-drawer>
        </div>

        <!-- Modales des composants (data-modal : focus rendu à l'élément déclencheur à la fermeture) -->
        ${this.isImportModalOpen?u`
          <home-architect-import-modal
            data-modal
            .hass=${this.hass}
            .currentLevel=${this.project.category||we}
            .initialFile=${this.importInitialFile}
            .initialSvg=${this.importInitialSvg}
            @import-confirmed=${this.handleImportConfirmed}
            @import-project-backup=${this.handleImportProjectBackup}
            @close=${this.closeImportModal}
          ></home-architect-import-modal>
        `:_}

        ${this.isWizardOpen?u`
          <home-architect-wizard-modal
            data-modal
            @create-room=${this.handleCreateRoomFromWizard}
            @close=${()=>{this.isWizardOpen=!1}}
          ></home-architect-wizard-modal>
        `:_}

        ${this.selectedRoomForEdit?u`
          <home-architect-room-modal
            data-modal
            .room=${this.selectedRoomForEdit}
            .hass=${this.hass}
            .defaultCeilingHeight=${this.project.defaultCeilingHeight}
            .walls=${this.project.walls}
            @save-room=${this.handleSaveRoom}
            @delete-room=${this.handleDeleteRoom}
            @close=${()=>{this.selectedRoomForEdit=null}}
          ></home-architect-room-modal>
        `:_}

        ${this.selectedOpeningForEdit?u`
          <home-architect-opening-modal
            data-modal
            .opening=${this.selectedOpeningForEdit}
            .activeSlot=${this.selectedOpeningSlotForEdit}
            .hass=${this.hass}
            @bind-entity=${this.handleBindOpeningEntity}
            @close=${()=>{this.selectedOpeningForEdit=null}}
          ></home-architect-opening-modal>
        `:_}

        ${this.isCalibrateModalOpen&&this.calibrationData?u`
          <home-architect-calibrate-modal
            data-modal
            .hass=${this.hass}
            .worldDistance=${this.calibrationData.worldDistance}
            .defaultMeters=${this.calibrationData.defaultMeters}
            .pixelsPerMeter=${this.project.pixelsPerMeter}
            .hasGeometry=${!$i({...this.project,background:void 0})}
            .hasBackground=${!!this.project.background}
            @calibrate-confirmed=${this.handleCalibrateConfirmed}
            @close=${this.closeCalibrateModal}
          ></home-architect-calibrate-modal>
        `:_}

        ${this.isRescaleModalOpen?u`
          <home-architect-rescale-modal
            data-modal
            .hass=${this.hass}
            .measuredMeters=${this.rescaleMeasuredMeters}
            .wallCount=${this.project.walls.length}
            .roomCount=${this.project.rooms.length}
            .openingCount=${this.project.openings.length}
            .furnitureCount=${(this.project.furniture||[]).length}
            .bindingCount=${this.project.bindings.length}
            .hasBackground=${!!(this.project.background&&(this.project.background.assetId||this.project.background.imageUrl))}
            @rescale-confirmed=${this.handleRescaleConfirmed}
            @close=${()=>{this.isRescaleModalOpen=!1}}
          ></home-architect-rescale-modal>
        `:_}

        ${this.isOrientationModalOpen?u`
          <home-architect-orientation-modal
            data-modal
            .hass=${this.hass}
            .northAngle=${this.project.northAngle??0}
            .showCompass=${this.project.showCompass!==!1}
            @orientation-applied=${this.handleOrientationApplied}
            @close=${()=>{this.isOrientationModalOpen=!1}}
          ></home-architect-orientation-modal>
        `:_}

        ${this.isRadarModalOpen&&this.selectedRadarBindingForCalibrate?u`
          <home-architect-radar-modal
            data-modal
            .binding=${this.selectedRadarBindingForCalibrate}
            .room=${this.project.rooms.find(S=>S.id===this.selectedRadarBindingForCalibrate?.roomId)}
            .hass=${this.hass}
            @radar-calibrated=${this.handleRadarCalibrated}
            @close=${this.closeRadarModal}
          ></home-architect-radar-modal>
        `:_}

        ${this.isExportModalOpen?u`
          <home-architect-export-modal
            data-modal
            .project=${this.project}
            .hass=${this.hass}
            .backgroundSrc=${this.persistence.background.src}
            .readOnly=${this.readOnly}
            .dirty=${r}
            @export-frame-changed=${this.handleExportFrameChanged}
            @project-published=${this.handleProjectPublished}
            @project-unpublished=${this.handleProjectUnpublished}
            @save-requested=${this.handleExportSaveRequested}
            @close=${()=>{this.isExportModalOpen=!1}}
          ></home-architect-export-modal>
        `:_}

        ${this.isSaveLoadModalOpen?u`
          <home-architect-save-load-modal
            data-modal
            .hass=${this.hass}
            .project=${this.project}
            .mode=${this.saveLoadModalTab}
            .readOnly=${this.readOnly}
            .dirtyProjectIds=${a}
            @save-confirmed=${this.handleSaveConfirmed}
            @load-project=${this.handleLoadProject}
            @project-deleted=${S=>this.persistence.projectDeleted(S.detail.projectId,{remote:!1})}
            @close=${()=>{this.isSaveLoadModalOpen=!1}}
          ></home-architect-save-load-modal>
        `:_}

        ${this.isNewPlanModalOpen?this.renderNewPlanDialog():_}

        ${this.isResetModalOpen?this.renderResetDialog():_}

        <!-- Modale Mise à jour (installation 1-clic ou redirection Paramètres HA) -->
        ${this.isUpdateModalOpen&&this.updateInfo?.available?Xd(this.updateInfo,s,{onClose:()=>this.closeUpdateModal(),onOpenUpdates:()=>this.openHaUpdates(),onInstallUpdate:()=>{this.handleInstallUpdate()},onRestartHa:()=>{this.handleRestartHa()}},{canManageUpdates:!this.readOnly,installStatus:this.updateInstallStatus,installError:this.updateInstallError}):_}

        <!-- À propos : version, état des mises à jour, liens (release, soutien du projet) -->
        ${this.isAboutOpen?Jd({info:this.updateInfo,canManageUpdates:!this.readOnly,onClose:()=>{this.isAboutOpen=!1},onShowUpdate:()=>{this.isAboutOpen=!1,this.isUpdateModalOpen=!0},onOpenUpdates:()=>this.openHaUpdates()}):_}

        <!-- Chargement bloquant, opération en cours, copies locales à restaurer, dialogue de choix -->
        ${this.persistence.renderOverlays()}
      </div>
    `}};oa.styles=[Se,su,lu,cu];let N=oa;B([j({type:Object})],N.prototype,"hass");B([j({type:Boolean,reflect:!0})],N.prototype,"narrow");B([$()],N.prototype,"activeTool");B([$()],N.prototype,"currentThickness");B([$()],N.prototype,"currentOpeningWidth");B([$()],N.prototype,"doorFlipSide");B([$()],N.prototype,"doorFlipDirection");B([$()],N.prototype,"windowSashCount");B([$()],N.prototype,"is3DMode");B([$()],N.prototype,"isFullscreen");B([$()],N.prototype,"isDrawerCollapsed");B([$()],N.prototype,"pendingPlacement");B([$()],N.prototype,"isWizardOpen");B([$()],N.prototype,"isImportModalOpen");B([$()],N.prototype,"importInitialFile");B([$()],N.prototype,"importInitialSvg");B([$()],N.prototype,"isAboutOpen");B([$()],N.prototype,"isExportModalOpen");B([$()],N.prototype,"isSaveLoadModalOpen");B([$()],N.prototype,"isNewPlanModalOpen");B([$()],N.prototype,"newPlanName");B([$()],N.prototype,"newPlanCategory");B([$()],N.prototype,"isResetModalOpen");B([$()],N.prototype,"saveLoadModalTab");B([$()],N.prototype,"isCalibrateModalOpen");B([$()],N.prototype,"calibrationData");B([$()],N.prototype,"isRescaleModalOpen");B([$()],N.prototype,"isOrientationModalOpen");B([$()],N.prototype,"isRadarModalOpen");B([$()],N.prototype,"selectedRadarBindingForCalibrate");B([$()],N.prototype,"rescaleMeasuredMeters");B([$()],N.prototype,"selectedRoomForEdit");B([$()],N.prototype,"selectedOpeningForEdit");B([$()],N.prototype,"selectedOpeningSlotForEdit");B([$()],N.prototype,"selectedElements");B([$()],N.prototype,"activeDropdown");B([$()],N.prototype,"selectedTypologyTab");B([$()],N.prototype,"isIconPickerOpen");B([$()],N.prototype,"updateInfo");B([$()],N.prototype,"isUpdateModalOpen");B([$()],N.prototype,"updateInstallStatus");B([$()],N.prototype,"updateInstallError");B([$()],N.prototype,"toastMessage");Ce("home-architect-panel",N);js("panel");

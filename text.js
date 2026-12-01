const translations = {
    fr: {
        siteTexts: {
            global: {
                metaTitle: "Antoine Pezzulo",
                metaDesc: "Game Design Portfolio",
                mobileWarningTitle: "ANTOINE PEZZULO<br>PORTFOLIO",
                mobileWarningDesc: "Conçu pour ordinateur",
                wipToast: "Work in progress",
                nav: {
                    fr: "FR",
                    en: "EN",
                    accueil: "Accueil",
                    portfolio: "Portfolio",
                    moi: "Moi",
                    contacts: "Contacts",
                    jouer: "Jouer"
                },
                buttons: {
                    close: "Fermer",
                    back: "Retour",
                    copied: "Copié"
                }
            },
            accueil: {
                heroTitle: "ANTOINE PEZZULO",
                heroSubtitle: "Game Designer en formation",
                status: "Disponible pour un stage à partir du 1er février 2027",
                blobWelcome: "Bonjour à vous et bienvenue sur le site d’Antoine, bonne visite !",
                blobAngry: "Antoine m’avait juste mis là pour dire bonjour… et voilà ce qui arrive à chaque fois.",
                aboutLine: "Game Designer junior passionné par le level design, l’UX et la tutorialisation.<br>J’aime travailler directement dans le moteur, les mains dans le cambouis."
            },
            portfolio: {
                heroTitle: "PORTFOLIO",
                heroSubtitle: "projets académiques & personnels",
                sortLabel: "Trier par",
                sortRelevance: "Pertinence",
                sortDate: "Date"
            },
            moi: {
                heroTitle: "Moi",
                heroSubtitle: "Mieux me connaître",
                name: "ANTOINE PEZZULO",
                stats: {
                    formationLabel: "Formation",
                    formationVal: "ISART Digital Paris · Game Design",
                    specialtyLabel: "Spécialité",
                    specialtyVal: "Level Design · Tutorialisation · UX",
                    toolsLabel: "Outils",
                    toolsVal: "Unreal · Unity · Godot<br>GitHub · Perforce · Figma · Excel"
                },
                cvLabel: "CV",
                cvFr: "Consulter",
                cvEn: "Télécharger",
                bioTitle: "Biographie",
                gamesTitle: "Ces jeux qui m’ont marqué",
                gamesList: [
                    "Manifold Garden", "Blasphemous 2", "Valheim", "Elden Ring", 
                    "Silksong", "Blue Prince", "Dune Imperium", "DOOM Eternal", 
                    "Sekiro", "Viewfinder", "The Alters", "Inscryption"
                ]
            },
            contacts: {
                heroTitle: "CONTACTS",
                heroSubtitle: "Présence en ligne & moyens de contact",
                sectionContact: "Contact",
                email: "Email",
                linkedin: "LinkedIn",
                phone: "Téléphone",
                discord: "Discord",
                sectionPlatforms: "Plateformes",
                platforms: ["GitHub", "Itch.io", "Newgrounds", "Backloggd"],
                sectionArticles: "Articles et Réflexions",
                btnCv: "CV",
                articles: [
                    { tag: "Guide", title: "Guide de gameplay - 1 million de vues" },
                    { tag: "Article", title: "Analyse du système de matchmaking" },
                    { tag: "Vidéo", title: "Analyse de FTUE - Detroit Become Human" },
                    { tag: "Article", title: "Critique de l'industrie - Star Citizen" }
                ]
            },
            jouer: {
                sessionActive: "Session active",
                endSession: "Terminer",
                gameTitleFallback: "TITRE DU JEU",
                ytModalClose: "Fermer la vidéo"
            },
            projectViewer: {
                glance: "Coup d'œil",
                specs: {
                    team: "Equipe",
                    context: "Contexte",
                    date: "Date",
                    duration: "Durée",
                    engine: "Moteur"
                },
                contributions: "Contributions",
                solo: "Solo",
                descriptionFallback: "Description à venir.",
                interactiveProject: "Projet Interactif",
                links: {
                    trailer: "Trailer",
                    walkthrough: "Walkthrough",
                    gameplay: "Gameplay",
                    itch: "Itch.io"
                }
            }
        },
        bioTextContent: `Avant d’intégrer le cursus Game Design d’ISART Digital, j’ai suivi une classe préparatoire aux grandes écoles de commerce. Cette expérience m’a apporté une solide rigueur mathématique, et surtout la certitude que ce n’était pas là que je voulais aller. J’ai donc fait le choix de me réorienter pour me consacrer pleinement au jeu vidéo, un virage que je considère aujourd’hui comme une évidence.\n\nJ'aime tout dans la création de jeux vidéo, la conception, la collaboration avec les autres métiers, la programmation, les playtests... Ce que j'aime par-dessus tout c'est sans doute être dans le moteur, je peux travailler des heures dedans car c'est un endroit où je me sens bien, au plus près du jeu.`,
        projectTexts: {
            "metro": {
                title: "METRO",
                subtitle: "One Button Runner",
                tags: ["Game Design", "Level Design", "Programmation", "UI/UX", "Art", "Sound Design"],
                specs: { team: "Solo", context: "Académique / Personnel", date: "Mars 2025", duration: "En cours", engine: "Unity" },
                description: "METRO est né de la contrainte de concevoir un jeu entièrement jouable avec un seul bouton. Je continue encore aujourd’hui de le développer sur mon temps personnel pour en élargir le scope et améliorer le polish.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "Vous êtes lancé à <strong>pleine vitesse</strong> dans un tunnel semé d'obstacles, <strong>impossible de s'arrêter</strong>, la seule issue est la ligne d'arrivée !"
                    },
                    {
                        title: "Prototypages rapides",
                        text: "Après une phase de réflexion, j’ai retenu quatre concepts prometteurs que j’ai <strong>rapidement prototypés</strong> afin d’identifier le <strong>plus fort</strong>.\nCelui de la moto dans un tube s’est imposé pour son excellent <strong>ratio complexité / profondeur</strong> et son <strong>faible coût de développement</strong>, me libérant davantage de temps pour le polish."
                    },
                    {
                        title: "Game Design",
                        text: "Fidèle au principe de <strong>less is more</strong>, j’ai écarté toute mécanique secondaire pour me concentrer uniquement sur <strong>l’esquive des obstacles</strong>. Je me suis <strong>inspiré de Super Hexagon</strong> pour sa capacité à inciter le joueur à relancer immédiatement après un échec.\n\nLe jeu est difficile et vise un public aguerri, mais j’ai <strong>volontairement truqué</strong> le niveau 1 pour le rendre extrêmement facile afin qu’aucun joueur ne quitte le jeu avant d’avoir réussi au moins un niveau. Galvanisé par cette première réussite, l’objectif est de le <strong>pousser à essayer les suivants</strong> et d’augmenter sa résilience face à l’échec."
                    },
                    {
                        title: "Level Design",
                        text: "J’ai cherché à concevoir des <strong>situations marquantes</strong> et uniques, sans répétition malgré la simplicité des obstacles. La <strong>musique</strong> structure chaque niveau en donnant le rythme des patterns et des inputs attendus, sans pour autant faire de METRO un jeu de rythme au sens strict.\n\nJ’ai conçu chaque niveau autour d'une <strong>identité propre</strong> et reconnaissable, sans ajouter de mécaniques supplémentaires, uniquement en jouant sur la <strong>forme des patterns</strong> et le rythme. Par exemple, le <strong>niveau rouge</strong>, accompagné d’une musique lourde et oppressante, adopte un rythme plus lent et des patterns plus claustrophobes et précis. Le <strong>niveau bleu</strong>, porté par une musique très rapide et entraînante, augmente la vitesse et propose des patterns plus légers à esquiver."
                    },
                    {
                        title: "Game Feel",
                        text: "Comment trouver l’équilibre entre <strong>sensation de vitesse</strong> et <strong>motion sickness</strong> ?\nLe tube dans lequel évolue le joueur tourne en permanence tout en avançant très rapidement. Un <strong>revêtement trop visible</strong> provoquait un fort inconfort, tandis qu’un <strong>motif trop discret</strong> faisait perdre les repères spatiaux et atténuait la perception de la vitesse.\n\nJ’ai donc conçu un motif permettant de <strong>percevoir à la fois la rotation et la vitesse</strong> de déplacement, sans devenir inconfortable à grande vitesse, réduisant ainsi drastiquement la motion sickness. Cela m’a demandé un <strong>long processus</strong> de tests et d’itérations."
                    },
                    {
                        title: "UI / UX",
                        text: "La contrainte du <strong>one button</strong> s’appliquait également <strong>aux menus du jeu</strong>, ce qui représentait un réel <strong>défi</strong> d’UI/UX.\n\nJ’ai donc conçu une navigation entièrement à la barre espace uniquement, en m'efforçant de rendre ces menus à la fois instinctifs, agréables et robustes."
                    }
                ],
                mediaTexts: {
                    block3: { legends: ['Lent et Oppressant', 'Rapide et Intense'] },
                    block4: { captions: ['Motif trop visible', 'Motif trop discret', 'Motif équilibré'] }
                }
            },
            "mouseknight": {
                title: "MOUSE KNIGHT",
                subtitle: "Action Aventure",
                tags: ["Game Design", "Level Design", "Programmation", "UI/UX", "Art"],
                specs: { team: "5 Design - 2 Sound", context: "Académique", date: "Décembre 2025", duration: "3 Mois", engine: "Unity" },
                description: "Réalisé en équipe à ISART, Mouse Knight m’a amené à jouer un rôle structurant dans la conception et l’implémentation du jeu en étant fortement impliqué lors du développement.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "Une petite souris chevalier se lance dans une aventure d’environ quinze minutes.\n\nIncapable de manier une épée, elle se défend en <strong>sautant</strong> et en <strong>rebondissant</strong> violemment sur la tête de ses adversaires."
                    },
                    {
                        title: "Contribution au projet",
                        text: "L'équipe était uniquement composée de cinq game designers, dont <strong>deux capables de programmer, moi compris</strong>. J’ai pris en charge une grande partie du développement en programmant la majorité du jeu.\n\nAu-delà de l’implémentation, mon rôle m’a naturellement amené à orienter de nombreuses <strong>décisions structurantes</strong>, qu’il s’agisse des mécaniques du joueur, du game feel, des caméras, de l’interface utilisateur ou encore du tutoriel. Cette implication transversale m’a permis de contribuer fortement à la <strong>cohérence globale</strong> du projet."
                    },
                    {
                        title: "Caméra et lisibilité",
                        text: "Les premiers playtests ont révélé un problème de lisibilité lors des <strong>sauts</strong>, la <strong>caméra</strong> suivait le joueur vers le haut et lui faisait perdre de vue le sol, pourtant indispensable pour anticiper son point d’impact et <strong>viser</strong> ses ennemis.\n\nPour y répondre, j’ai mené un important travail d’itération afin de concevoir une <strong>caméra dynamique</strong> capable de <strong>s’adapter au contexte</strong>. Celle-ci plonge momentanément pour redonner de la visibilité lorsque le joueur est en l’air, tandis qu’un offset vertical replace naturellement la zone d’atterrissage au centre de l’écran.\n\nCette approche m’a permis de mieux <strong>comprendre</strong> et d'approfondir le sujet des <strong>caméras troisième personne</strong>."
                    },
                    {
                        title: "FTUE",
                        text: "Le jeu repose entièrement sur la mécanique du <strong>pogo</strong>, un dash vertical permettant de rebondir sur les ennemis. Son <strong>apprentissage par le joueur</strong> constituait donc un enjeu central. J’ai pris en charge la conception et l’implémentation d’une FTUE visant à introduire cette action de manière progressive, en limitant d’abord les possibilités du joueur afin de focaliser son attention sur cette mécanique.\n\nL’expérience débute dans une cage suspendue au-dessus d’un gouffre, instaurant immédiatement une tension tout en <strong>empêchant tout déplacement</strong>. Des indications contextuelles guident le joueur, et un léger ralentissement du temps accompagne le saut pour faciliter la compréhension du timing.\n\nEn brisant la cage grâce au pogo, le joueur <strong>valide naturellement son apprentissage</strong> avant d’accéder à la suite des mécaniques."
                    }
                ],
                mediaTexts: {
                    block2: { legends: ['Avant', 'Après'] }
                }
            },
            "voracines": {
                title: "VORACINES",
                subtitle: "Jeu de plateau tactique",
                tags: ["Game Design"],
                specs: { team: "5 Design - 2 Artists", context: "Académique", date: "Décembre 2025", duration: "3 Mois", engine: "" },
                description: "Voracines est un jeu de plateau tactique fidèle à l'adage \"easy to learn, hard to master\", dont les parties durent 30 à 40 minutes.",
                blocks: [
                    {
                        title: "Brief Game Artists",
                        text: "J’étais chargé de rédiger un <strong>brief détaillé à destination des artistes</strong> afin de poser une direction artistique claire et alignée avec les <strong>intentions de design</strong>. Ce document regroupait le style visuel à suivre, des moodboards et références, ainsi que de nombreuses spécifications techniques propres au jeu de plateau (formats, lisibilité, contraintes matérielles)."
                    },
                    {
                        title: "Playtests",
                        text: "En supervisant les playtests, j’ai identifié que le temps d’appropriation des règles <strong>ralentissait les sessions</strong>. J’ai donc <strong>conçu un livret de règles express</strong>, condensant une quinzaine de pages en quatre fiches synthétiques et immédiatement exploitables. Ce format a nettement <strong>fluidifié les sessions</strong> et nous a permis d'organiser plus de parties par session de playtest."
                    }
                ],
                mediaTexts: {
                    block0: {
                        captions: [
                            'Intro', 'Sommaire', 'Univers', 'Mise en page', 'Evolution du plateau', 'Ambiances',
                            'Ambiance 1', 'Ambiance 2', 'Styles graphiques', 'Style graphique 1', 'Style graphique 2',
                            'Autres Graphismes', 'Récurrents', 'Bâtiments', 'Spécifications Techniques', 'Besoins', 'Extras'
                        ]
                    }
                }
            },
            "reflect": {
                title: "REFLECT",
                subtitle: "Action Puzzle",
                tags: ["Level Design"],
                specs: { team: "1 Design & Code - 1 LD - 1 Sound", context: "Personnel", date: "Janvier 2026", duration: "6 Mois", engine: "Godot" },
                description: "Reflect est un projet personnel développé par un ami, que j’ai rejoint en cours de production pour en assurer le level design dans sa globalité.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "Exploitez les projectiles ennemis grâce à une mécanique de <strong>parade</strong> !"
                    },
                    {
                        title: "Level Design",
                        text: "J’ai conçu <strong>40 niveaux</strong> avec l’ambition que chacun fonctionne comme un <strong>mini-jeu à part entière</strong>, avec sa propre idée, son défi et sa logique de résolution. Cette approche m’a conduit à pousser le concept dans ses retranchements, en faisant beaucoup avec peu.\n\nPour soutenir cette variété, j’ai introduit les différents types d'ennemis progressivement où chaque première apparition faisait office de <strong>tutoriel implicite</strong> pour permettre au joueur d’en assimiler naturellement les comportements avant de les retrouver plus tard dans des configurations plus exigeantes.\n\nLa difficulté suit une progression globale ascendante, rythmée par des variations d’intensité afin de créer un <strong>pacing</strong> plus respirable pour le joueur. De nombreux niveaux ont été ajustés, repensés, voire retirés à la suite des playtests afin de maintenir un niveau d’exigence élevé."
                    },
                    {
                        title: "Adaptation technique",
                        text: "J’ai rapidement <strong>pris en main Godot Engine</strong> afin d’implémenter l’ensemble de mes niveaux, en manipulant directement les assets, les ennemis et leurs paramètres. Cette autonomie m’a permis de <strong>tester et d'itérer rapidement</strong>, et surtout d'ajouter un nouveau moteur de jeu à ma panoplie."
                    }
                ],
                mediaTexts: {
                    block1: { captions: ['Action Puzzle', 'Puzzle', 'Action'] }
                }
            },
            "pleasantchalk": {
                title: "PLEASANT CHALK",
                subtitle: "Arcade Shooter",
                tags: ["UI/UX", "Art", "Sound Design"],
                specs: { team: "Solo", context: "Académique", date: "Janvier 2025", duration: "2 Semaines", engine: "Unity" },
                description: "Pleasant Chalk a été développé dans le cadre du projet \"Juice It\", dont l’objectif était de transformer un Space Shooter austère et fade en une expérience juicy, sans en modifier le gameplay.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "Dans Pleasant Chalk, le joueur contrôle une craie qui se bat contre des chiffres dans une ambiance chill et lo-fi."
                    },
                    {
                        title: "Template initial",
                        text: "La version initiale proposait une expérience <strong>volontairement fade</strong>, avec une forte inertie et une sensation globale de lenteur dans le gameplay.\n\nL'exercice <strong>interdisait de modifier ces paramètres</strong>, alors j’ai choisi de les embrasser en orientant le projet vers une ambiance chill et lo-fi, afin de proposer une <strong>expérience apaisante</strong> plutôt qu'ennuyante."
                    },
                    {
                        title: "Juice It",
                        text: "Dans un souci de continuité, les déplacements de la craie permettent de dessiner directement en jeu, une mécanique également reprise dans le <strong>menu principal</strong>, à la souris.\n\nL’ensemble est soutenu par des <strong>feedbacks visuels et sonores</strong> qui restent discrets pour préserver l’équilibre de l’expérience plutôt qu'une surenchère d’effets."
                    }
                ],
                mediaTexts: {
                    block1: { legend: 'Template de départ' },
                    block2: { captions: ['Juice & Feedback', 'Menu dessinable'] }
                }
            },
            "musclesrockets": {
                title: "MUSCLES & ROCKETS",
                subtitle: "Action Platformer",
                tags: ["Game Design", "Level Design", "UI/UX", "Art"],
                specs: { team: "6 Design - 1 Code - 1 Sound", context: "Académique", date: "Mars 2025", duration: "6 Semaines", engine: "Unity" },
                description: "Ce projet avait comme thématique le genre action-platformer en 2.5D, c'était aussi ma première collaboration intermétiers.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "Armé d’un <strong>lance-roquettes</strong>, le joueur doit affronter des ennemis tout en exploitant le recul généré pour se propulser à travers des défis de plateforme."
                    },
                    {
                        title: "FTUE & Level Design",
                        text: "J’ai conçu puis implémenté le <strong>premier niveau du jeu</strong>, j'étais donc <strong>chargé d’introduire la mécanique centrale</strong> de rocketjump.\n\nLe niveau repose sur une alternance entre situations d’apprentissage et premières mises à l’épreuve, afin d’amener progressivement le joueur vers la maîtrise de la mécanique."
                    },
                    {
                        title: "Lisibilité et feedback",
                        text: "Le joueur dispose d’un <strong>chargeur</strong> de quatre roquettes, entièrement rechargé au contact du sol.\n\nJ’ai entièrement <strong>conçu puis implémenté</strong> un affichage directement intégré au personnage, permettant au joueur de rester focalisé sur l’action."
                    }
                ],
                mediaTexts: {
                    block1: { captions: ['Layout Niveau 1', 'RocketJump : Découverte', 'RocketJump : Apprentissage', 'RocketJump : Maîtrise'] }
                }
            },
            "screenshakelab": {
                title: "SCREEN SHAKE LAB",
                subtitle: "Outil Interactif",
                tags: ["Tool", "Game Feel", "UI/UX", "Programmation", "Art"],
                specs: { team: "Solo", context: "Personnel", date: "Mars 2026", duration: "1 Semaine", engine: "Unity" },
                description: "Un outil interactif conçu pour les designers et développeurs, permettant d'expérimenter, de tweaker et de comprendre toutes les nuances des screen shakes.",
                blocks: [
                    {
                        title: "Pédagogie",
                        text: "Le screen shake est une mécanique bien plus profonde qu'il n'y paraît et son impact sur le <strong>game feel</strong> est immense.\nJ'ai voulu créer un espace où l'on peut <strong>expérimenter</strong> en temps réel pour en saisir chaque nuance. L'utilisateur est accompagné par un <strong>panneau d'aide</strong> dynamique qui s'adapte au réglage survolé pour en expliquer l'usage. J'ai aussi ajouté plusieurs réglages prédéfinis pour que l'utilisateur puisse s'inspirer et décortiquer la construction de ces derniers."
                    },
                    {
                        title: "UI / UX",
                        text: "Pour l'interface, le défi était d'exposer de nombreux paramètres et informations à l'écran sans obstruer la vue, avec pour objectif d'offrir la meilleure perception possible du shake.\n\nPlusieurs choix de design ont été faits en ce sens, par exemple <strong>le bouton qui déclenche le shake est intradiégétique</strong> et placé au centre de la pièce pour forcer naturellement l'utilisateur à s'ancrer dans l'espace 3D au moment du shake, pour <strong>mieux le ressentir.</strong>"
                    }
                ]
            },
            "groovexe": {
                title: "GROOVEXE",
                subtitle: "Jeu de rythme",
                tags: ["Game Design", "Level Design"],
                specs: { team: "2 Design - 3 Code - 4 Art - 1 Sound", context: "Game Jam", date: "Septembre 2026", duration: "4 Jours", engine: "Unity" },
                description: "GroovExe a été réalisé lors d’une game jam organisée au sein de l’école ISART Digital sur le thème « l’empreinte », et a remporté le prix Coup de cœur des joueurs.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "Dans GroovExe, vous incarnez une jeune fille qui tente de protéger son empreinte numérique tout en <strong>piratant</strong> les données des autres, en <strong>musique</strong> !"
                    },
                    {
                        title: "Game Design",
                        text: "L’objectif que je m’étais fixé était de trouver <strong>une mécanique de jeu de rythme forte</strong> et efficace, qui permettrait au joueur de vivre le <strong>fantasme stéréotypé du hacker</strong> surdoué.\n\nJ’ai donc décidé de reprendre le concept d’Osu! en y <strong>soustrayant la souris</strong>, c’est-à-dire en jouant <strong>uniquement au clavier</strong>, ce qui a permis de rendre le jeu plus accessible aux joueurs et plus maîtrisé pour le format de jam."
                    }
                ]
            }
        }
    },
    en: {
        siteTexts: {
            global: {
                metaTitle: "Antoine Pezzulo",
                metaDesc: "Game Design Portfolio",
                mobileWarningTitle: "ANTOINE PEZZULO<br>PORTFOLIO",
                mobileWarningDesc: "Designed for desktop",
                wipToast: "Work in progress",
                nav: {
                    fr: "FR",
                    en: "EN",
                    accueil: "Home",
                    portfolio: "Portfolio",
                    moi: "Me",
                    contacts: "Contacts",
                    jouer: "Play"
                },
                buttons: {
                    close: "Close",
                    back: "Back",
                    copied: "Copied"
                }
            },
            accueil: {
                heroTitle: "ANTOINE PEZZULO",
                heroSubtitle: "Game Designer in training",
                status: "Available for an internship starting on 1 February 2027",
                blobWelcome: "Hello and welcome to Antoine's website, enjoy your visit!",
                blobAngry: "Antoine just put me here to say hello... and this is what happens every time.",
                aboutLine: "Junior Game Designer passionate about level design, UX, and onboarding.<br>I love working directly in the engine, getting my hands dirty."
            },
            portfolio: {
                heroTitle: "PORTFOLIO",
                heroSubtitle: "academic & personal projects",
                sortLabel: "Sort by",
                sortRelevance: "Relevance",
                sortDate: "Date"
            },
            moi: {
                heroTitle: "Me",
                heroSubtitle: "Get to know me",
                name: "ANTOINE PEZZULO",
                stats: {
                    formationLabel: "Education",
                    formationVal: "ISART Digital Paris · Game Design",
                    specialtyLabel: "Specialty",
                    specialtyVal: "Level Design · Onboarding · UX",
                    toolsLabel: "Tools",
                    toolsVal: "Unreal · Unity · Godot<br>GitHub · Perforce · Figma · Excel"
                },
                cvLabel: "CV",
                cvFr: "Preview",
                cvEn: "Download",
                bioTitle: "Biography",
                gamesTitle: "Games that left a mark on me",
                gamesList: [
                    "Manifold Garden", "Blasphemous 2", "Valheim", "Elden Ring", 
                    "Silksong", "Blue Prince", "Dune Imperium", "DOOM Eternal", 
                    "Sekiro", "Viewfinder", "The Alters", "Inscryption"
                ]
            },
            contacts: {
                heroTitle: "CONTACTS",
                heroSubtitle: "Online presence & contact info",
                sectionContact: "Contact",
                email: "Email",
                linkedin: "LinkedIn",
                phone: "Phone",
                discord: "Discord",
                sectionPlatforms: "Platforms",
                platforms: ["GitHub", "Itch.io", "Newgrounds", "Backloggd"],
                sectionArticles: "Articles and Thoughts",
                btnCv: "CV",
                articles: [
                    { tag: "Guide", title: "Gameplay guide - 1 million views" },
                    { tag: "Article", title: "Matchmaking system analysis" },
                    { tag: "Video", title: "FTUE Analysis - Detroit Become Human" },
                    { tag: "Article", title: "Industry critique - Star Citizen" }
                ]
            },
            jouer: {
                sessionActive: "Active session",
                endSession: "End",
                gameTitleFallback: "GAME TITLE",
                ytModalClose: "Close video"
            },
            projectViewer: {
                glance: "At a glance",
                specs: {
                    team: "Team",
                    context: "Context",
                    date: "Date",
                    duration: "Duration",
                    engine: "Engine"
                },
                contributions: "Contributions",
                solo: "Solo",
                descriptionFallback: "Description coming soon.",
                interactiveProject: "Interactive Project",
                links: {
                    trailer: "Trailer",
                    walkthrough: "Walkthrough",
                    gameplay: "Gameplay",
                    itch: "Itch.io"
                }
            }
        },
        bioTextContent: `Before joining the Game Design program at ISART Digital, I attended a preparatory class for top French business schools. This experience gave me solid mathematical rigor, and above all the certainty that this was not where I wanted to go. I therefore chose to change direction and dedicate myself fully to video games, a turning point I now consider an obvious choice.\n\nI love everything about making video games, design, collaborating with other disciplines, programming, playtesting... What I love most of all is probably being in the engine. I can work in it for hours because it is a place where I feel right at home, as close as possible to the game.`,
        projectTexts: {
            "metro": {
                title: "METRO",
                subtitle: "One Button Runner",
                tags: ["Game Design", "Level Design", "Programming", "UI/UX", "Art", "Sound Design"],
                specs: { team: "Solo", context: "Academic / Personal", date: "March 2025", duration: "Ongoing", engine: "Unity" },
                description: "METRO was born from the constraint of designing a game entirely playable with a single button. I am still developing it in my spare time today to expand its scope and improve its polish.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "You are launched at <strong>full speed</strong> into an obstacle-filled tunnel, <strong>impossible to stop</strong>, the only way out is the finish line!"
                    },
                    {
                        title: "Rapid Prototyping",
                        text: "After a brainstorming phase, I selected four promising concepts that I <strong>rapidly prototyped</strong> to identify the <strong>strongest one</strong>.\nThe motorcycle in a tube stood out for its excellent <strong>complexity / depth ratio</strong> and its <strong>low development cost</strong>, freeing up more time for polish."
                    },
                    {
                        title: "Game Design",
                        text: "True to the <strong>less is more</strong> principle, I discarded every secondary mechanic to focus solely on <strong>dodging obstacles</strong>. I drew <strong>inspiration from Super Hexagon</strong> for its ability to push the player to immediately retry after a failure.\n\nThe game is difficult and targets a seasoned audience, but I <strong>deliberately rigged</strong> level 1 to make it extremely easy so that no player quits the game before clearing at least one level. Galvanized by this first success, the goal is to <strong>push them to try the next ones</strong> and increase their resilience to failure."
                    },
                    {
                        title: "Level Design",
                        text: "I sought to design <strong>memorable</strong> and unique <strong>situations</strong>, without repetition despite the simplicity of the obstacles. The <strong>music</strong> structures each level by setting the rhythm for the patterns and expected inputs, without making METRO a rhythm game in the strict sense.\n\nI designed each level around its <strong>own recognizable identity</strong>, without adding extra mechanics, solely by playing on the <strong>shape of the patterns</strong> and the pacing. For example, the <strong>red level</strong>, accompanied by heavy and oppressive music, adopts a slower pace and more claustrophobic, precise patterns. The <strong>blue level</strong>, driven by very fast and upbeat music, increases the speed and features lighter patterns to dodge."
                    },
                    {
                        title: "Game Feel",
                        text: "How do you find the balance between a <strong>sense of speed</strong> and <strong>motion sickness</strong>?\nThe tube in which the player evolves is constantly rotating while moving forward very quickly. A <strong>pattern that was too visible</strong> caused strong discomfort, while a <strong>pattern that was too subtle</strong> caused a loss of spatial cues and diminished the perception of speed.\n\nI therefore designed a pattern that lets the player <strong>perceive both rotation and forward speed</strong> without becoming uncomfortable at high speeds, drastically reducing motion sickness. This required a <strong>long process</strong> of testing and iteration."
                    },
                    {
                        title: "UI / UX",
                        text: "The <strong>one button</strong> constraint also applied <strong>to the game's menus</strong>, which represented a real UI/UX <strong>challenge</strong>.\n\nI therefore designed navigation playable entirely with the spacebar alone, striving to make these menus intuitive, pleasant, and robust."
                    }
                ],
                mediaTexts: {
                    block3: { legends: ['Slow and Oppressive', 'Fast and Intense'] },
                    block4: { captions: ['Pattern too visible', 'Pattern too subtle', 'Balanced pattern'] }
                }
            },
            "mouseknight": {
                title: "MOUSE KNIGHT",
                subtitle: "Action Adventure",
                tags: ["Game Design", "Level Design", "Programming", "UI/UX", "Art"],
                specs: { team: "5 Design - 2 Sound", context: "Academic", date: "December 2025", duration: "3 Months", engine: "Unity" },
                description: "Created as a team at ISART, Mouse Knight led me to play a structuring role in the game's design and implementation by being heavily involved throughout development.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "A small mouse knight embarks on an adventure lasting about fifteen minutes.\n\nUnable to wield a sword, she defends herself by <strong>jumping</strong> and violently <strong>bouncing</strong> on her opponents' heads."
                    },
                    {
                        title: "Project Contribution",
                        text: "The team was composed solely of five game designers, <strong>two of whom could program, including myself</strong>. I took charge of a large part of the development by programming the majority of the game.\n\nBeyond implementation, my role naturally led me to guide many <strong>structuring decisions</strong>, whether regarding player mechanics, game feel, cameras, user interface, or the tutorial. This cross-functional involvement allowed me to strongly contribute to the project's <strong>overall coherence</strong>."
                    },
                    {
                        title: "Camera and Readability",
                        text: "Initial playtests revealed a readability issue during <strong>jumps</strong>. The <strong>camera</strong> followed the player upwards and made them lose sight of the ground, which was essential to anticipate their landing spot and <strong>aim</strong> at enemies.\n\nTo address this, I carried out extensive iteration work to design a <strong>dynamic camera</strong> capable of <strong>adapting to the context</strong>. It tilts down momentarily to restore visibility when the player is airborne, while a vertical offset naturally brings the landing zone back to the center of the screen.\n\nThis approach allowed me to better <strong>understand</strong> and dive deeper into the subject of <strong>third-person cameras</strong>."
                    },
                    {
                        title: "FTUE",
                        text: "The game relies entirely on the <strong>pogo</strong> mechanic, a vertical dash allowing the player to bounce on enemies. <strong>Teaching it to the player</strong> was therefore a central challenge. I took charge of designing and implementing an FTUE aimed at introducing this action progressively, first limiting the player's options to focus their attention on this mechanic.\n\nThe experience begins in a cage suspended above a chasm, immediately establishing tension while <strong>preventing any movement</strong>. Contextual prompts guide the player, and a slight slow-motion effect accompanies the jump to make the timing easier to grasp.\n\nBy breaking the cage with the pogo, the player <strong>naturally validates their learning</strong> before moving on to the rest of the mechanics."
                    }
                ],
                mediaTexts: {
                    block2: { legends: ['Before', 'After'] }
                }
            },
            "voracines": {
                title: "VORACINES",
                subtitle: "Tactical Board Game",
                tags: ["Game Design"],
                specs: { team: "5 Design - 2 Artists", context: "Academic", date: "December 2025", duration: "3 Months", engine: "" },
                description: "Voracines is a tactical board game true to the \"easy to learn, hard to master\" adage, with sessions lasting 30 to 40 minutes.",
                blocks: [
                    {
                        title: "Game Artists Brief",
                        text: "I was tasked with writing a <strong>detailed brief for the artists</strong> to establish a clear art direction aligned with the <strong>design intentions</strong>. This document gathered the visual style to follow, moodboards and references, as well as numerous technical specifications specific to board games (formats, readability, material constraints)."
                    },
                    {
                        title: "Playtests",
                        text: "While supervising playtests, I noticed that the time needed to learn the rules was <strong>slowing down the sessions</strong>. I therefore <strong>designed an express rulebook</strong>, condensing about fifteen pages into four concise, immediately usable reference sheets. This format significantly <strong>streamlined the sessions</strong> and allowed us to run more games per playtest session."
                    }
                ],
                mediaTexts: {
                    block0: {
                        captions: [
                            'Intro', 'Table of Contents', 'Universe', 'Layout', 'Board Evolution', 'Moods',
                            'Mood 1', 'Mood 2', 'Art Styles', 'Art Style 1', 'Art Style 2',
                            'Other Graphics', 'Recurring Elements', 'Buildings', 'Technical Specs', 'Needs', 'Extras'
                        ]
                    }
                }
            },
            "reflect": {
                title: "REFLECT",
                subtitle: "Action Puzzle",
                tags: ["Level Design"],
                specs: { team: "1 Design & Code - 1 LD - 1 Sound", context: "Personal", date: "January 2026", duration: "6 Months", engine: "Godot" },
                description: "Reflect is a personal project developed by a friend, which I joined mid-production to handle the level design as a whole.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "Exploit enemy projectiles using a <strong>parry</strong> mechanic!"
                    },
                    {
                        title: "Level Design",
                        text: "I designed <strong>40 levels</strong> with the ambition that each functions as a <strong>standalone mini-game</strong>, with its own idea, challenge, and resolution logic. This approach led me to push the concept to its limits, doing a lot with very little.\n\nTo support this variety, I introduced the different enemy types progressively, with each first appearance serving as an <strong>implicit tutorial</strong> to let the player naturally assimilate their behaviors before encountering them later in more demanding setups.\n\nThe difficulty follows an overall ascending progression, punctuated by variations in intensity to create a more breathable <strong>pacing</strong> for the player. Many levels were adjusted, rethought, or even cut following playtests to maintain a high standard of quality."
                    },
                    {
                        title: "Technical Adaptation",
                        text: "I quickly <strong>got up to speed with Godot Engine</strong> to implement all of my levels, directly manipulating assets, enemies, and their parameters. This autonomy allowed me to <strong>test and iterate quickly</strong>, and above all to add a new game engine to my toolkit."
                    }
                ],
                mediaTexts: {
                    block1: { captions: ['Action Puzzle', 'Puzzle', 'Action'] }
                }
            },
            "pleasantchalk": {
                title: "PLEASANT CHALK",
                subtitle: "Arcade Shooter",
                tags: ["UI/UX", "Art", "Sound Design"],
                specs: { team: "Solo", context: "Academic", date: "January 2025", duration: "2 Weeks", engine: "Unity" },
                description: "Pleasant Chalk was developed as part of the \"Juice It\" project, whose goal was to transform an austere and dull Space Shooter into a juicy experience, without modifying its gameplay.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "In Pleasant Chalk, the player controls a piece of chalk fighting against numbers in a chill, lo-fi atmosphere."
                    },
                    {
                        title: "Initial Template",
                        text: "The initial version offered a <strong>deliberately bland</strong> experience, with heavy inertia and an overall sense of sluggishness in the gameplay.\n\nThe exercise <strong>forbade modifying these parameters</strong>, so I chose to embrace them by steering the project towards a chill, lo-fi atmosphere, in order to offer a <strong>soothing experience</strong> rather than a boring one."
                    },
                    {
                        title: "Juice It",
                        text: "For the sake of continuity, moving the chalk allows you to draw directly in-game, a mechanic also carried over into the <strong>main menu</strong> with the mouse.\n\nThe whole experience is supported by <strong>visual and audio feedback</strong> that stays subtle to preserve the balance of the experience rather than piling on excessive effects."
                    }
                ],
                mediaTexts: {
                    block1: { legend: 'Starting Template' },
                    block2: { captions: ['Juice & Feedback', 'Drawable Menu'] }
                }
            },
            "musclesrockets": {
                title: "MUSCLES & ROCKETS",
                subtitle: "Action Platformer",
                tags: ["Game Design", "Level Design", "UI/UX", "Art"],
                specs: { team: "6 Design - 1 Code - 1 Sound", context: "Academic", date: "March 2025", duration: "6 Weeks", engine: "Unity" },
                description: "This project focused on the 2.5D action-platformer genre, and it was also my first cross-disciplinary collaboration.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "Armed with a <strong>rocket launcher</strong>, the player must fight enemies while exploiting the generated recoil to propel themselves through platforming challenges."
                    },
                    {
                        title: "FTUE & Level Design",
                        text: "I designed and implemented the <strong>game's first level</strong>, so I was <strong>tasked with introducing the core mechanic</strong> of rocket jumping.\n\nThe level alternates between learning situations and initial skill tests, gradually guiding the player towards mastering the mechanic."
                    },
                    {
                        title: "Readability and Feedback",
                        text: "The player has a <strong>magazine</strong> of four rockets, fully reloaded upon touching the ground.\n\nI completely <strong>designed and implemented</strong> a display integrated directly onto the character, allowing the player to stay focused on the action."
                    }
                ],
                mediaTexts: {
                    block1: { captions: ['Level 1 Layout', 'RocketJump : Discovery', 'RocketJump : Learning', 'RocketJump : Mastery'] }
                }
            },
            "screenshakelab": {
                title: "SCREEN SHAKE LAB",
                subtitle: "Interactive Tool",
                tags: ["Tool", "Game Feel", "UI/UX", "Programming", "Art"],
                specs: { team: "Solo", context: "Personal", date: "March 2026", duration: "1 Week", engine: "Unity" },
                description: "An interactive tool designed for designers and developers, allowing them to experiment with, tweak, and understand all the nuances of screen shakes.",
                blocks: [
                    {
                        title: "Pedagogy",
                        text: "Screen shake is a much deeper mechanic than it seems, and its impact on <strong>game feel</strong> is immense.\nI wanted to create a space where you can <strong>experiment</strong> in real time to grasp every nuance. The user is guided by a dynamic <strong>help panel</strong> that adapts to the hovered setting to explain its purpose. I also added several presets so the user can draw inspiration from them and break down how they are built."
                    },
                    {
                        title: "UI / UX",
                        text: "For the interface, the challenge was to expose numerous parameters and pieces of information on screen without obstructing the view, with the goal of offering the best possible perception of the shake.\n\nSeveral design choices were made with this in mind. For example, <strong>the button that triggers the shake is diegetic</strong> and placed in the center of the room to naturally force the user to anchor themselves in the 3D space at the moment of the shake, in order to <strong>feel it better.</strong>"
                    }
                ]
            },
            "groovexe": {
                title: "GROOVEXE",
                subtitle: "Rhythm Game",
                tags: ["Game Design", "Level Design"],
                specs: { team: "2 Design - 3 Code - 4 Art - 1 Sound", context: "Game Jam", date: "September 2026", duration: "4 Days", engine: "Unity" },
                description: "GroovExe was created during a game jam hosted at ISART Digital on the theme \"footprint\", and won the Players' Choice award.",
                blocks: [
                    {
                        title: "Pitch",
                        text: "In GroovExe, you play as a young girl trying to protect her digital footprint while <strong>hacking</strong> other people's data, to the <strong>music</strong>!"
                    },
                    {
                        title: "Game Design",
                        text: "The goal I set for myself was to find <strong>a strong and effective rhythm game mechanic</strong> that would let the player live out the <strong>stereotypical fantasy of the prodigy hacker</strong>.\n\nI therefore decided to take the concept of Osu! and <strong>remove the mouse</strong>, meaning playing <strong>solely with the keyboard</strong>, which made the game more accessible to players and better scoped for the jam format."
                    }
                ]
            }
        }
    }
};

// =========================================
// Maintien de la compatibilité pour éviter que le site casse 
// si certains éléments font encore appel aux variables d'origine
// =========================================
const siteTexts = translations.fr.siteTexts;
const bioTextContent = translations.fr.bioTextContent;
const projectTexts = translations.fr.projectTexts;
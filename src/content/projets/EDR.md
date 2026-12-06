---
title: "SSM pour l'EDR : analyser les séquences d'événements système"
description: Détection de comportements malveillants sur des postes Linux, à partir des appels système capturés par eBPF et analysés en temps réel par un State Space Model.
date: 2026-12-01
code: https://github.com/thao-samyn/thao-samyn.github.io
tags: [eBPF, SSM, Série temporelle,  ONNX, Kafka, LID-DS]
draft: true
---

#### Contexte

Les EDR classiques reposent surtout sur des règles et des signatures, qui ratent les attaques inédites. [Pourquoi ce projet : cadre (stage, études, perso), problème visé.] L'idée : traiter l'activité d'un poste comme une série temporelle d'appels système et apprendre à reconnaître ce qui s'écarte du comportement normal.

#### Architecture

1. **Capture** : un agent eBPF écrit en [langage] collecte les appels système [lesquels / avec quels champs] directement dans le noyau.
2. **Transport** : les événements sont publiés dans Kafka, ce qui découple la capture de l'analyse.
3. **Modèle** : un SSM ([Mamba / S4 / autre]) analyse les séquences d'événements par [fenêtres de N appels / processus / autre].
4. **Inférence** : le modèle est exporté en ONNX pour tourner [sur le poste / côté serveur] en [X ms par séquence].

#### Données et résultats

Entraînement et évaluation sur LID-DS 2021 (appels système Linux, [N] scénarios d'attaque).

- [Métrique principale, ex. taux de détection : X %]
- [Faux positifs : X par heure / taux de X %]
- [Comparaison : baseline LSTM / Transformer, gain de X]

[Validation complémentaire sur mes propres captures avec Atomic Red Team, si fait.]

#### Ce que j'ai appris

- [Une difficulté technique et comment tu l'as résolue]
- [Ce qui t'a surpris dans les résultats]
- [Ce que tu ferais autrement / prochaine étape]

---
title: "SSM pour l'EDR : analyser les séquences d'événements système"
description: Détection de comportements malveillants sur des postes Linux, à partir des appels système capturés par eBPF et analysés en temps réel par un State Space Model.
date: 2026-12-01
tags: [eBPF, Kafka, SSM, Séries temporelles, ONNX, LID-DS]
draft: false
---

#### Contexte

Les EDR classiques reposent surtout sur des règles et des signatures, qui ratent les attaques inédites. L'idée : traiter l'activité d'un poste comme une série temporelle d'appels système, et apprendre à reconnaître ce qui s'écarte du comportement normal.

#### Architecture

1. **Capture** : un agent eBPF collecte les appels système directement dans le noyau.
2. **Transport** : les événements sont publiés dans Kafka, ce qui découple la capture de l'analyse.
3. **Modèle** : un State Space Model analyse les séquences d'événements.
4. **Inférence** : le modèle est exporté en ONNX pour une inférence en temps réel.

#### Données

Entraînement et évaluation sur LID-DS 2021, un jeu de données d'appels système Linux enregistrés sur des services soumis à des scénarios d'attaque réels.

*Projet en cours : les résultats seront ajoutés ici.*

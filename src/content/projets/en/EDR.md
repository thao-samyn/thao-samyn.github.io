---
title: "SSMs for EDR: analysing sequences of system events"
description: Detecting malicious behaviour on Linux hosts, from system calls captured with eBPF and analysed in real time by a State Space Model.
date: 2026-12-01
tags: [eBPF, Kafka, SSM, Time series, ONNX, LID-DS]
draft: false
---

#### Context

Traditional EDRs rely mostly on rules and signatures, which miss novel attacks. The idea: treat a host's activity as a time series of system calls, and learn to recognise what deviates from normal behaviour.

#### Architecture

1. **Capture**: an eBPF agent collects system calls directly in the kernel.
2. **Transport**: events are published to Kafka, which decouples capture from analysis.
3. **Model**: a State Space Model analyses the sequences of events.
4. **Inference**: the model is exported to ONNX for real-time inference.

#### Data

Trained and evaluated on LID-DS 2021, a dataset of Linux system calls recorded on services subjected to real attack scenarios.

*Work in progress: results will be added here.*

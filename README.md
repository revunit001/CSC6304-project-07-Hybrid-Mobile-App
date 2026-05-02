# CSC6304 Week 7 Project  
## ST71 QA Inspection Helper
### Michael W. Smith

## Overview

This project was made with "React Native with Expo" as a cross-platform hybrid mobile application. I selected React Native mainly because I used React in a previous project, but it does allow one shared TypeScript codebase to run on Android, iOS, and web platforms while still using native mobile components.

This app represents the front-end prototype of a tool that could evolve into a production system for my workplace at Scheidt & Bachmann. It simulates a mobile checklist that a quality assurance (QA) technician could use to prove inspection checkpoints have/have not been satisfied for two stages of mechanical inspections of the ST71 ticket vending machines. 

---

## Features

- Cross-platform support (Android, iOS, Web)
- Two inspection phases:
  - Mechanical Inspection 1
  - Mechanical Inspection 2
- Serial Number input
- QA technician name input
- Pass / Fail / Open status buttons
- Live inspection summary:
  - Passed items
  - Failed items
  - Remaining items
  - Overall status
- Notes section for defects or follow-up actions
- Reset current inspection button

---

## Why I Chose This Project

I wanted to build something connected to my professional experience in manufacturing quality assurance. This project demonstrates how hybrid mobile apps can solve real business problems by digitizing paper/manual inspection processes. The current process uses paper checklists, with notes later transferred into the company ERP system (SAP).

---

## Setup Instructions

Install dependencies:


npm install

Run development server:
npx expo start --tunnel

Start your android emulator before running Expo

Then choose:

"a" for Android Emulator
scan QR code for iPhone using Expo Go app (NOTE: I only could get this working via --tunnel)
"w" for Web

Android APK build:
npx expo run:android

Expected APK output:
android/app/build/outputs/apk/debug/app-debug.apk

### Android screenshot 
(used snippet tool because the Android Studio screenshot would not transfer to my clipboard)

![Android Screenshot](snapshot1.png)

### iPhone

![iPhone Screenshot](screenshot3.png)

### Web

![Web Screenshot](screenshot2.png)

## What I Learned

Through this project I learned:

- How React Native uses state-driven UI updates
- How Expo simplifies mobile development workflows
- How one codebase can target multiple platforms
- How mobile apps can be prototyped quickly for real workplace use cases
- How to test applications across Android, iOS, and web environments

## Repository
https://gitlab.com/csc6304/2026/spring/michael-smith/project-week-7.git


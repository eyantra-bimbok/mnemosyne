# Project Mnemosyne: Biometric-Adaptive Volumetric Reminiscence

Project Mnemosyne is a novel architectural framework for a "Living Memory Gallery" designed for neurocognitive therapy (dementia and Alzheimer's). It utilizes 3D Gaussian Splatting to reconstruct photorealistic, navigable volumetric environments that adapt in real-time to a user's biometric state.

## 🌟 Features

- **Volumetric Rendering**: High-fidelity 3D scenes using Gaussian Splatting (3DGS).
- **Biometric Adaptability**: Real-time visual and auditory shifts (lighting, vignette, audio) based on user stress levels.
- **AI Voice Reminiscence**: Interactive "Memory Orbs" that trigger AI-generated voice narrations using ElevenLabs (with built-in browser TTS fallback).
- **Caregiver Dashboard**: A "Simulator Mode" HUD for monitoring patient stress and managing memory triggers.

## 🛠 Tech Stack

- **Frontend**: React, React Three Fiber (R3F), Three.js, @mkkellogg/gaussian-splats-3d, Zustand, Tailwind CSS.
- **Backend**: Node.js, Express, Axios (ElevenLabs API Proxy).
- **AI/ML**: ElevenLabs (Voice Cloning/Synthesis), Gaussian Splatting.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd mnemosyne
   ```

2. **Setup Backend**:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Add your ElevenLabs API Key to .env (Optional)
   npm start
   ```

3. **Setup Frontend**:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

## 📖 Usage

1. **Patient View**: Navigate the 3D room using your mouse. Look for floating "Memory Orbs".
2. **Caregiver HUD**: Use the slider in the top-left corner to simulate heart rate variability (HRV) and stress levels.
3. **Add Memory**: Toggle "Add Memory" mode, click a point in the room, and enter a title/story to create a new interactive trigger.

## 📜 Hackathon Status

This project was built for the Virtual Art Gallery Hackathon. 
- **Phase 1 (Splat Pipeline)**: COMPLETED
- **Phase 2 (Memory Layer)**: COMPLETED
- **Phase 3 (Biometric Layer)**: COMPLETED (Simulated)
- **Phase 4 (Multiplayer)**: IN PROGRESS

## 📄 License

MIT

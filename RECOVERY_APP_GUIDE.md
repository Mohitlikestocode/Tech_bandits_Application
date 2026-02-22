# ✈️ Flight Recovery Mobile Application Guide

This project has been transformed from a Streamlit website into a full-featured mobile application using **React Native** and **Expo**.

## 🚀 How to Run

### 1. Start the Backend & Mobile Server
Run the starter script in the root directory:
```powershell
./start_app.ps1
```
This will:
- Start the **FastAPI** backend on `http://localhost:8000`.
- Start the **Expo** development server for the mobile app.

### 2. View the App on Your Phone
1. Install the **Expo Go** app on your iOS or Android device.
2. Ensure your phone and computer are on the **same Wi-Fi network**.
3. Scan the QR code displayed in your terminal.

> **Note:** If using a physical device, you must update the `API_BASE_URL` in `mobile_app/constants/Config.ts` to your computer's local IP address (e.g., `http://192.168.1.100:8000`).

## 📱 Features

- **AI Chat Assistant:** Natural language search for flights and recovery options.
- **Disruption Recovery:** Direct entry for cancelled flights to find instant alternatives.
- **Smart Ranking:** Flights are ranked based on price, weather risk, delay risk, and seat availability.
- **Explainability:** Click "Why this flight?" on any card to see the AI's reasoning.
- **Multi-language Support:** Choose from 9+ languages (English, Hindi, etc.).
- **Live Data Sync:** Sync real-time aircraft data from the OpenSky Network directly in the app.

## 🛠 Tech Stack

- **Frontend:** React Native, Expo, Lucide Icons, Reanimated.
- **Backend:** FastAPI, Python, SQLite.
- **Logic:** LangGraph-style agent architecture, Custom Ranking Engine.

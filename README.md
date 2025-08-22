# CrowdWise - AI-Powered Crowd & Disaster Management

CrowdWise is a cutting-edge command center dashboard designed for real-time crowd monitoring and disaster management. Built with Next.js, Genkit, and a modern tech stack, this application provides actionable intelligence to ensure public safety during large-scale events.

## Features

-   **Live Crowd Heatmap**: A dynamic Leaflet map visualizes real-time crowd density using color-coded hotspots, showing congestion levels at a glance.
-   **Interactive Evacuation Routing**: Suggests and draws the safest evacuation routes on the map, distinguishing between safe (green) and congested (red) paths based on AI analysis.
-   **Crowd Analysis per Checkpoint**: Allows operators to upload an image of a crowd at any checkpoint, and an AI model will analyze it to estimate the number of people and classify the density level.
-   **Predictive & Live Alerts**:
    -   Features a scrolling marquee for high-priority alerts to ensure critical information is never missed.
    -   Automatically generates alerts when crowd density at a checkpoint is classified as 'high' or 'critical'.
    -   Allows manual generation of predictive alerts based on simulated data trends.
-   **AI-Driven Incident Reporting**: With a single click on an alert, operators can generate a detailed incident report, including a summary, priority level, and AI-suggested action steps for response teams.
-   **Audio Announcements**: Critical alerts can be converted to speech and played as an audio announcement directly from the dashboard.
-   **Social Media Monitoring**: An AI-powered tool analyzes text from simulated social media posts to detect potential issues like overcrowding, medical emergencies, or safety concerns.
-   **AI Resource Allocation**: Provides intelligent suggestions for deploying security and medical teams based on the current locations of crowd hotspots.
-   **Emergency Services Display**: Operators can toggle the visibility of nearby hospitals, police stations, and fire stations on the map to coordinate emergency responses.
-   **Trend Analysis**: A historical bar chart displays crowd density trends over time, helping to anticipate peak hours and potential bottlenecks.
-   **Location Search**: A functional search bar allows operators to quickly find and center the map on any checkpoint or hotspot.
-   **Secure Authentication**: User authentication and account management are handled by Clerk, providing a secure and simple login experience and an account page for users to manage their profiles.

## How to Use

The application is designed as an all-in-one dashboard for a command center operator.

1.  **Monitor the Heatmap**: The central panel displays the live heatmap. Hover over hotspots to see details on density and severity.
2.  **Analyze a Checkpoint**: In the "Crowd Analysis" card, click "Upload Image" for any checkpoint, select a crowd photo, and the AI will provide an instant analysis. If density is high, a new alert is created.
3.  **Manage Alerts**: View incoming alerts in the "Live Alerts" panel. High-severity alerts will also scroll across the top of the screen. Click the file icon on an alert to generate an incident report.
4.  **Suggest Evacuation Routes**: In the "Evacuation Route Suggestion" card, enter a start and end location (e.g., "Checkpoint 3" to "Exit 5") and click "Suggest Routes." The AI will recommend the safest path and draw it on the map.
5.  **Analyze Social Media**: In the "Social Media Monitoring" card, paste text from a social media post and click "Analyze Post" to assess it for potential threats.
6.  **Allocate Resources**: Click the "Suggest Resource Placements" button in the "AI Resource Allocation" card to get optimal deployment locations for security and medical teams based on live data.
7.  **Find Locations**: Use the search bar in the header to quickly pan the map to a specific location.
8.  **View Emergency Services**: Use the buttons in the "Emergency Services" card to toggle the visibility of hospitals, police, and fire stations on the map.

## Technology Stack

-   **Frontend**: Next.js, React, TypeScript
-   **AI/Backend**: Google Genkit (for all AI-powered flows)
-   **UI**: ShadCN UI, Tailwind CSS, Lucide Icons
-   **Mapping**: Leaflet, React-Leaflet
-   **Authentication**: Clerk
-   **Charts**: Recharts

## Getting Started with Development

This project is a Next.js application. The main user interface is located in `src/components/dashboard.tsx`. The AI logic is handled by Genkit flows in the `src/ai/flows/` directory.

To run the project locally:

1.  Install dependencies: `npm install`
2.  Set up your environment variables in a `.env` file.
3.  Run the development server: `npm run dev`

---

# CareerCompass: Your AI Career Co-Pilot

**Tagline:** Navigate Your Career with AI-Powered Clarity.

CareerCompass is a modern, AI-powered web application designed to help students and young professionals navigate the complexities of career choices. By providing personalized insights and actionable guidance, it transforms user input into a dynamic and interactive career roadmap.

## Key Features

- **Personalized Career Roadmap**: Generates multiple career path recommendations based on a user's academic background, interests, skills, and personality traits.
- **Mistake-Aware Guidance**: Provides actionable advice to help users overcome self-identified weaknesses like procrastination or lack of confidence.
- **AI Career Simulator**: Allows users to explore "what-if" scenarios by simulating a switch from one career path to another, outlining potential risks and required skills.
- **Interactive Career Chat**: An AI-powered chat agent that offers conversational advice, answers career-related questions, and can even look up potential job titles.
- **Parental Support Guide**: Generates a tailored guide for parents to help them understand and support their child's recommended career path.
- **Responsive & Modern UI**: A clean, professional, and fully responsive user interface built with the latest web technologies.

## Tech Stack

This project is built with a modern and powerful set of technologies:

- **Framework**: **Next.js** (using the App Router)
- **Language**: **TypeScript**
- **UI Components**: **ShadCN/UI**
- **Styling**: **Tailwind CSS**
- **Generative AI**: **Genkit** with the **Google AI (Gemini)** plugin
- **Forms**: **React Hook Form** with **Zod** for schema validation
- **Animations**: **Framer Motion**
- **Icons**: **Lucide React**

## Getting Started

To get this project up and running on your local machine, follow these simple steps.

### Prerequisites

- You need to have [Node.js](https://nodejs.org/en) (v18 or later) and a package manager like `npm` or `yarn` installed.
- You will need a **Google AI (Gemini) API Key** to run the AI features.

### Local Installation

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/your-username/your-repository-name.git
    cd your-repository-name
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Set Up Environment Variables**:
    - Create a new file named `.env.local` in the root of your project.
    - Add your Gemini API key to this file:
      ```
      GEMINI_API_KEY=your_api_key_here
      ```

4.  **Run the Development Server**:
    - You need to run two processes in separate terminals.

    - **Terminal 1: Start the Next.js App**
      ```bash
      npm run dev
      ```
      Your application will be available at [http://localhost:9002](http://localhost:9002).

    - **Terminal 2: Start the Genkit AI Flows**
      ```bash
      npm run genkit:dev
      ```
      This starts the Genkit server that the Next.js app communicates with for all AI functionalities.

You are now all set to explore CareerCompass on your local machine!

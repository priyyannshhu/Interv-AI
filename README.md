# IntervAI 🚀

**Live Demo:** [https://intervai-beige.vercel.app/](https://intervai-beige.vercel.app/)

Your Personal AI Interview Coach - Double your chances of landing that job offer with AI-powered mock interviews and instant feedback.

## 🌟 Features

- **Realistic Mock Interviews** - Simulate real job interviews with tailored questions
- **AI-Powered Feedback** - Get personalized feedback on your responses
- **Progress Tracking** - Monitor your improvement with detailed reports
- **Voice Recognition** - Practice speaking naturally with speech-to-text
- **Multiple Interview Types** - Technical, behavioral, and mixed interviews
- **Secure Authentication** - User management with Clerk
- **Responsive Design** - Works seamlessly across all devices

## 🛠️ Tech Stack

- **Frontend:** Next.js, React, Tailwind CSS
- **Authentication:** Clerk
- **Database:** Neon PostgreSQL with Drizzle ORM  
- **AI Integration:** Google Gemini API
- **Speech Recognition:** React Speech Recognition
- **Payments:** Stripe Integration
- **Deployment:** Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (Neon)
- Clerk account for authentication
- Google Gemini API key
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/intervai.git
   cd intervai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:

   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key

   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
   NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/

   # Database
   NEXT_PUBLIC_DRIZZLE_DB_URL=your_neon_postgresql_connection_string

   # AI Integration
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key

   # App Configuration
   NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT=5
   NEXT_PUBLIC_INFORMATION=🎤 Enable your webcam and microphone to start your AI-generated mock interview. You'll be asked 5 questions, and receive a detailed feedback report at the end. Note: We never record your video. You can disable camera access anytime.
   NEXT_PUBLIC_QUESTION_NOTE=Click on Record Answer when you want to answer the question. At the end of interview we will give you the feedback along with correct answer for each question and your answer to compare it.
   ```

4. **Run database migrations**
   ```bash
   npm run db:push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📱 Application Structure

### Pages Overview

#### 🏠 **Home Page** (`/`)
- Landing page with feature highlights
- Call-to-action buttons
- Navigation to dashboard and other sections

#### 📊 **Dashboard** (`/dashboard`)
- Create new mock interviews
- View previous interview history
- Quick access to start interviews

#### ➕ **New Interview** (`/dashboard/new`)
Form to create customized interviews:
- Job Role/Position
- Job Description/Tech Stack
- Years of Experience

#### 🎯 **Interview Session** (`/dashboard/interview/[id]`)
- Pre-interview setup and information
- Camera and microphone permissions
- Interview configuration details

#### 🎤 **Live Interview** (`/dashboard/interview/[id]/start`)
- 5 AI-generated questions
- Voice recording functionality
- Real-time question navigation
- 1-minute auto-stop per question

#### 📈 **Feedback Report** (`/dashboard/interview/[id]/feedback`)
- Detailed AI analysis of responses
- Rating system (1-5 scale)
- Comparison with ideal answers
- Improvement suggestions

#### 💎 **Upgrade** (`/upgrade`)
- Pricing plans comparison
- Stripe payment integration
- Feature comparisons

#### ❓ **How It Works** (`/how-it-works`)
- Step-by-step guide
- Process explanation
- Getting started instructions

#### 👥 **About Us** (`/about-us`)
- Mission and story
- Social media links
- Contact information

## 🔧 Key Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-speech-kit": "^3.0.1",
    "@clerk/nextjs": "latest",
    "drizzle-orm": "latest",
    "@neondatabase/serverless": "latest",
    "stripe": "latest",
    "tailwindcss": "latest"
  }
}
```

## 🎯 Core Features Implementation

### Speech Recognition
- Uses React Speech Recognition for voice-to-text
- 1-minute recording limit per question
- Real-time transcription feedback

### AI Integration
- Google Gemini API for question generation
- Contextual questions based on job role and experience
- Intelligent feedback analysis

### User Management
- Clerk authentication system
- Secure user sessions
- Profile management

### Database Schema
- User profiles and preferences
- Interview sessions and responses
- Feedback and ratings storage

## 📦 Deployment

The application is deployed on Vercel. For your own deployment:

1. **Connect your repository to Vercel**
2. **Add environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy

## 🔒 Privacy & Security

- **No video recording** - We only process audio for transcription
- **Secure authentication** with Clerk
- **Data encryption** for all sensitive information
- **User control** over camera and microphone access

## 💳 Pricing Plans

### Free Plan
- ✅ 3 Free Mock Interviews
- ✅ Unlimited Retake Interviews
- ❌ Practice Questions
- ❌ Email Support

### Monthly Plan (₹199/month)
- ✅ 3 Free Mock Interviews
- ✅ Unlimited Retake Interviews
- ✅ Practice Questions
- ✅ Email Support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support and questions, please contact through the social links provided in the About Us section.

---

**Built with ❤️ by Priyanshu** | **Powered by AI** | **Logo by Logoipsum.com**

# BajajFinserv - BFHL API

**Production-ready REST API for placement shortlisting evaluation**

## Features

- 🚀 5 Core Operations: Fibonacci, Prime Numbers, LCM, HCF, AI Integration
- ✅ Strict Input Validation & Error Handling
- 🤖 Google Gemini AI Integration (gemini-2.5-flash)
- 📦 Clean Architecture (Controllers, Routes, Services, Utils)
- 📊 Comprehensive Response Format
- 🔒 Environment-based Configuration
- ⚡ Production-Ready (npm start && deploy)

## Quick Start

### Prerequisites
- Node.js (LTS) and npm
- Google Gemini API Key (free at [Google AI Studio](https://aistudio.google.com/apikey))

### Installation

```bash
# Clone the repository
git clone https://github.com/AkshitSalwan/BajajFinserv.git
cd BajajFinserv

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY and OFFICIAL_EMAIL
```

### Running

```bash
npm start
# Server runs on http://localhost:3000
```

## API Endpoints

### Health Check
```http
GET /health
```

Response:
```json
{
  "is_success": true,
  "official_email": "your-email@example.com"
}
```

### BFHL Operations
```http
POST /bfhl
```

#### 1. Fibonacci Sequence
Request: `{"fibonacci": 5}`
Response: `{"is_success": true, "official_email": "...", "data": [0, 1, 1, 2, 3]}`

#### 2. Prime Numbers
Request: `{"prime": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}`
Response: `{"is_success": true, "official_email": "...", "data": [2, 3, 5, 7]}`

#### 3. LCM (Least Common Multiple)
Request: `{"lcm": [4, 6, 8]}`
Response: `{"is_success": true, "official_email": "...", "data": 24}`

#### 4. HCF (Highest Common Factor)
Request: `{"hcf": [12, 18, 24]}`
Response: `{"is_success": true, "official_email": "...", "data": 6}`

#### 5. AI Response
Request: `{"ai": "What is the capital of France?"}`
Response: `{"is_success": true, "official_email": "...", "data": "paris"}`

## Validation Rules

- **Fibonacci**: Non-negative integer (0-100)
- **Prime**: Array of positive integers (non-empty)
- **LCM/HCF**: Array of positive integers (non-empty)
- **AI**: Non-empty string (max 500 chars)
- **Request**: Exactly one operation key required

## Project Structure

```
src/
├── controllers/    # Request handlers
├── routes/         # API routes
├── services/       # Business logic (math, AI)
└── utils/          # Input validators
server.js          # Entry point
package.json       # Dependencies
.env.example       # Environment template
```

## Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy from project directory**
   ```bash
   vercel
   ```
   - Follow the prompts to link your GitHub account
   - Select your project folder
   - Accept default settings

3. **Set Environment Variables**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Select your project
   - Go to Settings → Environment Variables
   - Add:
     - `GEMINI_API_KEY` = your API key
     - `OFFICIAL_EMAIL` = your email
     - `NODE_ENV` = production

4. **Deploy**
   - Vercel automatically deploys on `git push`
   - Your API runs at: `https://your-project-name.vercel.app`

### Render / Railway

1. Push to GitHub
2. Connect repository in deployment platform
3. Set environment variables:
   - `GEMINI_API_KEY` (from Google AI Studio)
   - `OFFICIAL_EMAIL` (your email)
   - `NODE_ENV` = production

## Tech Stack

- **Runtime**: Node.js (LTS)
- **Framework**: Express.js
- **AI**: Google Generative AI (gemini-2.5-flash)
- **Environment**: dotenv

## License

MIT

---

**Ready for production deployment** ✅

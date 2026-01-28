# Pastebin-Lite

A modern, secure, and ephemeral text sharing application built with Next.js 14 and MongoDB. created for an assessment.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green)

## 🌟 Features

- **Instant Sharing**: Create pastes and get a shareable URL instantly.
- **Auto-Expiration**: Set pastes to expire after a specific time (TTL).
- **View Limits**: Restrict pastes to be viewable only a set number of times.
- **Secure**: Automatic HTML escaping to prevent XSS attacks.
- **Atomic Counting**: Robust view counting logic that handles concurrent requests.

## � Quick Start (Run Locally)

Follow these steps to get the app running on your machine:

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account (Free Tier is fine).

### 2. Clone & Install
```bash
git clone https://github.com/yourusername/pastebin-lite.git
cd pastebin-lite
npm install
```

### 3. Configure Database
1.  Copy the example environment file:
    ```bash
    cp .env.local.example .env.local
    ```
    *(On Windows, just rename or copy-paste the file manually)*

2.  Open `.env.local` and add your MongoDB Connection String.
    ```env
    MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/pastebin?retryWrites=true&w=majority
    ```
    > **Need help getting this string?** See the detailed [MongoDB Setup Guide](SETUP_MONGODB.md) in this repo.

### 4. Run the App
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 How to Run Tests

This application supports **Deterministic Time Testing** for validating expiry logic.

1.  Set `TEST_MODE=1` in your `.env.local`.
2.  Send requests with a custom header to simulate time travel:
    ```bash
    # Check if paste is valid at a specific timestamp (milliseconds)
    curl -H "x-test-now-ms: 1735689600000" http://localhost:3000/api/pastes/your-paste-id
    ```

## 🛠️ Tech Stack & Design

- **Framework**: [Next.js 14 App Router](https://nextjs.org/) for server-side rendering and API routes.
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas) for persistent storage.
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for a clean, responsive UI.
- **Deployment**: Optimized for Vercel Serverless Functions.

### Why MongoDB?
- **TTL Indexes**: MongoDB handles data expiration natively, so we don't need cron jobs to clean up old pastes.
- **Atomic Updates**: `findOneAndUpdate` ensures that View Limits are strictly enforced, even if two users click the link at the exact same millisecond.

## ☁️ Deployment

The easiest way to deploy is with Vercel:

1.  Push this repo to GitHub.
2.  Import project to Vercel.
3.  Add `MONGODB_URI` in Vercel's Environment Variables settings.
4.  Deploy!

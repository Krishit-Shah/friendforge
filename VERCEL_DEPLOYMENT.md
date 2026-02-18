
# FriendForge - Vercel Deployment

This project is configured for deployment on Vercel with direct serverless API support.

## 1. Prerequisites

- **Vercel CLI**: Make sure you have Vercel CLI installed globally.
  ```sh
  npm i -g vercel
  ```

- **Environment Variables**:
  The project requires the following environment variables. Add them in your Vercel Project Settings (or in `.env` for local testing):

  - `GMAIL_APP_PASSWORD` (Required): App Password for the Gmail account sending emails.
  - `CONTACT_EMAIL` (Optional): The email address to send from/to (default: friendforge.in@gmail.com).

## 2. Local Development (Recommended)

To run the frontend AND the serverless functions (API) together locally just like in production, it is highly recommended to force the server to listen on port 3000 to avoid port binding conflicts.

**Command:**
```sh
vercel dev --listen 3000
```

- **Frontend URL**: `http://localhost:3000`
- **API URL**: `http://localhost:3000/api/contact`

> **Note**: Do **NOT** use `npm run dev` or click the `localhost:8080` link provided by Vite. Those will only run the frontend without the API backend. Always use the `vercel dev` URL (port 3000).

## 3. Deployment

To deploy to Vercel:

1.  **Login to Vercel**:
    ```sh
    vercel login
    ```

2.  **Deploy to Preview**:
    ```sh
    vercel
    ```
    Follow the prompts to link the project.

3.  **Deploy to Production**:
    ```sh
    vercel --prod
    ```

## 4. Troubleshooting Local Development

If `vercel dev` is behaving unexpectedly (API 404s, hanging requests, or "Sending..." updates forever):

1.  **Stop all running servers** (Ctrl+C).
2.  **Clear the Vercel cache**:
    ```sh
    rm -r -force .vercel
    ```
    *(On Mac/Linux: `rm -rf .vercel`)*
3.  **Ensure Port 3000 is free**:
    Kill any lingering Node processes if necessary.
4.  **Run with Listen Flag**:
    ```sh
    vercel dev --listen 3000
    ```

## 5. Project Structure Overview

- **Frontend**: Vite + React (served as static assets by Vercel).
- **Backend/API**: Serverless functions in `api/` directory (handled automatically by Vercel).
  - `api/contact.js`: Handles contact form submissions and email sending.
- **Config**:
  - `vercel.json`: Routing configuration for SPA and API.
  - `vite.config.ts`: Frontend build configuration (includes proxy for local dev convenience, though port 3000 is preferred).

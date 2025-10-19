# Getting Started with Create React App

Music Sharing App (MERN)
=================================

This app lets you upload an MP3 file and share a link so others can download it. The backend stores file metadata in MongoDB and the raw file in Cloudinary; the frontend is a simple React UI with two pages: upload/share and download.

Setup (Windows PowerShell)
--------------------------

1) Backend (now inside this project at `music/server`)

- Go to `music/server/` and install deps
```
cd .\server
npm install
```
- Create `.env` from `.env.example` and set Cloudinary + MongoDB values. Example:
```
copy .env.example .env
```
- Start backend
```
npm start
```

2) Frontend

- In `music/`, install deps
```
cd ..\music
npm install
```
- (Optional) Create `.env` from `.env.example` if your backend URL differs
```
cp .env.example .env
```
- Start frontend
```
npm start
```

3) Run both (concurrently) from `music/`
```
npm run dev
```

Usage
-----
- Visit http://localhost:3000 to upload an MP3. After upload, copy the generated link and open it to download.

Deploying to Vercel (and fixing "Failed to fetch")
--------------------------------------------------
On Vercel, the React app is static. The API must be hosted separately (Render, Railway, Fly.io, your own server, etc.). If the frontend calls `http://localhost:5000` in production, the browser will fail with "Failed to fetch". Do this:

1) Deploy the backend in `server/` to a public URL
	- Provision environment variables (see `server/.env.example`):
	  - `PORT` (optional)
	  - `MONGO_URL`
	  - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
	- After deploy, note the backend base URL (e.g. `https://your-api.onrender.com`).

2) Configure the frontend build on Vercel
	- In Vercel Project Settings → Environment Variables, add:
	  - `REACT_APP_API_URL = https://your-api.onrender.com`
	- Redeploy the project.

3) Optional alternative: host API on the same domain
	- Use Vercel Serverless Functions or a separate domain and set up rewrites so `/api/*` proxies to your backend.
	- Then you can set `REACT_APP_API_URL = ''` and ensure relative calls like `/api/files` work.

Runtime diagnostics
-------------------
In production, the app shows a helpful error if it detects the API base is still pointing to `localhost`. If you see that message, set `REACT_APP_API_URL` correctly and redeploy.

Testing
-------
```
npm test
```

Notes
-----
- Only MP3 files are accepted (mimetype audio/mpeg or .mp3 extension).
- Backend endpoints:
	- POST /api/files (multipart form, field "file")
	- GET /api/files/:id
	- GET /api/files/:id/download (redirects to Cloudinary file URL)

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

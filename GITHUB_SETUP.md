# Connecting Jan's Plushie Paradise to GitHub

## 1. Install Git
Download and install Git from https://git-scm.com/downloads. Restart Visual Studio Code after installation.

## 2. Create a GitHub repository
1. Sign in at https://github.com.
2. Select **New repository**.
3. Name it `jans-plushie-paradise`.
4. Choose **Public** if your instructor needs to view it, or **Private** if you only want invited collaborators to access it.
5. For this existing project, leave **Add a README**, **.gitignore**, and **license** unchecked. The project already has its own files.
6. Select **Create repository** and keep the page open.

## 3. Open the project in VS Code
1. Extract this ZIP.
2. In VS Code, choose **File > Open Folder**.
3. Select the `PlushieParadise_2` folder (the folder containing `index.html`, `css`, `js`, and `images`).
4. Select **Terminal > New Terminal**.

## 4. Initialize Git and upload the project
Run these commands one at a time in the VS Code terminal:

```bash
git init
git add .
git commit -m "Initial commit - Jan's Plushie Paradise"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/jans-plushie-paradise.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username. Use the HTTPS repository URL shown on your newly created GitHub repository page. If Git asks you to sign in, follow the browser sign-in prompt.

## 5. Check the upload
Refresh your GitHub repository page. You should see `index.html`, the `css`, `js`, and `images` folders, and this guide.

## 6. Upload future changes
After editing your project, run:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

You can also use the **Source Control** icon in VS Code to review changed files, write a commit message, commit, and sync/push your changes.

## Notes
- Do not upload passwords, API keys, private customer data, or real account credentials.
- GitHub stores the source code; it does not automatically make this plain HTML website live on the internet. To publish it as a website, you can later enable **GitHub Pages** in the repository's **Settings > Pages**.
- For a school submission, confirm whether your instructor wants a public repository URL or a private repository invitation.

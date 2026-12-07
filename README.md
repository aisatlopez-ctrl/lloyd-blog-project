# The Learning Log

A responsive Computer Science student portfolio and blog built with plain HTML, CSS, and JavaScript. There is no build step or framework.

## Pages

- `index.html` — introduction, academic timeline, interests, and featured links.
- `journey.html` — four year-by-year academic reflections.
- `ojt.html` — three editable internship journal entries and a final reflection.
- `about.html` — personal introduction, education, skills, and career direction.
- `contact.html` — contact links and a validated contact form.

The bracketed prompts and example contact information are intentionally generic. Replace them with your own true experiences and public details before publishing. The OJT entries are writing prompts, not claims about experiences you have had. Replace the profile illustration at `assets/profile-placeholder.svg` with your own image if desired.

## Run locally

Open `index.html` in a browser, or start a local static server from this folder:

```powershell
py -m http.server 8000
```

Then visit <http://localhost:8000>. If `py` is not available, install Python or use another static file server. The contact form uses browser validation locally. To receive submissions after deployment, deploy the folder to Netlify and enable form notifications in the Netlify dashboard; Netlify detects the form from its HTML attributes.

## Git and GitHub

Git is not required to run the site. From this folder, initialize and make the first commit:

```powershell
git init
git add .
git commit -m "Create student journey blog website"
```

Create an empty repository on GitHub (do not initialize it with a README), then connect and push:

```powershell
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the example URL with your repository URL. For future changes, run `git add .`, `git commit -m "Describe your changes"`, and `git push`.

## Deploy

### Netlify

1. Push the project to GitHub using the instructions above.
2. In Netlify, choose **Add new site → Import an existing project**, authorize GitHub, and select the repository.
3. Leave the build command and publish directory blank (or use `.` as the publish directory). There is no build step.
4. Deploy the site. Netlify Forms can process the contact form; set up submission notifications under the site's form settings.
5. Add a custom domain if you have one. After updating the contact details and content, push changes to redeploy.

### Vercel

1. Import the GitHub repository in Vercel.
2. Choose **Other** as the framework preset and leave the build command blank.
3. Use `.` as the output directory and deploy.

The contact form markup is configured for Netlify Forms. Vercel static hosting does not process form submissions by itself; connect a form service or add a serverless endpoint before using the form there.

## Before publishing

- Replace bracketed prompts, example email, social profile URLs, and remaining placeholder details. The name is set to Lloyd Edrik D. Lopez.
- Review each blog prompt and write only about your own experiences.
- Remove skills or claims that do not reflect your background.
- Check that your contact links and public information are correct.
- For Netlify form submissions, verify form detection and notification settings after the first deploy.

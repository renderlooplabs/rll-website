# Security checks

Everything runs on GitHub in `.github/workflows/security.yml`, on every pull request, on every push to `main`, and every Monday at 07:00 UTC.

| Check | What it looks for | Fails when |
| --- | --- | --- |
| Package audit | Known problems in the packages we use (`npm audit`) | A high or critical problem is found |
| Code scan (Semgrep) | Risky patterns in our own code | A finding of the top severity is found |
| Secret scan (gitleaks) | Passwords and keys anywhere in the git history | Any secret is found |

Dependabot (`.github/dependabot.yml`) opens a pull request each Monday for newer packages and GitHub Actions. Security fixes get their own pull request straight away.

## Content security policy

GitHub Pages cannot send security headers, so `src/layouts/Base.astro` sets a policy in a `<meta>` tag. It blocks all scripts and outside requests. `npm run check` fails if a built page loses it.

## Turning on alerts (once, in GitHub)

Repo **Settings > Advanced Security**: switch on **Dependabot alerts** and **Dependabot security updates**. In your GitHub notification settings, tick **Actions** (failed workflows only) and **Dependabot alerts**.

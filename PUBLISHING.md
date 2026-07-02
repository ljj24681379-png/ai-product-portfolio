# Publishing Checklist

This package is ready to publish after a GitHub destination is provided.

## 1. Publish The Portfolio Repository

Create an empty public GitHub repository, for example:

```text
ai-product-portfolio
```

Then run:

```bash
git remote add origin https://github.com/<github-user>/ai-product-portfolio.git
git branch -M main
git push -u origin main
```

After pushing, pin the repository on the GitHub profile.

## 2. Package Structure To Verify On GitHub

The repository should show:

```text
README.md
PORTFOLIO_SELECTION.md
projects/proofos/
projects/orglens-agent/
projects/paper-format-copilot/
projects/trustops-rule-copilot/
projects/inspiration-map-ai/
profile/README.md
scripts/privacy-scan.mjs
```

## 3. Publish The GitHub Profile Homepage

GitHub profile pages are powered by a special repository whose name exactly matches the GitHub username.

Example:

```text
https://github.com/<github-user>/<github-user>
```

Copy the content from:

```text
profile/README.md
```

into that repository's root `README.md`, then commit and push it.

## 4. Required Checks Before Publishing

Run:

```bash
node scripts/privacy-scan.mjs
git status --short --branch
```

Expected result:

- privacy scan passes
- working tree is clean
- no private source files are included

## 5. Current Local Commit

Initial local commit:

```text
fcf7c80 Build anonymized AI portfolio package
```


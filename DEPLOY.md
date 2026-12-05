# Deploy notes (2026-12-05, Asia/Singapore)

The site was deployed through the Vercel connector. The files were uploaded with `upload_file`, then `create_deployment` made the deployment. There is no Git integration and no GitHub repo.

- Team: yamada-project (team_yVxWQhg1vhYIfwBCpPtlBSWN)
- Project: tokendesk-preview (prj_g6wGwDciMTRLktdExOl5986v6Zyd)
- Preview deployment: https://tokendesk-preview-nn9ala9dn-yamada-project.vercel.app (dpl_CqowzumrHaf8ZVcSKdVyeWmhEhNp)
- First deployment: dpl_2sAFFBUkiT37jBtCLAJrCmiyKpEB
  - Vercel auto-targeted it at production because it was the project's first deployment.
  - It received the alias https://tokendesk-preview-yamada-project.vercel.app. That is a vercel.app subdomain, not a custom domain.
- No custom domain is attached.
- Vercel Deployment Protection (Vercel Authentication) is on. Visitors who are not logged in get a 302 to the vercel.com login.

To redeploy:
1. Run `npm run build`.
2. Upload every file in `www/` (sha1 + size).
3. Call `create_deployment` with project `tokendesk-preview` and no target. That makes a preview deployment.

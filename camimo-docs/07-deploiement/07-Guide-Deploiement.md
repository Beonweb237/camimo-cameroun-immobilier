# GUIDE DE DEPLOIEMENT — CAMIMO.CM
**Version :** 1.0 | **Date :** 31 Mai 2026

---

## 1. PREREQUIS

### Logiciels requis
- Node.js >= 20.0.0
- npm >= 10.0.0
- Git
- Compte Vercel (gratuit suffit pour MVP)
- Compte PlanetScale (MySQL) ou Supabase (PostgreSQL)
- Compte Cloudflare (DNS + CDN)

---

## 2. DEPLOIEMENT FRONTEND (STATIQUE)

### Étape 1 : Cloner le projet
```bash
git clone https://github.com/camimo/cm-frontend.git
cd cm-frontend
npm install
```

### Étape 2 : Variables d'environnement
```bash
# .env.local
VITE_API_URL=https://api.camimo.cm/v1
VITE_APP_URL=https://camimo.cm
VITE_STRIPE_PUBLIC_KEY=pk_test_xxx
```

### Étape 3 : Build
```bash
npm run build
```
**Output :** Dossier `dist/` avec `index.html` et assets optimisés.

### Étape 4 : Déploiement Vercel
```bash
npm i -g vercel
vercel login
vercel --prod
```

**Configuration `vercel.json` :**
```json
{
  "routes": [{ "handle": "filesystem" }, { "src": "/.*", "dest": "/index.html" }],
  "headers": [
    { "source": "/assets/(.*)", "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] }
  ]
}
```

---

## 3. DEPLOIEMENT BACKEND

### Étape 1 : Base de données (PlanetScale)
```bash
# Installer CLI
npm install -g planetscale

# Se connecter
pscale auth login

# Créer la base
pscale database create camimo-db --region eu-west

# Pousser les migrations
npx drizzle-kit push:mysql
```

### Étape 2 : Variables d'environnement backend
```bash
# .env
DATABASE_URL=mysql://user:pass@host.camimo-db/pscale.com/camimo
REDIS_URL=rediss://default:pass@host.upstash.io:6379
JWT_SECRET=votre-secret-super-securise-64-caracteres
JWT_REFRESH_SECRET=un-autre-secret-different-64-caracteres
OM_API_KEY=orange-money-api-key
MOMO_API_KEY=mtn-momo-api-key
S3_ENDPOINT=https://xxx.r2.cloudflarestorage.com
S3_ACCESS_KEY=xxx
S3_SECRET_KEY=xxx
RESEND_API_KEY=re_xxx
```

### Étape 3 : Déploiement Vercel Functions
```bash
vercel --prod
```

---

## 4. CONFIGURATION DNS (Cloudflare)

| Type | Nom | Valeur | TTL |
|------|-----|--------|-----|
| A | @ | Vercel IP | Auto |
| CNAME | www | camimo.cm | Auto |
| CNAME | api | api-camimo.vercel.app | Auto |

**Règles Cloudflare :**
- SSL/TLS : Full (strict)
- Always Use HTTPS : ON
- Brotli : ON
- Auto Minify : JS + CSS + HTML

---

## 5. CI/CD PIPELINE (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy CAMIMO
on:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build
  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: vercel/action-deploy@v1
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 6. CHECKLIST POST-DEPLOIEMENT

- [ ] Site accessible sur camimo.cm
- [ ] HTTPS actif et certificat valide
- [ ] API répond sur api.camimo.cm
- [ ] Connexion/inscription fonctionnelle
- [ ] Recherche avec filtres opérationnelle
- [ ] Upload d'images fonctionnel
- [ ] Paiements OM et MoMo testés
- [ ] Emails transactionnels reçus
- [ ] Rate limiting actif
- [ ] Sentry configuré pour erreurs
- [ ] Analytics Vercel actif
- [ ] Backup DB automatique configuré

---

*Déploiement complet estimé : 2-3 heures pour un développeur expérimenté.*

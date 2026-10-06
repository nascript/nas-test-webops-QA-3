# nas-test-webops-QA-3

Fixture repo buat tes integrasi deploy on-premise webops: **multi-service app**,
compose file-nya pakai nama standar `docker-compose.yml` (bukan varian `.public.yml`).

2 service, keduanya single-stage (nggak ada `kanikoTarget`), nggak ada `build.args`:
- `frontend` — punya `ports:` (harus kedeteksi exposed).
- `backend` — nggak ada `ports:` (harus NGGAK masuk nodeportMap).

Baseline sederhana buat mastiin jalur "docker-compose.yml biasa ketemu & services
di-breakdown dengan benar" (bukan lewat fallback Dockerfile atau docker-compose.public.yml).

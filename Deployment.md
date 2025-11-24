# Traydia.com Deployment Guide

## Project Overview

* **Project type:** React + Vite + TypeScript
* **Server:** Ubuntu 22.04
* **Web server:** Nginx
* **Domain:** traydia.com

---

## 1. Project Repository

```bash
git clone https://github.com/UbaidBinWaris/akif-abbasi.git
cd akif-abbasi
```

* Pull latest changes:

```bash
git pull
```

* Handle stashed changes if needed:

```bash
git stash
git pull
git stash pop
```

---

## 2. Install Dependencies

```bash
npm install
```

* Optional: check vulnerabilities:

```bash
npm audit
npm audit fix
```

---

## 3. Build the Project

```bash
npm run build
```

* Output directory: `dist/`
* Verify build contents:

```bash
ls -l dist/
# Should include:
# index.html
# assets/
# images, logos, etc.
```

---

## 4. Nginx Setup

### 4.1 Directory Structure

```bash
sudo mkdir -p /var/www/traydia.com/html
sudo chown -R $USER:$USER /var/www/traydia.com/html
sudo chmod -R 755 /var/www/traydia.com
```

### 4.2 Nginx Config

Create `/etc/nginx/sites-available/traydia.com`:

```nginx
server {
    server_name traydia.com www.traydia.com;

    root /var/www/traydia.com/html;
    index index.html;

    location / {
        try_files $uri /index.html;
    }

    access_log /var/log/nginx/traydia.access.log;
    error_log /var/log/nginx/traydia.error.log;

    listen [::]:443 ssl ipv6only=on; # managed by Certbot
    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/traydia.com/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/traydia.com/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot
}

server {
    if ($host = www.traydia.com) {
        return 301 https://$host$request_uri;
    }

    if ($host = traydia.com) {
        return 301 https://$host$request_uri;
    }

    listen 80;
    listen [::]:80;
    server_name traydia.com www.traydia.com;
    return 404;
}
```

Enable site and reload Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/traydia.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## 5. Copy Build to Nginx Directory

```bash
sudo rm -rf /var/www/traydia.com/html/*
sudo cp -r /root/Akif/akif-abbasi/dist/* /var/www/traydia.com/html/
sudo chown -R www-data:www-data /var/www/traydia.com/html
sudo chmod -R 755 /var/www/traydia.com/html
```

* Verify contents:

```bash
ls -l /var/www/traydia.com/html/
# index.html
# assets/
# images and other files
```

---

## 6. SSL Certificate

Install Certbot:

```bash
sudo apt install certbot python3-certbot-nginx -y
```

Request SSL:

```bash
sudo certbot --nginx -d traydia.com -d www.traydia.com
```

* Automatic HTTPS redirection is added in Nginx config.

---

## 7. Logs & Debugging

* Access log: `/var/log/nginx/traydia.access.log`
* Error log: `/var/log/nginx/traydia.error.log`

```bash
sudo tail -f /var/log/nginx/traydia.error.log
sudo tail -f /var/log/nginx/traydia.access.log
```

---

## 8. Deployment Workflow (Quick Steps)

1. Pull latest code:

```bash
cd ~/Akif/akif-abbasi
git pull
```

2. Build project:

```bash
npm install
npm run build
```

3. Copy build to server:

```bash
sudo rm -rf /var/www/traydia.com/html/*
sudo cp -r dist/* /var/www/traydia.com/html/
sudo chown -R www-data:www-data /var/www/traydia.com/html
sudo chmod -R 755 /var/www/traydia.com/html
```

4. Reload Nginx:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

## 9. URLs

* **Main site:** [https://traydia.com](https://traydia.com)
* **Assets folder:** `/var/www/traydia.com/html/assets`

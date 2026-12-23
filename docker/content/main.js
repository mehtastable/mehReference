ENTRIES.push(
{ id: "docker-run", title: "Run & Manage Containers", cat: "Containers", tags: ["run", "ps", "logs", "exec", "stop", "port"],
  sum: "Start a program from an image, look at it, and stop it.",
  syn: [
    ["docker run -d --name web -p 8080:80 nginx", "In the background; host port 8080 goes to 80 inside."],
    ["docker run --rm -it ubuntu bash", "Interactive shell, removed when you exit."],
    ["-e KEY=value, --env-file .env", "Environment variables."],
    ["--restart unless-stopped", "Start again after a crash or reboot."],
    ["docker ps, docker ps -a", "Running; including stopped."],
    ["docker logs -f --tail 100 web", "Follow the output."],
    ["docker exec -it web sh", "Shell inside a running container."],
    ["docker stop web, docker start web, docker rm web", "Stop, start again, remove."],
    ["docker cp web:/etc/nginx/nginx.conf .", "Copy a file out."],
    ["docker stats, docker inspect web", "Live CPU and memory; every detail."],
  ],
  gotchas: ["-p is host:container. The left side is the port you open in the browser.", "Publishing a port with -p makes it reachable from your network, and Docker's rules can bypass ufw. Use -p 127.0.0.1:8080:80 to keep it on this machine.", "Changing ports or variables means removing the container and running it again."],
  docs: [["docker container run", "https://docs.docker.com/reference/cli/docker/container/run/"], ["Packet filtering and firewalls", "https://docs.docker.com/engine/network/packet-filtering-firewalls/"]] },
{ id: "docker-volumes", title: "Volumes & Networks", cat: "Containers", tags: ["volume", "bind mount", "persist", "network", "dns"],
  sum: "Volumes keep data. Networks let containers find each other by name.",
  syn: [
    ["-v dbdata:/var/lib/postgresql/data", "Named volume, managed by Docker."],
    ["-v \"$PWD/site\":/usr/share/nginx/html:ro", "A folder from your machine, read-only."],
    ["docker volume ls, docker volume inspect dbdata", "List; see where it's stored."],
    ["docker network create lab", "Private network."],
    ["docker run --network lab --name db postgres", "Others on lab can reach it as db."],
    ["host.docker.internal", "The host machine, from inside (Docker Desktop)."],
  ],
  gotchas: ["Data written inside a container without a volume is lost when the container is removed.", "The official postgres image moved its data folder in version 18: mount /var/lib/postgresql there instead of /var/lib/postgresql/data.", "Inside a container, localhost is the container itself, not your machine and not other containers.", "'Permission denied' on a mounted folder usually means the user IDs inside and outside don't match."],
  docs: [["Volumes", "https://docs.docker.com/engine/storage/volumes/"], ["Networking overview", "https://docs.docker.com/engine/network/"]] },
{ id: "dockerfile", title: "Dockerfile & Building", cat: "Images", lang: "dockerfile", tags: ["build", "from", "copy", "run", "cmd", "multi-stage", "dockerignore"],
  sum: "Instructions for building your own image, one cached layer per step.",
  syn: [
    ["FROM python:3.13-slim", "Base image."],
    ["WORKDIR /app", "Folder for the next steps."],
    ["COPY requirements.txt .", "Copy from your project."],
    ["RUN pip install -r requirements.txt", "Run while building."],
    ["ENV PORT=8000   EXPOSE 8000", "Set a variable; document the port."],
    ["USER app", "Don't run as root."],
    ["CMD [\"python\", \"app.py\"]", "What runs when it starts."],
    ["docker build -t myapp:1.0 .", "Build. The dot is the folder to send."],
    ["docker push user/myapp:1.0", "Upload to a registry."],
  ],
  code: String.raw`FROM python:3.13-slim
WORKDIR /app

# Copy this first: the install step is reused until requirements.txt changes
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .
RUN useradd --create-home app
USER app

EXPOSE 8000
CMD ["python", "app.py"]`,
  norun: "It needs Docker and an app.py of your own.",
  gotchas: ["Add a .dockerignore with .git, .venv and node_modules, or they get sent and copied.", "Never COPY secrets or put them in ENV. Anyone with the image can read them.", "An image built on an Apple silicon Mac may not run on an Intel server. Build with --platform linux/amd64."],
  docs: [["Dockerfile reference", "https://docs.docker.com/reference/dockerfile/"], ["Building best practices", "https://docs.docker.com/build/building/best-practices/"]] },
{ id: "docker-clean", title: "Images, Disk Space & Cleanup", cat: "Images", tags: ["prune", "images", "pull", "rmi", "disk", "update"],
  sum: "Old images and stopped containers add up quickly.",
  syn: [
    ["docker images, docker pull nginx:1.29", "List; download a specific version."],
    ["docker rmi nginx:1.29", "Delete an image."],
    ["docker system df", "What's using space."],
    ["docker container prune", "Delete stopped containers."],
    ["docker image prune -a", "Delete images no container uses."],
    ["docker system prune", "Stopped containers, unused networks, dangling images, build cache."],
    ["docker volume prune", "Unused anonymous volumes. Add -a for named ones."],
    ["docker history myapp", "Size of each layer."],
  ],
  gotchas: ["Deleting a volume deletes its data. Check docker volume ls first.", "Pin versions, such as postgres:17. With latest, an update can surprise you."],
  docs: [["docker system prune", "https://docs.docker.com/reference/cli/docker/system/prune/"], ["Prune unused objects", "https://docs.docker.com/engine/manage-resources/pruning/"]] },
{ id: "docker-compose", title: "Docker Compose", cat: "Compose", lang: "yaml", tags: ["compose.yaml", "up", "down", "services", "healthcheck", "homelab"],
  sum: "Describe several containers in one file and start them together.",
  syn: [
    ["docker compose up -d", "Start everything in the background."],
    ["docker compose down", "Stop and remove. Volumes stay, unless you add -v."],
    ["docker compose ps, docker compose logs -f web", "Status; follow one service."],
    ["docker compose pull && docker compose up -d", "Update to newer images."],
    ["docker compose up -d --build", "Rebuild your own images first."],
    ["docker compose exec web sh", "Shell in a service."],
    ["docker compose config", "Check the file and show the final result."],
  ],
  code: String.raw`# compose.yaml
services:
  app:
    build: .
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: postgresql://app:$DB_PASSWORD@db:5432/app
    depends_on:
      db:
        condition: service_healthy
    restart: unless-stopped

  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: $DB_PASSWORD      # from a .env file next to this one
    volumes:
      - dbdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app"]
      interval: 5s
      retries: 10
    restart: unless-stopped

volumes:
  dbdata:`,
  norun: "It needs Docker.",
  gotchas: ["Services reach each other by service name (db here), not localhost.", "Put port numbers in quotes. YAML can misread values such as 22:22.", "The old command was docker-compose with a hyphen. Use docker compose, and leave out the version: line.", "Keep .env out of Git."],
  docs: [["Compose file reference", "https://docs.docker.com/reference/compose-file/"], ["docker compose", "https://docs.docker.com/reference/cli/docker/compose/"]] });

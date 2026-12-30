window.GUIDE = {
  id: "docker", name: "Docker", lang: "bash",
  intro: "Run software in containers.",
  groups: [
    { name: "Containers", categories: ["Containers"] },
    { name: "Images", categories: ["Images"] },
    { name: "Compose", categories: ["Compose"] },
  ],
  picks: [
    ["Several containers together", "docker compose", "docker-compose", "One file describes the whole setup."],
    ["Keep data when a container is replaced", "Named volume", "docker-volumes", "Containers are disposable; volumes aren't."],
    ["Look inside a running container", "docker exec -it name sh", "docker-run", "Use bash if the image has it."],
    ["Free disk space", "docker system prune", "docker-clean", "Read what it lists before you confirm."],
  ],
  footnote: "Docker isn't available where the other examples are tested, so these weren't run.",
  more: [
    ["Docker: get started", "https://docs.docker.com/get-started/", "Official tutorials."],
    ["Docker Hub", "https://hub.docker.com/", "Ready-made images and how to use them."],
  ],
};
window.ENTRIES = [];

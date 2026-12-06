
function generateVideo() {
  const topic = document.getElementById("topic").value.trim();
  const duration = document.getElementById("duration").value;
  const format = document.getElementById("format").value;
  const language = document.getElementById("language").value;
  const style = document.getElementById("style").value;

  const message = document.getElementById("message");
  const list = document.getElementById("videoList");

  if (!topic) {
    message.textContent = "Please enter a video topic first.";
    return;
  }

  const project = document.createElement("div");
  project.style.padding = "15px";
  project.style.marginBottom = "12px";
  project.style.background = "#0a192b";
  project.style.borderRadius = "8px";
  project.style.color = "white";

  const title = document.createElement("strong");
  title.textContent = topic;

  const details = document.createElement("p");
  details.style.marginTop = "10px";
  details.style.color = "#a9bbcf";
  details.textContent =
    `${duration / 60} minutes | ${format} | ${language} | ${style}`;

  project.append(title, details);

  if (list.textContent.includes("No projects yet")) {
    list.replaceChildren();
  }

  list.prepend(project);

  message.textContent =
    "Project added! AI generation will be connected in the next stages.";
}

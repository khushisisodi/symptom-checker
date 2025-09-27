async function checkSymptoms() {
  const input = document.getElementById("symptoms").value;
  const symptoms = input.split(",").map(s => s.trim());

  const response = await fetch("http://localhost:5000/check", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ symptoms })
  });

  const data = await response.json();
  const list = document.getElementById("suggestionsList");
  list.innerHTML = "";

  data.suggestions.forEach(s => {
    const li = document.createElement("li");
    li.textContent = s;
    list.appendChild(li);
  });
}
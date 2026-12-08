const form = document.querySelector("#contact-form");
const fields = form.querySelectorAll("[required]");
const statusMessage = document.querySelector("#form-status");
const maxMessageLength = 500;

form.noValidate = true;

function getWarning(field) 
  {const value = field.value.trim();

  if (field.id === "name" && value === "") 
    {return "Please enter your name.";}

  if (field.id === "email") 
    {if (value === "") 
      {return "Please enter your email address.";}

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) 
      {return "Enter an email address like name@example.com.";}}

  if (field.id === "message") 
    {if (value === "") 
      {return "Please enter a message.";} 

    if (field.value.length > maxMessageLength) 
      {return `Your message is ${field.value.length} characters. The limit is ${maxMessageLength}.`;}}

  return "";}

function checkField(field) 
{const warning = getWarning(field);
  const errorText = document.getElementById(`${field.id}-error`);

  errorText.textContent = warning;
  field.setAttribute("aria-invalid", String(warning !== ""));

  return warning === "";}

for (const field of fields) 
  {let timer;
  field.addEventListener("input", () => 
    {clearTimeout(timer);
    statusMessage.textContent = "";
    timer = setTimeout(() => checkField(field), 300); });

  field.addEventListener("blur", () => 
    {clearTimeout(timer);
    checkField(field);});

  form.addEventListener("reset", () => clearTimeout(timer));}

form.addEventListener("submit", (event) => 
  {event.preventDefault();

  let firstInvalidField = null;

  for (const field of fields) 
    {const isValid = checkField(field);

    if (!isValid && firstInvalidField === null) {
      firstInvalidField = field;}}

  if (firstInvalidField) 
    {statusMessage.textContent = "Please fix the highlighted fields.";
    firstInvalidField.focus();
    return;}

  const formData = Object.fromEntries(new FormData(form));
  console.log(formData);

  form.reset();
  statusMessage.textContent = "Your message passed validation.";});

const WEATHER_CACHE_KEY = "trailWeatherCache";
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

async function getTrailWeather() {

const cached = sessionStorage.getItem(WEATHER_CACHE_KEY);
  if (cached) {
    const { timestamp, data } = JSON.parse(cached);
    if (Date.now() - timestamp < CACHE_TTL_MS) {
      return data }}

      
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);
 const url =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=50.90&longitude=-115.10" +
  "&current=temperature_2m,wind_speed_10m,weather_code" +
  "&timezone=America%2FEdmonton";

  try 
  {  const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`Weather API returned ${response.status}`);

    const data = await response.json();
    sessionStorage.setItem(
      WEATHER_CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), data }) );
    return data;} 
    finally {clearTimeout(timeoutId)}}

function renderWeather(data) 
{ const card = document.getElementById("weather-card");
  const temp = data.current.temperature_2m;
  const wind = data.current.wind_speed_10m;

  card.innerHTML = ""; 
  const grid = document.createElement("div");
  grid.className = "weather-grid";

  grid.appendChild(makeStat("Temperature", `${temp}°C`));
  grid.appendChild(makeStat("Wind", `${wind} km/h`));
  card.appendChild(grid);

  const updated = document.createElement("p");
  updated.className = "weather-updated";
  updated.textContent = `Updated ${new Date().toLocaleTimeString()}`;
  card.appendChild(updated);}

function makeStat(label, value) {
  const el = document.createElement("div");
  el.className = "weather-stat";
  const l = document.createElement("span");
  l.className = "label";
  l.textContent = label; 
  const v = document.createElement("span");
  v.className = "value";
  v.textContent = value;
  el.append(l, v);
  return el;}    

getTrailWeather()
  .then(renderWeather)
  .catch((err) => 
    {console.error("Weather fetch failed:", err);
    document.getElementById("weather-card").hidden = true;
    document.getElementById("weather-fallback").hidden = false;});  

  function watchMapEmbed() 
   {const iframe = document.querySelector(".embed-frame iframe");
  const fallback = document.getElementById("map-fallback");
  let loaded = false;

  iframe.addEventListener("load", () => {
    loaded = true;});

  setTimeout(() => 
    {if (!loaded) {
      iframe.closest(".embed-frame").hidden = true;
      fallback.hidden = false;}}, 5000);}

watchMapEmbed();
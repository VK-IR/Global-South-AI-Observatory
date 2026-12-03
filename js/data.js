const WORLD_BANK_API =
  "https://api.worldbank.org/v2/country/IND;BRA;ZAF;IDN/indicator/NY.GDP.PCAP.CD?format=json&per_page=1000";

async function fetchWorldBankData() {
  try {
    const response = await fetch(WORLD_BANK_API);

    if (!response.ok) {
      throw new Error(`World Bank API error: ${response.status}`);
    }

    const result = await response.json();
    const observations = result[1] || [];
console.log("Total observations:", observations.length);

console.log(
  "Countries retrieved:",
  [...new Set(observations.map(item => item.country.value))]
);
    return observations
      .filter(item => item.value !== null)
      .map(item => ({
        country: item.country.value,
        countryCode: item.countryiso3code,
        year: item.date,
        value: item.value,
        indicator: "GDP per capita",
        source: "World Bank",
        sourceUrl: WORLD_BANK_API,
        retrievedAt: new Date().toISOString()
      }));
  } catch (error) {
    console.error("Could not retrieve World Bank data:", error);
    return [];
  }
}

async function loadEconomicDashboard() {
  const data = await fetchWorldBankData();

  console.log("Retrieved economic data:", data);

  return data;
}

document.addEventListener("DOMContentLoaded", () => {
  loadEconomicDashboard();
});

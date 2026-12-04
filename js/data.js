async function fetchWorldBankData() {
  try {
    const response = await fetch(WORLD_BANK_API);

    if (!response.ok) {
      throw new Error(`World Bank API error: ${response.status}`);
    }

    const result = await response.json();
    const observations = result[1] || [];

    console.log("Total observations:", observations.length);

    const allData = observations
      .filter(item =>
        item.value !== null &&
        item.country.region.value !== "Aggregates"
      )
      .map(item => ({
        country: item.country.value,
        countryCode: item.countryiso3code,
        year: item.date,
        value: item.value,
        indicator: "GDP per capita",
        source: "World Bank",
        retrievedAt: new Date().toISOString()
      }));

    console.log("Total countries:",
      [...new Set(allData.map(item => item.countryCode))].length
    );

    console.log("Countries retrieved:",
      [...new Set(allData.map(item => item.country))]
    );

    console.table(allData.slice(0, 20));

    return allData;

  } catch (error) {
    console.error("World Bank API error:", error);
    return [];
  }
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

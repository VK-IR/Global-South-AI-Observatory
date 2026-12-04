const WORLD_BANK_API =
  "https://api.worldbank.org/v2/country/all/indicator/NY.GDP.PCAP.CD";

async function fetchWorldBankData({
  perPage = 1000,
  signal
} = {}) {
  const allData = [];
  let page = 1;
  let totalPages = 1;

  try {
    while (page <= totalPages) {
      const url = new URL(WORLD_BANK_API);
      url.searchParams.set("format", "json");
      url.searchParams.set("per_page", String(perPage));
      url.searchParams.set("page", String(page));

      const response = await fetch(url, { signal });

      if (!response.ok) {
        throw new Error(
          `World Bank API error: ${response.status} ${response.statusText}`
        );
      }

      const [metadata, observations = []] = await response.json();

      if (!Array.isArray(observations)) {
        throw new Error("Unexpected World Bank API response");
      }

      totalPages = metadata?.pages || 1;

      for (const item of observations) {
        if (
          item.value === null ||
          !item.countryiso3code ||
          item.country?.region?.value === "Aggregates"
        ) {
          continue;
        }

        allData.push({
          country: item.country.value,
          countryCode: item.countryiso3code,
          year: Number(item.date),
          value: item.value,
          indicator: "GDP per capita",
          source: "World Bank",
          sourceUrl: WORLD_BANK_API,
          retrievedAt: new Date().toISOString()
        });
      }

      page += 1;
    }

    console.log(
      `Retrieved ${allData.length} observations for ` +
      `${new Set(allData.map(item => item.countryCode)).size} countries`
    );

    return allData;
  } catch (error) {
    if (error.name === "AbortError") {
      console.warn("World Bank data request was cancelled");
    } else {
      console.error("Could not retrieve World Bank data:", error);
    }

    return [];
  }
}

async function loadEconomicDashboard() {
  const controller = new AbortController();

  // Cancel the request if the page is left before it finishes.
  window.addEventListener("pagehide", () => controller.abort(), {
    once: true
  });

  return fetchWorldBankData({ signal: controller.signal });
}

document.addEventListener("DOMContentLoaded", () => {
  loadEconomicDashboard();
});

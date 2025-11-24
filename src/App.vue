<script setup lang="ts">
import { NuvoImporter, type EntryChangeRow, type OnEntryChangeLogs, type EntryChangeResult } from '@getnuvo/importer-vue'
import { SETTINGS } from '@/settings.ts'
import type { Row } from '@getnuvo/importer-vue'

function handleResults(data: any) {
  alert(`Successfully imported ${data.length} records!`)
}

function handleCancel() {
  // Import cancelled
}

const rowValidation = (row: Row) => {
  const updates: Record<
    string,
    {
      value: any
      info?: { message: string; level: 'info' | 'warning' | 'error' }[] | undefined
    }
  > = {}

  const originCity = (row.origin_city ?? '').toString().trim() // A
  const originCountry = (row.origin_country ?? '').toString().trim() // B
  const originIata = (row.origin_iata_code ?? '').toString().trim() // C

  const destCity = (row.destination_city ?? '').toString().trim() // D
  const destCountry = (row.destination_country ?? '').toString().trim() // E
  const destIata = (row.destination_iata_code ?? '').toString().trim() // F

  const rawTripType = (row.type_of_trip ?? '').toString().trim().toLowerCase() // G
  const transportMode = (row.means_of_transport ?? '').toString().trim() // H
  const travelClass = (row.travelling_class ?? '').toString().trim() // I

  const distance = (row.distance ?? '').toString().trim() // J
  const hotelStays = (row.number_of_hotel_stays ?? '').toString().trim() // K
  const period = (row.period ?? '').toString().trim() // L

  const dataOwner = (row.data_owner ?? '').toString().trim() // M
  const dataQuality = (row.data_quality ?? '').toString().trim() // N
  const dataSource = (row.data_source ?? '').toString().trim() // O
  const comment = (row.comment ?? '').toString().trim() // P

  // Helper to push an info message for a given column
  const addInfo = (
    columnKey: string,
    value: any,
    message: string,
    level: 'info' | 'warning' | 'error' = 'error',
  ) => {
    if (!updates[columnKey]) {
      updates[columnKey] = { value, info: [] }
    }
    if (!updates[columnKey].info) {
      updates[columnKey].info = []
    }
    updates[columnKey].info!.push({ message, level })
  }

  // --- A & D validation rule ---

  // Required when ALL of these conditions are true:
  // - NOT(C and F are filled AND H="Flight")
  // - G is NOT "Hotel stays only"
  // - G is NOT "Distance only"
  const isFlight = transportMode.toLowerCase() === 'flight'
  const isHotelOnly = rawTripType === 'hotel_stay_only'
  const isDistanceOnly = rawTripType === 'distance_only'
  const hasIatas = !!originIata && !!destIata
  const citiesRequired = !(hasIatas && isFlight) && !isHotelOnly && !isDistanceOnly

  if (citiesRequired) {
    if (!originCity) {
      addInfo(
        'origin_city',
        originCity,
        'Column A (origin_city) is required unless: (C and F are filled and H = "Flight") or G = "Hotel stays only" or G = "Distance only".',
        'error',
      )
    }

    if (!destCity) {
      addInfo(
        'destination_city',
        destCity,
        'Column D (destination_city) is required unless: (C and F are filled and H = "Flight") or G = "Hotel stays only" or G = "Distance only".',
        'error',
      )
    }
  }

  // --- B & E validation rule ---

  // Required when ALL of these conditions are true:
  // - NOT(C and F are filled AND H="Flight")
  // - G is NOT "Hotel stays only"
  // - G is NOT "Distance only"
  const countriesRequired = !(hasIatas && isFlight) && !isHotelOnly && !isDistanceOnly

  if (countriesRequired) {
    if (!originCountry) {
      addInfo(
        'origin_country',
        originCountry,
        'Column B (origin_country) is required unless: (C and F are filled and H = "Flight") or G = "Hotel stays only" or G = "Distance only".',
        'error',
      )
    }

    if (!destCountry) {
      addInfo(
        'destination_country',
        destCountry,
        'Column E (destination_country) is required unless: (C and F are filled and H = "Flight") or G = "Hotel stays only" or G = "Distance only".',
        'error',
      )
    }
  }

  return updates
}

const handleEntryChange = (rows: EntryChangeRow[], logs: OnEntryChangeLogs): EntryChangeResult[] => {
  return rows.map((row) => {
    const updates = rowValidation(row.data)

    return {
      rowIndex: row.rowIndex,
      data: updates,
    }
  })
}
</script>

<template>
  <div class="container">
    <div class="hero">
      <h1>Ingestro Data Importer Demo</h1>
      <p class="subtitle">
        A powerful data import solution that handles spreadsheets, mapping, validation, and more
      </p>
    </div>

    <div class="content">
      <section class="demo-section">
        <h2>Try It Out</h2>

        <NuvoImporter
          license-key="kgQDXYuma9XDDjdS201W1qx8S5lweD0kDezsCqpMUnI="
          :settings="SETTINGS"
          :on-results="handleResults"
          :on-cancel="handleCancel"
          :on-entry-init="rowValidation"
          :on-entry-change="handleEntryChange"
        />
      </section>
    </div>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  color: #2c3e50;
}

.hero {
  text-align: center;
  margin-bottom: 4rem;
  padding: 3rem 1rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 1rem;
  color: white;
}

.hero h1 {
  font-size: 3rem;
  margin: 0 0 1rem 0;
  font-weight: 700;
}

.subtitle {
  font-size: 1.25rem;
  opacity: 0.95;
  max-width: 600px;
  margin: 0 auto;
}

.content {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

section h2 {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #1a1a1a;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.feature-card {
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 0.75rem;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  font-size: 1.25rem;
  margin: 0 0 0.5rem 0;
  color: #667eea;
}

.feature-card p {
  margin: 0;
  color: #666;
  line-height: 1.6;
}

.demo-section {
  text-align: center;
  padding: 3rem 2rem;
  background: #f8f9fa;
  border-radius: 1rem;
}

.cta-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 3rem;
  font-size: 1.125rem;
  font-weight: 600;
  border-radius: 0.5rem;
  cursor: pointer;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  margin: 2rem 0;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
}

.cta-button:active {
  transform: translateY(0);
}

.info-box {
  max-width: 600px;
  margin: 2rem auto 0;
  text-align: left;
  padding: 1.5rem;
  background: white;
  border-radius: 0.5rem;
  border-left: 4px solid #667eea;
}

.info-box h3 {
  margin-top: 0;
  color: #667eea;
}

.info-box ul {
  list-style: none;
  padding: 0;
}

.info-box li {
  padding: 0.5rem 0;
  border-bottom: 1px solid #eee;
}

.info-box li:last-child {
  border-bottom: none;
}

.workflow-steps {
  list-style: none;
  counter-reset: step-counter;
  padding: 0;
  max-width: 700px;
  margin: 2rem auto;
}

.workflow-steps li {
  counter-increment: step-counter;
  padding: 1.5rem;
  margin-bottom: 1rem;
  background: white;
  border-radius: 0.5rem;
  border-left: 4px solid #667eea;
  position: relative;
  padding-left: 4rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.workflow-steps li::before {
  content: counter(step-counter);
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 2rem;
  height: 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}

.workflow-steps strong {
  color: #667eea;
  display: block;
  margin-bottom: 0.25rem;
}

@media (max-width: 768px) {
  .hero h1 {
    font-size: 2rem;
  }

  .subtitle {
    font-size: 1rem;
  }

  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>

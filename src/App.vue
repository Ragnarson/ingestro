<script setup lang="ts">
import { ref } from 'vue'
import { NuvoImporter } from '@getnuvo/importer-vue'

const showImporter = ref(true)

const settings = {
  developerMode: true,
  identifier: 'product_data',
  columns: [
    {
      label: 'Origin City',
      key: 'origin_city',
      example: null,
      columnType: 'string',
      validations: [
        {
          validate: 'regex',
          regex: '^[^\\d&+\\(\\),]*$',
          errorMessage: 'Special characters like & + ( ) , are not allowed ',
        },
      ],
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Origin Country',
      key: 'origin_country',
      example: null,
      columnType: 'string',
      dropdownOptions: [],
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Origin IATA Code',
      key: 'origin_iata_code',
      example: null,
      columnType: 'string',
      dropdownOptions: [],
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Destination City',
      key: 'destination_city',
      example: null,
      columnType: 'string',
      validations: [
        {
          validate: 'regex',
          regex: '^[^\\d&+\\(\\),]*$',
          errorMessage: 'Special characters like & + ( ) , are not allowed ',
        },
      ],
      dropdownOptions: [],
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Destination Country',
      key: 'destination_country',
      example: null,
      columnType: 'string',
      dropdownOptions: [],
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Destination IATA Code',
      key: 'destination_iata_code',
      example: null,
      columnType: 'string',
      dropdownOptions: [],
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Type of Trip',
      key: 'type_of_trip',
      example: null,
      columnType: 'category',
      dropdownOptions: [
        {
          label: 'One way',
          type: 'string',
          value: 'one_way',
        },
        {
          label: 'Round trip',
          type: 'string',
          value: 'round_trip',
        },
        {
          label: 'Hotel stay only',
          type: 'string',
          value: 'hotel_stay_only',
        },
        {
          label: 'Distance only',
          type: 'string',
          value: 'distance_only',
        },
      ],
      isMultiSelect: false,
      outputFormat: null,
      optionMappingConfiguration: {
        layers: ['exact', 'fuzzy'],
        threshold: 0.6,
        processingMode: 'browser',
      },
      hidden: false,
      disabled: false,
    },
    {
      label: 'Means of Transport',
      key: 'means_of_transport',
      example: null,
      columnType: 'category',
      dropdownOptions: [
        {
          label: 'Flight',
          type: 'string',
          value: 'flight',
        },
        {
          label: 'Rail - regional',
          type: 'string',
          value: 'rail_regional',
        },
        {
          label: 'Rail - international',
          type: 'string',
          value: 'rail_international',
        },
        {
          label: 'Rail - public transport',
          type: 'string',
          value: 'rail_public_transport',
        },
        {
          label: 'Rental car',
          type: 'string',
          value: 'rental_car',
        },
        {
          label: 'Bus - Coach',
          type: 'string',
          value: 'bus_coach',
        },
        {
          label: 'Sea',
          type: 'string',
          value: 'sea',
        },
        {
          label: 'Cab / Taxi',
          type: 'string',
          value: 'cab_taxi',
        },
      ],
      isMultiSelect: false,
      outputFormat: null,
      optionMappingConfiguration: {
        layers: ['exact', 'fuzzy'],
        threshold: 0.6,
        processingMode: 'browser',
      },
      hidden: false,
      disabled: false,
    },
    {
      label: 'Travelling class',
      key: 'travelling_class',
      example: null,
      columnType: 'category',
      dropdownOptions: [
        {
          label: 'Economy',
          type: 'string',
          value: 'economy',
        },
        {
          label: 'Business',
          type: 'string',
          value: 'business',
        },
        {
          label: 'First',
          type: 'string',
          value: 'first',
        },
      ],
      isMultiSelect: false,
      outputFormat: null,
      optionMappingConfiguration: {
        layers: ['exact', 'fuzzy'],
        threshold: 0.6,
        processingMode: 'browser',
      },
      hidden: false,
      disabled: false,
    },
    {
      label: 'Distance',
      key: 'distance',
      example: null,
      columnType: 'float',
      dropdownOptions: [],
      numberFormat: 'eu',
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Number of hotel stays',
      key: 'number_of_hotel_stays',
      example: null,
      columnType: 'int',
      dropdownOptions: [],
      numberFormat: 'eu',
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Period',
      key: 'period',
      example: null,
      columnType: 'int',
      dropdownOptions: [],
      numberFormat: 'eu',
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Data owner',
      key: 'data_owner',
      example: null,
      columnType: 'string',
      dropdownOptions: [],
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Data quality',
      key: 'data_quality',
      example: null,
      columnType: 'category',
      dropdownOptions: [
        {
          label: 'Invoice',
          type: 'string',
          value: 'invoice',
        },
        {
          label: 'Metering',
          type: 'string',
          value: 'metering',
        },
        {
          label: 'Calculation',
          type: 'string',
          value: 'calculation',
        },
        {
          label: 'Estimation',
          type: 'string',
          value: 'estimation',
        },
      ],
      isMultiSelect: false,
      outputFormat: null,
      optionMappingConfiguration: {
        layers: ['exact', 'fuzzy'],
        threshold: 0.6,
        processingMode: 'browser',
      },
      hidden: false,
      disabled: false,
    },
    {
      label: 'Data source',
      key: 'data_source',
      example: null,
      columnType: 'string',
      dropdownOptions: [],
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
    {
      label: 'Comment',
      key: 'comment',
      example: null,
      columnType: 'string',
      dropdownOptions: [],
      outputFormat: null,
      hidden: false,
      disabled: false,
    },
  ],
}

function handleResults(data: any) {
  console.log('Import completed successfully!', data)
  alert(`Successfully imported ${data.length} records!`)
}

function handleCancel() {
  console.log('Import cancelled')
}

const handleEntryInit = (row: any) => {
  const updates: Record<
    string,
    {
      value: any
      info?: { message: string; level: 'info' | 'warning' | 'error' }[]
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

  // Condition:
  // (C AND F are filled AND H == "Flight")
  // OR G == "Hotel stay only"
  // OR G == "Distance only"
  const isFlight = transportMode.toLowerCase() === 'flight'
  const isHotelOnly = rawTripType === 'hotel_stay_only'
  const isDistanceOnly = rawTripType === 'distance_only'
  const hasIatas = !!originIata && !!destIata
  const citiesRequired = (hasIatas && isFlight) || isHotelOnly || isDistanceOnly

  if (citiesRequired) {
    if (!originCity) {
      addInfo(
        'origin_city',
        originCity,
        'Column A (origin_city) is required when: (C and F are filled and H = "Flight") or G = "Hotel stay only" or G = "Distance only".',
        'error',
      )
    }

    if (!destCity) {
      addInfo(
        'destination_city',
        destCity,
        'Column D (destination_city) is required when: (C and F are filled and H = "Flight") or G = "Hotel stay only" or G = "Distance only".',
        'error',
      )
    }
  }

  return updates
}

const handleEntryChange = (row: any, changes: any) => {
  // You can react to changes here if needed
  console.log('Row changed:', row, changes)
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
          v-if="showImporter"
          license-key="kgQDXYuma9XDDjdS201W1qx8S5lweD0kDezsCqpMUnI="
          :settings="settings"
          :on-results="handleResults"
          :on-cancel="handleCancel"
          :on-entry-init="handleEntryInit"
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

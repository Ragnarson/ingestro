<script setup lang="ts">
import {
  NuvoImporter,
  type EntryChangeRow,
  type OnEntryChangeLogs,
  type EntryChangeResult,
} from '@getnuvo/importer-vue'
import { SCOPE_36_COLUMNS as SETTINGS } from '@/scopes/scope-3.6.columns.ts'
import { rowValidationScope36 as rowValidation } from '@/scopes/scope-3.6.ts'

function handleResults(data: any) {
  alert(`Successfully imported ${data.length} records!`)
}

function handleCancel() {
  // Import cancelled
}

const handleEntryChange = (
  rows: EntryChangeRow[],
  logs: OnEntryChangeLogs,
): EntryChangeResult[] => {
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
    </div>

    <div class="content">
      <section class="demo-section">
        <h2>Scope 3.4/3.9</h2>

        <NuvoImporter
          license-key="kgQDXYuma9XDDjdS201W1qx8S5lweD0kDezsCqpMUnI="
          :settings="SETTINGS"
          :on-results="handleResults"
          :on-cancel="handleCancel"
          :on-entry-init="rowValidation"
          :on-entry-change="handleEntryChange"
        />
      </section>
      <section class="demo-section">
        <h2>Scope 3.6</h2>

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

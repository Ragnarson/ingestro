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
  <div class="page-container">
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
</template>

<style scoped>
.page-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.demo-section {
  text-align: center;
  padding: 3rem 2rem;
  background: #f8f9fa;
  border-radius: 1rem;
}

.demo-section h2 {
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: #1a1a1a;
}
</style>

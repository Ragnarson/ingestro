import type { Row } from '@getnuvo/importer-vue'

export const rowValidationScope3439 = (row: Row) => {
  type ValidationInfo = { message: string; level: 'info' | 'warning' | 'error' }
  type Updates = Record<string, { value: any; info?: ValidationInfo[] }>

  const updates: Updates = {}
  const emptyCategory = 'please_select'

  // Helper: Normalize row value to trimmed string
  const normalize = (value: any): string => (value ?? '').toString().trim()

  // Helper: Check if value is empty or placeholder
  const isEmpty = (value: string): boolean => !value || value === emptyCategory

  // Helper: Add validation message for a column
  const addValidation = (
    columnKey: string,
    value: any,
    message: string,
    level: 'info' | 'warning' | 'error' = 'error',
  ) => {
    if (!updates[columnKey]) {
      updates[columnKey] = { value, info: [] }
    }
    updates[columnKey].info = updates[columnKey].info || []
    updates[columnKey].info!.push({ message, level })
  }

  // Extract and normalize all row values
  const fields = {
    activityType: normalize(row.activity_type),
    transportMode: normalize(row.transport_mode),
    distance: normalize(row.distance),
    weight: normalize(row.weight),
    period: normalize(row.period),
    dataOwner: normalize(row.data_owner),
    dataQuality: normalize(row.data_quality),
    dataSource: normalize(row.data_source),
    comment: normalize(row.comment),
  }

  // Derived boolean flags
  const flags = {
    transportModeEmpty: isEmpty(fields.transportMode),
    dataQualityEmpty: isEmpty(fields.dataQuality),
  }

  // Validation: Activity Type (always required)
  if (!fields.activityType) {
    addValidation('activity_type', fields.activityType, 'Activity Type is required.')
  }

  // Validation: Transport Mode (always required)
  if (flags.transportModeEmpty) {
    addValidation('transport_mode', fields.transportMode, 'Transport Mode is required.')
  }

  // Validation: Distance (always required)
  if (!fields.distance) {
    addValidation('distance', fields.distance, 'Distance is required.')
  }

  return updates
}

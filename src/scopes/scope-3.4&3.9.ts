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
    serviceOperator: normalize(row.service_operator),
    serviceDescription: normalize(row.service_description),
    transportMode: normalize(row.transport_mode),
    mass: normalize(row.mass),
    massUnit: normalize(row.mass_unit),
    distance: normalize(row.distance),
    originAddress: normalize(row.origin_address),
    originCity: normalize(row.origin_city),
    originPostalCode: normalize(row.origin_postal_code),
    originCountry: normalize(row.origin_country),
    destinationAddress: normalize(row.destination_address),
    destinationCity: normalize(row.destination_city),
    destinationPostalCode: normalize(row.destination_postal_code),
    destinationCountry: normalize(row.destination_country),
    euroSpend: normalize(row.euro_spend),
    dataOwner: normalize(row.data_owner),
    dataQuality: normalize(row.data_quality),
    dataSource: normalize(row.data_source),
    comment: normalize(row.comment),
  }

  // Derived boolean flags
  const flags = {
    transportModeEmpty: isEmpty(fields.transportMode),
    massUnitEmpty: isEmpty(fields.massUnit),
    dataQualityEmpty: isEmpty(fields.dataQuality),
  }

  return updates
}

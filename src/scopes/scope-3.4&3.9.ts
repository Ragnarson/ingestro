import type { Row } from '@getnuvo/importer-vue'

export const rowValidationScope3439 = (row: Row) => {
  type ValidationInfo = { message: string; level: 'info' | 'warning' | 'error' }
  type Updates = Record<string, { value: any; info?: ValidationInfo[] }>

  const updates: Updates = {}
  const emptyCategory = 'please_select'

  // Country names for validation
  const countries = new Set([
    ...[
      'Afghanistan','Albania','Algeria','Andorra','Angola','Antigua and Barbuda','Argentina','Armenia','Australia','Austria','Azerbaijan','Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium','Belize','Benin','Bhutan','Bolivia','Bosnia and Herzegovina','Botswana','Brazil','Brunei','Bulgaria','Burkina Faso','Burundi','Cabo Verde','Cambodia','Cameroon','Canada','Central African Republic','Chad','Chile','China','Colombia','Comoros','Congo (Republic of the)','Congo (Democratic Republic of the)','Costa Rica','Côte d’Ivoire','Croatia','Cuba','Cyprus','Czech Republic','Denmark','Djibouti','Dominica','Dominican Republic','Ecuador','Egypt','El Salvador','Equatorial Guinea','Eritrea','Estonia','Eswatini','Ethiopia','Fiji','Finland','France','Gabon','Gambia','Georgia','Germany','Ghana','Greece','Grenada','Guatemala','Guinea','Guinea-Bissau','Guyana','Haiti','Honduras','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Jamaica','Japan','Jordan','Kazakhstan','Kenya','Kiribati','Korea (North)','Korea (South)','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho','Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Madagascar','Malawi','Malaysia','Maldives','Mali','Malta','Marshall Islands','Mauritania','Mauritius','Mexico','Micronesia','Moldova','Monaco','Mongolia','Montenegro','Morocco','Mozambique','Myanmar','Namibia','Nauru','Nepal','Netherlands','New Zealand','Nicaragua','Niger','Nigeria','North Macedonia','Norway','Oman','Pakistan','Palau','Panama','Papua New Guinea','Paraguay','Peru','Philippines','Poland','Portugal','Qatar','Romania','Russia','Rwanda','Saint Kitts and Nevis','Saint Lucia','Saint Vincent and the Grenadines','Samoa','San Marino','São Tomé and Príncipe','Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore','Slovakia','Slovenia','Solomon Islands','Somalia','South Africa','South Sudan','Spain','Sri Lanka','Sudan','Suriname','Sweden','Switzerland','Syria','Taiwan','Tajikistan','Tanzania','Thailand','Timor-Leste','Togo','Tonga','Trinidad and Tobago','Tunisia','Turkey','Turkmenistan','Tuvalu','Uganda','Ukraine','United Arab Emirates','United Kingdom','United States','Uruguay','Uzbekistan','Vanuatu','Vatican City','Venezuela','Vietnam','Yemen','Zambia','Zimbabwe','American English','Taiwan','Türkiye','East Timor','Macedonia','Burma','Cape Verde','Brunei Darussalam','Ivory Coast','Czechia','Swaziland','The Gambia','Democratic People’s Republic of Korea','Republic of Korea','Lao People’s Democratic Republic','Ägypten','Albanien','Algerien','Antigua und Barbuda','Äquatorialguinea','Argentinien','Armenien','Aserbaidschan','Äthiopien','Australien','Bangladesch','Belgien','Bolivien','Bosnien und Herzegowina','Botsuana','Brasilien','Bulgarien','Dänemark','Deutschland','Dominikanische Republik','Estland','Fidschi','Finnland','Frankreich','Gabun','Georgien','Griechenland','Indien','Indonesien','Irak','Irland','Island','Italien','Jamaika','Jemen','Jordanien','Kambodscha','Kamerun','Kanada','Kap Verde','Kasachstan','Katar','Kenia','Kirgisistan','Kolumbien','Komoren','Kongo, Demokratische Republik','Kongo, Republik','Kroatien','Kuba','Lettland','Libanon','Libyen','Litauen','Luxemburg','Madagaskar','Malediven','Marokko','Marshallinseln','Mauretanien','Mexiko','Mikronesien','Moldau','Mongolei','Mosambik','Neuseeland','Niederlande','Nordkorea','Nordmazedonien','Norwegen','Papua-Neuguinea','Philippinen','Polen','Rumänien','Ruanda','Russland','Salomonen','Sambia','São Tomé und Príncipe','Saudi-Arabien','Schweden','Schweiz','Serbien','Seychellen','Singapur','Slowakei','Slowenien','Spanien','Südafrika','Südkorea','Südsudan','Syrien','Tadschikistan','Tansania','Trinidad und Tobago','Tschad','Tschechien','Tunesien','Türkei','Ungarn','USA','Usbekistan','Vatikanstadt','Vereinigte Arabische Emirate','Vereinigtes Königreich','Palästina','Zentralafrikanische Republik','Zypern','Dschibuti','Osttimor','Saint Kitts und Nevis','St. Lucia','Saint Vincent und die Grenadinen','Sao Tomé und Principe','Shqipëri','Algérie','Hayastan','Azərbaycan','Österreich','The Bahamas','België','Bénin','Bosna i Hercegovina','Brasil','Kâmpŭchéa','Cameroun','République centrafricaine','Tchad','Zhongguó','Komori','Congo','République démocratique du Congo','Hrvatska','Kýpros','Česká republika','Danmark','República Dominicana','Miṣr','Guinea Ecuatorial','Eesti','Suomi','Sakartvelo','Elláda','Guinée','Guiné-Bissau','Haïti','Magyarország','Ísland','Bhārat / India','Irān','Al-‘Irāq','Éire','Yisra’el','Italia','Nippon','Al-Urdunn','Qazaqstan','Al-Kuwait','Lao','Latvija','Lubnān','Lībiyā','Lietuva','Lëtzebuerg','Madagasikara','Dhivehi Raajje','Aolepān Aorōkin M̧ajeļ','Muritaniya','Maurice','México','Federated States of Micronesia','Mongol Uls','Crna Gora','Al-Maghrib','Moçambique','Naoero','Nederland','Aotearoa','Chosŏn','Severna Makedonija','Norge','‘Umān','Pākistān','Belau','Filasṭīn','Panamá','Papua Niugini','Perú','Pilipinas','Polska','Qaṭar','România','Rossiya','São Tomé e Príncipe','Al-‘Arabīyah as-Sa‘ūdīyah','Sénégal','Srbija','Sesel','Slovensko','Slovenija','Soomaaliya','Hanguk','España','Al-Sūdān','Sverige','Sūriyā','Táiwān','Tojikiston','Prathet Thai','Tūnis','Türkmenistan','Ukrayina','Al-‘Imārāt al-‘Arabīyah al-Muttaḥidah','United States of America','Oʻzbekiston','Città del Vaticano','Việt Nam','Al-Yaman','Svizzera','Suisse','Afrika-Borwa','Kipros','North Korea','South Korea','Republic of the Congo','Democratic Republic of the Congo','Congo','Demokratische Republik Kongo','Republik Kongo','Kongo','Vereinigte Staaten von Amerika','UAE','AF','AL','DZ','AD','AO','AG','AR','AM','AU','AT','AZ','BS','BH','BD','BB','BY','BE','BZ','BJ','BT','BO','BA','BW','BR','BN','BG','BF','BI','CV','KH','CM','CA','CF','TD','CL','CN','CO','KM','CG','CD','CR','CI','HR','CU','CY','CZ','DK','DJ','DM','DO','EC','EG','SV','GQ','ER','EE','SZ','ET','FJ','FI','FR','GA','GM','GE','DE','GH','GR','GD','GT','GN','GW','GY','HT','HN','HU','IS','IN','ID','IR','IQ','IE','IL','IT','JM','JP','JO','KZ','KE','KI','KP','KR','KW','KG','LA','LV','LB','LS','LR','LY','LI','LT','LU','MG','MW','MY','MV','ML','MT','MH','MR','MU','MX','FM','MD','MC','MN','ME','MA','MZ','MM','NA','NR','NP','NL','NZ','NI','NE','NG','MK','NO','OM','PK','PW','PA','PG','PY','PE','PH','PL','PT','QA','RO','RU','RW','KN','LC','VC','WS','SM','ST','SA','SN','RS','SC','SL','SG','SK','SI','SB','SO','ZA','SS','ES','LK','SD','SR','SE','CH','SY','TJ','TZ','TH','TL','TG','TO','TT','TN','TR','TM','TV','UG','UA','AE','GB','US','UY','UZ','VU','VA','VE','VN','YE','ZM','ZW','PS','Moldawien','Tschechische Republik','Türkiye','Kampuchea','Belgien','Belgique',
    ].map(item => item.toLowerCase()),
  ])

  // US country name variations
  const usCountryVariants = new Set([
    'united states',
    'usa',
    'vereinigte staaten von amerika',
    'united states of america',
    'us',
  ])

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
    serviceOperator: normalize(row.service_operator), // A
    serviceDescription: normalize(row.service_description), // S
    transportMode: normalize(row.transport_mode), // C
    mass: normalize(row.mass), // D
    massUnit: normalize(row.mass_unit), // E
    distance: normalize(row.distance), // F
    originCity: normalize(row.origin_city), // G
    originAddress: normalize(row.origin_address), // H
    originPostalCode: normalize(row.origin_postal_code), // I
    originCountry: normalize(row.origin_country), // J
    destinationCity: normalize(row.destination_city), // K
    destinationAddress: normalize(row.destination_address), // L
    destinationPostalCode: normalize(row.destination_postal_code), // M
    destinationCountry: normalize(row.destination_country), // N
    euroSpend: normalize(row.euro_spend), // O
    dataOwner: normalize(row.data_owner), // P
    dataQuality: normalize(row.data_quality), // Q
    dataSource: normalize(row.data_source), // R
    comment: normalize(row.comment),
  }

  // Derived boolean flags
  const flags = {
    transportModeEmpty: isEmpty(fields.transportMode),
    massUnitEmpty: isEmpty(fields.massUnit),
    dataQualityEmpty: isEmpty(fields.dataQuality),
    hasOriginCity: !!fields.originCity,
    hasDestCity: !!fields.destinationCity,
    hasOriginCountry: !!fields.originCountry,
    hasDestCountry: !!fields.destinationCountry,
    hasOriginAddress: !!fields.originAddress,
    hasDestAddress: !!fields.destinationAddress,
    hasOriginPostalCode: !!fields.originPostalCode,
    hasDestPostalCode: !!fields.destinationPostalCode,
    hasDistance: !!fields.distance,
    hasEuroSpend: !!fields.euroSpend,
    hasMass: !!fields.mass,
    hasMassUnit: !isEmpty(fields.massUnit),
    hasTransportMode: !isEmpty(fields.transportMode),
    isOriginUS: usCountryVariants.has(fields.originCountry.toLowerCase()),
    isDestUS: usCountryVariants.has(fields.destinationCountry.toLowerCase()),
  }

  // =================== GENERAL VALIDATIONS =================== //

  // Additional validation: Mass must be greater than 0 if filled
  if (fields.mass && Number(fields.mass) <= 0) {
    addValidation(
      'mass',
      fields.mass,
      'Column D (mass) must be greater than 0.',
    )
  }

  // Additional validation: Distance must be greater than 0 if filled
  if (fields.distance && Number(fields.distance) <= 0) {
    addValidation(
      'distance',
      fields.distance,
      'Column F (distance) must be greater than 0.',
    )
  }

  // Additional validation: EUR spent must be greater than 0 if filled
  if (fields.euroSpend && Number(fields.euroSpend) <= 0) {
    addValidation(
      'euro_spend',
      fields.euroSpend,
      'Column O (euro_spend) must be greater than 0.',
    )
  }

  // Additional validation: Country names validity
  if (flags.hasOriginCountry && !countries.has(fields.originCountry.toLowerCase())) {
    addValidation(
      'origin_country',
      fields.originCountry,
      `Invalid country name "${fields.originCountry}" in Column J (origin_country). Please provide a valid country name.`,
    )
  }

  // Additional validation: Country names validity
  if (flags.hasDestCountry && !countries.has(fields.destinationCountry.toLowerCase())) {
    addValidation(
      'destination_country',
      fields.destinationCountry,
      `Invalid country name "${fields.destinationCountry}" in Column N (destination_country). Please provide a valid country name.`,
    )
  }

  // =================== REQUIRED FIELD VALIDATIONS =================== //

  // --- Column C (Transport Mode) validation rule ---
  // Required: Always required
  if (flags.transportModeEmpty) {
    addValidation('transport_mode', fields.transportMode, 'Column C (transport_mode) is always required.')
  }

  // Relationship with other columns:
  // IF Column C is filled, THEN one of these combinations must be filled:
  // - D, E, H, J, L, N
  // - D, E, I, J, M, N
  // - D, E, F
  // - O
  if (flags.hasTransportMode) {
    const combo1 = flags.hasMass && flags.hasMassUnit && flags.hasOriginAddress && flags.hasOriginCountry && flags.hasDestAddress && flags.hasDestCountry
    const combo2 = flags.hasMass && flags.hasMassUnit && flags.hasOriginPostalCode && flags.hasOriginCountry && flags.hasDestPostalCode && flags.hasDestCountry
    const combo3 = flags.hasMass && flags.hasMassUnit && flags.hasDistance
    const combo4 = flags.hasEuroSpend

    if (!combo1 && !combo2 && !combo3 && !combo4) {
      addValidation(
        'transport_mode',
        fields.transportMode,
        'When Column C (transport_mode) is filled, one of these combinations must be filled: (D, E, H, J, L, N) OR (D, E, I, J, M, N) OR (D, E, F) OR (O).',
      )
    }
  }

  // --- Column D (Mass) validation rule ---
  // Required when: Column O is empty
  if (!flags.hasEuroSpend && !flags.hasMass) {
    addValidation(
      'mass',
      fields.mass,
      'Column D (mass) is required when Column O (euro_spend) is empty.',
    )
  }

  // Relationship with other columns:
  // IF Column D is filled, THEN one of these combinations must be filled:
  // - C, E, H, J, L, N
  // - C, E, I, J, M, N
  // - C, E, F
  // - O
  if (flags.hasMass) {
    const combo1 = flags.hasTransportMode && flags.hasMassUnit && flags.hasOriginAddress && flags.hasOriginCountry && flags.hasDestAddress && flags.hasDestCountry
    const combo2 = flags.hasTransportMode && flags.hasMassUnit && flags.hasOriginPostalCode && flags.hasOriginCountry && flags.hasDestPostalCode && flags.hasDestCountry
    const combo3 = flags.hasTransportMode && flags.hasMassUnit && flags.hasDistance
    const combo4 = flags.hasEuroSpend

    if (!combo1 && !combo2 && !combo3 && !combo4) {
      addValidation(
        'mass',
        fields.mass,
        'When Column D (mass) is filled, one of these combinations must be filled: (C, E, H, J, L, N) OR (C, E, I, J, M, N) OR (C, E, F) OR (O).',
      )
    }
  }

  // --- Column E (Mass unit) validation rule ---
  // Required when: Column O is empty
  if (!flags.hasEuroSpend && !flags.hasMassUnit) {
    addValidation(
      'mass_unit',
      fields.massUnit,
      'Column E (mass_unit) is required when Column O (euro_spend) is empty.',
    )
  }

  // IF column E is filled but not with "#Please select" THEN Column D MUST be filled
  if (flags.hasMassUnit && !flags.hasMass) {
    addValidation(
      'mass_unit',
      fields.massUnit,
      'Column E (mass_unit) requires Column D (mass) to be filled.',
    )
  }

  // --- Column G & K (Origin/Destination City) validation rule ---
  // Required when: I and M are not filled OR F is not filled OR O is not filled
  const citiesRequired = (!flags.hasOriginPostalCode && !flags.hasDestPostalCode) || !flags.hasDistance || !flags.hasEuroSpend

  if (citiesRequired && !flags.hasOriginCity) {
    addValidation(
      'origin_city',
      fields.originCity,
      'Column G (origin_city) is required when Columns I and M are not filled OR Column F is not filled OR Column O is not filled.',
    )
  }

  if (citiesRequired && !flags.hasDestCity) {
    addValidation(
      'destination_city',
      fields.destinationCity,
      'Column K (destination_city) is required when Columns I and M are not filled OR Column F is not filled OR Column O is not filled.',
    )
  }

  // --- Column J & N (Origin/Destination Country) validation rule ---
  // Required when: F is not filled OR O is not filled OR I OR M are not filled
  const countriesRequired = !flags.hasDistance || !flags.hasEuroSpend || !flags.hasOriginPostalCode || !flags.hasDestPostalCode

  if (countriesRequired && !flags.hasOriginCountry) {
    addValidation(
      'origin_country',
      fields.originCountry,
      'Column J (origin_country) is required when Column F is not filled OR Column O is not filled OR Column I OR M are not filled.',
    )
  }

  if (countriesRequired && !flags.hasDestCountry) {
    addValidation(
      'destination_country',
      fields.destinationCountry,
      'Column N (destination_country) is required when Column F is not filled OR Column O is not filled OR Column I OR M are not filled.',
    )
  }

  // Relationship with other columns:
  // IF Column J OR N is US variant THEN Column I OR M must be filled
  if ((flags.isOriginUS || flags.isDestUS) && !flags.hasOriginPostalCode && !flags.hasDestPostalCode) {
    addValidation(
      flags.isOriginUS ? 'origin_country' : 'destination_country',
      flags.isOriginUS ? fields.originCountry : fields.destinationCountry,
      'When Column J or N is United States (or variants: USA, US, United States of America, Vereinigte Staaten von Amerika), Column I or M (postal codes) must be filled.',
    )
  }

  // --- Column I & M (Origin/Destination postal code) validation rule ---
  // Required when: H and L are not filled AND F is not filled AND O is not filled
  const postalCodesRequired = !flags.hasOriginAddress && !flags.hasDestAddress && !flags.hasDistance && !flags.hasEuroSpend

  if (postalCodesRequired && !flags.hasOriginPostalCode) {
    addValidation(
      'origin_postal_code',
      fields.originPostalCode,
      'Column I (origin_postal_code) is required when Columns H and L are not filled AND Column F is not filled AND Column O is not filled.',
    )
  }

  if (postalCodesRequired && !flags.hasDestPostalCode) {
    addValidation(
      'destination_postal_code',
      fields.destinationPostalCode,
      'Column M (destination_postal_code) is required when Columns H and L are not filled AND Column F is not filled AND Column O is not filled.',
    )
  }

  // --- Column F (Distance) validation rule ---
  // Required when:
  // - J OR N is empty
  // - OR if H OR L AND I OR M are empty
  // - IF H=L AND J=N AND I OR M empty
  // - OR IF H=L AND J OR N are empty and I=M
  const distanceRequired =
    !flags.hasOriginCountry ||
    !flags.hasDestCountry ||
    ((!flags.hasOriginAddress || !flags.hasDestAddress) && (!flags.hasOriginPostalCode || !flags.hasDestPostalCode)) ||
    (fields.originAddress === fields.destinationAddress && fields.originCountry === fields.destinationCountry && (!flags.hasOriginPostalCode || !flags.hasDestPostalCode)) ||
    (fields.originAddress === fields.destinationAddress && (!flags.hasOriginCountry || !flags.hasDestCountry) && fields.originPostalCode === fields.destinationPostalCode)

  if (distanceRequired && !flags.hasDistance) {
    addValidation(
      'distance',
      fields.distance,
      'Column F (distance) is required when Column J or N is empty OR if Column H or L AND Column I or M are empty OR IF H=L AND J=N AND I or M empty OR IF H=L AND J or N are empty and I=M.',
    )
  }

  // Relationship with other columns:
  // IF Column F is filled Column C, D AND E must be filled
  if (flags.hasDistance) {
    if (!flags.hasTransportMode) {
      addValidation(
        'distance',
        fields.distance,
        'When Column F (distance) is filled, Column C (transport_mode) must be filled.',
      )
    }
    if (!flags.hasMass) {
      addValidation(
        'distance',
        fields.distance,
        'When Column F (distance) is filled, Column D (mass) must be filled.',
      )
    }
    if (!flags.hasMassUnit) {
      addValidation(
        'distance',
        fields.distance,
        'When Column F (distance) is filled, Column E (mass_unit) must be filled.',
      )
    }
  }

  // --- Column O (EUR spent) validation rule ---
  // Required when:
  // - Column C is filled AND D OR E OR H OR J OR L OR N are empty
  // - OR Column C is filled AND D OR E OR I OR J OR M OR N is empty
  // - OR Column C is filled AND D OR E OR F is empty
  const euroSpendRequired =
    (flags.hasTransportMode && (!flags.hasMass || !flags.hasMassUnit || !flags.hasOriginAddress || !flags.hasOriginCountry || !flags.hasDestAddress || !flags.hasDestCountry)) ||
    (flags.hasTransportMode && (!flags.hasMass || !flags.hasMassUnit || !flags.hasOriginPostalCode || !flags.hasOriginCountry || !flags.hasDestPostalCode || !flags.hasDestCountry)) ||
    (flags.hasTransportMode && (!flags.hasMass || !flags.hasMassUnit || !flags.hasDistance))

  if (euroSpendRequired && !flags.hasEuroSpend) {
    addValidation(
      'euro_spend',
      fields.euroSpend,
      'Column O (euro_spend) is required when Column C is filled AND (D OR E OR H OR J OR L OR N are empty) OR (D OR E OR I OR J OR M OR N is empty) OR (D OR E OR F is empty).',
    )
  }

  // Relationship with other columns:
  // IF Column O is filled Column C must be filled
  if (flags.hasEuroSpend && !flags.hasTransportMode) {
    addValidation(
      'euro_spend',
      fields.euroSpend,
      'When Column O (euro_spend) is filled, Column C (transport_mode) must be filled.',
    )
  }

  // --- Column S (Service Description) validation rule ---
  // Warning if missing
  if (!fields.serviceDescription) {
    addValidation(
      'service_description',
      fields.serviceDescription,
      'Column S (service_description) is recommended to be filled.',
      'warning',
    )
  }

  return updates
}

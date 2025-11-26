import type { Row } from '@getnuvo/importer-vue'

export const rowValidationScope36 = (row: Row) => {
  type ValidationInfo = { message: string; level: 'info' | 'warning' | 'error' }
  type Updates = Record<string, { value: any; info?: ValidationInfo[] }>

  const updates: Updates = {}
  const emptyCategory = 'please_select'

  // IATA airport codes for validation
  const iataCodes = new Set([
    'AAL','AAR','ABD','ABA','ABR','ABZ','AHB','AUH','ABJ','ABI','ABV','ACA','AGV','ACC','ADK','ADA','ADD','ADL','ADE','AER','AGA','AGU','AMD','AJA','KKI','AKI','AXT','CAK','ABT','FJR','ABY','ALB','YAL','ABQ','AXD','ALP','ESF','ALG','ALC','AET','ABE','ALA','AOR','AOO','AMA','AHT','AMM','ATQ','AMS','SPL','BGW','SDA','BAH','BFL','DPS','BBA','BWI','MTN','BKO','BND','BWN','BLR','BKK','BGR','BGF','BJL','BAV','BGI','BCN','BLA','BDU','BRI','BNS','BRM','BAQ','BRW','BSL','BSR','BIA','BIK','BTR','BTL','MBS','BPT','WBQ','EIS','BJS','PEK','NAY','BEW','BEY','BEL','BFS','BHD','BEG','BZE','TZA','BLI','BHZ','BEN','BGO','BER','SXF','TXL','THF','BDA','BRN','BET','BTT','CNS','CAI','CJA','CJC','CCU','YYC','CLO','CCJ','CLY','YCB','CGR','CAJ','CUN','CGI','CPT','CCS','CWL','CNM','CTG','CUP','AAA','CMN','CAS','CPR','CTA','CAY','CEB','CDC','CID','CHH','CIK','CMI','CGQ','CSX','CHS','CLT','CHA','CYF','CJU','CTU','CTM','VAK','CNX','CHI','CGX','MDW','ORD','CZA','CIX','CIC','KCL','CUU','HIB','CGP','DKR','DLM','DLC','DFW','DAL','DAM','DNV','DAR','DRW','DVO','DAY','DAB','DEC','YDF','DEL','DTA','DEN','DSM','DTT','DTW','DET','YIP','DHA','ELS','EMA','IPC','EDI','YEA','YEG','YXD','YED','EEK','VPS','EIN','ELP','ESR','ETH','EKO','ELY','FAI','EWB','KFP','FAR','FAO','FAY','FEZ','FIL','FLG','FNT','FLR','MSL','FRS','YVP','FMY','YYE','YXJ','FOR','GNV','GAL','GOU','ELQ','GAU','GMA','GGG','GVA','GOA','GLA','PIK','GOM','GNU','YYR','GKA','GOT','LPA','GCM','GFK','GRR','GDT','YQU','KGX','GRZ','HAG','HAK','HAS','HKD','YHZ','YUX','HAM','YHM','PHF','HGH','HAN','HAJ','HRE','HRB','HRL','HAR','HFD','BNH','BDL','HDY','HAU','HAV','YHY','HFE','HLN','AGH','HEL','HER','HMO','IGU','ILI','IND','INN','YEV','IPH','YFB','IQQ','IMT','IFN','IRP','ISB','ISC','TSO','JAC','JAN','JAX','JAI','CGK','JKT','HLP','JVL','JED','JER','KBL','KAD','KOJ','OGG','KOA','AZO','FCA','KLG','KAL','KNB','KGA','KAN','MKC','MCI','KHH','KHI','KGF','KRP','KUK','KSF','KTM','LIH','ENA','KER','KTN','KHV','IEV','KBP','KGL','JRO','ILE','KIM','KND','LCE','LSE','YGL','LPB','LAP','LBU','LAE','LFT','LOS','SNA','LDU','LHE','LCH','LNY','LGK','LAN','LHW','LRD','LCA','LSP','LAS','VGT','LST','LAW','LEH','LBA','LER','LEJ','YQL','LXA','LBV','LGG','LIL','LLW','LIM','LIG','LNK','LNZ','MST','MCN','MSN','MAA','MAD','GDX','SEZ','MIU','MAJ','AGP','MLE','MMA','MAL','MLA','MDC','MGA','MAO','MAN','MHT','MNL','ZLO','MPM','MAR','MBX','PKB','MWA','MQT','RAK','MRS','MLL','MVY','MHD','MAM','MYJ','MUN','MRU','MAZ','MZT','MDK','MJM','MFE','MCG','MES','MDE','MFR','MED','MKR','MYU','MEL','MLB','KAH','MEB','MEM','MDZ','MID','MRD','MEI','MEX','NDJ','NAN','NGS','NGO','NBO','WIL','KHN','ENC','YSR','NKG','NNG','NTE','ACK','WNA','PKA','APF','NAP','BNA','NAS','NAT','NEU','EWN','MSY','NYC','JFK','LGA','EWR','SWF','NCL','WWT','OAK','OAX','OIT','OKJ','OKA','OKC','OMA','ONT','ORN','ORB','MCO','OSA','ITM','PPG','PLM','PMO','PSP','PMI','PFN','PTY','PAC','PPT','PFO','PBM','ORG','PAR','CDG','LBG','ORY','PSC','PUF','PEN','PNS','PIA','PEI','PGF','KPV','PER','PSR','PEW','PSG','PHL','PNE','PNH','PHX','SCF','HKT','PIR','PSA','PIT','PIU','PTU','PYM','PIH','PNI','PTP','PNR','TAO','YQB','UET','RBA','RAB','RDU','RGN','RAP','RAR','REC','RDV','RDD','YQR','RNO','YRB','REK','RIC','RIX','RSC','RMI','RIO','GIG','SDU','RGL','RIJ','RUH','SCN','SMF','SPN','SID','SLC','SLW','SSA','SZG','ADZ','SJT','SAT','SVZ','SAN','SFO','EMB','SJC','SJO','SJD','SJU','SIG','SLP','SAP','SAL','SOM','SAH','SDP','SDK','SBA','SRZ','VVI','SMX','SCL','SCQ','SDQ','STD','SYX','SLZ','SAO','CGH','GRU','VCP','TMS','SPK','CTS','OKD','SRQ','YAM','SAV','SCM','AVP','SEA','SDX','SOV','SDJ','SEL','SPE','SVQ','SWD','SHX','SHA','TBZ','TUU','TCQ','TAE','TXG','TIF','TPE','TSA','TYN','TAK','TYL','TLH','TLL','TMR','TPA','TMP','TAL','TNG','TPP','TAS','TWU','MME','TGU','THR','SDV','TLV','ZCO','TCI','TFN','TFS','TER','YXT','TXK','SKG','YQT','TSN','TIJ','TSR','TGI','UBJ','UKI','ULN','VAA','VLD','VLC','VLN','VLV','VLL','YVR','VST','VXO','VEE','VCE','TSF','YWK','ACT','WAW','WAS','IAD','DCA','YQH','AUW','WLG','EAT','PBI','HPN','XMN','YKM','YAK','GAJ','YNT','YAP','ZCL','ZAG','ZAH','ZNZ','ZAZ','ANC','MRI','AOI','ANS','AZA','ANI','AKA','ANK','ESB','NCY','AYT','TNR','ANU','ANF','ANR','ANV','AOJ','APW','ATW','AQJ','ACV','ARC','ARE','AQP','ARI','AUA','ASC','AVL','AKJ','HTS','ASM','OVD','ASU','ASW','ATH','ATL','JAO','JAJ','AIY','ACY','ATT','AKL','AGS','AUS','AYP','BIK','BIQ','BIO','BIL','BLL','BGM','BTU','BHM','BHX','BXO','BLZ','BFN','BMI','BVB','BOO','BOG','BOI','BLQ','BOM','BON','BOD','BOS','WBU','YVO','BOH','BZN','BDL','BRD','BSB','BTS','BZV','BRE','BES','BDR','BNE','BRS','BRO','BRU','BGA','BUH','BBU','OTP','BUD','BUE','EZE','AEP','BJM','BUQ','BDG','BUR','BTV','BUZ','BTM','CKG','CHC','CHU','CVG','CME','CLE','BKL','CBB','COK','COE','CDB','CLQ','CLL','CGN','CMB','COS','CAE','COU','CMH','CSG','UBS','CKY','CCP','CPH','RKE','CPO','CDV','ORK','ELM','CZE','CRP','NGW','CUX','COO','GXQ','CZM','CKD','CZS','CUE','CGB','CPX','CUL','CUM','CUR','CWB','CUZ','DHA','DAC','DLG','DJE','JIB','DOH','DCF','DOM','DHN','DLA','DRS','DXB','DUB','DLH','DGO','DRO','DUR','DUS','DUT','ENS','EBB','ECN','EVN','ERF','ERI','EUG','EVV','EVE','EXT','FRA','YFC','FPO','FNA','HGS','FAT','FDH','FDF','FPR','YFS','FSM','FWA','FYU','FUK','FNC','FOC','GTF','GRB','GSO','GLH','GSP','PGV','GND','GNB','GRQ','GDL','GUM','CAN','GUA','GYE','GCI','KWL','KWE','GPT','GUC','ITO','HIJ','SGN','HET','HCR','HOM','HKG','HNL','MKK','HPB','HKN','HOU','IAH','SGR','HUS','HYA','HYD','IST','ISP','ITH','KIB','IZM','ADB','IGL','TNA','JNB','JON','JHB','JKG','JJI','JUB','JUL','JNU','KVC','AKN','KIN','KTP','FIH','KPN','KRN','FKI','KLU','TYS','KCZ','ADQ','KMQ','KKH','ROR','KSA','BKI','OTZ','KYU','KJA','KRS','KUL','KCH','KMJ','KMG','KUO','KUH','YGW','KWI','KWA','KWJ','KWT','KWK','LIS','LIT','LPL','LVI','LJU','LOB','LFW','LON','YXU','LGW','LHR','LCY','LTN','STN','LGB','LTO','LAX','VNY','LMM','SDF','LDE','LAD','LBB','FBM','LKO','LUD','LUG','LLA','LUB','LUN','LUX','LXR','LYS','MIA','JDM','MPB','MAF','MIL','LIN','MXP','BGY','SWK','MLF','MKE','MTT','MRV','MSP','MOT','MSQ','MYY','MSO','KMI','MOB','MLI','MBA','YQM','MLU','MLW','ROB','MBJ','MTY','MVD','MGM','MPL','YMQ','YUL','YMX','MLM','YVA','HAH','MOW','DME','SVO','VKO','HGU','FMO','MLH','MUC','MCT','MKG','MYR','IAG','NIM','NCE','NME','KIJ','FNI','NGB','INI','OME','ORF','NSK','YVQ','NRK','NWI','NKC','NOU','GEA','OVB','NLD','NUL','NUP','NUE','KIX','OSH','OSI','OSL','FBU','GEN','ZOS','OST','YOW','OUA','OXR','PSE','PDL','POR','PMV','PAP','PLZ','POG','PGM','PHC','PHE','PTH','POM','POS','PVH','VLI','PDX','PWM','OPO','POA','PRG','PQI','YXS','YPR','PVD','PLS','SCC','PCL','PBC','PYH','PBL','PXM','PEM','PMC','PZO','POP','PVR','PUQ','PUS','FNJ','KWN','UIO','ROA','RTB','ROC','RST','RFD','RWI','ROM','CIA','FCO','ROL','ROW','ROP','RTM','URO','RBY','RSH','SNN','SWA','SHJ','SYA','SHE','SZX','LWK','SCS','LSI','SJW','SYZ','SHV','SBW','SIP','SIN','QPG','XSP','FSD','SIT','SLQ','SOF','SKO','SXW','SGD','SFJ','SBN','SGF','SPI','RUN','SGU','STG','YYT','SKB','STL','SLU','UVF','SXM','KSM','LED','STT','SVD','HUX','SVG','SBS','SVS','STO','ARN','BMA','SCK','SRV','SXB','STR','YSB','SUI','SDL','SUB','SUV','SVX','SYD','SYR','TAB','OOK','TKS','TYO','HND','NRT','TOL','TBU','TOP','YTO','YYZ','YTZ','TRC','TTJ','TLN','TLS','TOY','TVC','TTN','TRI','TRS','TIP','TRV','TMT','TOS','TRD','TRU','TKK','TUS','TUL','TLT','TBP','TUN','WTL','TNK','TRN','TKU','TCL','TGZ','TWF','TYR','UME','UNK','URC','VER','VEL','VRN','YYJ','VIE','VTE','VQS','VSA','VNO','VIT','VVO','LEB','YXY','ICT','SPS','ILM','WDH','ERS','YQG','YWG','WRG','WUH','SIA','YZF','INC','YMS','UUS','ZHA','CGO','ZIH','ZRH',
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
    originCity: normalize(row.origin_city), // A
    originCountry: normalize(row.origin_country), // B
    originIata: normalize(row.origin_iata_code), // C
    destCity: normalize(row.destination_city), // D
    destCountry: normalize(row.destination_country), // E
    destIata: normalize(row.destination_iata_code), // F
    tripType: normalize(row.type_of_trip).toLowerCase(), // G
    transportMode: normalize(row.means_of_transport), // H
    travelClass: normalize(row.travelling_class), // I
    distance: normalize(row.distance), // J
    hotelStays: normalize(row.number_of_hotel_stays), // K
    period: normalize(row.period), // L
    dataOwner: normalize(row.data_owner), // M
    dataQuality: normalize(row.data_quality), // N
    dataSource: normalize(row.data_source), // O
    comment: normalize(row.comment), // P
  }

  // Derived boolean flags
  const flags = {
    tripTypeEmpty: isEmpty(fields.tripType),
    transportModeEmpty: isEmpty(fields.transportMode),
    travelClassEmpty: isEmpty(fields.travelClass),
    dataQualityEmpty: isEmpty(fields.dataQuality),
    isFlight: fields.transportMode.toLowerCase() === 'flight',
    isHotelOnly: fields.tripType === 'hotel_stay_only',
    isDistanceOnly: fields.tripType === 'distance_only',
    isOneWayOrRoundTrip: fields.tripType === 'one_way' || fields.tripType === 'round_trip',
    hasOriginIata: !!fields.originIata,
    hasDestIata: !!fields.destIata,
    hasOriginCity: !!fields.originCity,
    hasDestCity: !!fields.destCity,
    hasOriginCountry: !!fields.originCountry,
    hasDestCountry: !!fields.destCountry,
    sameCities: !!fields.originCity && !!fields.destCity && fields.originCity === fields.destCity,
    sameCountries: !!fields.originCountry && !!fields.destCountry && fields.originCountry === fields.destCountry,
  }

  const hasIatas = flags.hasOriginIata && flags.hasDestIata
  const hasCityCountryData = flags.hasOriginCity && flags.hasOriginCountry && flags.hasDestCity && flags.hasDestCountry
  const allCitiesAndCountriesEmpty = !flags.hasOriginCity && !flags.hasOriginCountry && !flags.hasDestCity && !flags.hasDestCountry
  const sameLocation = flags.sameCities && flags.sameCountries

  // --- A & D validation rule ---
  // Required when ALL of these conditions are true:
  // - NOT(C and F are filled AND H="Flight")
  // - G is NOT "Hotel stays only"
  // - G is NOT "Distance only"

  // Validation: Origin/Destination Cities (Columns A & D)
  const citiesRequired = !(hasIatas && flags.isFlight) && !flags.isHotelOnly && !flags.isDistanceOnly
  if (citiesRequired) {
    if (!flags.hasOriginCity) {
      addValidation(
        'origin_city',
        fields.originCity,
        'Column A (origin_city) is required unless: (C and F are filled and H = "Flight") or G = "Hotel stays only" or G = "Distance only".',
      )
    }
    if (!flags.hasDestCity) {
      addValidation(
        'destination_city',
        fields.destCity,
        'Column D (destination_city) is required unless: (C and F are filled and H = "Flight") or G = "Hotel stays only" or G = "Distance only".',
      )
    }
  }

  // --- B & E validation rule ---
  // Required when ALL of these conditions are true:
  // - NOT(C and F are filled AND H="Flight")
  // - G is NOT "Hotel stays only"
  // - G is NOT "Distance only"

  // Validation: Origin/Destination Countries (Columns B & E)
  const countriesRequired = !(hasIatas && flags.isFlight) && !flags.isHotelOnly && !flags.isDistanceOnly
  if (countriesRequired) {
    if (!flags.hasOriginCountry) {
      addValidation(
        'origin_country',
        fields.originCountry,
        'Column B (origin_country) is required unless: (C and F are filled and H = "Flight") or G = "Hotel stays only" or G = "Distance only".',
      )
    }
    if (!flags.hasDestCountry) {
      addValidation(
        'destination_country',
        fields.destCountry,
        'Column E (destination_country) is required unless: (C and F are filled and H = "Flight") or G = "Hotel stays only" or G = "Distance only".',
      )
    }
  }

  // --- G validation rule ---
  // Required: Always required

  // Validation: Type of Trip (Column G) - Always required
  if (flags.tripTypeEmpty) {
    addValidation('type_of_trip', fields.tripType, 'Column G (type_of_trip) is always required.')
  }

  // --- C & F validation rule ---
  // Required when ALL of these conditions are true:
  // - A, B, D, E are all empty
  // - H = "Flight"

  // Validation: IATA Codes (Columns C & F)
  if (allCitiesAndCountriesEmpty && hasIatas && !flags.isFlight) {
    addValidation(
      'means_of_transport',
      fields.transportMode,
      'Column H (means_of_transport) must be "Flight" when columns A, B, D, E are empty and both C and F (IATA codes) are filled.',
    )
  }

  const iataCodesRequired = allCitiesAndCountriesEmpty && flags.isFlight
  if (iataCodesRequired) {
    if (!flags.hasOriginIata) {
      addValidation(
        'origin_iata_code',
        fields.originIata,
        'Column C (origin_iata_code) is required when columns A, B, D, E are empty AND H = "Flight".',
      )
    }
    if (!flags.hasDestIata) {
      addValidation(
        'destination_iata_code',
        fields.destIata,
        'Column F (destination_iata_code) is required when columns A, B, D, E are empty AND H = "Flight".',
      )
    }
  }

  if (flags.hasOriginIata && !iataCodes.has(fields.originIata.toUpperCase())) {
    addValidation(
      'origin_iata_code',
      fields.originIata,
      `Invalid IATA code "${fields.originIata}". Please provide a valid 3-letter airport code.`,
    )
  }
  if (flags.hasDestIata && !iataCodes.has(fields.destIata.toUpperCase())) {
    addValidation(
      'destination_iata_code',
      fields.destIata,
      `Invalid IATA code "${fields.destIata}". Please provide a valid 3-letter airport code.`,
    )
  }

  // --- K validation rule (for One Way / Round Trip) ---
  // Required when:
  // - G = "One way" OR G = "Round trip"
  // Additionally, either A+B+D+E OR C+F must be filled

  // Validation: One Way / Round Trip requirements
  if (flags.isOneWayOrRoundTrip) {
    if (!fields.hotelStays) {
      addValidation(
        'number_of_hotel_stays',
        fields.hotelStays,
        'Column K (number_of_hotel_stays) is required when G = "One way" or "Round trip".',
      )
    }
    if (!hasCityCountryData && !hasIatas) {
      addValidation(
        'type_of_trip',
        fields.tripType,
        'When G = "One way" or "Round trip", either columns A+B+D+E OR C+F must be filled.',
      )
    }
  }

  // --- H validation rule ---
  // Required when:
  // - G is NOT "Hotel stays only"
  // Must be empty or "#Please select" when:
  // - G = "Hotel stays only"
  // Cannot be "Flight", "Rail - international", or "Sea" when:
  // - A = D AND B = E (same origin and destination)

  // Validation: Means of Transport (Column H)
  if (!flags.isHotelOnly && flags.transportModeEmpty) {
    addValidation(
      'means_of_transport',
      fields.transportMode,
      'Column H (means_of_transport) is required unless G = "Hotel stays only".',
    )
  }

  if (flags.isHotelOnly && !flags.transportModeEmpty) {
    addValidation(
      'means_of_transport',
      fields.transportMode,
      'Column H (means_of_transport) must be "#Please select" or empty when G = "Hotel stays only".',
    )
  }

  if (sameLocation) {
    const transportModeLower = fields.transportMode.toLowerCase()
    const restrictedModes = ['flight', 'rail - international', 'sea']
    if (restrictedModes.includes(transportModeLower)) {
      addValidation(
        'means_of_transport',
        fields.transportMode,
        'Column H (means_of_transport) cannot be "Flight", "Rail - international", or "Sea" when origin and destination are the same (A = D and B = E).',
      )
    }
  }

  // --- I validation rule ---
  // Required when:
  // - H = "Flight"

  // Validation: Travelling Class (Column I)
  if (flags.isFlight && flags.travelClassEmpty) {
    addValidation(
      'travelling_class',
      fields.travelClass,
      'Column I (travelling_class) is required when H = "Flight".',
    )
  }

  // --- J validation rule ---
  // Required when:
  // - G = "Distance only"
  // OR
  // - A = D AND B = E (same origin and destination)

  // Validation: Distance (Column J)
  const distanceRequired = flags.isDistanceOnly || sameLocation
  if (distanceRequired && !fields.distance) {
    addValidation(
      'distance',
      fields.distance,
      'Column J (distance) is required when G = "Distance only" or when A = D and B = E (same origin and destination).',
    )
  }

  // --- K validation rule (for Hotel stays only) ---
  // Required when:
  // - G = "Hotel stays only"

  // Validation: Number of Hotel Stays (Column K)
  if (flags.isHotelOnly && !fields.hotelStays) {
    addValidation(
      'number_of_hotel_stays',
      fields.hotelStays,
      'Column K (number_of_hotel_stays) is required when G = "Hotel stays only".',
    )
  }

  return updates
}

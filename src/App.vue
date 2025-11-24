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

  const iataCodes: string[] = [
    'AAL','AAR','ABD','ABA','ABR','ABZ','AHB','AUH','ABJ','ABI','ABV','ACA','AGV','ACC','ADK','ADA','ADD','ADL','ADE','AER','AGA','AGU','AMD','AJA','KKI','AKI','AXT','CAK','ABT','FJR','ABY','ALB','YAL','ABQ','AXD','ALP','ESF','ALG','ALC','AET','ABE','ALA','AOR','AOO','AMA','AHT','AMM','ATQ','AMS','SPL','BGW','SDA','BAH','BFL','DPS','BBA','BWI','MTN','BKO','BND','BWN','BLR','BKK','BGR','BGF','BJL','BAV','BGI','BCN','BLA','BDU','BRI','BNS','BRM','BAQ','BRW','BSL','BSR','BIA','BIK','BTR','BTL','MBS','BPT','WBQ','EIS','BJS','PEK','NAY','BEW','BEY','BEL','BFS','BHD','BEG','BZE','TZA','BLI','BHZ','BEN','BGO','BER','SXF','TXL','THF','BDA','BRN','BET','BTT','CNS','CAI','CJA','CJC','CCU','YYC','CLO','CCJ','CLY','YCB','CGR','CAJ','CUN','CGI','CPT','CCS','CWL','CNM','CTG','CUP','AAA','CMN','CAS','CPR','CTA','CAY','CEB','CDC','CID','CHH','CIK','CMI','CGQ','CSX','CHS','CLT','CHA','CYF','CJU','CTU','CTM','VAK','CNX','CHI','CGX','MDW','ORD','CZA','CIX','CIC','KCL','CUU','HIB','CGP','DKR','DLM','DLC','DFW','DAL','DAM','DNV','DAR','DRW','DVO','DAY','DAB','DEC','YDF','DEL','DTA','DEN','DSM','DTT','DTW','DET','YIP','DHA','ELS','EMA','IPC','EDI','YEA','YEG','YXD','YED','EEK','VPS','EIN','ELP','ESR','ETH','EKO','ELY','FAI','EWB','KFP','FAR','FAO','FAY','FYV','FEZ','FIL','FLG','FNT','FLR','MSL','FRS','YVP','FMY','YYE','YXJ','FOR','GNV','GAL','GOU','ELQ','GAU','GMA','GVA','GOA','GGG','GLA','PIK','GOM','GNU','YYR','GKA','GOT','LPA','GCM','GFK','GRR','GDT','YQU','KGX','GRZ','HAG','HAK','HAS','HKD','YHZ','YUX','HAM','YHM','PHF','HGH','HAN','HAJ','HRE','HRB','HRL','HAR','HFD','BNH','BDL','HDY','HAU','HAV','YHY','HFE','HLN','AGH','HEL','HER','HMO','IGU','ILI','IND','INN','YEV','IPH','YFB','IQQ','IMT','IFN','IRP','ISB','ISC','TSO','JAC','JAN','JAX','JAI','CGK','JKT','HLP','JVL','JED','JER','KBL','KAD','KOJ','OGG','KOA','AZO','FCA','KLG','KAL','KNB','KGA','KAN','MKC','MCI','KHH','KHI','KGF','KRP','KUK','KSF','KTM','LIH','ENA','KER','KTN','KHV','IEV','KBP','KGL','JRO','ILE','KIM','KND','LCE','LSE','YGL','LPB','LAP','LBU','LAE','LFT','LOS','SNA','LDU','LHE','LCH','LNY','LGK','LAN','LHW','LRD','LCA','LSP','LAS','VGT','LST','LAW','LEH','LBA','LER','LEJ','YQL','LXA','LBV','LGG','LIL','LLW','LIM','LIG','LNK','LNZ','MST','MCN','MSN','MAA','MAD','GDX','SEZ','MIU','MAJ','AGP','MLE','MMA','MAL','MLA','MDC','MGA','MAO','MAN','MHT','MNL','ZLO','MPM','MAR','MBX','PKB','MWA','MQT','RAK','MRS','MLL','MVY','MHD','MAM','MYJ','MUN','MRU','MAZ','MZT','MDK','MJM','MFE','MCG','MES','MDE','MFR','MED','MKR','MYU','MEL','MLB','KAH','MEB','MEM','MDZ','MID','MRD','MEI','MEX','NDJ','NAN','NGS','NGO','NBO','WIL','KHN','ENC','YSR','NKG','NNG','NTE','ACK','WNA','PKA','APF','NAP','BNA','NAS','NAT','NEU','EWN','MSY','NYC','JFK','LGA','EWR','SWF','NCL','WWT','OAK','OAX','OIT','OKJ','OKA','OKC','OMA','ONT','ORN','ORB','MCO','OSA','ITM','PPG','PLM','PMO','PSP','PMI','PFN','PTY','PAC','PPT','PFO','PBM','ORG','PAR','CDG','LBG','ORY','PSC','PUF','PEN','PNS','PIA','PEI','PGF','KPV','PER','PSR','PEW','PSG','PHL','PNE','PNH','PHX','SCF','HKT','PIR','PSA','PIT','PIU','PTU','PYM','PIH','PNI','PTP','PNR','TAO','YQB','UET','RBA','RAB','RDU','RGN','RAP','RAR','REC','RDV','RDD','YQR','RNO','YRB','REK','RIC','RIX','RSC','RMI','RIO','GIG','SDU','RGL','RIJ','RUH','SCN','SMF','SPN','SID','SLC','SLW','SSA','SZG','ADZ','SJT','SAT','SVZ','SAN','SFO','EMB','SJC','SJO','SJD','SJU','SIG','SLP','SAP','SAL','SOM','SAH','SDP','SDK','SBA','SRZ','VVI','SMX','SCL','SCQ','SDQ','STD','SYX','SLZ','SAO','CGH','GRU','VCP','TMS','SPK','CTS','OKD','SRQ','YAM','SAV','SCM','AVP','SEA','SDX','SOV','SDJ','SEL','SPE','SVQ','SWD','SHX','SHA','TBZ','TUU','TCQ','TAE','TXG','TIF','TPE','TSA','TYN','TAK','TYL','TLH','TLL','TMR','TPA','TMP','TAL','TNG','TPP','TAS','TWU','MME','TGU','THR','SDV','TLV','ZCO','TCI','TFN','TFS','TER','YXT','TXK','SKG','YQT','TSN','TIJ','TSR','TGI','UBJ','UKI','ULN','VAA','VLD','VLC','VLN','VLV','VLL','YVR','VST','VXO','VEE','VCE','TSF','YWK','ACT','WAW','WAS','IAD','DCA','YQH','AUW','WLG','EAT','PBI','HPN','XMN','YKM','YAK','GAJ','YNT','YAP','ZCL','ZAG','ZAH','ZNZ','ZAZ','ANC','MRI','AOI','ANS','AZA','ANI','AKA','ANK','ESB','NCY','AYT','TNR','ANU','ANF','ANR','ANV','AOJ','APW','ATW','AQJ','ACV','ARC','ARE','AQP','ARI','AUA','ASC','AVL','AKJ','HTS','ASM','OVD','ASU','ASW','ATH','ATL','JAO','JAJ','AIY','ACY','ATT','AKL','AGS','AUS','AYP','BIK','BIQ','BIO','BIL','BLL','BGM','BTU','BHM','BHX','BXO','BLZ','BFN','BMI','BVB','BOO','BOG','BOI','BLQ','BOM','BON','BOD','BOS','WBU','YVO','BOH','BZN','BDL','BRD','BSB','BTS','BZV','BRE','BES','BDR','BNE','BRS','BRO','BRU','BGA','BUH','BBU','OTP','BUD','BUE','EZE','AEP','BJM','BUQ','BDG','BUR','BTV','BUZ','BTM','CKG','CHC','CHU','CVG','CME','CLE','BKL','CBB','COK','COE','CDB','CLQ','CLL','CGN','CMB','COS','CAE','COU','CMH','CSG','UBS','CKY','CCP','CPH','RKE','CPO','CDV','ORK','ELM','CZE','CRP','NGW','CUX','COO','GXQ','CZM','CKD','CZS','CUE','CGB','CPX','CUL','CUM','CUR','CWB','CUZ','DTW','DET','YIP','DHA','DAC','DLG','DJE','JIB','DOH','DCF','DOM','DHN','DLA','DRS','DXB','DUB','DLH','DGO','DRO','DUR','DUS','DUT','ENS','EBB','ECN','EVN','ERF','ERI','EUG','EVV','EVE','EXT','FRA','YFC','FPO','FNA','HGS','FAT','FDH','FDF','FPR','YFS','FSM','FWA','FYU','FUK','FNC','FOC','GTF','GRB','GSO','GLH','GSP','PGV','GND','GNB','GRQ','GDL','GUM','CAN','GUA','GYE','GCI','KWL','KWE','GPT','GUC','ITO','HIJ','SGN','HET','HCR','HOM','HKG','HNL','MKK','HPB','HKN','HOU','IAH','SGR','HUS','HUY','HSV','HSL','HYA','HYD','IST','ISP','ITH','KIB','IZM','ADB','IGL','TNA','JNB','JON','JHB','JKG','JJI','JUB','JUL','JNU','KVC','AKN','KIN','KTP','FIH','KPN','KRN','FKI','KLU','TYS','KCZ','ADQ','KMQ','KKH','ROR','KSA','BKI','OTZ','KYU','KJA','KRS','KUL','KCH','KMJ','KMG','KUO','KUH','YGW','KWI','KWA','KWJ','KWT','KWK','LIS','LIT','LPL','LVI','LJU','LOB','LFW','LON','YXU','LGW','LHR','LCY','LTN','STN','LGB','LTO','LAX','VNY','LMM','SDF','LDE','LAD','LBB','FBM','LKO','LUD','LUG','LLA','LUB','LUN','LUX','LXR','LYS','MIA','JDM','MPB','MAF','MIL','LIN','MXP','BGY','SWK','MLF','MKE','MTT','MRV','MSP','MOT','MSQ','MYY','MSO','KMI','MOB','MLI','MBA','YQM','MLU','MLW','ROB','MBJ','MTY','MVD','MGM','MPL','YMQ','YUL','YMX','MLM','YVA','HAH','MOW','DME','SVO','VKO','HGU','FMO','MLH','MUC','MCT','MKG','MYR','IAG','NIM','NCE','NME','KIJ','FNI','NGB','INI','OME','ORF','NSK','YVQ','NRK','NWI','NKC','NOU','GEA','OVB','NLD','NUL','NUP','NUE','KIX','OSH','OSI','OSL','FBU','GEN','ZOS','OST','YOW','OUA','OXR','PSE','PDL','POR','PMV','PAP','PLZ','POG','PGM','PHC','PHE','PTH','POM','POS','PVH','VLI','PDX','PWM','OPO','POA','PRG','PQI','YXS','YPR','PVD','PLS','SCC','PCL','PBC','PYH','PBL','PXM','PEM','PMC','PZO','POP','PVR','PUQ','PUS','FNJ','KWN','UIO','ROA','RTB','ROC','RST','RFD','RWI','ROM','CIA','FCO','ROL','ROW','ROP','RTM','URO','RBY','RSH','SNN','SWA','SHJ','SYA','SHE','SZX','LWK','SCS','LSI','SJW','SYZ','SHV','SBW','SIP','SIN','QPG','XSP','FSD','SIT','SLQ','SOF','SKO','SXW','SGD','SFJ','SBN','SGF','SPI','RUN','SGU','STG','YYT','SKB','STL','SLU','UVF','SXM','KSM','LED','STT','SVD','HUX','SVG','SBS','SVS','STO','ARN','BMA','SCK','SRV','SXB','STR','YSB','SUI','SDL','SUB','SUV','SVX','SYD','SYR','TAB','OOK','TKS','TYO','HND','NRT','TOL','TBU','TOP','YTO','YYZ','YTZ','TRC','TTJ','TLN','TLS','TOY','TVC','TTN','TRI','TRS','TIP','TRV','TMT','TOS','TRD','TRU','TKK','TUS','TUL','TLT','TBP','TUN','WTL','TNK','TRN','TKU','TCL','TGZ','TWF','TYR','UME','UNK','URC','VER','VEL','VRN','YYJ','VIE','VTE','VQS','VSA','VNO','VIT','VVO','LEB','YXY','ICT','SPS','ILM','WDH','ERS','YQG','YWG','WRG','WUH','SIA','YZF','INC','YMS','UUS','ZHA','CGO','ZIH','ZRH',
  ]
  const emptyCategory = 'please_select'

  const originCity = (row.origin_city ?? '').toString().trim() // A
  const originCountry = (row.origin_country ?? '').toString().trim() // B
  const originIata = (row.origin_iata_code ?? '').toString().trim() // C

  const destCity = (row.destination_city ?? '').toString().trim() // D
  const destCountry = (row.destination_country ?? '').toString().trim() // E
  const destIata = (row.destination_iata_code ?? '').toString().trim() // F

  const rawTripType = (row.type_of_trip ?? '').toString().trim().toLowerCase() // G
  const rawTripTypeEmpty = !rawTripType || rawTripType === emptyCategory
  const transportMode = (row.means_of_transport ?? '').toString().trim() // H
  const transportModeEmpty = !transportMode || transportMode === emptyCategory
  const travelClass = (row.travelling_class ?? '').toString().trim() // I
  const travelClassEmpty = !travelClass || travelClass === emptyCategory

  console.log('transportMode:', transportMode, transportModeEmpty, emptyCategory, transportMode === emptyCategory)

  const distance = (row.distance ?? '').toString().trim() // J
  const hotelStays = (row.number_of_hotel_stays ?? '').toString().trim() // K
  const period = (row.period ?? '').toString().trim() // L

  const dataOwner = (row.data_owner ?? '').toString().trim() // M
  const dataQuality = (row.data_quality ?? '').toString().trim() // N
  const dataQualityEmpty = !dataQuality || dataQuality === emptyCategory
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

  // --- C & F validation rule (IATA codes) ---

  // Required if: Columns A, B, D AND E are empty AND Column H says "Flight" AND Column G is "One way" OR "Round trip"
  const allCitiesAndCountriesEmpty = !originCity && !originCountry && !destCity && !destCountry
  const isOneWayOrRoundTrip = rawTripType === 'one_way' || rawTripType === 'round_trip'
  const iataCodesRequired = allCitiesAndCountriesEmpty && isFlight && isOneWayOrRoundTrip
  if (iataCodesRequired) {
    if (!originIata) {
      addInfo(
        'origin_iata_code',
        originIata,
        'Column C (origin_iata_code) is required when columns A, B, D, E are empty AND H = "Flight" AND G = "One way" or "Round trip".',
        'error',
      )
    }
    if (!destIata) {
      addInfo(
        'destination_iata_code',
        destIata,
        'Column F (destination_iata_code) is required when columns A, B, D, E are empty AND H = "Flight" AND G = "One way" or "Round trip".',
        'error',
      )
    }
  }
  // Validate IATA codes against the valid list (if provided)
  if (originIata && !iataCodes.includes(originIata.toUpperCase())) {
    addInfo(
      'origin_iata_code',
      originIata,
      `Invalid IATA code "${originIata}". Please provide a valid 3-letter airport code.`,
      'error',
    )
  }
  if (destIata && !iataCodes.includes(destIata.toUpperCase())) {
    addInfo(
      'destination_iata_code',
      destIata,
      `Invalid IATA code "${destIata}". Please provide a valid 3-letter airport code.`,
      'error',
    )
  }

  // --- G validation rule (Type of Trip) ---

  // Type of Trip is always required
  if (rawTripTypeEmpty) {
    addInfo(
      'type_of_trip',
      rawTripType,
      'Column G (type_of_trip) is always required.',
      'error',
    )
  }

  // --- H validation rule (Means of Transport) ---

  // Required if: Column G is NOT "Hotel stays only"
  if (!isHotelOnly && transportModeEmpty) {
    addInfo(
      'means_of_transport',
      transportMode,
      'Column H (means_of_transport) is required unless G = "Hotel stays only".',
      'error',
    )
  }

  // --- I validation rule (Travelling Class) ---

  // Required if: Column H says "Flight"
  if (isFlight && travelClassEmpty) {
    addInfo(
      'travelling_class',
      travelClass,
      'Column I (travelling_class) is required when H = "Flight".',
      'error',
    )
  }

  // --- J validation rule (Distance) ---

  // Required if: G = "Distance only" OR (A = D AND B = E)
  const sameCities = originCity && destCity && originCity === destCity
  const sameCountries = originCountry && destCountry && originCountry === destCountry
  const distanceRequired = isDistanceOnly || (sameCities && sameCountries)

  if (distanceRequired && !distance) {
    addInfo(
      'distance',
      distance,
      'Column J (distance) is required when G = "Distance only" or when A = D and B = E (same origin and destination).',
      'error',
    )
  }

  // --- K validation rule (Number of hotel stays) ---

  // Required if: G = "Hotel stays only"
  if (isHotelOnly && !hotelStays) {
    addInfo(
      'number_of_hotel_stays',
      hotelStays,
      'Column K (number_of_hotel_stays) is required when G = "Hotel stays only".',
      'error',
    )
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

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

  // Contry names for validation
  const countries = new Set([
    ...[
      'Afghanistan','Albania','Algeria','Andorra','Angola','Antigua and Barbuda','Argentina','Armenia','Australia','Austria','Azerbaijan','Bahamas','Bahrain','Bangladesh','Barbados','Belarus','Belgium','Belize','Benin','Bhutan','Bolivia','Bosnia and Herzegovina','Botswana','Brazil','Brunei','Bulgaria','Burkina Faso','Burundi','Cabo Verde','Cambodia','Cameroon','Canada','Central African Republic','Chad','Chile','China','Colombia','Comoros','Congo (Republic of the)','Congo (Democratic Republic of the)','Costa Rica','Côte d’Ivoire','Croatia','Cuba','Cyprus','Czech Republic','Denmark','Djibouti','Dominica','Dominican Republic','Ecuador','Egypt','El Salvador','Equatorial Guinea','Eritrea','Estonia','Eswatini','Ethiopia','Fiji','Finland','France','Gabon','Gambia','Georgia','Germany','Ghana','Greece','Grenada','Guatemala','Guinea','Guinea-Bissau','Guyana','Haiti','Honduras','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Jamaica','Japan','Jordan','Kazakhstan','Kenya','Kiribati','Korea (North)','Korea (South)','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho','Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Madagascar','Malawi','Malaysia','Maldives','Mali','Malta','Marshall Islands','Mauritania','Mauritius','Mexico','Micronesia','Moldova','Monaco','Mongolia','Montenegro','Morocco','Mozambique','Myanmar','Namibia','Nauru','Nepal','Netherlands','New Zealand','Nicaragua','Niger','Nigeria','North Macedonia','Norway','Oman','Pakistan','Palau','Panama','Papua New Guinea','Paraguay','Peru','Philippines','Poland','Portugal','Qatar','Romania','Russia','Rwanda','Saint Kitts and Nevis','Saint Lucia','Saint Vincent and the Grenadines','Samoa','San Marino','São Tomé and Príncipe','Saudi Arabia','Senegal','Serbia','Seychelles','Sierra Leone','Singapore','Slovakia','Slovenia','Solomon Islands','Somalia','South Africa','South Sudan','Spain','Sri Lanka','Sudan','Suriname','Sweden','Switzerland','Syria','Taiwan','Tajikistan','Tanzania','Thailand','Timor-Leste','Togo','Tonga','Trinidad and Tobago','Tunisia','Turkey','Turkmenistan','Tuvalu','Uganda','Ukraine','United Arab Emirates','United Kingdom','United States','Uruguay','Uzbekistan','Vanuatu','Vatican City','Venezuela','Vietnam','Yemen','Zambia','Zimbabwe','American English','Taiwan','Türkiye','East Timor','Macedonia','Burma','Cape Verde','Brunei Darussalam','Ivory Coast','Czechia','Swaziland','The Gambia','Democratic People’s Republic of Korea','Republic of Korea','Lao People’s Democratic Republic','Ägypten','Albanien','Algerien','Antigua und Barbuda','Äquatorialguinea','Argentinien','Armenien','Aserbaidschan','Äthiopien','Australien','Bangladesch','Belgien','Bolivien','Bosnien und Herzegowina','Botsuana','Brasilien','Bulgarien','Dänemark','Deutschland','Dominikanische Republik','Estland','Fidschi','Finnland','Frankreich','Gabun','Georgien','Griechenland','Indien','Indonesien','Irak','Irland','Island','Italien','Jamaika','Jemen','Jordanien','Kambodscha','Kamerun','Kanada','Kap Verde','Kasachstan','Katar','Kenia','Kirgisistan','Kolumbien','Komoren','Kongo, Demokratische Republik','Kongo, Republik','Kroatien','Kuba','Lettland','Libanon','Libyen','Litauen','Luxemburg','Madagaskar','Malediven','Marokko','Marshallinseln','Mauretanien','Mexiko','Mikronesien','Moldau','Mongolei','Mosambik','Neuseeland','Niederlande','Nordkorea','Nordmazedonien','Norwegen','Papua-Neuguinea','Philippinen','Polen','Rumänien','Ruanda','Russland','Salomonen','Sambia','São Tomé und Príncipe','Saudi-Arabien','Schweden','Schweiz','Serbien','Seychellen','Singapur','Slowakei','Slowenien','Spanien','Südafrika','Südkorea','Südsudan','Syrien','Tadschikistan','Tansania','Trinidad und Tobago','Tschad','Tschechien','Tunesien','Türkei','Ungarn','USA','Usbekistan','Vatikanstadt','Vereinigte Arabische Emirate','Vereinigtes Königreich','Palästina','Zentralafrikanische Republik','Zypern','Dschibuti','Osttimor','Saint Kitts und Nevis','St. Lucia','Saint Vincent und die Grenadinen','Sao Tomé und Principe','Shqipëri','Algérie','Hayastan','Azərbaycan','Österreich','The Bahamas','België','Bénin','Bosna i Hercegovina','Brasil','Kâmpŭchéa','Cameroun','République centrafricaine','Tchad','Zhongguó','Komori','Congo','République démocratique du Congo','Hrvatska','Kýpros','Česká republika','Danmark','República Dominicana','Miṣr','Guinea Ecuatorial','Eesti','Suomi','Sakartvelo','Elláda','Guinée','Guiné-Bissau','Haïti','Magyarország','Ísland','Bhārat / India','Irān','Al-‘Irāq','Éire','Yisra’el','Italia','Nippon','Al-Urdunn','Qazaqstan','Al-Kuwait','Lao','Latvija','Lubnān','Lībiyā','Lietuva','Lëtzebuerg','Madagasikara','Dhivehi Raajje','Aolepān Aorōkin M̧ajeļ','Muritaniya','Maurice','México','Federated States of Micronesia','Mongol Uls','Crna Gora','Al-Maghrib','Moçambique','Naoero','Nederland','Aotearoa','Chosŏn','Severna Makedonija','Norge','‘Umān','Pākistān','Belau','Filasṭīn','Panamá','Papua Niugini','Perú','Pilipinas','Polska','Qaṭar','România','Rossiya','São Tomé e Príncipe','Al-‘Arabīyah as-Sa‘ūdīyah','Sénégal','Srbija','Sesel','Slovensko','Slovenija','Soomaaliya','Hanguk','España','Al-Sūdān','Sverige','Sūriyā','Táiwān','Tojikiston','Prathet Thai','Tūnis','Türkmenistan','Ukrayina','Al-‘Imārāt al-‘Arabīyah al-Muttaḥidah','United States of America','Oʻzbekiston','Città del Vaticano','Việt Nam','Al-Yaman','Svizzera','Suisse','Afrika-Borwa','Kipros','North Korea','South Korea','Republic of the Congo','Democratic Republic of the Congo','Congo','Demokratische Republik Kongo','Republik Kongo','Kongo','Vereinigte Staaten von Amerika','UAE','AF','AL','DZ','AD','AO','AG','AR','AM','AU','AT','AZ','BS','BH','BD','BB','BY','BE','BZ','BJ','BT','BO','BA','BW','BR','BN','BG','BF','BI','CV','KH','CM','CA','CF','TD','CL','CN','CO','KM','CG','CD','CR','CI','HR','CU','CY','CZ','DK','DJ','DM','DO','EC','EG','SV','GQ','ER','EE','SZ','ET','FJ','FI','FR','GA','GM','GE','DE','GH','GR','GD','GT','GN','GW','GY','HT','HN','HU','IS','IN','ID','IR','IQ','IE','IL','IT','JM','JP','JO','KZ','KE','KI','KP','KR','KW','KG','LA','LV','LB','LS','LR','LY','LI','LT','LU','MG','MW','MY','MV','ML','MT','MH','MR','MU','MX','FM','MD','MC','MN','ME','MA','MZ','MM','NA','NR','NP','NL','NZ','NI','NE','NG','MK','NO','OM','PK','PW','PA','PG','PY','PE','PH','PL','PT','QA','RO','RU','RW','KN','LC','VC','WS','SM','ST','SA','SN','RS','SC','SL','SG','SK','SI','SB','SO','ZA','SS','ES','LK','SD','SR','SE','CH','SY','TJ','TZ','TH','TL','TG','TO','TT','TN','TR','TM','TV','UG','UA','AE','GB','US','UY','UZ','VU','VA','VE','VN','YE','ZM','ZW','PS','Moldawien','Tschechische Republik','Türkiye','Kampuchea','Belgien','Belgique',
    ].map(item => item.toLowerCase()),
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
    eurSpent: normalize(row.eur_spent), // L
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

  // =================== GENERAL VALIDATIONS =================== //

  // Additional validation: Distance must be greater than 0 if filled
  if (fields.distance && Number(fields.distance) <= 0) {
    addValidation(
      'distance',
      fields.distance,
      'Column J (distance) must be greater than 0.',
    )
  }
  // Additional validation: Number of Hotel Stays must be greater than 0 if filled
  if (fields.hotelStays && Number(fields.hotelStays) <= 0) {
    addValidation(
      'number_of_hotel_stays',
      fields.hotelStays,
      'Column K (number_of_hotel_stays) must be greater than 0.',
    )
  }
  // Additional validation: EUR spent must be greater than 0 if filled
  if (fields.eurSpent && Number(fields.eurSpent) <= 0) {
    addValidation(
      'eur_spent',
      fields.eurSpent,
      'Column L (eur_spent) must be greater than 0.',
    )
  }
  // Additional validation: Country names validity
  if (flags.hasOriginCountry && !countries.has(fields.originCountry.toLowerCase())) {
    addValidation(
      'origin_country',
      fields.originCountry,
      `Invalid country name "${fields.originCountry}" in Column B (origin_country). Please provide a valid country name.`,
    )
  }
  // Additional validation: Country names validity
  if (flags.hasDestCountry && !countries.has(fields.destCountry.toLowerCase())) {
    addValidation(
      'destination_country',
      fields.destCountry,
      `Invalid country name "${fields.destCountry}" in Column E (destination_country). Please provide a valid country name.`,
    )
  }
  // Additional validation: IATA codes validity
  if (flags.hasOriginIata && !iataCodes.has(fields.originIata.toUpperCase())) {
    addValidation(
      'origin_iata_code',
      fields.originIata,
      `Invalid IATA code "${fields.originIata}". Please provide a valid 3-letter airport code.`,
    )
  }
  // Additional validation: IATA codes validity
  if (flags.hasDestIata && !iataCodes.has(fields.destIata.toUpperCase())) {
    addValidation(
      'destination_iata_code',
      fields.destIata,
      `Invalid IATA code "${fields.destIata}". Please provide a valid 3-letter airport code.`,
    )
  }

  // =================== EXEMPTION RULES =================== //

  // --- Special validation exemption rules for EUR spent (Column L) ---
  // If Column L AND H are filled, then A, B, C, D, E, F, G, I, J, K, M, N, O can be empty
  const hasEurSpentAndTransport = !!fields.eurSpent && !flags.transportModeEmpty

  // If Column L is filled and G says "Hotel stays only", then A, B, C, D, E, F, H, I, J, K, M, N, O can be empty
  const hasEurSpentAndHotelOnly = !!fields.eurSpent && flags.isHotelOnly

  // If either exemption rule applies, skip most validation rules
  if (hasEurSpentAndTransport || hasEurSpentAndHotelOnly) {
    return updates
  }

  // =================== REQUIRED FIELD VALIDATIONS =================== //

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

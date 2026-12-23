import imgAwardsSports from '../assets/images/ca_awards_sports_2026_1797619622334.jpg';
import imgEconomy from '../assets/images/ca_economy_2026_1797619621854.jpg';
import imgEnvironment from '../assets/images/ca_environment_2026_1797619623398.jpg';
import imgGujarat from '../assets/images/ca_gujarat_2026_1797619622195.jpg';
import imgPolity from '../assets/images/ca_polity_2026_1797619620782.jpg';
import imgScience from '../assets/images/ca_science_space_2026_1797619620509.jpg';
import { VisualNotePoster } from '../types/portal';

export const TOPIC_IMAGE_MAP: Record<string, string> = {
  gujarat: imgGujarat,
  schemes: imgGujarat,
  polity: imgPolity,
  national: imgPolity,
  economy: imgEconomy,
  indices: imgEconomy,
  science: imgScience,
  defence: imgScience,
  environment: imgEnvironment,
  awards: imgAwardsSports,
  sports: imgAwardsSports,
  culture: imgAwardsSports,
  international: imgAwardsSports,
  persons: imgPolity,
  days: imgEnvironment,
  other: imgEconomy,
};

export const VISUAL_NOTE_POSTERS: VisualNotePoster[] = [
  {
    id: 'vn-gujarat-2026',
    topicId: 'gujarat',
    imageSrc: imgGujarat,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'gujarat',
    title: {
      gu: 'ગુજરાત વિશેષ 2026: ઊર્જા, પોલિસી અને ઇન્ફ્રાસ્ટ્રક્ચર મેપ',
      en: 'Gujarat Special 2026: Clean Energy, Policy & Infra Map',
    },
    subtitle: {
      gu: 'GPSC 1-2, DySO, STI, CCE, Talati અને Police માટે 12 મહિનાના સૌથી મહત્વના ગુજરાત કરંટ અફેર્સ એક જ વિઝ્યુઅલ શીટમાં.',
      en: 'One-glance visual summary of Gujarat’s top 2026 policies, Khavda renewable hub, GIFT City fintech, and PM-SETU clusters.',
    },
    keyStats: [
      { value: '30 GW', label: { gu: 'ખાવડા હાઇબ્રિડ પાર્ક (કચ્છ)', en: 'Khavda Hybrid Park (Kutch)' } },
      { value: '₹20,000 Cr', label: { gu: 'GCC પોલિસી 2.0 રોકાણ લક્ષ્ય', en: 'GCC Policy 2.0 Target' } },
      { value: '₹200 Cr', label: { gu: 'ભરૂચ-અંકલેશ્વર PM-SETU', en: 'Bharuch-Ankleshwar PM-SETU' } },
      { value: '3.5T $', label: { gu: 'ગુજરાત @2047 અર્થતંત્ર લક્ષ્ય', en: 'Gujarat @2047 Economy' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'ગુજરાત GCC પોલિસી 2.0', en: 'Gujarat GCC Policy 2.0' },
        body: {
          gu: 'વિજ્ઞાન અને પ્રૌદ્યોગિકી વિભાગ | 31 માર્ચ 2031 સુધી અમલમાં | 250+ નવા GCC | યુવાનો/મહિલાઓ/દિવ્યાંગજનને 75% કૌશલ્ય સહાય.',
          en: 'Dept. of Science & Tech | Valid till 31 Mar 2031 | 250+ new GCCs | 75% skilling aid for youth, women & Divyangjan.',
        },
      },
      {
        heading: { gu: 'ગુજરાત ફિનટેક પોલિસી 2026', en: 'Gujarat Fintech Policy 2026' },
        body: {
          gu: 'નાણાં વિભાગ | 5 વર્ષ માટે અમલમાં | 100+ મોટી ફિનટેક કંપનીઓ અને 200+ સ્ટાર્ટઅપ્સ | GIFT સિટીમાં રેગ્યુલેટરી સેન્ડબોક્સ.',
          en: 'Finance Dept | 5-year validity | 100+ fintech firms & 200+ startups | GIFT City Industry Regulatory Sandbox.',
        },
      },
      {
        heading: { gu: 'ધોલેરા અને ખાવડા પ્રોજેક્ટ્સ', en: 'Dholera & Khavda Milestones' },
        body: {
          gu: 'ધોલેરા SIR ભારતનું પ્રથમ સેમિકન્ડક્ટર સ્માર્ટ સિટી હબ; ખાવડા વિશ્વનો સૌથી મોટો સૌર-પવન હાઇબ્રિડ પાર્ક.',
          en: 'Dholera SIR anchors semiconductor fabrication; Khavda in Kutch scales toward world’s largest hybrid renewable park.',
        },
      },
    ],
    timeline: [
      { date: '1 May 2026', text: { gu: 'ગુજરાત સ્થાપના દિવસ (1960) નિમિત્તે રાજ્યવ્યાપી વિકાસલક્ષી જાહેરાતો', en: 'Gujarat Foundation Day (est. 1960) statewide initiatives' } },
      { date: 'Nov 2026', text: { gu: 'ખાવડા રિન્યુએબલ પાર્કે નવી ગ્રીડ ક્ષમતાનો માઇલસ્ટોન પાર કર્યો', en: 'Khavda Hybrid Park crosses fresh grid-capacity milestone' } },
      { date: 'Dec 2026', text: { gu: 'GCC પોલિસી 2.0, ફિનટેક પોલિસી અને PM-SETU ભરૂચ ક્લસ્ટર મંજૂર', en: 'GCC 2.0, Fintech 2026 & Bharuch PM-SETU approved' } },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: GCC પોલિસી 2.0 એ “વિજ્ઞાન અને પ્રૌદ્યોગિકી વિભાગ” ની છે (31 માર્ચ 2031 સુધી), જ્યારે ફિનટેક પોલિસી 2026 એ “નાણાં વિભાગ” ની છે (5 વર્ષ માટે).',
      en: 'Exam Trap: GCC 2.0 belongs to Science & Tech Dept (till Mar 2031), whereas Fintech Policy 2026 belongs to Finance Dept (5 years).',
    },
    examTags: ['GPSC 1 & 2', 'DySO / STI', 'GSSSB CCE', 'Talati'],
  },
  {
    id: 'vn-polity-2026',
    topicId: 'polity',
    imageSrc: imgPolity,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'both',
    title: {
      gu: 'રાજ્યવ્યવસ્થા & બંધારણ 2026: મહત્વના અનુચ્છેદો, દિવસ અને ન્યાયિક ચુકાદા',
      en: 'Polity & Constitution 2026: Articles, Days & Governance Notes',
    },
    subtitle: {
      gu: 'UPSC, GPSC, SSC CGL અને PSI માટે બંધારણીય માળખું, સંવિધાન દિવસ અને નાગરિક અધિકારોનો ઝડપી વિઝ્યુઅલ નકશો.',
      en: 'Rapid visual revision of Samvidhan Divas, Constitutional amendments, judicial landmarks, and parliamentary terms.',
    },
    keyStats: [
      { value: '26 Nov', label: { gu: 'સંવિધાન દિવસ (1949 અપનાવ્યું)', en: 'Samvidhan Divas (Adopted 1949)' } },
      { value: '77 Yrs', label: { gu: 'બંધારણ અપનાવ્યાને 2026માં', en: '77th Adoption Anniversary' } },
      { value: 'Art. 32', label: { gu: 'બંધારણીય ઈલાજોનો અધિકાર', en: 'Constitutional Remedies' } },
      { value: '2015', label: { gu: 'સંવિધાન દિવસ ઉજવણી શરૂ', en: 'Constitution Day Notified' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'સંવિધાન દિવસ vs ગણતંત્ર દિવસ', en: 'Adoption vs Enforcement' },
        body: {
          gu: '26 નવેમ્બર 1949ના રોજ બંધારણ સભાએ સ્વીકાર્યું; 26 જાન્યુઆરી 1950થી સંપૂર્ણ અમલ થયો.',
          en: 'Adopted on 26 Nov 1949 by the Constituent Assembly; enforced nationwide on 26 Jan 1950.',
        },
      },
      {
        heading: { gu: 'મૂળભૂત ફરજો અને 42મો સુધારો', en: 'Fundamental Duties (Art. 51A)' },
        body: {
          gu: 'સ્વર્ણ સિંહ સમિતિની ભલામણથી 42મા સુધારા (1976) દ્વારા 10 મૂળભૂત ફરજો ઉમેરાઈ; 86મા સુધારા (2002)થી 11મી ફરજ જોડાઈ.',
          en: '10 duties added via 42nd Amendment (1976) on Swaran Singh Committee recommendation; 11th added by 86th Amendment (2002).',
        },
      },
      {
        heading: { gu: 'પ્રારૂપ સમિતિ (Drafting Committee)', en: 'Drafting Committee' },
        body: {
          gu: 'અધ્યક્ષ ડૉ. બી.આર. આંબેડકર; 29 ઓગસ્ટ 1947ના રોજ કુલ 7 સભ્યોની બનેલી પ્રારૂપ સમિતિ.',
          en: 'Chaired by Dr. B.R. Ambedkar with 7 members, constituted on 29 August 1947.',
        },
      },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: “26 નવેમ્બર” એ નેશનલ મિલ્ક ડે (ડૉ. વર્ગીસ કુરિયન — આણંદ, ગુજરાત) તરીકે પણ ઉજવાય છે!',
      en: 'Exam Trap: 26 November is ALSO National Milk Day honouring Dr. Verghese Kurien (Anand, Gujarat).',
    },
    examTags: ['UPSC CSE', 'GPSC 1 & 2', 'PSI / Constable', 'SSC CGL'],
  },
  {
    id: 'vn-economy-2026',
    topicId: 'economy',
    imageSrc: imgEconomy,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'both',
    title: {
      gu: 'અર્થતંત્ર, RBI નાણાકીય નીતિ & ડિજિટલ ફાઇનાન્સ 2026',
      en: 'Economy, RBI Monetary Policy & Digital Finance 2026',
    },
    subtitle: {
      gu: 'બેંકિંગ, SSC, GPSC અને UPSC માટે રેપો રેટ, e-₹ (CBDC), UPI આંતરરાષ્ટ્રીય વિસ્તરણ અને નાણાકીય સૂચકાંકો.',
      en: 'Visual recap of RBI tools, Repo vs Reverse Repo, e-Rupee CBDC pilots, UPI global corridors, and key indices.',
    },
    keyStats: [
      { value: '6 Members', label: { gu: 'MPC સમિતિ (3 RBI + 3 સરકાર)', en: 'MPC (3 RBI + 3 Govt)' } },
      { value: 'e-₹', label: { gu: 'RBI સેન્ટ્રલ બેંક ડિજિટલ કરન્સી', en: 'CBDC Digital Rupee' } },
      { value: '1935', label: { gu: 'RBI સ્થાપના (1934 એક્ટ)', en: 'RBI Est. (Act 1934)' } },
      { value: '4% ±2%', label: { gu: 'ફુગાવા લક્ષ્યાંક બેન્ડ (CPI)', en: 'Inflation Target Band' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'MPC & રેપો રેટ મિકેનિઝમ', en: 'MPC & Repo Rate' },
        body: {
          gu: 'રેપો રેટ એટલે જે દરે બેંકો ટૂંકા ગાળા માટે RBI પાસેથી લોન લે છે. MPC ની અધ્યક્ષતા RBI ગવર્નર કરે છે.',
          en: 'Repo rate is the short-term lending rate from RBI to banks. Chaired by the RBI Governor with a casting vote.',
        },
      },
      {
        heading: { gu: 'UPI & ડિજિટલ રૂપી (CBDC)', en: 'UPI & Digital Rupee' },
        body: {
          gu: 'NPCI દ્વારા સંચાલિત UPI એ રિયલ-ટાઇમ પેમેન્ટ સિસ્ટમ છે, જ્યારે e-₹ એ RBI ની સત્તાવાર ડિજિટલ કાનૂની ચલણ (Legal Tender) છે.',
          en: 'UPI is operated by NPCI; e-Rupee (CBDC) is sovereign digital legal tender issued directly by the RBI.',
        },
      },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: UPI (NPCI) અને CBDC e-₹ (RBI) અલગ છે! e-₹ ના વ્યવહાર માટે બેંક ખાતું હોવું ફરજિયાત નથી.',
      en: 'Exam Trap: UPI is a payment rail (NPCI), while e-₹ is actual digital cash liability of RBI.',
    },
    examTags: ['UPSC CSE', 'GPSC STI', 'Banking / IBPS', 'SSC CHSL'],
  },
  {
    id: 'vn-science-2026',
    topicId: 'science',
    imageSrc: imgScience,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'both',
    title: {
      gu: 'વિજ્ઞાન, ISRO સ્પેસ મિશન & AI ટેકનોલોજી 2026',
      en: 'Science, ISRO Space Missions & AI Tech 2026',
    },
    subtitle: {
      gu: 'SPADEX ડૉકિંગ મિશન, CeNS સ્માર્ટ ગ્લાસ, ગગનયાન અને સંરક્ષણ ક્ષેત્રની 2026ની અગ્રણી સિદ્ધિઓ.',
      en: 'High-yield visual sheet covering SPADEX orbital docking, nano smart glass, AI chips, and defence tech.',
    },
    keyStats: [
      { value: 'SPADEX', label: { gu: 'ભારતનું સ્પેસ ડૉકિંગ મિશન', en: 'India Space Docking' } },
      { value: '96.2% UV', label: { gu: 'CeNS-IIT સ્માર્ટ ગ્લાસ બ્લોક', en: 'Smart Glass UV Block' } },
      { value: '4th Nation', label: { gu: 'ડૉકિંગ સિદ્ધિ મેળવનાર દેશ', en: 'Orbital Docking Club' } },
      { value: '1969', label: { gu: 'ISRO સ્થાપના (બેંગલુરુ)', en: 'ISRO Est. (Bengaluru)' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'SPADEX મિશનનું મહત્વ', en: 'Why SPADEX Matters' },
        body: {
          gu: 'USA, રશિયા અને ચીન પછી ભારત અવકાશમાં બે ઉપગ્રહોનું ઓર્બિટલ ડૉકિંગ કરનાર વિશ્વનો ચોથો દેશ બનવાની દિશામાં મહત્વપૂર્ણ પ્રયોગ.',
          en: 'Puts India alongside US, Russia, and China in autonomous orbital docking — critical for Chandrayaan-4 & Bharatiya Antariksha Station.',
        },
      },
      {
        heading: { gu: 'CeNS & IIT ગુવાહાટી સ્માર્ટ ગ્લાસ', en: 'All-Dielectric Smart Glass' },
        body: {
          gu: 'TiO₂ અને SiO₂ ના 15 નેનોસ્કેલ સ્તરોથી બનેલો સ્વ-સફાઈ ગ્લાસ જે 96.2% UV અને 76.3% IR કિરણો અટકાવે છે.',
          en: '15 nanoscale TiO₂/SiO₂ layers blocking 96.2% UV and 76.3% IR radiation with self-cleaning capability.',
        },
      },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: CeNS (સેન્ટર ફોર નેનો એન્ડ સોફ્ટ મેટર સાયન્સિસ) નું મુખ્ય મથક “બેંગલુરુ” માં છે, દિલ્હી કે મુંબઈમાં નહીં!',
      en: 'Exam Trap: CeNS is headquartered in Bengaluru under DST (Dept. of Science & Technology).',
    },
    examTags: ['UPSC Prelims', 'GPSC 1 & 2', 'RRB NTPC', 'SSC CGL'],
  },
  {
    id: 'vn-environment-2026',
    topicId: 'environment',
    imageSrc: imgEnvironment,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'both',
    title: {
      gu: 'પર્યાવરણ, વન્યજીવન & ગ્રીન ફ્યુઅલ (SAF) 2026',
      en: 'Environment, Asiatic Lions & Green Aviation Fuel 2026',
    },
    subtitle: {
      gu: 'Forest Guard, RFO, UPSC અને GPSC માટે એર ઇન્ડિયા SAF ફ્લાઇટ, ગીર સંરક્ષિત વિસ્તાર સમિતિ અને જળવાયુ લક્ષ્યો.',
      en: 'Visual notes on India’s first indigenous SAF flight, Protected Areas committee in Gujarat, and Net-Zero 2070.',
    },
    keyStats: [
      { value: 'AI2015', label: { gu: 'પ્રથમ સ્વદેશી SAF ફ્લાઇટ', en: '1st Indigenous SAF Flight' } },
      { value: '1% UCO', label: { gu: 'વપરાયેલ રસોઈ તેલ મિશ્રણ', en: 'Used Cooking Oil Blend' } },
      { value: '11 Members', label: { gu: 'ગુજરાત PA સમીક્ષા સમિતિ', en: 'Gujarat PA Review Panel' } },
      { value: '2070', label: { gu: 'ભારત નેટ-ઝીરો લક્ષ્ય', en: 'India Net-Zero Target' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'સ્વદેશી ટકાઉ ઉડ્ડયન ઇંધણ (SAF)', en: 'CORSIA-Certified SAF' },
        body: {
          gu: 'IOCL પાણીપત રિફાઇનરી (હરિયાણા) ખાતે 1% UCO થી કો-પ્રોસેસિંગ દ્વારા તૈયાર; નવી દિલ્હીથી લંડન ફ્લાઇટ AI2015 માં વપરાયું.',
          en: 'Produced at IOCL Panipat (Haryana) via co-processing 1% Used Cooking Oil; powered Air India AI2015 Delhi–London.',
        },
      },
      {
        heading: { gu: 'ગુજરાત સંરક્ષિત વિસ્તાર સમીક્ષા સમિતિ', en: 'Gujarat Protected Areas Panel' },
        body: {
          gu: 'દર 3 મહિને સમીક્ષા કરવા 11 સભ્યોની રાજ્યસ્તરીય સમિતિ. ગુજરાતમાં 4 રાષ્ટ્રીય ઉદ્યાનો (ગીર, વેળાવદર, વાંસદા, દરિયાઈ) આવેલા છે.',
          en: '11-member quarterly review panel. Gujarat hosts 4 National Parks: Gir, Velavadar, Vansda, and Marine (Jamnagar).',
        },
      },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: SAF નું ઉત્પાદન IOCL ના “પાણીપત” (હરિયાણા) એકમમાં થયું છે — જામનગર કે વડોદરામાં નહીં!',
      en: 'Exam Trap: India’s CORSIA SAF was produced at IOCL Panipat (Haryana), not Gujarat.',
    },
    examTags: ['GPSC RFO / ACF', 'Forest Guard', 'UPSC CSE', 'GPSC 1 & 2'],
  },
  {
    id: 'vn-awards-sports-2026',
    topicId: 'awards',
    imageSrc: imgAwardsSports,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'both',
    title: {
      gu: 'પુરસ્કાર, રમતગમત & કલા-સંસ્કૃતિ 2026 ઝડપી રીકેપ',
      en: 'Awards, Sports & Cultural Heritage 2026 Quick Sheet',
    },
    subtitle: {
      gu: 'SSC, Railway, Police અને GPSC Class 3 માં વારંવાર પૂછાતા એવોર્ડ્સ, ખેલ રત્ન, વારસા સ્થળો અને આંતરરાષ્ટ્રીય સમિટ્સ.',
      en: 'Visual recap of major Indian honours, sports championships, UNESCO heritage landmarks, and global summits.',
    },
    keyStats: [
      { value: '4 Sites', label: { gu: 'ગુજરાતના UNESCO વારસા સ્થળ', en: 'Gujarat UNESCO Sites' } },
      { value: '29 Aug', label: { gu: 'રાષ્ટ્રીય ખેલ દિવસ', en: 'National Sports Day' } },
      { value: '43 Sites', label: { gu: 'ભારતના UNESCO સ્થળો', en: 'India UNESCO Landmarks' } },
      { value: '1954', label: { gu: 'ભારત રત્ન & પદ્મ પુરસ્કાર શરૂ', en: 'Bharat Ratna Instituted' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'ગુજરાતના 4 UNESCO વિશ્વ વારસા સ્થળો', en: 'Gujarat’s 4 UNESCO Sites' },
        body: {
          gu: '1. ચાંપાનેર-પાવાગઢ (2004) · 2. રાણી કી વાવ, પાટણ (2014) · 3. અમદાવાદ હેરિટેજ સિટી (2017) · 4. ધોળાવીરા, કચ્છ (2021).',
          en: '1. Champaner-Pavagadh (2004) · 2. Rani ki Vav (2014) · 3. Historic City of Ahmedabad (2017) · 4. Dholavira (2021).',
        },
      },
      {
        heading: { gu: 'પદ્મ પુરસ્કારોનો ક્રમ', en: 'Padma Awards Hierarchy' },
        body: {
          gu: 'સર્વોચ્ચ નાગરિક સન્માન: ભારત રત્ન → પદ્મ વિભૂષણ → પદ્મ ભૂષણ → પદ્મ શ્રી (દર વર્ષે પ્રજાસત્તાક દિવસે જાહેરાત).',
          en: 'Order: Bharat Ratna > Padma Vibhushan > Padma Bhushan > Padma Shri (announced on Republic Day).',
        },
      },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: અમદાવાદ ભારતનું “પ્રથમ” UNESCO વર્લ્ડ હેરિટેજ સિટી (2017) હતું; ત્યારબાદ 2019માં જયપુર બન્યું.',
      en: 'Exam Trap: Ahmedabad (2017) was India’s FIRST UNESCO World Heritage City, ahead of Jaipur (2019).',
    },
    examTags: ['SSC CHSL / CGL', 'RRB NTPC', 'GSSSB CCE', 'Talati'],
  },
  {
    id: 'vn-schemes-2026',
    topicId: 'schemes',
    imageSrc: imgGujarat,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'both',
    title: {
      gu: 'ફ્લેગશિપ સરકારી યોજનાઓ 2026 (Central & Gujarat)',
      en: 'Flagship Govt Schemes 2026 (Central & Gujarat)',
    },
    subtitle: {
      gu: 'GPSC, CCE, Talati અને SSC માટે PM-SETU, PM-KISAN, આયુષ્માન ભારત અને ગુજરાતની કલ્યાણકારી યોજનાઓની સરખામણી.',
      en: 'One-glance comparison of PM-SETU, PM-KISAN, Ayushman Bharat, Ujjwala, and key Gujarat schemes.',
    },
    keyStats: [
      { value: '₹200 Cr', label: { gu: 'PM-SETU ભરૂચ-અંકલેશ્વર ITI', en: 'PM-SETU Bharuch Cluster' } },
      { value: '₹5 Lakh', label: { gu: 'આયુષ્માન ભારત આરોગ્ય કવચ', en: 'Ayushman Health Cover' } },
      { value: '₹6,000/yr', label: { gu: 'PM-KISAN 3 હપ્તામાં સહાય', en: 'PM-KISAN Annual Aid' } },
      { value: '75% Aid', label: { gu: 'GCC 2.0 કૌશલ્ય તાલીમ સહાય', en: 'GCC 2.0 Skilling Aid' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'કૌશલ્ય & રોજગાર યોજનાઓ', en: 'Skill & Employment Schemes' },
        body: {
          gu: 'PM-SETU હેઠળ સરકારી ITI અંકલેશ્વર હબ સંસ્થા છે; GCC પોલિસી 2.0 માં 50,000+ રોજગારી અને અપસ્કિલિંગનું લક્ષ્ય છે.',
          en: 'PM-SETU upgrades Govt ITI Ankleshwar as Hub; GCC 2.0 targets 50,000+ skilled jobs.',
        },
      },
      {
        heading: { gu: 'સામાજિક સુરક્ષા & DBT', en: 'Social Security & DBT' },
        body: {
          gu: 'JAM ત્રિપુટી (જન ધન + આધાર + મોબાઇલ) થી સબસિડી સીધી લાભાર્થીના બેંક ખાતામાં પહોંચે છે.',
          en: 'JAM Trinity powers direct benefit transfers eliminating middlemen.',
        },
      },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: PM-KISAN વર્ષે ₹6,000 ત્રણ સરખા હપ્તામાં (₹2,000 × 3) સીધા ખાતામાં જમા થાય છે.',
      en: 'Exam Trap: PM-KISAN pays ₹6,000 annually in three equal ₹2,000 instalments.',
    },
    examTags: ['GPSC 1 & 2', 'GSSSB CCE', 'Talati', 'SSC CHSL'],
  },
  {
    id: 'vn-defence-2026',
    topicId: 'defence',
    imageSrc: imgScience,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'central',
    title: {
      gu: 'સંરક્ષણ, મિસાઇલ & લશ્કરી કવાયતો 2026 રીકેપ',
      en: 'Defence, Missiles & Military Exercises 2026',
    },
    subtitle: {
      gu: 'UPSC CDS, Police PSI, SSC અને RRB માટે સ્વદેશી મિસાઇલો, INS વિક્રાંત અને દ્વિપક્ષીય કવાયતોની વિઝ્યુઅલ નોટ્સ.',
      en: 'Visual revision covering IGMDP missiles, INS Vikrant, Tejas, BrahMos, and bilateral exercises.',
    },
    keyStats: [
      { value: 'PATNA', label: { gu: 'IGMDP 5 મિસાઇલ શોર્ટકટ', en: 'IGMDP 5-Missile Code' } },
      { value: 'INS Vikrant', label: { gu: 'પ્રથમ સ્વદેશી એરક્રાફ્ટ કેરિયર', en: '1st Indigenous Carrier' } },
      { value: 'HAL Tejas', label: { gu: 'સ્વદેશી લાઇટ કોમ્બેટ જેટ', en: 'Indigenous LCA Jet' } },
      { value: 'BrahMos', label: { gu: 'ભારત-રશિયા સુપરસોનિક ક્રૂઝ', en: 'India–Russia Supersonic' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'મહત્વની દ્વિપક્ષીય કવાયતો', en: 'Key Bilateral Exercises' },
        body: {
          gu: 'યુદ્ધ અભ્યાસ (USA) · ધર્મ ગાર્ડિયન (જાપાન) · શક્તિ (ફ્રાન્સ) · અજય વોરિયર (UK) · માલાબાર (QUAD: ભારત-USA-જાપાન-ઓસ્ટ્રેલિયા).',
          en: 'Yudh Abhyas (USA), Dharma Guardian (Japan), Shakti (France), Ajeya Warrior (UK), Malabar (QUAD).',
        },
      },
      {
        heading: { gu: 'IGMDP (ડૉ. કલામ)', en: 'IGMDP (Dr. APJ Abdul Kalam)' },
        body: {
          gu: 'Prithvi (સપાટીથી સપાટી), Agni (બેલિસ્ટિક), Trishul (ટૂંકા અંતર), Nag (એન્ટી-ટેંક), Akash (સપાટીથી હવા).',
          en: 'Prithvi, Agni, Trishul, Nag (anti-tank), and Akash (surface-to-air).',
        },
      },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: INS વિક્રાંત કોચીન શિપયાર્ડમાં “સ્વદેશી” રીતે બનેલું છે, વિદેશથી આયાત કરેલું નથી!',
      en: 'Exam Trap: INS Vikrant was indigenously constructed at Cochin Shipyard, not imported.',
    },
    examTags: ['UPSC CDS / CSE', 'Police PSI', 'SSC CGL', 'RRB NTPC'],
  },
  {
    id: 'vn-indices-2026',
    topicId: 'indices',
    imageSrc: imgEconomy,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'central',
    title: {
      gu: 'વૈશ્વિક સૂચકાંકો & પ્રકાશક સંસ્થાઓ 2026 ચાર્ટ',
      en: 'Global Indices & Publishing Bodies 2026 Sheet',
    },
    subtitle: {
      gu: 'UPSC અને GPSC માં પૂછાતા HDI, WEO, Gender Gap અને વિશ્વ બેંકના અહેવાલો માટે એક-નજર ગાઇડ.',
      en: 'Instant match chart linking major global rankings to UNDP, IMF, WEF, and World Bank.',
    },
    keyStats: [
      { value: 'UNDP', label: { gu: 'Human Development Index (HDI)', en: 'Publishes HDI' } },
      { value: 'IMF', label: { gu: 'World Economic Outlook', en: 'Publishes WEO' } },
      { value: 'WEF', label: { gu: 'Global Gender Gap Report', en: 'Publishes Gender Gap' } },
      { value: 'World Bank', label: { gu: 'B-READY / WDR અહેવાલ', en: 'Publishes B-READY' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'HDI ના 3 મુખ્ય પરિમાણો', en: '3 Pillars of HDI' },
        body: {
          gu: '1. આરોગ્ય (જન્મ સમયે અપેક્ષિત આયુષ્ય) · 2. શિક્ષણ (શાળાકીય વર્ષો) · 3. જીવનધોરણ (માથાદીઠ GNI).',
          en: '1. Health (Life Expectancy) · 2. Education (Mean/Expected Schooling) · 3. Standard of Living (GNI per capita).',
        },
      },
      {
        heading: { gu: 'ભારતીય આર્થિક સંસ્થાઓ', en: 'Key Indian Institutions' },
        body: {
          gu: 'RBI (મુંબઈ) · SEBI (મુંબઈ) · SIDBI (લખનઉ) · NITI આયોગ (નવી દિલ્હી) · IFSCA (GIFT સિટી, ગાંધીનગર).',
          en: 'RBI & SEBI (Mumbai), SIDBI (Lucknow), NITI Aayog (New Delhi), IFSCA (Gandhinagar).',
        },
      },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: “World Economic Outlook” એ IMF દ્વારા જારી થાય છે, જ્યારે “Global Economic Prospects” એ World Bank દ્વારા!',
      en: 'Exam Trap: World Economic Outlook = IMF; Global Economic Prospects = World Bank.',
    },
    examTags: ['UPSC CSE', 'GPSC 1 & 2', 'SSC CGL', 'Banking'],
  },
  {
    id: 'vn-days-2026',
    topicId: 'days',
    imageSrc: imgEnvironment,
    monthSpan: 'Jan – Dec 2026',
    examScope: 'both',
    title: {
      gu: 'મહત્વના રાષ્ટ્રીય & આંતરરાષ્ટ્રીય દિવસો 2026 કેલેન્ડર',
      en: 'Important National & World Days 2026 Calendar',
    },
    subtitle: {
      gu: 'તલાટી, કોન્સ્ટેબલ, CCE, SSC અને Railway માટે જાન્યુઆરીથી ડિસેમ્બરના અતિ-IMP દિવસો એક જ વિઝ્યુઅલ શીટમાં.',
      en: 'Year-round quick calendar of high-frequency exam dates from January to December.',
    },
    keyStats: [
      { value: '25 Jan', label: { gu: 'રાષ્ટ્રીય મતદાતા દિવસ', en: 'National Voters’ Day' } },
      { value: '28 Feb', label: { gu: 'રાષ્ટ્રીય વિજ્ઞાન દિવસ', en: 'National Science Day' } },
      { value: '1 May', label: { gu: 'ગુજરાત સ્થાપના દિવસ', en: 'Gujarat Foundation Day' } },
      { value: '26 Nov', label: { gu: 'રાષ્ટ્રીય સંવિધાન દિવસ', en: 'Constitution Day' } },
    ],
    factBlocks: [
      {
        heading: { gu: 'જાન્યુઆરી – જૂન IMP દિવસો', en: 'Jan – Jun Highlights' },
        body: {
          gu: '12 જાન્યુ. (યુવા દિવસ) · 25 જાન્યુ. (મતદાતા દિવસ) · 28 ફેબ્રુ. (વિજ્ઞાન) · 22 માર્ચ (જળ) · 22 એપ્રિલ (પૃથ્વી) · 1 મે (ગુજરાત) · 5 જૂન (પર્યાવરણ) · 21 જૂન (યોગ).',
          en: '12 Jan Youth · 25 Jan Voters · 28 Feb Science · 22 Mar Water · 22 Apr Earth · 1 May Gujarat · 5 Jun Env · 21 Jun Yoga.',
        },
      },
      {
        heading: { gu: 'જુલાઈ – ડિસેમ્બર IMP દિવસો', en: 'Jul – Dec Highlights' },
        body: {
          gu: '11 જુલાઈ (વસ્તી) · 29 ઓગસ્ટ (ખેલ) · 16 સપ્ટે. (ઓઝોન) · 31 ઓક્ટો. (રાષ્ટ્રીય એકતા — સરદાર પટેલ) · 26 નવે. (સંવિધાન).',
          en: '11 Jul Population · 29 Aug Sports · 16 Sep Ozone · 31 Oct Unity Day · 26 Nov Constitution Day.',
        },
      },
    ],
    examTrap: {
      gu: 'ટ્રેપ ચેતવણી: “વિશ્વ જળ દિવસ” 22 માર્ચ, “પૃથ્વી દિવસ” 22 એપ્રિલ અને “જૈવવિવિધતા દિવસ” 22 મે — ત્રણેય 22 તારીખે આવે છે!',
      en: 'Exam Trap: 22 Mar (Water), 22 Apr (Earth), and 22 May (Biodiversity) — remember the 22nd triad!',
    },
    examTags: ['Talati', 'Police Constable', 'GSSSB CCE', 'RRB NTPC'],
  },
];

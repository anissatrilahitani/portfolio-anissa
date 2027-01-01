export interface ProjectGalleryImage {
  src: string
  alt?: string
  caption?: string
}

export type ProjectCategory = 'ml' | 'data' | 'web'

export const projectCategories: { id: ProjectCategory; label: string }[] = [
  { id: 'ml', label: 'Machine learning' },
  { id: 'data', label: 'Data analysis' },
  { id: 'web', label: 'Web development' },
]

export const selectedProjectIds = [
  'retail-customer-retention',
  'card-fraud-risk',
  'ireland-exchequer-tax',
] as const

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  technologies: string[]
  achievements: string[]
  image: string
  gallery?: ProjectGalleryImage[]
  github?: string
  liveUrl?: string
  extraUrl?: string
  extraLabel?: string
  featured: boolean
  period: string
  kind: string
  categories: ProjectCategory[]
}

export const projects: Project[] = [
  {
    id: 'retail-customer-retention',
    title: 'Retail Customer Retention Review',
    description:
      'Customer retention review. Customers quiet for 91 to 180 days bought again at 45.5%, and 40 high-value customers who did not return held £173,489 of trailing revenue.',
    longDescription:
      'Customer analytics portfolio project on real online retail transactions. I cleaned the UCI Online Retail II invoices in SQL, defined a quiet-customer rule, and tested it on a holdout from 9 September 2011 to 8 December 2011. Active customers bought again at 69.0%. At-risk customers bought again at 45.5%. A missing later order is not a closed account, and the file has no campaign, so the figures show past revenue at risk rather than revenue a retention offer would save.',
    technologies: ['Python', 'SQL', 'DuckDB', 'Power BI'],
    achievements: [
      'Scored 5,253 customers on 9 September 2011 and checked who bought again in the next 90 days.',
      'Found return rates of 69.0% for active customers, 45.5% for at-risk customers, and 23.0% for lapsed customers.',
      'Showed that the top value quintile held 77.8% of trailing revenue, with a cutoff of £1,547.',
      'Listed 40 high-value at-risk customers who did not return, with £173,489 of trailing revenue.',
      'Published a five-page Power BI report and a briefing PDF covering return rates, customer value, the watchlist, and the limits of the holdout.',
    ],
    image: '/images/projects/retention.jpg',
    gallery: [
      {
        src: '/images/projects/retention.jpg',
        alt: 'Power BI overview of customer return rates after 9 September 2011',
        caption: 'Retention overview',
      },
      {
        src: '/images/projects/retention-returned.jpg',
        alt: 'Power BI page of return rates by status and order history',
        caption: 'Who returned',
      },
      {
        src: '/images/projects/retention-value.jpg',
        alt: 'Power BI page of return rates by value quintile and merchandise value by country',
        caption: 'Customer value',
      },
      {
        src: '/images/projects/retention-watchlist.jpg',
        alt: 'Power BI page of high-value customers who had gone quiet',
        caption: 'Watchlist',
      },
      {
        src: '/images/projects/retention-methods.jpg',
        alt: 'Power BI methods page for the customer retention holdout',
        caption: 'Methods',
      },
    ],
    github: 'https://github.com/anissatrilahitani/retail-customer-retention',
    extraUrl:
      'https://github.com/anissatrilahitani/retail-customer-retention/blob/main/memo/retail-customer-retention-briefing.pdf',
    extraLabel: 'Briefing PDF',
    featured: true,
    period: 'Jan 2027',
    kind: 'Data analyst project',
    categories: ['data'],
  },
  {
    id: 'ireland-exchequer-tax',
    title: 'Ireland Exchequer and Corporation Tax Monitor',
    description:
      'Exchequer tax monitor. To end-November 2026, tax receipts were €106.4bn, 7.8% ahead of 2025, and corporation tax was €34.7bn.',
    longDescription:
      'Data analyst portfolio project on Ireland Exchequer tax receipts. I cleaned the Department of Finance monthly tax file in SQL, corrected the November 2026 customs figure to the Fiscal Monitor, and checked the end-November headlines against the 3 December 2026 statement. I then built a seven-page Power BI report. Tax receipts were €106.4 billion, up 7.8%. Corporation tax was €34.7 billion. These are Exchequer cash receipts, not CSO general government accrual statistics.',
    technologies: ['Python', 'SQL', 'DuckDB', 'Power BI'],
    achievements: [
      'Matched the November 2026 Fiscal Monitor headlines: tax €106,418 million, up 7.8%, income tax €36,328 million, VAT €24,652 million, and corporation tax €34,669 million.',
      'Separated the 2025 corporation tax comparison: the Exchequer figure includes CJEU receipts, while the underlying 2025 figure is €29.4 billion.',
      'Showed that end-Q3 receipts were €78.9 billion, against a cumulative profile of €73.2 billion, with corporation tax driving most of the Q3 gap.',
      'Used Revenue 2025 figures, excluding CJEU: the top 10 companies paid 56% of net corporation tax, and foreign-owned multinationals paid 87%.',
      'Published a seven-page Power BI report and a briefing PDF covering tax heads, monthly receipts, the 2026 profile, corporation tax concentration, voted spending, and the limits of the cash figures.',
    ],
    image: '/images/projects/exchequer.jpg',
    gallery: [
      {
        src: '/images/projects/exchequer.jpg',
        alt: 'Power BI overview of Ireland Exchequer tax receipts to end-November 2026',
        caption: 'Tax overview',
      },
      {
        src: '/images/projects/exchequer-heads.jpg',
        alt: 'Power BI page comparing 2026 tax heads with the same months of 2025',
        caption: 'Tax heads',
      },
      {
        src: '/images/projects/exchequer-monthly.jpg',
        alt: 'Power BI page of monthly corporation tax, income tax and VAT receipts',
        caption: 'Monthly receipts',
      },
      {
        src: '/images/projects/exchequer-profile.jpg',
        alt: 'Power BI page comparing completed 2026 quarters with the tax profile',
        caption: '2026 profile',
      },
      {
        src: '/images/projects/exchequer-corporation.jpg',
        alt: 'Power BI page of 2025 corporation tax ownership, sector and concentration',
        caption: 'Corporation tax',
      },
      {
        src: '/images/projects/exchequer-spending.jpg',
        alt: 'Power BI page of gross voted spending against the November profile',
        caption: 'Spending',
      },
    ],
    github: 'https://github.com/anissatrilahitani/ireland-exchequer-tax',
    extraUrl:
      'https://github.com/anissatrilahitani/ireland-exchequer-tax/blob/main/memo/ireland-exchequer-tax-briefing.pdf',
    extraLabel: 'Briefing PDF',
    featured: true,
    period: 'Jan 2027',
    kind: 'Data analyst project',
    categories: ['data'],
  },
  {
    id: 'ireland-data-centre-electricity',
    title: 'Ireland Data Centre Electricity Monitor',
    description:
      'CSO meter monitor. In 2025 data centres used 7,663 GWh, 23.2% of Ireland\'s 32,986 GWh metered electricity.',
    longDescription:
      'Data analyst portfolio project on Ireland metered electricity. I cleaned the CSO meter tables and the SEAI generation file in SQL, checked the 2025 headlines against the 7 July 2026 releases, and built a seven-page Power BI report. Data centres used 7,663 GWh, close to the 9,075 GWh residential total. County tables do not isolate data centres, and the hourly page covers only DG10 and TCON. These figures are metered consumption, not system demand.',
    technologies: ['Python', 'SQL', 'DuckDB', 'Power BI'],
    achievements: [
      'Matched the 2025 CSO headlines: data centres 7,663 GWh, share 23.2%, rise 9.9%, and a metered total of 32,986 GWh.',
      'Compared data centres with households at 9,075 GWh and large energy users at 10,812 GWh.',
      'Showed the quarterly path from 291 GWh in Q1 2015 to 1,991 GWh in Q4 2025.',
      'Kept county tables honest: Dublin non-residential use was 4,235 GWh, and not coded non-residential use was 9,966 GWh.',
      'Published a seven-page Power BI report and a briefing PDF covering customers, counties, the hourly DG10 and TCON profile, and the limits of the meter tables.',
    ],
    image: '/images/projects/data-centre.jpg',
    gallery: [
      {
        src: '/images/projects/data-centre.jpg',
        alt: 'Power BI overview of Ireland data centre electricity in 2025',
        caption: 'Electricity overview',
      },
      {
        src: '/images/projects/data-centre-pages.jpg',
        alt: 'Power BI page comparing data centres with other metered customers',
        caption: 'Data centres',
      },
      {
        src: '/images/projects/data-centre-customers.jpg',
        alt: 'Power BI page of tariff groups, residential meters and EV charge points',
        caption: 'Customers',
      },
      {
        src: '/images/projects/data-centre-counties.jpg',
        alt: 'Power BI page of county and Dublin district metered consumption',
        caption: 'Counties',
      },
      {
        src: '/images/projects/data-centre-hours.jpg',
        alt: 'Power BI page of the hourly profile of DG10 and TCON users',
        caption: 'Large users',
      },
      {
        src: '/images/projects/data-centre-supply.jpg',
        alt: 'Power BI page of SEAI generation mix and the 2026 to 2030 illustration',
        caption: 'Supply',
      },
    ],
    github: 'https://github.com/anissatrilahitani/ireland-data-centre-electricity',
    extraUrl:
      'https://github.com/anissatrilahitani/ireland-data-centre-electricity/blob/main/memo/ireland-data-centre-electricity-briefing.pdf',
    extraLabel: 'Briefing PDF',
    featured: false,
    period: 'Jan 2027',
    kind: 'Data analyst project',
    categories: ['data'],
  },
  {
    id: 'ireland-goods-trade',
    title: 'Ireland Goods Trade and Pharma Export Monitor',
    description:
      'CSO goods-trade monitor. October 2026 exports were €18.84bn, while January to October exports were 22.7% lower than in 2025.',
    longDescription:
      'Data analyst portfolio project on Ireland merchandise trade. I cleaned CSO tables TSM09, TSM10 and TSM13 in SQL, checked the October 2026 headlines against the published release, and built a Power BI report. October exports rose 16.2% on the year, but January to October exports fell 22.7%, mainly because pharmaceutical exports and exports to the United States fell. These are customs values for goods, not services or royalties.',
    technologies: ['Python', 'SQL', 'DuckDB', 'Power BI'],
    achievements: [
      'Matched the October 2026 CSO headlines: exports €18.84bn, imports €16.33bn, and a trade balance of €2.51bn.',
      'Showed that pharmaceutical exports were €6.99bn in October, 37.1% of world goods exports.',
      'Compared January to October 2026 with 2025: exports €174.18bn, down 22.7%; pharma down 48.5%; United States exports down 56.7%.',
      'Ranked October destinations, led by the United States at €4.73bn, then the Netherlands and Great Britain.',
      'Published a four-page Power BI report and a briefing PDF covering overview, products, destinations, and the limits of the customs figures.',
    ],
    image: '/images/projects/goods-trade.jpg',
    gallery: [
      {
        src: '/images/projects/goods-trade.jpg',
        alt: 'Power BI overview of Ireland goods trade in October 2026',
        caption: 'Goods trade overview',
      },
      {
        src: '/images/projects/goods-trade-products.jpg',
        alt: 'Power BI page of the largest Irish export products',
        caption: 'Export products',
      },
      {
        src: '/images/projects/goods-trade-destinations.jpg',
        alt: 'Power BI page of Ireland export destinations and pharmaceutical partners',
        caption: 'Export destinations',
      },
    ],
    github: 'https://github.com/anissatrilahitani/ireland-goods-trade',
    extraUrl:
      'https://github.com/anissatrilahitani/ireland-goods-trade/blob/main/memo/ireland-goods-trade-briefing.pdf',
    extraLabel: 'Briefing PDF',
    featured: false,
    period: 'Dec 2026',
    kind: 'Data analyst project',
    categories: ['data'],
  },
  {
    id: 'ireland-rent-affordability',
    title: 'Ireland Rent and Affordability Monitor',
    description:
      'RTB and CSO monitor of new and existing tenancy rents. In 2026 Q2 a new national rent was €1,953, and it took 43.2% of average monthly earnings.',
    longDescription:
      'Data analyst portfolio project on Irish rents and affordability. I read the RTB/ESRI Rent Index for new and existing tenancies, cleaned the tables in SQL, and matched each quarter to CSO average weekly earnings. The standardised new-tenancy rent is not the rent on one listing, and the pay comparison uses a national average rather than a household budget. Completions are shown one quarter later, because the rent index currently ends in 2026 Q2 and dwelling completions run to 2026 Q3.',
    technologies: ['Python', 'SQL', 'DuckDB', 'Tableau', 'JavaScript'],
    achievements: [
      'Checked the 2026 Q2 RTB figures: national new-tenancy rent €1,953, up 12.8%, and existing-tenancy rent €1,548, up 4.3%.',
      'Showed that Dublin new-tenancy rent was €2,449, while new rents outside the Greater Dublin Area rose 17.9%.',
      'Compared rent with national average monthly earnings: 43.2% for a new national rent and 54.2% for a new Dublin rent.',
      'Added CSO completions: 10,154 new homes in 2026 Q3, with the four Dublin authorities at 36.6% of the total.',
      'Published an interactive monitor with county rents, regional trends, and the limits of the standardised average.',
    ],
    image: '/images/projects/rent.jpg',
    gallery: [
      {
        src: '/images/projects/rent.jpg',
        alt: 'Ireland Rent and Affordability Monitor headline figures and county rents',
        caption: 'Rent and affordability monitor',
      },
      {
        src: '/images/projects/rent-charts.jpg',
        alt: 'National, regional and Dublin rent charts with new dwelling completions',
        caption: 'Rent trends and new homes completed',
      },
    ],
    github: 'https://github.com/anissatrilahitani/ireland-rent-affordability',
    liveUrl: 'https://ireland-rent-affordability.vercel.app/',
    featured: false,
    period: 'Dec 2026',
    kind: 'Data analyst project',
    categories: ['data'],
  },
  {
    id: 'ireland-public-info-assistant',
    title: 'Ireland Public Information Assistant',
    description:
      'Cited answers on Irish employment leave and pay. The tool quotes saved Citizens Information pages and refuses questions those pages do not support.',
    longDescription:
      'Applied AI portfolio project for roles that need a source, a citation, and a clear refusal. I saved 12 public Citizens Information employment pages, split them into 228 sections, and compared BM25, sentence embeddings, and a hybrid. Validation chose embedding retrieval with a refusal threshold of 0.55. The answer is a quote from one saved page. It is not legal advice, and the small hand-written question sets are not evidence that the tool is ready for live HR use.',
    technologies: ['Python', 'sentence-transformers', 'Streamlit', 'FastAPI'],
    achievements: [
      'Built a retrieval corpus from 12 Citizens Information pages on leave, public holidays, sick pay, and the minimum wage.',
      'Compared BM25, embeddings, and hybrid retrieval, then chose the method and threshold on 11 validation questions.',
      'On 24 held-out test questions, embedding retrieval scored 24/24, with 18/18 citations and 0 false answers.',
      'On a later challenge set of 8 questions, the selected method scored 8/8. Some earlier challenge failures were inspected before the final retrieval rules were fixed.',
      'Published a public Streamlit demo that quotes the saved page or refuses when the pages do not support the question.',
    ],
    image: '/images/projects/assistant.jpg',
    gallery: [
      {
        src: '/images/projects/assistant.jpg',
        alt: 'Ireland Public Information Assistant answering an annual leave question with a citation',
        caption: 'Cited answer on annual leave',
      },
      {
        src: '/images/projects/assistant-public.jpg',
        alt: 'Public Streamlit demo quoting the Citizens Information annual leave page',
        caption: 'Public demo',
      },
    ],
    github: 'https://github.com/anissatrilahitani/ireland-public-info-assistant',
    liveUrl: 'https://ireland-public-info-assistant.streamlit.app',
    featured: false,
    period: 'Dec 2026',
    kind: 'Applied AI project',
    categories: ['ml'],
  },
  {
    id: 'ireland-electricity-demand',
    title: 'Ireland Electricity Demand Forecast',
    description:
      'Day-ahead forecast of hourly electricity demand in Ireland. Gradient boosting cut test error by 23.5% against last week, with a review rule for evening peaks.',
    longDescription:
      'Portfolio project for energy and operations roles. I downloaded EirGrid Republic of Ireland system demand and Dublin Airport weather, cleaned the series in DuckDB, and built a day-ahead feature set that uses only earlier demand and yesterday’s weather. Gradient boosting was chosen on July and August 2026 and tested on September to November 2026. The model is useful against last week, but it sat below actual demand in 64.8% of test hours, so the page treats the forecast as a planning input rather than a capacity ceiling.',
    technologies: ['Python', 'SQL', 'DuckDB', 'scikit-learn', 'FastAPI'],
    achievements: [
      'Built an hourly demand series from 1 December 2023 to 30 November 2026, including UTC timestamps and clock-change days.',
      'Compared same-hour-yesterday, same-hour-last-week, their average, and histogram gradient boosting.',
      'On the later test period, gradient boosting had MAE 106.01 MW and MAPE 2.46%, against 138.63 MW and 3.19% for last week.',
      'Flagged the remaining risk: evening-peak bias of −58.6 MW, and under-forecasts in 71.1% of 17:00–19:00 hours.',
      'Served the evaluation page and forecast outputs from a small FastAPI app.',
      'Published a briefing PDF covering the test result, the evening-peak review rule, and the limits of the forecast.',
    ],
    image: '/images/projects/electricity.jpg',
    gallery: [
      {
        src: '/images/projects/electricity.jpg',
        alt: 'Ireland electricity demand forecast page with test MAE of 106 MW',
        caption: 'Forecast evaluation page',
      },
    ],
    github: 'https://github.com/anissatrilahitani/ireland-electricity-demand',
    extraUrl:
      'https://github.com/anissatrilahitani/ireland-electricity-demand/blob/main/memo/ireland-electricity-demand-briefing.pdf',
    extraLabel: 'Briefing PDF',
    featured: false,
    period: 'Dec 2026',
    kind: 'Data science project',
    categories: ['ml'],
  },
  {
    id: 'card-fraud-risk',
    title: 'Card Transaction Risk Review',
    description:
      'Fraud score and hold threshold for card payments. On the test period the rule caught 51 of 75 frauds and cut expected cost from €7,729 to €3,338.',
    longDescription:
      'Machine learning portfolio project for payments and fraud-risk roles. I trained models on the public ULB credit-card fraud extract, calibrated them on a later validation period, and chose a hold threshold from review cost and missed-fraud loss. The selected model is logistic regression with a threshold of 0.66. A hold means review, not a finding of fraud. The exercise uses a 2013 public extract and is not a production system for an Irish bank.',
    technologies: ['Python', 'scikit-learn', 'FastAPI', 'SHAP'],
    achievements: [
      'Split 284,807 transactions in time order and trained a baseline, logistic regression, and gradient boosting.',
      'Chose the hold threshold on validation by lowest expected cost, using €6 for a held legitimate payment and the transaction amount for a missed fraud.',
      'On 56,962 later test transactions, precision was 89.5% and recall was 68.0%, with 6 legitimate payments held.',
      'Explained the selected model with SHAP and served scores from FastAPI.',
      'Published a briefing PDF covering the hold threshold, test cost, and the limits of the 2013 extract.',
    ],
    image: '/images/projects/fraud.jpg',
    gallery: [
      {
        src: '/images/projects/fraud.jpg',
        alt: 'Card transaction risk page with a hold threshold of 0.66',
        caption: 'Hold threshold review',
      },
    ],
    github: 'https://github.com/anissatrilahitani/card-fraud-risk',
    extraUrl:
      'https://github.com/anissatrilahitani/card-fraud-risk/blob/main/memo/card-fraud-risk-briefing.pdf',
    extraLabel: 'Briefing PDF',
    featured: true,
    period: 'Dec 2026',
    kind: 'Machine learning project',
    categories: ['ml'],
  },
  {
    id: 'ireland-card-payments',
    title: 'Ireland Card Payments and Fraud Monitor',
    description:
      'Central Bank card spending and fraud analysis. October 2026 household card spend was €9.54 billion, and 2025 card-payment fraud was €51.01 million.',
    longDescription:
      'Data analyst portfolio project on household card spending and payment fraud in Ireland. I cleaned Central Bank of Ireland files in SQL, checked the totals against the published headlines, and built two Tableau Public dashboards. Monthly household card totals and annual payment-service-provider fraud totals come from different populations, so the dashboards keep those series apart.',
    technologies: ['Python', 'SQL', 'DuckDB', 'Tableau'],
    achievements: [
      'Matched the Central Bank headline: Irish households spent €9.54 billion on personal cards in October 2026, 3.19% lower than a year earlier.',
      'Groceries and perishables were the largest merchant category, at €1.88 billion.',
      'In 2025, Irish resident payment service providers reported €51.01 million of card-payment fraud, a rate of 0.027% of card payment value.',
      'Published separate dashboards for household card spending and payment fraud.',
    ],
    image: '/images/projects/cards.jpg',
    gallery: [
      {
        src: '/images/projects/cards.jpg',
        alt: 'Tableau dashboard of Ireland household card spending',
        caption: 'Household card spending',
      },
      {
        src: '/images/projects/cards-fraud.jpg',
        alt: 'Tableau dashboard of Ireland payment fraud',
        caption: 'Payment fraud monitor',
      },
    ],
    github: 'https://github.com/anissatrilahitani/ireland-card-payments',
    liveUrl:
      'https://public.tableau.com/app/profile/anissa.tri.lahitani5833/viz/IrelandCardPaymentsandFraudMonitor/IrelandHouseholdCardSpending',
    extraUrl:
      'https://public.tableau.com/app/profile/anissa.tri.lahitani5833/viz/IrelandCardPaymentsandFraudMonitor/IrelandPaymentFraudMonitor',
    extraLabel: 'Fraud dashboard',
    featured: false,
    period: 'Dec 2026',
    kind: 'Data analyst project',
    categories: ['data'],
  },
  {
    id: 'ireland-hospital-waits',
    title: 'Ireland Hospital Waiting List Monitor',
    description:
      'NTPF waiting-list analysis. On 26 November 2026, 700,603 entries were waiting for a first outpatient consultation, and 124,092 had already waited 12 months or more.',
    longDescription:
      'Data analyst portfolio project on public hospital waiting lists in Ireland. I cleaned National Treatment Purchase Fund open data in SQL, checked national totals against the published NTPF headlines, and published a Tableau Public dashboard. Waiting-list entries are monthly snapshots, not unique patients.',
    technologies: ['Python', 'SQL', 'DuckDB', 'Tableau'],
    achievements: [
      'Matched the NTPF headlines on 26 November 2026: 700,603 outpatient entries and 116,152 inpatient or day-case entries.',
      'The outpatient list rose 12.3% from November 2025.',
      '124,092 outpatient entries had already waited 12 months or more.',
      'Published charts for the national lists over time, long waits by specialty, and the largest hospital outpatient lists.',
    ],
    image: '/images/projects/hospitals.jpg',
    gallery: [
      {
        src: '/images/projects/hospitals.jpg',
        alt: 'Tableau dashboard of Ireland hospital waiting lists',
        caption: 'Waiting list monitor',
      },
    ],
    github: 'https://github.com/anissatrilahitani/ireland-hospital-waits',
    liveUrl:
      'https://public.tableau.com/app/profile/anissa.tri.lahitani5833/viz/IrelandHospitalWaitingListMonitor/IrelandHospitalWaitingListMonitor',
    featured: false,
    period: 'Dec 2026',
    kind: 'Data analyst project',
    categories: ['data'],
  },
  {
    id: 'dublin-housing-prices',
    title: 'Dublin House Price Monitor',
    description:
      'Property Price Register analysis for County Dublin. For the 12 months to September 2026, the VAT-inclusive median was €500,000 on 18,572 sales.',
    longDescription:
      'Data analyst portfolio project on residential sale prices in County Dublin. I cleaned the official Property Price Register in SQL, used the median rather than the average, and checked the result against Central Statistics Office figures. The headline comparison uses VAT-inclusive prices, because many new-home sales are filed exclusive of VAT and CSO new-home prices include VAT.',
    technologies: ['Python', 'SQL', 'DuckDB', 'Tableau'],
    achievements: [
      'For the 12 months to September 2026, the VAT-inclusive median for 18,572 Dublin sales was €500,000, matching CSO table HPM07.',
      'Among areas with at least 30 sales, Blackrock (A94) was €840,000 and Balbriggan (K32) was €323,000.',
      'Kept full-market sales of at least €10,000, because a small number of extreme filings would pull the average away from a typical purchase.',
      'Prepared Tableau charts for the Dublin median by year, Dublin versus the rest of Ireland, Eircode areas, and new versus second-hand prices.',
    ],
    image: '/images/projects/housing.jpg',
    gallery: [
      {
        src: '/images/projects/housing.jpg',
        alt: 'Tableau dashboard of Dublin house prices',
        caption: 'Dublin house price monitor',
      },
    ],
    github: 'https://github.com/anissatrilahitani/dublin-housing-prices',
    liveUrl:
      'https://public.tableau.com/app/profile/anissa.tri.lahitani5833/viz/DublinHousePriceMonitor/DublinHousePriceMonitor',
    featured: false,
    period: 'Dec 2026',
    kind: 'Data analyst project',
    categories: ['data'],
  },
  {
    id: 'ireland-jobs-pay',
    title: 'Ireland Jobs and Pay Monitor',
    description:
      'Interactive CSO monitor of employment and real weekly pay. A sector is lagging when jobs are above the 2019Q4 level and real weekly pay is still below it.',
    longDescription:
      'Interactive case study on the Irish labour market after 2019. The monitor uses CSO employment, weekly earnings and the consumer price index. Real weekly pay is average weekly earnings restated in 2019Q4 euro. The page loads a saved extract, then refreshes from the CSO API when the local server is running.',
    technologies: ['JavaScript', 'Python', 'CSO API'],
    achievements: [
      'Compared 16 NACE sectors with the 2019Q4 baseline for employment and real weekly pay.',
      'Recalculated the lagging list from the latest CSO release, so it can change when new figures arrive.',
      'Showed national employment, weekly earnings, sector detail, a trend since 2008, and a sortable table.',
      'Kept a saved extract on screen if CSO cannot be reached.',
    ],
    image: '/images/projects/jobs.jpg',
    gallery: [
      {
        src: '/images/projects/jobs.jpg',
        alt: 'Ireland Jobs and Pay Monitor recovery map',
        caption: 'Jobs and pay monitor',
      },
    ],
    github: 'https://github.com/anissatrilahitani/ireland-jobs-pay',
    featured: false,
    period: 'Dec 2026',
    kind: 'Data analyst project',
    categories: ['data'],
  },
  {
    id: 'customer-churn',
    title: 'Customer Churn Analysis',
    description:
      'STAT40800 final assignment: explored churn for 1,400 telecom customers with statistical tests, logistic regression, Random Forest, and clustering.',
    longDescription:
      'Final assignment for STAT40800 Data Programming with Python at University College Dublin. Combined telecom customer data for 1,400 customers and explored churn patterns with pandas, Matplotlib and Seaborn. Used t-tests, a chi-square test, logistic regression and a Random Forest classifier to study and predict churn. Applied k-means and Ward clustering to group customers; tenure and contract type were the clearest patterns linked to churn.',
    technologies: [
      'Python',
      'pandas',
      'Matplotlib',
      'Seaborn',
      'scikit-learn',
    ],
    achievements: [
      'Combined telecom customer data for 1,400 customers and explored churn patterns with pandas, Matplotlib and Seaborn.',
      'Used t-tests, a chi-square test, logistic regression and a Random Forest classifier to study and predict churn.',
      'Applied k-means and Ward clustering to group customers; tenure and contract type were the clearest patterns linked to churn.',
    ],
    image: '/images/projects/churn.jpg',
    gallery: [
      {
        src: '/images/projects/churn.jpg',
        alt: 'Churn status and customer measure distributions from the STAT40800 assignment',
        caption: 'Churn and customer measures',
      },
      {
        src: '/images/projects/churn-rates.jpg',
        alt: 'Churn rates by internet service, tech support, online security, streaming and payment method',
        caption: 'Churn rates by service',
      },
    ],
    featured: false,
    period: 'Autumn 2026',
    kind: 'Academic project · UCD Python',
    categories: ['data', 'ml'],
  },
  {
    id: 'car-sales',
    title: 'Used Car Sales Analysis',
    description:
      'STAT40800 midterm: summarised 50,000 used-car records. Ford was the most common make, and petrol cars were 51.0% of the table.',
    longDescription:
      'Midterm assignment for STAT40800 Data Programming with Python at University College Dublin. I loaded 50,000 car records with 7 columns, covering makes, models, fuel type, year, mileage and sale price. The work used pandas summaries and charts for price, mileage and engine size.',
    technologies: ['Python', 'pandas', 'Matplotlib'],
    achievements: [
      'Loaded 50,000 records and checked the make, fuel, year, mileage and price fields.',
      'Ford accounted for 14,959 cars (29.92%), just ahead of VW at 14,913.',
      'Petrol cars were 50.98% of the table, diesel 26.54%, and hybrid 22.49%.',
      'The median sale price was about 7,972, while a few high prices pulled the mean to about 13,829. The dearest car was a 2022 petrol BMW M5 at 168,081.',
    ],
    image: '/images/projects/cars.jpg',
    gallery: [
      {
        src: '/images/projects/cars.jpg',
        alt: 'Used car sale price against mileage by fuel type',
        caption: 'Price against mileage',
      },
      {
        src: '/images/projects/cars-year.jpg',
        alt: 'Used car sale price against year of manufacture by make',
        caption: 'Price against year',
      },
    ],
    featured: false,
    period: 'Autumn 2026',
    kind: 'Academic project · UCD Python',
    categories: ['data'],
  },
  {
    id: 'ireland-earnings',
    title: 'Ireland Earnings and Employment Analysis',
    description:
      'STAT30340 final project: analysed CSO Ireland earnings, hours and employment for 17 sectors from 2008 to 2025 in R.',
    longDescription:
      'Final project for STAT30340 Data Programming with R at University College Dublin. Analysed CSO Ireland data on earnings, hours and employment for 17 sectors from 2008 to 2025, using dplyr, ggplot2 and purrr. Used the ggridges package to compare earnings-growth distributions across sectors and time periods. Wrote an R function and S3 methods to estimate annual growth rates, confidence intervals and doubling times by sector.',
    technologies: ['R', 'dplyr', 'ggplot2', 'purrr', 'ggridges'],
    achievements: [
      'Analysed CSO Ireland data on earnings, hours and employment for 17 sectors from 2008 to 2025, using dplyr, ggplot2 and purrr.',
      'Used the ggridges package to compare earnings-growth distributions across sectors and time periods.',
      'Wrote an R function and S3 methods to estimate annual growth rates, confidence intervals and doubling times by sector.',
    ],
    image: '/images/projects/earnings.jpg',
    gallery: [
      {
        src: '/images/projects/earnings.jpg',
        alt: 'Stacked area chart of Irish employment by sector group, 2008 to 2025',
        caption: 'Employment by sector group',
      },
    ],
    featured: false,
    period: 'Autumn 2026',
    kind: 'Academic project · UCD R',
    categories: ['data'],
  },
  {
    id: 'dublin-cycling-weather',
    title: 'Dublin Cycling and Weather Analysis',
    description:
      'STAT30340 Assignment 2: joined 2025 Dublin bicycle counts with Phoenix Park weather. Wet days had fewer bikes, warmer days had more, and weekday traffic peaked at 08:00.',
    longDescription:
      'Assignment 2 for STAT30340 Data Programming with R at University College Dublin. I joined Dublin City Council hourly bicycle counts with Met Éireann Phoenix Park weather for every hour of 2025. The weather file is in UTC and the counters use Irish local time, so the join matches the actual moment, including the clock changes on 30 March and 26 October. The cycling results use the Griffith Avenue counter.',
    technologies: ['R', 'dplyr', 'ggplot2', 'lubridate', 'readr'],
    achievements: [
      'Built one hourly table for 2025 and matched every cycle hour to a weather hour.',
      'On Griffith Avenue, wet days had fewer bicycles than dry days, and warmer days had more.',
      'Weekday traffic peaked at 08:00, with a second rise in the afternoon. Weekend traffic was lower and spread around midday.',
      'September was the busiest month, not July, the warmest month. January was the quietest.',
    ],
    image: '/images/projects/cycling.jpg',
    gallery: [
      {
        src: '/images/projects/cycling.jpg',
        alt: 'Daily bicycle counts on Griffith Avenue against daily mean temperature',
        caption: 'Cycling and temperature',
      },
    ],
    featured: false,
    period: 'Autumn 2026',
    kind: 'Academic project · UCD R',
    categories: ['data'],
  },
  {
    id: 'eurostat-internet',
    title: 'Eurostat Internet Use Analysis',
    description:
      'STAT30340 Assignment 1: analysed Eurostat internet use in 2025. Online news rose with formal education, while social-network use was shared more evenly.',
    longDescription:
      'Assignment 1 for STAT30340 Data Programming with R at University College Dublin. I loaded the Eurostat internet-use table as a tibble, because the original column names contain spaces and punctuation. The analysis covers email, online news and social networks, including differences by formal education.',
    technologies: ['R', 'dplyr', 'readxl'],
    achievements: [
      'Loaded 152 rows and 10 columns from the Eurostat Excel file and kept the original column names.',
      'Seven countries had at least 90% of people using the internet for email. The Netherlands was highest, at 97.7%.',
      'Norway had the highest share of people reading the news online.',
      'Online news rose from low to high formal education. Social networks were shared more evenly, and Ireland was one of five countries where the low-education group was higher.',
    ],
    image: '/images/projects/internet.jpg',
    gallery: [
      {
        src: '/images/projects/internet.jpg',
        alt: 'Eurostat scatter of email use and online news reading by country',
        caption: 'Email use and online news',
      },
    ],
    featured: false,
    period: 'Autumn 2026',
    kind: 'Academic project · UCD R',
    categories: ['data'],
  },
  {
    id: 'radarunaim-erapor',
    title: "RA Daarun Na'im School Website and E-Report System",
    description:
      "School website, online new-student registration and digital report card system for RA Daarun Na'im Ambon, a kindergarten in Maluku.",
    longDescription:
      "Team project for RA Daarun Na'im Ambon. The public site introduces the school and takes new-student registrations (SPMB) online. Behind a login, admins manage students, teachers, classes and semesters, teachers record weekly assessments and teaching modules, and report cards are generated, validated, archived and printed. Parents can look up their child's report online. Student and teacher names in the screenshots are blurred for privacy.",
    technologies: [
      'Next.js',
      'React.js',
      'Ant Design',
      'NestJS',
      'Prisma',
      'PostgreSQL',
      'Docker',
    ],
    achievements: [
      'Worked as a fullstack developer in a team of five on a NestJS and Prisma API with a PostgreSQL database and a Next.js 14 frontend.',
      'Covered two signed-in roles: admins manage students, teachers, classes, semesters and learning goals; teachers enter weekly assessments, teaching modules and report cards.',
      'Delivered online new-student registration (SPMB): a five-step form for parents, a status check by registration number, and an admin review queue that turns accepted applicants into students.',
      'Supported a daily classroom-tidiness report where teachers upload photo evidence and admins verify it each week.',
      'Ran the stack with Docker Compose for development and production, behind an nginx reverse proxy.',
    ],
    image: '/images/projects/radarunaim/home.jpg',
    gallery: [
      {
        src: '/images/projects/radarunaim/home.jpg',
        alt: "RA Daarun Na'im home page hero",
        caption: 'Home page',
      },
      {
        src: '/images/projects/radarunaim/about.jpg',
        alt: "RA Daarun Na'im about section",
        caption: 'About the school',
      },
      {
        src: '/images/projects/radarunaim/programs.jpg',
        alt: "RA Daarun Na'im programme cards",
        caption: 'Programmes',
      },
      {
        src: '/images/projects/radarunaim/registration.jpg',
        alt: 'Online new-student registration form, step one',
        caption: 'Online registration (SPMB)',
      },
      {
        src: '/images/projects/radarunaim/login.jpg',
        alt: 'Staff and teacher login page',
        caption: 'Staff login',
      },
      {
        src: '/images/projects/radarunaim/admin-registrations.jpg',
        alt: 'Admin review queue for new-student registrations',
        caption: 'Admin: registration review',
      },
      {
        src: '/images/projects/radarunaim/admin-students.jpg',
        alt: 'Admin student list with names blurred',
        caption: 'Admin: students (names blurred)',
      },
      {
        src: '/images/projects/radarunaim/admin-tidiness.jpg',
        alt: 'Admin classroom tidiness report with teacher names blurred',
        caption: 'Admin: classroom tidiness report',
      },
      {
        src: '/images/projects/radarunaim/admin-learning-goals.jpg',
        alt: 'Admin learning goals table by week',
        caption: 'Admin: learning goals',
      },
      {
        src: '/images/projects/radarunaim/admin-archive.jpg',
        alt: 'Admin report card archive grouped by semester',
        caption: 'Admin: report card archive',
      },
    ],
    liveUrl: 'https://radarunaim.com',
    featured: false,
    period: '2024 – 2026',
    kind: 'Web project · Team',
    categories: ['web'],
  },
  {
    id: 'melekinfo-portal',
    title: 'MelekInfo News Portal',
    description:
      'Headless WordPress news portal with an Astro frontend, covering money, tech, travel and everyday life in Indonesia.',
    longDescription:
      'MelekInfo is a digital news publication about money, tech, travel and everyday life in Indonesia. Editors write in WordPress, which visitors never see; the public site is an Astro server-rendered frontend that pulls articles from the WordPress REST API, caches them and refreshes the cache as soon as an article is saved.',
    technologies: [
      'Astro',
      'TypeScript',
      'Tailwind CSS',
      'WordPress',
      'PHP',
      'Docker',
    ],
    achievements: [
      'Built a headless setup: WordPress and MariaDB as the CMS, and an Astro 7 SSR frontend with Tailwind 4 that fetches articles server-side and keeps them in an in-memory cache.',
      'Wrote a WordPress mu-plugin that revalidates the frontend cache on save, opens drafts through signed one-hour preview links, redirects public WordPress pages and turns off XML-RPC and comments.',
      'Served an English edition from the same routes under /en/ through middleware rewrites, with its own categories and about, contact and legal pages.',
      'Sanitised article HTML (scripts removed, embeds limited to YouTube, Vimeo, Instagram, X, TikTok and Spotify) and inserted ad slots and related-article links between paragraphs.',
      'Added reader features: table of contents, text size, listen aloud, saved articles, search, dark mode and share buttons.',
      'Handled SEO with structured data, a Google News sitemap, RSS and noindex rules for thin pages, and deployed with Docker Compose and Caddy on a small VPS.',
    ],
    image: '/images/projects/melekinfo/home.jpg',
    gallery: [
      {
        src: '/images/projects/melekinfo/home.jpg',
        alt: 'MelekInfo home page with headline and most read',
        caption: 'Home',
      },
      {
        src: '/images/projects/melekinfo/home-latest.jpg',
        alt: 'Home page article grid and latest stories',
        caption: 'Latest stories',
      },
      {
        src: '/images/projects/melekinfo/article.jpg',
        alt: 'Article page with byline, share buttons and contents',
        caption: 'Article',
      },
      {
        src: '/images/projects/melekinfo/article-body.jpg',
        alt: 'Article body with editor picks sidebar',
        caption: 'Article body',
      },
      {
        src: '/images/projects/melekinfo/category.jpg',
        alt: 'Travel category page',
        caption: 'Category',
      },
      {
        src: '/images/projects/melekinfo/search.jpg',
        alt: 'Search results for visa',
        caption: 'Search',
      },
      {
        src: '/images/projects/melekinfo/about.jpg',
        alt: 'MelekInfo about us page',
        caption: 'About',
      },
      {
        src: '/images/projects/melekinfo/home-mobile.jpg',
        alt: 'Home page on a phone',
        caption: 'Home (mobile)',
      },
      {
        src: '/images/projects/melekinfo/article-mobile.jpg',
        alt: 'Article page on a phone',
        caption: 'Article (mobile)',
      },
    ],
    liveUrl: 'https://melekinfo.com/en/',
    github: 'https://github.com/anissatrilahitani/Melekinfo',
    featured: false,
    period: 'Nov – Dec 2026',
    kind: 'Web project',
    categories: ['web'],
  },
  {
    id: 'kinetra-workshop',
    title: 'Kinetra Workshop Management SaaS',
    description:
      'Multi-tenant SaaS for motorcycle and car workshops: work orders, cashier, spare-part stock, customers and a mobile view for mechanics.',
    longDescription:
      'Kinetra is a work-in-progress SaaS that lets independent workshops run their day from one place: a work order board, cashier and invoices, spare-part stock, customer and vehicle records, reports and a phone-sized view for mechanics. The Go backend currently serves sign-up, email verification, login and customer management, with each workshop isolated by PostgreSQL row-level security. The other screens are finished in the React app and run on sample data until their endpoints are built. Workshop and customer names in the screenshots are demo data.',
    technologies: [
      'Go',
      'Gin',
      'PostgreSQL',
      'React.js',
      'TypeScript',
      'Redis',
      'Docker',
    ],
    achievements: [
      'Designed the API contract first in OpenAPI and generated both the Go server interfaces (oapi-codegen) and the typed React Query client (orval) from it.',
      'Built sign-up, email verification and login with JWT access tokens, with every workshop isolated through PostgreSQL row-level security and a separate low-privilege database role for the API.',
      'Implemented customer and vehicle management end to end, from sqlc queries to the searchable customer screen.',
      'Sent verification email through a River background worker, captured locally by Mailpit.',
      'Built the React + Vite frontend with TanStack Router, React Query and Tailwind, including a kanban work order board, cashier with split payments, stock card and a mobile mechanic view.',
      'Ran Postgres, Valkey and Mailpit with Docker Compose for development, and the API, migrations and Caddy with Docker Compose for deployment.',
    ],
    image: '/images/projects/kinetra/dashboard.jpg',
    gallery: [
      {
        src: '/images/projects/kinetra/dashboard.jpg',
        alt: 'Kinetra dashboard with service queue and low stock list',
        caption: 'Dashboard',
      },
      {
        src: '/images/projects/kinetra/work-orders.jpg',
        alt: 'Kanban board of work orders by status',
        caption: 'Work order board',
      },
      {
        src: '/images/projects/kinetra/work-order-new.jpg',
        alt: 'New work order form with vehicle and complaint',
        caption: 'New work order',
      },
      {
        src: '/images/projects/kinetra/customers.jpg',
        alt: 'Customer list and detail with vehicles',
        caption: 'Customers (live API)',
      },
      {
        src: '/images/projects/kinetra/cashier.jpg',
        alt: 'Cashier screen with invoice and payment options',
        caption: 'Cashier',
      },
      {
        src: '/images/projects/kinetra/stock.jpg',
        alt: 'Spare-part stock table with stock card',
        caption: 'Spare-part stock',
      },
      {
        src: '/images/projects/kinetra/reports.jpg',
        alt: 'Monthly report with revenue chart and mechanic performance',
        caption: 'Reports',
      },
      {
        src: '/images/projects/kinetra/mechanic.jpg',
        alt: 'Mobile mechanic view with current job and queue',
        caption: 'Mechanic view (mobile)',
      },
      {
        src: '/images/projects/kinetra/booking.jpg',
        alt: 'Mobile online service booking page',
        caption: 'Online booking (mobile)',
      },
      {
        src: '/images/projects/kinetra/login.jpg',
        alt: 'Kinetra sign-in page',
        caption: 'Sign in',
      },
    ],
    github: 'https://github.com/anissatrilahitani/kinetra',
    featured: false,
    period: 'Dec 2026 – present',
    kind: 'Web project · In progress',
    categories: ['web'],
  },
  {
    id: 'cukupi-finance',
    title: 'Cukupi Personal Finance App',
    description:
      'Personal finance web app in Indonesian that tells you how much is safe to spend each day until the next payday, with budgets, bills, debts, savings goals and investments.',
    longDescription:
      'Cukupi helps people make their money last until the end of the month. It records income and spending, splits a budget across categories from payday to payday and turns what is left into a safe daily amount. It also tracks bills and subscriptions, debts and arisan groups, savings goals and an investment portfolio. The web app works on desktop with a sidebar and on phones with a bottom tab bar. This is the frontend only, running on sample data; the API, admin panel and mobile app are planned.',
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
    achievements: [
      'Built the web app with Next.js 16 App Router, React 19, TypeScript and Tailwind 4, with a landing page, sign-in, onboarding and 12 app screens.',
      'Designed the budget logic: each category runs from payday to payday, leftover money can roll into the next period, and the remaining total is divided into a safe amount to spend per day.',
      'Organised the code by feature (transactions, budgets, goals, investments and more), each with its own types, pure calculation helpers and a single api.ts data entry point, so switching from sample data to the real API touches one file per feature.',
      'Made every screen responsive: a sidebar layout on desktop and a bottom tab bar with a quick-add button on phones, plus light and dark themes from shared design tokens.',
    ],
    image: '/images/projects/cukupi/overview.jpg',
    gallery: [
      {
        src: '/images/projects/cukupi/overview.jpg',
        alt: 'Cukupi overview with balance, income, spending and insights',
        caption: 'Overview',
      },
      {
        src: '/images/projects/cukupi/landing.jpg',
        alt: 'Cukupi landing page hero',
        caption: 'Landing page',
      },
      {
        src: '/images/projects/cukupi/landing-features.jpg',
        alt: 'Cukupi feature section on the landing page',
        caption: 'Features',
      },
      {
        src: '/images/projects/cukupi/transactions.jpg',
        alt: 'Transaction list with spending by category',
        caption: 'Transactions',
      },
      {
        src: '/images/projects/cukupi/budget.jpg',
        alt: 'Budget by category with safe daily spending amount',
        caption: 'Budget',
      },
      {
        src: '/images/projects/cukupi/bills.jpg',
        alt: 'Upcoming bills with calendar',
        caption: 'Bills and subscriptions',
      },
      {
        src: '/images/projects/cukupi/savings-goals.jpg',
        alt: 'Savings goals with progress and deposit plan',
        caption: 'Savings goals',
      },
      {
        src: '/images/projects/cukupi/investments.jpg',
        alt: 'Investment portfolio with allocation',
        caption: 'Investments',
      },
      {
        src: '/images/projects/cukupi/overview-mobile.jpg',
        alt: 'Cukupi overview on a phone',
        caption: 'Overview (mobile)',
      },
      {
        src: '/images/projects/cukupi/budget-mobile.jpg',
        alt: 'Cukupi budget on a phone',
        caption: 'Budget (mobile)',
      },
    ],
    github: 'https://github.com/anissatrilahitani/cukupi',
    featured: false,
    period: '2026 – present',
    kind: 'Web project · In progress',
    categories: ['web'],
  },
  {
    id: 'sibiku-sibi',
    title: 'SIBI Sign Language Learning Application',
    description:
      'Web-based SIBI learning app with a YOLOv8 model for letters A–Z and numbers 1–9, plus camera practice, quizzes and a leaderboard.',
    longDescription:
      'Final-year project: a web-based SIBI sign language learning application using YOLOv8 for image classification. I collected and prepared a SIBI gesture image dataset from Kaggle, trained a YOLOv8-cls model in Google Colab, and connected the selected model to a React, NestJS, Flask and MongoDB app so users received live camera feedback.',
    technologies: [
      'YOLOv8',
      'React.js',
      'NestJS',
      'Flask',
      'MongoDB',
      'PyTorch',
      'OpenCV',
    ],
    achievements: [
      'Collected and prepared a SIBI gesture image dataset from Kaggle for letters A–Z and numbers 1–9.',
      'Trained a YOLOv8-cls classification model in Google Colab using Python, Ultralytics YOLOv8, PyTorch and OpenCV.',
      'Compared training scenarios and selected the model with Top-1 Accuracy of 90.27%, precision and recall of 93.08%, and F1-score of 93.06%.',
      'Built the web app with React.js, NestJS, Flask and MongoDB, including learning videos, camera-based gesture practice, quizzes and a leaderboard.',
      'Connected the trained model to the app so users received live feedback from the camera.',
    ],
    image: '/images/projects/sibiku/sibiku.jpeg',
    gallery: [
      {
        src: '/images/projects/sibiku/sibiku.jpeg',
        alt: 'Sibiku SIBI homepage',
        caption: 'Homepage',
      },
      {
        src: '/images/projects/sibiku/login.png',
        alt: 'Sibiku SIBI login page',
        caption: 'Login page',
      },
      {
        src: '/images/projects/sibiku/register.png',
        alt: 'Sibiku SIBI register page',
        caption: 'Register page',
      },
      {
        src: '/images/projects/sibiku/lesson1.png',
        alt: 'Sibiku SIBI lesson page one',
        caption: 'Lesson page one',
      },
      {
        src: '/images/projects/sibiku/lesson2.png',
        alt: 'Sibiku SIBI lesson page two',
        caption: 'Lesson page two',
      },
      {
        src: '/images/projects/sibiku/lesson3.png',
        alt: 'Sibiku SIBI lesson page three',
        caption: 'Lesson page three',
      },
      {
        src: '/images/projects/sibiku/practice.png',
        alt: 'Sibiku SIBI practice page',
        caption: 'Practice page',
      },
      {
        src: '/images/projects/sibiku/quiz.png',
        alt: 'Sibiku SIBI quiz page',
        caption: 'Quiz page',
      },
      {
        src: '/images/projects/sibiku/quiz2.png',
        alt: 'Sibiku SIBI quiz result page',
        caption: 'Quiz result page',
      },
      {
        src: '/images/projects/sibiku/profile.png',
        alt: 'Sibiku SIBI profile page',
        caption: 'Profile page',
      },
      {
        src: '/images/projects/sibiku/leaderboard.png',
        alt: 'Sibiku SIBI leaderboard page',
        caption: 'Leaderboard page',
      },
    ],
    liveUrl: 'https://sibi-frontend.vercel.app',
    featured: false,
    period: '2024 – 2025',
    kind: 'Undergraduate final project',
    categories: ['ml', 'web'],
  },
]

export const thesis = {
  title:
    'Development of a Web-Based SIBI Sign Language Learning Application Using YOLOv8 for Image Classification',
  author: 'Anissa Tri Lahitani',
  venue: 'Undergraduate thesis, UIN Sunan Gunung Djati Bandung, 2025',
  demo: 'https://sibi-frontend.vercel.app',
  image: '/images/projects/sibiku/sibiku.jpeg',
  bibtex: `@thesis{lahitani2025sibi,
  title  = {Development of a Web-Based SIBI Sign Language Learning Application Using YOLOv8 for Image Classification},
  author = {Lahitani, Anissa Tri},
  school = {UIN Sunan Gunung Djati Bandung},
  year   = {2025}
}`,
}

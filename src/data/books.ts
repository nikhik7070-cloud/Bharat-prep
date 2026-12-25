import type { ReferenceBook } from '../types/bharatprep';

export const REFERENCE_BOOKS: ReferenceBook[] = [
  {
    id: 'indian-polity',
    title: 'Indian Polity',
    author: 'M. Laxmikanth',
    edition: '7th Ed.',
    examTag: 'UPSC · STATE',
    tracks: ['upsc', 'state'],
    statusMeta: 'Ch. 12 · Offline',
    coverSrc: '/src/assets/images/book_polity_1798162851530.jpg',
    coverAlt: 'Indian Polity hardcover textbook cover',
    totalChapters: 12,
    description:
      'Structured chapter notes on the Constitution, Fundamental Rights, Parliament, Federalism, and Constitutional Bodies.',
    chapters: [
      {
        id: 'pol-1',
        number: 1,
        title: 'Historical Background & Making',
        readMinutes: 12,
        summary:
          'Traces the evolution of Indian constitutional governance from the Regulating Act of 1773 through the Government of India Act 1935 and the Constituent Assembly debates.',
        keyPoints: [
          'Regulating Act 1773 established the office of Governor-General of Bengal.',
          'Government of India Act 1935 introduced provincial autonomy and a federal scheme.',
          'The Constituent Assembly adopted the Constitution on 26 November 1949.',
        ],
      },
      {
        id: 'pol-2',
        number: 2,
        title: 'Fundamental Rights (Arts. 12–35)',
        readMinutes: 18,
        summary:
          'Covers the six Fundamental Rights, the doctrine of judicial review under Article 13, and writ jurisdiction of the Supreme Court and High Courts.',
        keyPoints: [
          'Article 19 protects six freedoms subject to reasonable restrictions.',
          'Article 21 guarantees protection of life and personal liberty.',
          'Article 32 enables citizens to move the Supreme Court for enforcement of rights.',
        ],
      },
      {
        id: 'pol-3',
        number: 3,
        title: 'Finance Commission (Article 280)',
        readMinutes: 10,
        summary:
          'Explains the composition, quasi-judicial powers, vertical and horizontal tax devolution criteria, and advisory role of the Finance Commission.',
        keyPoints: [
          'Constituted by the President every five years or earlier as deemed necessary.',
          'Consists of a Chairman and four other members appointed by the President.',
          'Recommendations are advisory in nature, not strictly binding on the Union.',
        ],
      },
    ],
  },
  {
    id: 'ncert-physics-12',
    title: 'NCERT Physics XII',
    author: 'Part I & II',
    edition: 'Optics',
    examTag: 'JEE · NEET',
    tracks: ['jee'],
    statusMeta: '14 Chapters · PDF',
    coverSrc: '/src/assets/images/book_physics_1798162852519.jpg',
    coverAlt: 'NCERT Class 12 Physics textbook cover',
    totalChapters: 14,
    description:
      'High-yield derivations, formula sheets, and PYQ checkpoints across Electrostatics, Optics, Waves, and Modern Physics.',
    chapters: [
      {
        id: 'phy-1',
        number: 1,
        title: 'Electric Charges & Gauss Law',
        readMinutes: 15,
        summary:
          'Master Coulomb superposition, electric flux, and symmetric field calculations for shells, cylinders, and infinite sheets.',
        keyPoints: [
          'Electric flux through a closed surface equals Q_enclosed / ε₀.',
          'Inside a hollow conducting sphere, electrostatic field is always zero.',
          'Field near an infinite conducting plane sheet is σ / ε₀.',
        ],
      },
      {
        id: 'phy-2',
        number: 2,
        title: 'Wave Optics & Interference',
        readMinutes: 16,
        summary:
          'Young’s double-slit experiment, path difference conditions, fringe visibility, and single-slit diffraction patterns.',
        keyPoints: [
          'Fringe width β = λD / d increases with screen distance D.',
          'Constructive interference occurs when Δx = nλ.',
          'Intensity is proportional to the square of resultant amplitude.',
        ],
      },
      {
        id: 'phy-3',
        number: 3,
        title: 'Dual Nature of Radiation',
        readMinutes: 11,
        summary:
          'Einstein’s photoelectric equation, threshold frequency, stopping potential, and de Broglie matter waves.',
        keyPoints: [
          'Maximum kinetic energy K_max = hν − φ₀ depends only on frequency.',
          'de Broglie wavelength λ = h / √(2mK).',
          'Stopping potential varies linearly with incident light frequency.',
        ],
      },
    ],
  },
  {
    id: 'quant-reasoning',
    title: 'Quant & Reasoning',
    author: 'R.S. Aggarwal',
    edition: 'Solved',
    examTag: 'SSC · BANKING',
    tracks: ['ssc', 'upsc'],
    statusMeta: '42 Topics · Notes',
    coverSrc: '/src/assets/images/book_quant_1798162852310.jpg',
    coverAlt: 'Quantitative Aptitude and Reasoning workbook cover',
    totalChapters: 42,
    description:
      'Speed-math shortcuts, ratio methods, number series templates, and solved SSC CGL Tier-1 & Tier-2 practice sets.',
    chapters: [
      {
        id: 'qnt-1',
        number: 1,
        title: 'Percentages & Fraction Table',
        readMinutes: 14,
        summary:
          'Memorize rapid fraction-to-percent conversions and successive change multipliers to solve arithmetic problems in under 35 seconds.',
        keyPoints: [
          '1/6 = 16.66%, 1/7 = 14.28%, 1/8 = 12.5%, 1/12 = 8.33%.',
          'Net change for +a% then +b% is a + b + (ab/100)%.',
          'Equate percentage gap directly to mark or price differences.',
        ],
      },
      {
        id: 'qnt-2',
        number: 2,
        title: 'Time, Work & Pipes',
        readMinutes: 12,
        summary:
          'Use the LCM total-work method to bypass fractions in multi-worker and cistern inlet/outlet problems.',
        keyPoints: [
          'Assume total work as LCM of individual completion times.',
          'Efficiency is inversely proportional to time taken for equal work.',
          'Outlet pipes carry negative hourly efficiency.',
        ],
      },
      {
        id: 'qnt-3',
        number: 3,
        title: 'Syllogism & Logical Deduction',
        readMinutes: 10,
        summary:
          'Venn diagram rules for resolving All, Some, and No statements reliably during timed CSAT and SSC exams.',
        keyPoints: [
          'Two negative premises yield no definite universal conclusion.',
          'If All A are B and No B is C, then definitively No A is C.',
          'Always test alternative valid diagrams before locking an answer.',
        ],
      },
    ],
  },
  {
    id: 'modern-history',
    title: 'Modern Indian History',
    author: 'NCERT & Spectrum',
    edition: 'Revised',
    examTag: 'UPSC · STATE',
    tracks: ['upsc', 'state', 'ssc'],
    statusMeta: '28 Chapters · Notes',
    coverSrc: '/src/assets/images/book_history_1798162852157.jpg',
    coverAlt: 'Modern Indian History textbook cover',
    totalChapters: 28,
    description:
      'Chronological digest of socio-religious reforms, the freedom struggle, Gandhian movements, and constitutional evolution.',
    chapters: [
      {
        id: 'his-1',
        number: 1,
        title: 'Socio-Religious Reforms',
        readMinutes: 11,
        summary:
          'Key institutions of the 19th-century Indian renaissance including Brahmo Samaj, Arya Samaj, and Satyashodhak Samaj.',
        keyPoints: [
          'Raja Ram Mohan Roy founded Brahmo Samaj in 1828.',
          'Jyotirao Phule started Satyashodhak Samaj in 1873.',
          'Focus areas included education, widow remarriage, and anti-caste reform.',
        ],
      },
      {
        id: 'his-2',
        number: 2,
        title: 'Early Gandhian Satyagrahas',
        readMinutes: 13,
        summary:
          'Champaran (1917), Ahmedabad Mill Strike (1918), and Kheda (1918)—the formative campaigns of non-violent mass resistance.',
        keyPoints: [
          'Champaran challenged the exploitative tinkathia indigo contract.',
          'Kheda demanded land revenue remission following crop failure.',
          'Ahmedabad saw the first use of hunger strike for worker wages.',
        ],
      },
    ],
  },
  {
    id: 'indian-economy',
    title: 'Indian Economy',
    author: 'Ramesh Singh',
    edition: '15th Ed.',
    examTag: 'UPSC · BANKING',
    tracks: ['upsc', 'ssc'],
    statusMeta: '18 Chapters · PDF',
    coverSrc: '/src/assets/images/book_economy_1798162853447.jpg',
    coverAlt: 'Indian Economy hardcover textbook cover',
    totalChapters: 18,
    description:
      'Clear conceptual guide to Union Budget terms, monetary policy tools, inflation indices, and GST governance.',
    chapters: [
      {
        id: 'eco-1',
        number: 1,
        title: 'Union Budget & Fiscal Terms',
        readMinutes: 12,
        summary:
          'Distinguish revenue vs capital expenditure, fiscal deficit, primary deficit, and Constitutional Article 112 mandates.',
        keyPoints: [
          'Fiscal Deficit = Total Expenditure − Total Non-Debt Receipts.',
          'Primary Deficit = Fiscal Deficit − Interest Payments.',
          'GST Council operates under Constitutional Article 279A.',
        ],
      },
      {
        id: 'eco-2',
        number: 2,
        title: 'RBI & Monetary Policy',
        readMinutes: 14,
        summary:
          'Quantitative tools like Repo Rate, CRR, SLR, and Open Market Operations used to anchor inflation targeting.',
        keyPoints: [
          'MPC targets CPI inflation at 4% with a ±2% tolerance band.',
          'Repo rate is the short-term rate at which banks borrow from RBI.',
          'Higher CRR reduces lendable liquidity in the banking system.',
        ],
      },
    ],
  },
  {
    id: 'ncert-biology',
    title: 'NCERT Biology XII',
    author: 'Botany & Genetics',
    edition: 'NEET Ed.',
    examTag: 'NEET · UPSC',
    tracks: ['jee', 'upsc'],
    statusMeta: '16 Chapters · Notes',
    coverSrc: '/src/assets/images/book_biology_1798162853439.jpg',
    coverAlt: 'NCERT Biology genetics and botany study guide cover',
    totalChapters: 16,
    description:
      'Line-by-line NCERT summaries covering molecular genetics, human physiology, ecology, and biotechnology applications.',
    chapters: [
      {
        id: 'bio-1',
        number: 1,
        title: 'Molecular Basis of Inheritance',
        readMinutes: 15,
        summary:
          'DNA double-helix structure, semi-conservative replication, transcription units, and the genetic code.',
        keyPoints: [
          'DNA replication is semi-conservative (Meselson & Stahl experiment).',
          'AUG acts as both start codon and methionine codon.',
          'Transcription proceeds in the 5′ to 3′ direction.',
        ],
      },
      {
        id: 'bio-2',
        number: 2,
        title: 'Biotechnology Principles',
        readMinutes: 12,
        summary:
          'Restriction enzymes, plasmid vectors, gel electrophoresis, and PCR amplification cycles.',
        keyPoints: [
          'PCR consists of denaturation, annealing, and extension steps.',
          'Restriction endonucleases cut DNA at palindromic sequences.',
          'Gel electrophoresis separates DNA fragments by size toward the anode.',
        ],
      },
    ],
  },
];

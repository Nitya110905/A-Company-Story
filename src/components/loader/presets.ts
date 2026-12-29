import sample from '../../data/filings.json';

/** Ready-made inputs for trying the loader, including deliberately bad ones. */
export interface Preset {
  id: string;
  label: string;
  text: string;
}

const longName =
  'Shree Mahalakshmi Corrugated Boxes, Flexible Laminates, Specialty Paperboard and Sustainable Export Packaging Solutions (India) Private Limited';

export const PRESETS: Preset[] = [
  { id: 'sample', label: 'Sample data', text: JSON.stringify(sample, null, 2) },
  { id: 'empty', label: 'Empty', text: '' },
  {
    id: 'broken',
    label: 'Broken JSON',
    text: `{
  "company": "Broken Example Private Limited",
  "filings": [
    { "id": "B1", "form": "Accounts" "filed": "2020-10-28" }
  ]
}`,
  },
  {
    id: 'long',
    label: 'Very long name',
    text: JSON.stringify(
      {
        company: longName,
        note: 'Made-up test data. '.repeat(40).trim(),
        filings: [
          { id: 'L1', form: 'Incorporation', filed: '2019-05-02', financial_year: null, directors: ['Anantharamakrishnan Venkatasubramanian', 'Priya Iyer'], capital_inr: 500000 },
          { id: 'L2', form: 'Accounts', filed: '2020-10-21', financial_year: '2019-20', unit: 'lakhs', revenue: 52.5, profit: -6.2 },
          { id: 'L3', form: 'Accounts', filed: '2021-10-25', financial_year: '2020-21', unit: 'lakhs', revenue: 118.0, profit: 4.4 },
          { id: 'L4', form: 'Accounts', filed: '2022-10-27', financial_year: '2021-22', unit: 'crores', revenue: 2.31, profit: 0.19 },
        ],
      },
      null,
      2,
    ),
  },
  { id: 'none', label: 'No filings', text: JSON.stringify({ company: 'Brand New Ventures Private Limited', filings: [] }, null, 2) },
];

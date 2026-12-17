// The question bank: 25 work situations, each with one answer per style. `order` is the order its
// answers are shown in, shuffled so that the position never gives the style away. Texts live in
// site/i18n/*.js under the same ids. The number of situations is odd on purpose: the point can then
// never fall exactly on an axis of the chart.

/** Canonical style order; also the order of the four numbers in a result link. */
export const STYLES = Object.freeze(['D', 'I', 'S', 'C']);

const ORDERS = [
  'CDSI',
  'ISCD',
  'SIDC',
  'DCIS',
  'ICDS',
  'SDCI',
  'CISD',
  'DSIC',
  'SCID',
  'IDCS',
  'CSDI',
  'DICS',
  'SCDI',
  'ICSD',
  'DSCI',
  'CIDS',
  'SDIC',
  'IDSC',
  'CSID',
  'DCSI',
  'SICD',
  'CDIS',
  'ISDC',
  'DISC',
  'SCDI',
];

export const QUESTIONS = Object.freeze(
  ORDERS.map((order, i) =>
    Object.freeze({
      id: `q${String(i + 1).padStart(2, '0')}`,
      order: Object.freeze([...order]),
    }),
  ),
);

// PROTOTYPE - NOT FOR PRODUCTION
// Question: vòng trồng, gặt, chèo ghe, bán có khiến người chơi muốn làm thêm một ngày nữa không?
// Date: 2026-12-30
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:       { value: 0.5, min: 0, max: 1, step: 0.05 },
  walk_speed:   { value: 72, min: 40, max: 130, step: 2 },   // px/s on land
  boat_accel:   { value: 130, min: 60, max: 260, step: 5 },  // px/s^2 when paddling
  boat_drag:    { value: 1.5, min: 0.5, max: 4, step: 0.1 }, // how fast the boat slows
  load_slow:    { value: 0.35, min: 0, max: 0.7, step: 0.05 }, // accel lost with a full boat
  ebb_current:  { value: 22, min: 0, max: 60, step: 2 },     // px/s westward from day 2 (nuoc rong)
  weeds_day1:   { value: 7, min: 0, max: 30, step: 1 },      // water hyacinth clumps on day 1
  weeds_day2:   { value: 16, min: 0, max: 40, step: 1 },     // on day 2
  weeds_more:   { value: 2, min: 0, max: 6, step: 1 },       // added each later day
  bump_speed:   { value: 55, min: 20, max: 100, step: 5 },   // faster than this into hyacinth drops rice
  day_seconds:  { value: 130, min: 60, max: 300, step: 10 }, // real seconds from 6:00 to 18:00
  market_close: { value: 16, min: 12, max: 18, step: 1 },    // hour the floating market ends
  boat_cap:     { value: 18, min: 6, max: 40, step: 1 },     // gia of rice the boat carries
  grow_days:    { value: 2, min: 1, max: 5, step: 1 },       // watered days to ripen
  yield_rice:   { value: 3, min: 1, max: 8, step: 1 },       // gia per plot
  price_base:   { value: 12, min: 5, max: 30, step: 1 },     // k per gia
  price_spread: { value: 2, min: 0, max: 8, step: 1 },       // day-1 price swing
  spread_grow:  { value: 1, min: 0, max: 3, step: 0.5 },     // added swing per day (max day 5)
  seed_cost:    { value: 4, min: 1, max: 15, step: 1 },      // k per seed
  plot_cost:    { value: 40, min: 10, max: 120, step: 5 },   // k to open a new plot
  goal_days:    { value: 7, min: 3, max: 14, step: 1 },      // days until Tet
};

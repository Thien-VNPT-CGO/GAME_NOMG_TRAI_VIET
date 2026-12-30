// PROTOTYPE - NOT FOR PRODUCTION
// Question: vòng trồng, gặt, chèo ghe, bán có khiến người chơi muốn làm thêm một ngày nữa không?
// Date: 2026-12-30
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume:        { value: 0.5, min: 0, max: 1, step: 0.05 },
  time_lua:      { value: 20,  min: 5,  max: 120, step: 5 },  // seconds to ripen rice
  time_bap:      { value: 45,  min: 10, max: 240, step: 5 },  // corn
  time_khoai:    { value: 80,  min: 20, max: 400, step: 10 }, // sweet potato
  time_dua:      { value: 140, min: 30, max: 600, step: 10 }, // watermelon
  water_boost:   { value: 1.7, min: 1, max: 3, step: 0.1 },   // growth speed once watered
  crop_yield:    { value: 2,   min: 1, max: 6, step: 1 },     // items per plot
  time_egg:      { value: 40,  min: 10, max: 240, step: 5 },  // ducks lay after feeding
  time_banh:     { value: 60,  min: 10, max: 300, step: 5 },  // cooking banh tet
  start_coins:   { value: 30,  min: 0,  max: 500, step: 10 },
  plot_cost:     { value: 50,  min: 10, max: 300, step: 10 }, // first extra plot; each next costs this more
  barn_cap:      { value: 40,  min: 20, max: 200, step: 5 },
  barn_step:     { value: 20,  min: 10, max: 100, step: 5 },  // room added by an upgrade
  barn_cost:     { value: 120, min: 20, max: 500, step: 20 },
  order_bonus:   { value: 1.5, min: 1, max: 3, step: 0.1 },   // boat order pays this times base price
  order_wait:    { value: 10,  min: 2,  max: 90, step: 2 },   // seconds until a new boat arrives
  price_swing:   { value: 0.3, min: 0, max: 0.8, step: 0.05 }, // floating market price change
  price_every:   { value: 90,  min: 20, max: 600, step: 10 }, // seconds between price changes
  offline_cap:   { value: 3600, min: 0, max: 86400, step: 600 }, // seconds of growth given on return
  xp_scale:      { value: 1,   min: 0.5, max: 3, step: 0.1 },  // higher = slower levels
};

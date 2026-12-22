// GUI related typedefs, in their own file to allow exporting them
// without functions.
// Keep this file type only: typedefs and JSDoc `@import` only, no
// runtime import or code, so that it stays a leaf of the module graph
// and cannot create circular dependencies.

/**
 * Interactive crosshair options, see
 * {@link LayerGroup#setCrosshairInteractive}.
 *
 * @typedef {object} CrosshairOptions
 * @property {string} [color] The crosshair colour, used for every
 *   reference line and for the slab edges, band and handles (defaults
 *   to '#FF7C1E').
 * @property {string} [centerColor] The colour of the crosshair's
 *   centre ring (defaults to the crosshair colour).
 */

// ESM module marker
export {};

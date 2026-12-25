/** The pixel scenes that can run behind a page. Each is its own file, loaded only by a page that shows it. */
export const scenes = {
  /** A lighthouse and an island, with a boat between them. */
  lighthouse: () => import("./lighthouse"),
  /** A skyline shaped like a candlestick chart, a bull and a bear, and a lark. */
  market: () => import("./market"),
  /** Data silos, a gym, and a freight train carrying equipment from one to the other. */
  freight: () => import("./freight"),
  /** Mountains with a runner, a camp and a pull-up bar. */
  trail: () => import("./trail"),
  /** A rocket pad and an observatory. */
  launch: () => import("./launch"),
};

export type SceneName = keyof typeof scenes;

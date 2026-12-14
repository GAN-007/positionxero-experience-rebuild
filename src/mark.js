// Reference mark is approximately 1.15:1, measured from its public SVG box.
export const MARK_WIDTH = 1.075;
export const MARK_HEIGHT = 0.935;
export const MARK_ASPECT = MARK_WIDTH / MARK_HEIGHT;
export const MARK_OUTLINE = Object.freeze([[-1,-1],[-1/3,-1],[0,-.5],[1/3,-1],[1,-1],[1/3,0],[1,1],[1/3,1],[0,.5],[-1/3,1],[-1,1],[-1/3,0]].map(p=>Object.freeze(p)));
export function markPoints(halfSize=1) { return MARK_OUTLINE.map(([x,y])=>[x*halfSize*MARK_WIDTH,y*halfSize*MARK_HEIGHT]); }

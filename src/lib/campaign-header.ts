export function campaignOverlapsHeader(heroTop: number, heroBottom: number, headerBottom: number) {
  return heroTop <= headerBottom && heroBottom > headerBottom;
}
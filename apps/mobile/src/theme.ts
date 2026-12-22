/*
 * packages/ui/src/styles의 token 가운데 native 화면이 쓰는 것만
 */
export const color = {
  backgroundGrey: "#101013", // --background-color-grey
  backgroundFloated: "#2c2c35", // --background-color-floated
  textPrimary: "#ffffff", // --text-color-primary
  textSecondary: "#9e9ea4", // --text-color-secondary
} as const;

export const text = {
  t4: { fontSize: 20, lineHeight: 29 },
  t5: { fontSize: 17, lineHeight: 25.5 },
  t6: { fontSize: 15, lineHeight: 22.5 },
} as const;

export const radius = {
  lg: 16,
} as const;

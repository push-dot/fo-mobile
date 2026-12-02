import { iosSheetButtonFill } from '@/theme/tokens'

export const sheetSecondaryFill = (ios: boolean, dark: boolean) => (ios && !dark ? iosSheetButtonFill : undefined)

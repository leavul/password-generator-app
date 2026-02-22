import { appTheme } from "@/assets/styles/appTheme";

export type PasswordStrengthLabel = undefined | 'TOO WEAK' | 'WEAK' | 'MEDIUM' | 'STRONG';
type StrengthConfig = {
    label: PasswordStrengthLabel,
    filledBarsCount: 1 | 2 | 3 | 4
    barsColor: string
}
export const strengthMap: Record<Exclude<PasswordStrengthLabel, undefined>, StrengthConfig> = {
    'TOO WEAK': {
        label: 'TOO WEAK',
        filledBarsCount: 1,
        barsColor: appTheme.danger
    },
    'WEAK': {
        label: 'WEAK',
        filledBarsCount: 2,
        barsColor: appTheme.warning
    },
    'MEDIUM': {
        label: 'MEDIUM',
        filledBarsCount: 3,
        barsColor: appTheme.warning
    },
    'STRONG': {
        label: 'STRONG',
        filledBarsCount: 4,
        barsColor: appTheme.success
    }
};

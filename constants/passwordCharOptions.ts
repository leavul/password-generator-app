export type PasswordCharKeyType = 'uppercase' | 'lowercase' | 'numbers' | 'symbols'
export type PasswordCharOptionsType = Record<PasswordCharKeyType, boolean>
export const PasswordCharOptionLabels: Record<PasswordCharKeyType, string> = {
    uppercase: 'Include Uppercase Letters',
    lowercase: 'Include Lowercase Letters',
    numbers: 'Include Numbers',
    symbols: 'Include Symbols',
}
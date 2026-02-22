export const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz"
export const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
export const NUMBER_CHARS = "0123456789"
export const SYMBOL_CHARS = "!@#$%^&*()-_=+[]{};:,.<>/?"

export type PasswordCharKeyType = 'hasLowercase' | 'hasUppercase' | 'hasNumbers' | 'hasSymbols'
export type PasswordCharOptionsType = Record<PasswordCharKeyType, boolean>
export const PasswordCharOptionLabels: Record<PasswordCharKeyType, string> = {
    hasLowercase: 'Include Lowercase Letters',
    hasUppercase: 'Include Uppercase Letters',
    hasNumbers: 'Include Numbers',
    hasSymbols: 'Include Symbols',
}
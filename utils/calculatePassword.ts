import { PasswordCharOptionsType } from "@/constants/passwordCharOptions"

const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz"
const NUMBER_CHARS = "0123456789"
const SYMBOL_CHARS = "!@#$%^&*()-_=+[]{};:,.<>/?"

interface CalculatePasswordProps {
    passwordCharOptions: PasswordCharOptionsType,
    characterLength: number
}
export const calculatePassword = ({ passwordCharOptions, characterLength }: CalculatePasswordProps): undefined | string => {
    const selectedCharSets: string[] = []

    if (passwordCharOptions['uppercase']) selectedCharSets.push(UPPERCASE_CHARS)
    if (passwordCharOptions['lowercase']) selectedCharSets.push(LOWERCASE_CHARS)
    if (passwordCharOptions['numbers']) selectedCharSets.push(NUMBER_CHARS)
    if (passwordCharOptions['symbols']) selectedCharSets.push(SYMBOL_CHARS)

    if (selectedCharSets.length === 0) return undefined

    if (characterLength < selectedCharSets.length) return undefined

    const generatedChars: string[] = []
    const allSelectedChars = selectedCharSets.join("")

    // Guarantee at least one char from every selected option
    selectedCharSets.forEach((charSet) => {
        generatedChars.push(charSet[Math.floor(Math.random() * charSet.length)])
    })

    for (let i = generatedChars.length; i < characterLength; i++) {
        generatedChars.push(allSelectedChars[Math.floor(Math.random() * allSelectedChars.length)])
    }

    // Shuffle so required characters are not always at the beginning
    for (let i = generatedChars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const temp = generatedChars[i]
        generatedChars[i] = generatedChars[j]
        generatedChars[j] = temp
    }

    return generatedChars.join("")
}
import { LOWERCASE_CHARS, NUMBER_CHARS, PasswordCharOptionsType, SYMBOL_CHARS, UPPERCASE_CHARS } from "@/constants/passwordCharOptions"

type GeneratePasswordPasswordProps = {
    selectedPasswordCharOptions: PasswordCharOptionsType,
    lengthOfPasswordToGenerate: number
}
export const generatePassword = ({ selectedPasswordCharOptions, lengthOfPasswordToGenerate }: GeneratePasswordPasswordProps): undefined | string => {
    const selectedCharSets: string[] = []

    if (selectedPasswordCharOptions.hasLowercase) selectedCharSets.push(LOWERCASE_CHARS)
    if (selectedPasswordCharOptions.hasUppercase) selectedCharSets.push(UPPERCASE_CHARS)
    if (selectedPasswordCharOptions.hasNumbers) selectedCharSets.push(NUMBER_CHARS)
    if (selectedPasswordCharOptions.hasSymbols) selectedCharSets.push(SYMBOL_CHARS)

    if (selectedCharSets.length === 0) return undefined

    if (lengthOfPasswordToGenerate < selectedCharSets.length) return undefined

    const generatedChars: string[] = []
    const allSelectedChars = selectedCharSets.join("")

    // Guarantee at least one char from every selected option
    selectedCharSets.forEach((charSet) => {
        generatedChars.push(charSet[Math.floor(Math.random() * charSet.length)])
    })

    for (let i = generatedChars.length; i < lengthOfPasswordToGenerate; i++) {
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
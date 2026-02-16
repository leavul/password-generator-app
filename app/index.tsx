import { appTheme } from "@/assets/styles/appTheme";
import homeStyles from "@/assets/styles/home.styles";
import ConfigurationSection from "@/components/ConfigurationSection";
import GeneratePasswordButton from "@/components/GeneratePasswordButton";
import PasswordSection from "@/components/PasswordSection";
import AppText from "@/components/ui/AppText";
import { useState } from "react";
import { StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz"
const NUMBER_CHARS = "0123456789"
const SYMBOL_CHARS = "!@#$%^&*()-_=+[]{};:,.<>/?"

export default function Index() {

  const [password, setPassword] = useState<undefined | string>(undefined)

  const [characterLength, setCharacterLength] = useState(12)

  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(false)

  const options = [includeUppercase, includeLowercase, includeNumbers, includeSymbols]
  const atLeastOneOptionSelected = options.some(Boolean)

  const generatePassword = () => {
    const selectedCharSets: string[] = []

    if (includeUppercase) selectedCharSets.push(UPPERCASE_CHARS)
    if (includeLowercase) selectedCharSets.push(LOWERCASE_CHARS)
    if (includeNumbers) selectedCharSets.push(NUMBER_CHARS)
    if (includeSymbols) selectedCharSets.push(SYMBOL_CHARS)

    if (selectedCharSets.length === 0) {
      setPassword(undefined)
      return
    }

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

    setPassword(generatedChars.join(""))
  }

  return (
    <View
      style={homeStyles.container}
    >
      <StatusBar barStyle={appTheme.statusBarStyle} />
      <SafeAreaView>
        <AppText style={homeStyles.title}>Password Generator</AppText>

        <PasswordSection
          password={password}
          characterLength={characterLength}
        />

        <ConfigurationSection
          characterLength={characterLength}
          onChangeCharacterLength={setCharacterLength}

          includeUppercase={includeUppercase}
          toggleIncludeUppercase={() => {
            setIncludeUppercase((prv) => !prv)
          }}

          includeLowercase={includeLowercase}
          toggleIncludeLowercase={() => {
            setIncludeLowercase((prv) => !prv)
          }}

          includeNumbers={includeNumbers}
          toggleIncludeNumbers={() => {
            setIncludeNumbers((prv) => !prv)
          }}

          includeSymbols={includeSymbols}
          toggleIncludeSymbols={() => {
            setIncludeSymbols((prv) => !prv)
          }}
        />

        <GeneratePasswordButton
          disabled={!atLeastOneOptionSelected}
          onPressGeneratePassword={generatePassword}
        />
      </SafeAreaView>
    </View>
  );
}

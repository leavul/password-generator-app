import { appTheme } from "@/assets/styles/appTheme";
import homeStyles from "@/assets/styles/home.styles";
import ConfigurationSection from "@/components/configurationSection/ConfigurationSection";
import GeneratePasswordButton from "@/components/GeneratePasswordButton";
import PasswordSection from "@/components/PasswordSection";
import AppText from "@/components/ui/AppText";
import { PasswordCharKeyType, PasswordCharOptionsType } from "@/constants/passwordCharOptions";
import { generatePassword } from "@/utils/generatePassword";
import { useState } from "react";
import { StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  const [generatedPassword, setGeneratedPassword] = useState<undefined | string>(undefined)

  const [lengthOfPasswordToGenerate, setLengthOfPasswordToGenerate] = useState(16)

  const [selectedPasswordCharOptions, setSelectedPasswordCharOptions] = useState<PasswordCharOptionsType>({
    hasLowercase: true,
    hasUppercase: true,
    hasNumbers: true,
    hasSymbols: true,
  })
  const hasSelectedPasswordChar = Object.values(selectedPasswordCharOptions).some(Boolean)

  const togglePasswordCharOption = (key: PasswordCharKeyType) => {
    setSelectedPasswordCharOptions(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleGeneratePassword = () => {
    if (!hasSelectedPasswordChar) {
      setGeneratedPassword(undefined)
      return
    }

    const generatedPassword = generatePassword({ selectedPasswordCharOptions, lengthOfPasswordToGenerate })
    setGeneratedPassword(generatedPassword)
  }

  return (
    <View
      style={homeStyles.container}
    >
      <StatusBar barStyle={appTheme.statusBarStyle} />
      <SafeAreaView>
        <AppText style={homeStyles.title}>Password Generator</AppText>

        <PasswordSection
          password={generatedPassword}
          passwordLength={lengthOfPasswordToGenerate}
        />

        <ConfigurationSection
          lengthOfPasswordToGenerate={lengthOfPasswordToGenerate}
          onChangeLengthOfPasswordToGenerate={setLengthOfPasswordToGenerate}
          selectedPasswordCharOptions={selectedPasswordCharOptions}
          togglePasswordCharOption={(option: PasswordCharKeyType) => togglePasswordCharOption(option)}
        />

        <GeneratePasswordButton
          disabled={!hasSelectedPasswordChar}
          onPressGeneratePassword={handleGeneratePassword}
        />
      </SafeAreaView>
    </View>
  );
}

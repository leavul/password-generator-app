import { appTheme } from "@/assets/styles/appTheme";
import homeStyles from "@/assets/styles/home.styles";
import ConfigurationSection from "@/components/ConfigurationSection/ConfigurationSection";
import GeneratePasswordButton from "@/components/GeneratePasswordButton";
import PasswordSection from "@/components/PasswordSection";
import AppText from "@/components/ui/AppText";
import { PasswordCharOptionsType, PasswordCharType } from "@/constants/passwordCharOptions";
import { calculatePassword } from "@/utils/calculatePassword";
import { useState } from "react";
import { StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  const [password, setPassword] = useState<undefined | string>(undefined)

  const [passwordLength, setPasswordLength] = useState(16)

  const [passwordCharOptions, setPasswordCharOptions] = useState<PasswordCharOptionsType>({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  })

  const hasSelectedPasswordChar = Object.values(passwordCharOptions).some(Boolean)

  const togglePasswordCharOption = (key: PasswordCharType) => {
    setPasswordCharOptions(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const generatePassword = () => {
    if (!hasSelectedPasswordChar) {
      setPassword(undefined)
      return
    }

    const calculatedPassword = calculatePassword({ passwordCharOptions, characterLength: passwordLength })
    setPassword(calculatedPassword)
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
          passwordLength={passwordLength}
        />

        <ConfigurationSection
          passwordLength={passwordLength}
          onChangeCharacterLength={setPasswordLength}

          includeUppercase={passwordCharOptions['uppercase']}
          toggleIncludeUppercase={() => togglePasswordCharOption('uppercase')}

          includeLowercase={passwordCharOptions['lowercase']}
          toggleIncludeLowercase={() => togglePasswordCharOption('lowercase')}

          includeNumbers={passwordCharOptions['numbers']}
          toggleIncludeNumbers={() => togglePasswordCharOption('numbers')}

          includeSymbols={passwordCharOptions['symbols']}
          toggleIncludeSymbols={() => togglePasswordCharOption('symbols')}
        />

        <GeneratePasswordButton
          disabled={!hasSelectedPasswordChar}
          onPressGeneratePassword={generatePassword}
        />
      </SafeAreaView>
    </View>
  );
}

import { appTheme } from "@/assets/styles/appTheme";
import homeStyles from "@/assets/styles/home.styles";
import ConfigurationSection from "@/components/ConfigurationSection";
import GeneratePasswordButton from "@/components/GeneratePasswordButton";
import PasswordSection from "@/components/PasswordSection";
import AppText from "@/components/ui/AppText";
import { useState } from "react";
import { StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  const [password, setPassword] = useState<undefined | string>(undefined)

  const [characterLength, setCharacterLength] = useState(12)
  const [includeUppercase, setIncludeUppercase] = useState(true)
  const [includeLowercase, setIncludeLowercase] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(false)

  const generatePassword = () => {
    setPassword('ALBARAA')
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

        <GeneratePasswordButton onPressGeneratePassword={generatePassword} />
      </SafeAreaView>
    </View>
  );
}

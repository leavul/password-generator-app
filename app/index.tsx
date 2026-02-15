import { appTheme } from "@/assets/styles/appTheme";
import homeStyles from "@/assets/styles/home.styles";
import ConfigurationSection from "@/components/ConfigurationSection";
import PasswordSection from "@/components/PasswordSection";
import AppText from "@/components/ui/AppText";
import { StatusBar, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  return (
    <View
      style={homeStyles.container}
    >
      <StatusBar barStyle={appTheme.statusBarStyle} />
      <SafeAreaView>
        <AppText style={homeStyles.title}>Password Generator</AppText>

        < PasswordSection />

        <ConfigurationSection />
      </SafeAreaView>
    </View>
  );
}

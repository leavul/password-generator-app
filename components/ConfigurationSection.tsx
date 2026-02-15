import { appTheme } from '@/assets/styles/appTheme';
import homeStyles from '@/assets/styles/home.styles';
import { Fontisto } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { TouchableOpacity, View } from 'react-native';
import AppText from './ui/AppText';

interface ConfigurationSectionProps {
    characterLength: number
    onChangeCharacterLength: (number: number) => void

    includeUppercase: boolean
    toggleIncludeUppercase: () => void

    includeLowercase: boolean
    toggleIncludeLowercase: () => void

    includeNumbers: boolean
    toggleIncludeNumbers: () => void

    includeSymbols: boolean
    toggleIncludeSymbols: () => void
}
export default function ConfigurationSection({
    characterLength,
    onChangeCharacterLength,

    includeUppercase,
    toggleIncludeUppercase,

    includeLowercase,
    toggleIncludeLowercase,

    includeNumbers,
    toggleIncludeNumbers,

    includeSymbols,
    toggleIncludeSymbols,
}: ConfigurationSectionProps) {
    const enabledOptionsCount = [
        includeUppercase,
        includeLowercase,
        includeNumbers,
        includeSymbols,
    ].filter(Boolean).length

    interface StrengthConfig { label: string, filledBars: number, barColor: string }

    const getStrengthConfig = (): StrengthConfig => {
        if (enabledOptionsCount === 0) {
            return {
                label: "",
                filledBars: 0,
                barColor: 'transparent'
            }
        }

        let score = 0
        if (characterLength >= 8) score += 1
        if (characterLength >= 12) score += 1
        if (characterLength >= 16) score += 1

        score += enabledOptionsCount

        if (score <= 2) {
            return {
                label: "TOO WEAK!",
                filledBars: 1,
                barColor: appTheme.danger,
            }
        }

        if (score <= 4) {
            return {
                label: "WEAK",
                filledBars: 2,
                barColor: appTheme.warning,
            }
        }

        if (score <= 5) {
            return {
                label: "MEDIUM",
                filledBars: 3,
                barColor: appTheme.warning,
            }
        }

        return {
            label: "STRONG",
            filledBars: 4,
            barColor: appTheme.success,
        }
    }

    const strengthConfig: StrengthConfig = getStrengthConfig()

    const RenderCheckBox = ({
        label,
        isEnabled,
        onPress
    }: {
        label: string,
        isEnabled: boolean,
        onPress: () => void
    }) => (
        < View style={homeStyles.optionContainer} >
            <TouchableOpacity activeOpacity={0.6} onPress={onPress}>
                <View style={[homeStyles.checkBox, isEnabled && homeStyles.enabledBox]}>
                    {isEnabled && (
                        <Fontisto name="check" size={13} color={appTheme.background} />
                    )}
                </View>
            </TouchableOpacity>
            <AppText style={homeStyles.optionText}>{label}</AppText>
        </View >
    )

    return (
        // configuration section
        <View style={homeStyles.section}>
            {/* length section */}
            <View style={homeStyles.lengthSection}>
                <View style={homeStyles.lengthHeader}>
                    <AppText style={[homeStyles.lengthTitle]}>Character Length</AppText>
                    <AppText style={homeStyles.lengthNumber}>{characterLength}</AppText>
                </View>
                <Slider
                    minimumValue={0}
                    lowerLimit={8}
                    step={1}
                    maximumValue={20}
                    minimumTrackTintColor={appTheme.primary}
                    maximumTrackTintColor={appTheme.background}
                    thumbTintColor={appTheme.text}
                    value={characterLength}
                    onValueChange={onChangeCharacterLength}
                />
            </View>

            {/* options section */}
            <View style={homeStyles.optionsSection}>
                {/* include uppercase option */}
                <RenderCheckBox
                    label='Include Uppercase Letters'
                    isEnabled={includeUppercase}
                    onPress={toggleIncludeUppercase}
                />

                {/* include lowercase option */}
                <RenderCheckBox
                    label='Include Lowercase Letters'
                    isEnabled={includeLowercase}
                    onPress={toggleIncludeLowercase}
                />

                {/* include numbers option */}
                <RenderCheckBox
                    label='Include Numbers'
                    isEnabled={includeNumbers}
                    onPress={toggleIncludeNumbers}
                />

                {/* include symbols option */}
                <RenderCheckBox
                    label='Include Symbols'
                    isEnabled={includeSymbols}
                    onPress={toggleIncludeSymbols}
                />
            </View>
            {/* strength section */}
            <View style={homeStyles.strengthSection}>
                <View style={homeStyles.strengthHeader}>
                    <AppText style={homeStyles.strengthTitle}>STRENGTH:</AppText>
                    <View style={homeStyles.strengthRight}>
                        <AppText style={homeStyles.strengthText}>{strengthConfig.label}</AppText>
                        <View style={homeStyles.barContainer}>
                            {[0, 1, 2, 3].map((barIndex) => (
                                <View
                                    key={barIndex}
                                    style={[
                                        homeStyles.bar,
                                        barIndex < strengthConfig.filledBars && {
                                            backgroundColor: strengthConfig.barColor, borderColor: strengthConfig.barColor
                                        }
                                    ]}
                                />
                            ))}
                        </View>
                    </View>
                </View>
            </View>
        </View >
    )
}

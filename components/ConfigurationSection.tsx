import { appTheme } from '@/assets/styles/appTheme';
import homeStyles from '@/assets/styles/home.styles';
import { FontAwesome5, Fontisto } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import AppText from './ui/AppText';

export default function ConfigurationSection() {

    const [characterLength, setCharacterLength] = useState(12)

    const [includeUppercase, setIncludeUppercase] = useState(true)
    const [includeLowercase, setIncludeLowercase] = useState(true)
    const [includeNumbers, setIncludeNumbers] = useState(true)
    const [includeSymbols, setIncludeSymbols] = useState(false)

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
            <TouchableOpacity onPress={onPress}>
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
                    onValueChange={setCharacterLength}
                />
            </View>

            {/* options section */}
            <View style={homeStyles.optionsSection}>
                {/* include uppercase option */}
                <RenderCheckBox
                    label='Include Uppercase Letters'
                    isEnabled={includeUppercase}
                    onPress={() => {
                        setIncludeUppercase((prv) => !prv)
                    }}
                />

                {/* include lowercase option */}
                <RenderCheckBox
                    label='Include Lowercase Letters'
                    isEnabled={includeLowercase}
                    onPress={() => {
                        setIncludeLowercase((prv) => !prv)
                    }}
                />

                {/* include numbers option */}
                <RenderCheckBox
                    label='Include Numbers'
                    isEnabled={includeNumbers}
                    onPress={() => {
                        setIncludeNumbers((prv) => !prv)
                    }}
                />

                {/* include symbols option */}
                <RenderCheckBox
                    label='Include Symbols'
                    isEnabled={includeSymbols}
                    onPress={() => {
                        setIncludeSymbols((prv) => !prv)
                    }}
                />
            </View>
            {/* strength section */}
            <View style={homeStyles.strengthSection}>
                <View style={homeStyles.strengthHeader}>
                    <AppText style={homeStyles.strengthTitle}>STRENGTH:</AppText>
                    <View style={homeStyles.strengthRight}>
                        <AppText style={homeStyles.strengthText}>MEDIUM</AppText>
                        <View style={homeStyles.barContainer}>
                            <View style={[homeStyles.bar, homeStyles.completedBar]} />
                            <View style={[homeStyles.bar, homeStyles.completedBar]} />
                            <View style={[homeStyles.bar, homeStyles.completedBar]} />
                            <View style={homeStyles.bar} />
                        </View>
                    </View>
                </View>
            </View>

            {/* generate button */}
            <TouchableOpacity onPress={() => { }}>
                <View style={homeStyles.btn}>
                    <View style={homeStyles.btnContent}>
                        <AppText style={homeStyles.btnText}>GENERATE</AppText>
                        <FontAwesome5 name="arrow-right" size={16} color={appTheme.background} />
                    </View>
                </View>
            </TouchableOpacity >
        </View >
    )
}

import { appTheme } from '@/assets/styles/appTheme'
import homeStyles from '@/assets/styles/home.styles'
import Slider from '@react-native-community/slider'
import React from 'react'
import { View } from 'react-native'
import AppText from '../ui/AppText'

interface PasswordLengthSectionProps {
    lengthOfPasswordToGenerate: number,
    onChangeLengthOfPasswordToGenerate: (number: number) => void
}
export default function PasswordLengthSection({ lengthOfPasswordToGenerate, onChangeLengthOfPasswordToGenerate }: PasswordLengthSectionProps) {
    return (
        <View style={homeStyles.lengthSection}>
            <View style={homeStyles.lengthHeader}>
                <AppText style={[homeStyles.lengthTitle]}>PASSWORD LENGTH:</AppText>
                <AppText style={homeStyles.lengthNumber}>{lengthOfPasswordToGenerate}</AppText>
            </View>
            <Slider
                minimumValue={0}
                lowerLimit={8}
                step={1}
                maximumValue={20}
                minimumTrackTintColor={appTheme.primary}
                maximumTrackTintColor={appTheme.background}
                thumbTintColor={appTheme.text}
                value={lengthOfPasswordToGenerate}
                onValueChange={onChangeLengthOfPasswordToGenerate}
            />
        </View>
    )
}
import homeStyles from '@/assets/styles/home.styles'
import { PasswordCharOptionsType } from '@/constants/passwordCharOptions'
import { strengthMap } from '@/constants/passwordStrength'
import { getPasswordStrengthLabel } from '@/utils/getPasswordStrengthLabel'
import React from 'react'
import { View } from 'react-native'
import AppText from '../ui/AppText'

interface PasswordStrengthCard {
    lengthOfPasswordToGenerate: number,
    selectedPasswordCharOptions: PasswordCharOptionsType
}
export default function PasswordStrengthCard({ lengthOfPasswordToGenerate, selectedPasswordCharOptions }: PasswordStrengthCard) {
    const strengthLabel = getPasswordStrengthLabel({
        passwordLength: lengthOfPasswordToGenerate,
        selectedPasswordCharOptions
    });

    const strengthConfig =
        strengthLabel
            ? strengthMap[strengthLabel]
            : {
                label: undefined,
                filledBarsCount: 0,
                barsColor: undefined
            };

    return (
        <View style={homeStyles.strengthSection}>
            <View style={homeStyles.strengthHeader}>
                <AppText style={homeStyles.strengthTitle}>STRENGTH:</AppText>

                <View style={homeStyles.strengthRight}>
                    <AppText style={homeStyles.strengthText}>
                        {strengthConfig.label}
                    </AppText>

                    <View style={homeStyles.barContainer}>
                        {[0, 1, 2, 3].map((barIndex) => (
                            <View
                                key={barIndex}
                                style={[
                                    homeStyles.bar,
                                    barIndex < strengthConfig.filledBarsCount && {
                                        backgroundColor: strengthConfig.barsColor,
                                        borderColor: strengthConfig.barsColor
                                    }
                                ]}
                            />
                        ))}
                    </View>
                </View>
            </View>
        </View>
    );
}
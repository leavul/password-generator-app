import { appTheme } from '@/assets/styles/appTheme'
import homeStyles from '@/assets/styles/home.styles'
import React from 'react'
import { View } from 'react-native'
import AppText from '../ui/AppText'

interface StrengthCardProps {
    enabledOptionsCount: number
    passwordLength: number
}
export default function PasswordStrengthCard({ enabledOptionsCount, passwordLength }: StrengthCardProps) {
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
        if (passwordLength >= 8) score += 1
        if (passwordLength >= 12) score += 1
        if (passwordLength >= 16) score += 1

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

    return (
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
    )
}

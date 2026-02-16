import { appTheme } from '@/assets/styles/appTheme'
import homeStyles from '@/assets/styles/home.styles'
import { FontAwesome5 } from '@expo/vector-icons'
import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import AppText from './ui/AppText'

interface GeneratePasswordButtonProps {
    disabled: boolean
    onPressGeneratePassword: () => void
}
const GeneratePasswordButton = ({ onPressGeneratePassword, disabled }: GeneratePasswordButtonProps) => {
    return (
        <View style={[
            homeStyles.section,
            homeStyles.generatePasswordSection,
            disabled && homeStyles.disabledBtn
        ]}>
            <TouchableOpacity disabled={disabled} activeOpacity={0.6} onPress={onPressGeneratePassword}>
                <View style={homeStyles.btn}>
                    <View style={homeStyles.btnContent}>
                        <AppText style={homeStyles.btnText}>GENERATE</AppText>
                        <FontAwesome5 name="arrow-right" size={16} color={appTheme.background} />
                    </View>
                </View>
            </TouchableOpacity >
        </View>
    )
}

export default GeneratePasswordButton
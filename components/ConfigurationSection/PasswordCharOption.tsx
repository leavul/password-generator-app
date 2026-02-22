import { appTheme } from '@/assets/styles/appTheme'
import homeStyles from '@/assets/styles/home.styles'
import { Fontisto } from '@expo/vector-icons'
import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import AppText from '../ui/AppText'


interface PasswordCharOption {
    label: string
    isEnabled: boolean
    onPress: () => void
}
export default function PasswordCharOption({ label, isEnabled, onPress }: PasswordCharOption) {
    return (
        < View style={homeStyles.passwordCharOptionContainer} >
            <TouchableOpacity activeOpacity={0.6} onPress={onPress}>
                <View style={[homeStyles.checkBox, isEnabled && homeStyles.enabledCheckBox]}>
                    {isEnabled && (
                        <Fontisto name="check" size={13} color={appTheme.background} />
                    )}
                </View>
            </TouchableOpacity>
            <AppText style={homeStyles.passwordCharOptionText}>{label}</AppText>
        </View>
    )
}


import { appTheme } from '@/assets/styles/appTheme'
import homeStyles from '@/assets/styles/home.styles'
import { Fontisto } from '@expo/vector-icons'
import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import AppText from './ui/AppText'

export default function PasswordSection() {
    return (
        <View style={homeStyles.section}>
            <View style={homeStyles.passwordSection}>
                <View style={homeStyles.passwordTextContainer}>
                    <AppText
                        style={homeStyles.passwordText}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                    >
                        PTx1f5DaFXPTx1f5DaFX
                    </AppText>
                </View>
                {/* I use TouchableOpacity onPress instead of the icon because I prefer its activeOpacity */}
                <TouchableOpacity onPress={() => { }}>
                    <Fontisto name="copy" size={24} color={appTheme.primary} />
                </TouchableOpacity>
            </View>
        </View>
    )
}


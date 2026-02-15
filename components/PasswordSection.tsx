import { appTheme } from '@/assets/styles/appTheme'
import homeStyles from '@/assets/styles/home.styles'
import { Fontisto } from '@expo/vector-icons'
import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import AppText from './ui/AppText'

export default function PasswordSection() {
    return (
        <View style={homeStyles.section}>
            <View style={homeStyles.passwordContainer}>
                <AppText style={homeStyles.passwordText}>PTx1f5DaFX</AppText>
                {/* I use TouchableOpacity onPress instead of the icon because I prefer its activeOpacity */}
                <TouchableOpacity onPress={() => { }}>
                    <Fontisto name="copy" size={24} color={appTheme.primary} />
                </TouchableOpacity>
            </View>
        </View>
    )
}


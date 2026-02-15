import { appTheme } from '@/assets/styles/appTheme'
import homeStyles from '@/assets/styles/home.styles'
import { Fontisto } from '@expo/vector-icons'
import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import AppText from './ui/AppText'

interface PasswordSectionProps {
    password: undefined | string
    characterLength: number
}
export default function PasswordSection({ password, characterLength }: PasswordSectionProps) {
    return (
        <View style={homeStyles.section}>
            <View style={homeStyles.passwordSection}>
                <View style={homeStyles.passwordTextContainer}>
                    <AppText
                        style={[
                            homeStyles.passwordText,
                            !password && homeStyles.emptyPasswordText
                        ]}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                    >
                        {password ?? '*'.repeat(characterLength)}
                    </AppText>
                </View>
                {/* I use TouchableOpacity onPress instead of the icon because I prefer its activeOpacity */}
                <TouchableOpacity activeOpacity={0.6} onPress={() => { }}>
                    <Fontisto name="copy" size={24} color={appTheme.primary} />
                </TouchableOpacity>
            </View>
        </View>
    )
}


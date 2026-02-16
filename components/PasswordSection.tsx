import { appTheme } from '@/assets/styles/appTheme'
import homeStyles from '@/assets/styles/home.styles'
import { Fontisto } from '@expo/vector-icons'
import * as Clipboard from 'expo-clipboard'
import React from 'react'
import { Alert, TouchableOpacity, View } from 'react-native'
import AppText from './ui/AppText'

interface PasswordSectionProps {
    password: undefined | string
    passwordLength: number
}
export default function PasswordSection({ password, passwordLength }: PasswordSectionProps) {
    const handleCopyPassword = async () => {
        if (!password) {
            Alert.alert('Generate a password first')
            return
        }

        try {
            await Clipboard.setStringAsync(password)
            Alert.alert('Password copied to clipboard')
        } catch {
            Alert.alert('Could not copy password')
        }
    }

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
                        {password ?? '*'.repeat(passwordLength)}
                    </AppText>
                </View>
                {/* I use TouchableOpacity onPress instead of the icon because I prefer its activeOpacity */}
                <TouchableOpacity activeOpacity={0.6} onPress={handleCopyPassword}>
                    <Fontisto name="copy" size={24} color={appTheme.primary} />
                </TouchableOpacity>
            </View>
        </View>
    )
}
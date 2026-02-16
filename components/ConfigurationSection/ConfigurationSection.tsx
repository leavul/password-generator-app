import homeStyles from '@/assets/styles/home.styles';
import { View } from 'react-native';
import PasswordCharOption from './PasswordCharOption';
import PasswordLengthSlider from './PasswordLengthSlider';
import PasswordStrengthCard from './PasswordStrengthCard';

interface ConfigurationSectionProps {
    passwordLength: number
    onChangeCharacterLength: (number: number) => void

    includeUppercase: boolean
    toggleIncludeUppercase: () => void

    includeLowercase: boolean
    toggleIncludeLowercase: () => void

    includeNumbers: boolean
    toggleIncludeNumbers: () => void

    includeSymbols: boolean
    toggleIncludeSymbols: () => void
}
export default function ConfigurationSection({
    passwordLength,
    onChangeCharacterLength,

    includeUppercase,
    toggleIncludeUppercase,

    includeLowercase,
    toggleIncludeLowercase,

    includeNumbers,
    toggleIncludeNumbers,

    includeSymbols,
    toggleIncludeSymbols,
}: ConfigurationSectionProps) {

    const enabledOptionsCount = [
        includeUppercase,
        includeLowercase,
        includeNumbers,
        includeSymbols,
    ].filter(Boolean).length

    return (
        // configuration section
        <View style={homeStyles.section}>
            {/* password length slider */}
            <PasswordLengthSlider
                passwordLength={passwordLength}
                onChangeCharacterLength={onChangeCharacterLength}
            />

            {/* password char options */}
            <View style={homeStyles.passwordCharOptionsSection}>
                {/* include uppercase */}
                <PasswordCharOption
                    label='Include Uppercase Letters'
                    isEnabled={includeUppercase}
                    onPress={toggleIncludeUppercase}
                />

                {/* include lowercase */}
                <PasswordCharOption
                    label='Include Lowercase Letters'
                    isEnabled={includeLowercase}
                    onPress={toggleIncludeLowercase}
                />

                {/* include numbers */}
                <PasswordCharOption
                    label='Include Numbers'
                    isEnabled={includeNumbers}
                    onPress={toggleIncludeNumbers}
                />

                {/* include symbols */}
                <PasswordCharOption
                    label='Include Symbols'
                    isEnabled={includeSymbols}
                    onPress={toggleIncludeSymbols}
                />
            </View>

            {/* password strength card */}
            <PasswordStrengthCard
                enabledOptionsCount={enabledOptionsCount}
                passwordLength={passwordLength}
            />
        </View >
    )
}

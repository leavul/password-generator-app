import homeStyles from '@/assets/styles/home.styles';
import { PasswordCharKeyType, PasswordCharOptionLabels, PasswordCharOptionsType } from '@/constants/passwordCharOptions';
import { View } from 'react-native';
import PasswordCharOption from './PasswordCharOption';
import PasswordLengthSlider from './PasswordLengthSlider';
import PasswordStrengthCard from './PasswordStrengthCard';

interface ConfigurationSectionProps {
    passwordLength: number
    onChangeCharacterLength: (number: number) => void
    passwordCharOptions: PasswordCharOptionsType
    togglePasswordCharOption: (option: PasswordCharKeyType) => void
}
export default function ConfigurationSection({
    passwordLength,
    onChangeCharacterLength,
    passwordCharOptions,
    togglePasswordCharOption
}: ConfigurationSectionProps) {

    const enabledOptionsCount = Object.values(passwordCharOptions).filter(Boolean).length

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

                {(Object.keys(passwordCharOptions) as PasswordCharKeyType[]).map((option: PasswordCharKeyType) => {
                    const label = PasswordCharOptionLabels[option]
                    return (
                        <PasswordCharOption
                            key={option}
                            label={label}
                            isEnabled={passwordCharOptions[option]}
                            onPress={() => togglePasswordCharOption(option)}
                        />
                    )
                })}
            </View>

            {/* password strength card */}
            <PasswordStrengthCard
                enabledOptionsCount={enabledOptionsCount}
                passwordLength={passwordLength}
            />
        </View >
    )
}

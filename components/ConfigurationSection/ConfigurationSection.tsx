import homeStyles from '@/assets/styles/home.styles';
import { PasswordCharKeyType, PasswordCharOptionLabels, PasswordCharOptionsType } from '@/constants/passwordCharOptions';
import { View } from 'react-native';
import { PasswordCharOption, PasswordLengthSection, PasswordStrengthCard } from '.';

interface ConfigurationSectionProps {
    lengthOfPasswordToGenerate: number,
    onChangeLengthOfPasswordToGenerate: (value: number) => void
    selectedPasswordCharOptions: PasswordCharOptionsType
    togglePasswordCharOption: (option: PasswordCharKeyType) => void
}
export default function ConfigurationSection({
    lengthOfPasswordToGenerate,
    onChangeLengthOfPasswordToGenerate,
    selectedPasswordCharOptions,
    togglePasswordCharOption
}: ConfigurationSectionProps) {

    return (
        // configuration section
        <View style={homeStyles.section}>
            {/* password length slider */}
            <PasswordLengthSection
                lengthOfPasswordToGenerate={lengthOfPasswordToGenerate}
                onChangeLengthOfPasswordToGenerate={onChangeLengthOfPasswordToGenerate}
            />

            {/* password char options */}
            <View style={homeStyles.passwordCharOptionsSection}>

                {(Object.keys(selectedPasswordCharOptions) as PasswordCharKeyType[]).map((option: PasswordCharKeyType) => {
                    const label = PasswordCharOptionLabels[option]
                    return (
                        <PasswordCharOption
                            key={option}
                            label={label}
                            isEnabled={selectedPasswordCharOptions[option]}
                            onPress={() => togglePasswordCharOption(option)}
                        />
                    )
                })}
            </View>

            {/* password strength card */}
            <PasswordStrengthCard
                lengthOfPasswordToGenerate={lengthOfPasswordToGenerate}
                selectedPasswordCharOptions={selectedPasswordCharOptions}
            />
        </View >
    )
}

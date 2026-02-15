import homeStyles from '@/assets/styles/home.styles'
import { Text, TextProps } from 'react-native'

export default function AppText({ style, children, ...rest }: TextProps) {
  return (
    <Text
      style={[homeStyles.appText, style]}
      {...rest}
    >
      {children}
    </Text>
  )
}
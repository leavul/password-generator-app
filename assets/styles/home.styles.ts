import { StyleSheet } from "react-native";
import { appTheme } from "./appTheme";

const homeStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: appTheme.background,
    },
    title: {
        color: appTheme.textMuted,
        fontSize: 18,
        textAlign: 'center',
        marginTop: 48
    },
    section: {
        backgroundColor: appTheme.surface,
        paddingVertical: 24,
        paddingHorizontal: 16,
        marginTop: 16,
        marginHorizontal: 18
    },
    passwordContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    passwordText: {
        fontSize: 24,
        color: appTheme.text
    },
    appText: {}

})

export default homeStyles
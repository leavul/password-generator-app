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
        paddingHorizontal: 20,
        marginTop: 20,
        marginHorizontal: 18
    },
    passwordSection: {
        height: 40,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 32,
    },
    passwordTextContainer: {
        flex: 1,
    },
    passwordText: {
        fontSize: 28,
        color: appTheme.text
    },
    emptyPasswordText: {
        color: appTheme.textMuted
    },
    lengthSection: {
        gap: 12
    },
    lengthHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    lengthTitle: {
        fontSize: 20,
        color: appTheme.text
    },
    lengthNumber: {
        fontSize: 28,
        color: appTheme.primary
    },
    passwordCharOptionsSection: {
        marginVertical: 24,
        gap: 20
    },
    passwordCharOptionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 24
    },
    checkBox: {
        width: 25,
        height: 25,
        borderWidth: 3,
        borderColor: appTheme.text
    },
    enabledCheckBox: {
        backgroundColor: appTheme.primary,
        borderWidth: 0,
        borderColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center'
    },
    passwordCharOptionText: {
        fontSize: 18,
        color: appTheme.text
    },
    strengthSection: {
        paddingVertical: 16,
        paddingHorizontal: 20,
        marginTop: 20,
        backgroundColor: appTheme.background,
    },
    strengthHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    strengthTitle: {
        color: appTheme.textMuted,
        fontSize: 18,
    },
    strengthRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    strengthText: {
        color: appTheme.text,
        fontSize: 18,
    },
    barContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    bar: {
        height: 30,
        width: 13,
        borderWidth: 3,
        borderColor: appTheme.text
    },
    generatePasswordSection: {
        marginTop: 0,
        paddingTop: 0
    },
    btn: {
        width: '100%',
        backgroundColor: appTheme.primary,
        paddingVertical: 20,
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center'
    },
    disabledBtn: {
        opacity: 0.6
    },
    btnContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 18,
    },
    btnText: {
        color: appTheme.background,
        fontSize: 20,
    },
    appText: {
        fontFamily: 'RobotoMono-Bold',
        letterSpacing: -0.3
    }

})

export default homeStyles
export interface ColorScheme {
    background: string;
    surface: string;
    text: string;
    textMuted: string;
    primary: string;
    success: string;
    warning: string;
    danger: string;
    statusBarStyle: "light-content";
}

export const appTheme: ColorScheme = {
    background: "#131219",
    surface: "#24232B",
    text: "#f1f5f9",
    textMuted: "#828093",
    primary: "#A3FFB1",
    success: "#34d399",
    warning: "#F8CC65",
    danger: "#f87171",
    statusBarStyle: "light-content" as const,
};
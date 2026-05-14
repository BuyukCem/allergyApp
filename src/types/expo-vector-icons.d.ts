// Declaration for @expo/vector-icons to satisfy TypeScript module resolution
declare module '@expo/vector-icons' {
    import { IconProps } from 'react-native-vector-icons/Icon';
    export const Ionicons: React.ComponentType<IconProps>;
    export const MaterialIcons: React.ComponentType<IconProps>;
    // Add other icon sets as needed
}

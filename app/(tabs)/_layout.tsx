import { NativeTabs, Icon, Label, VectorIcon } from 'expo-router/unstable-native-tabs';
import { Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
    return (
        <NativeTabs>
            <NativeTabs.Trigger name="index">
                <Label>Home</Label>
                {Platform.select({
                    ios: <Icon sf={{ default: 'house', selected: 'house.fill' }} />,
                    android: <Icon src={<VectorIcon family={Ionicons} name="home" />} />,
                })}
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="history">
                <Label>History</Label>
                {Platform.select({
                    ios: <Icon sf={{ default: 'clock', selected: 'clock.fill' }} />,
                    android: <Icon src={<VectorIcon family={Ionicons} name="time" />} />,
                })}
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="stats">
                <Label>Stats</Label>
                {Platform.select({
                    ios: <Icon sf={{ default: 'chart.bar', selected: 'chart.bar.fill' }} />,
                    android: <Icon src={<VectorIcon family={Ionicons} name="stats-chart" />} />,
                })}
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="settings">
                <Label>Settings</Label>
                {Platform.select({
                    ios: <Icon sf={{ default: 'gearshape', selected: 'gearshape.fill' }} />,
                    android: <Icon src={<VectorIcon family={Ionicons} name="settings" />} />,
                })}
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}

import { NativeTabs, Icon, Label, VectorIcon } from 'expo-router/unstable-native-tabs';
import { Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

export default function TabLayout() {
    const { t } = useTranslation();

    return (
        <NativeTabs>
            <NativeTabs.Trigger name="index">
                <Label>{t('tabs.home')}</Label>
                {Platform.select({
                    ios: <Icon sf={{ default: 'house', selected: 'house.fill' }} />,
                    // @ts-ignore
                    android: <Icon family={Ionicons} name="home" />,
                })}
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="stats">
                <Label>{t('tabs.stats')}</Label>
                {Platform.select({
                    ios: <Icon sf={{ default: 'chart.xyaxis.line', selected: 'chart.xyaxis.line' }} />,
                    // @ts-ignore
                    android: <Icon family={Ionicons} name="stats-chart" />,
                })}
            </NativeTabs.Trigger>

            <NativeTabs.Trigger name="settings">
                <Label>{t('tabs.settings')}</Label>
                {Platform.select({
                    ios: <Icon sf={{ default: 'gearshape', selected: 'gearshape.fill' }} />,
                    // @ts-ignore
                    android: <Icon family={Ionicons} name="settings" />,
                })}
            </NativeTabs.Trigger>
        </NativeTabs>
    );
}

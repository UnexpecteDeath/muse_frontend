import { NativeTabs } from 'expo-router/native-tabs';

import { Colors, Gradients } from '@/constants/theme';

const tabs = [
  { name: 'index', title: 'Календарь', icon: 'calendar' },
  { name: 'ideas', title: 'Идеи', icon: 'lightbulb' },
  { name: 'projects', title: 'Проекты', icon: 'folder' },
  { name: 'archive', title: 'Архив', icon: 'archivebox' },
  { name: 'builder', title: 'Конструктор', icon: 'square.and.pencil' },
] as const;

const contentStyle = { backgroundColor: Colors.lavenderLight, backgroundImage: Gradients.lavender };

export default function TabLayout() {
  return (
    <NativeTabs
      tintColor={Colors.plum}
      iconColor={{ default: Colors.textSecondary, selected: Colors.plum }}
      labelStyle={{
        default: { color: Colors.textSecondary },
        selected: { color: Colors.plum, fontWeight: '600' },
      }}>
      {tabs.map(({ name, title, icon }) => (
        <NativeTabs.Trigger key={name} name={name} contentStyle={contentStyle}>
          <NativeTabs.Trigger.Icon sf={icon} />
          <NativeTabs.Trigger.Label>{title}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}

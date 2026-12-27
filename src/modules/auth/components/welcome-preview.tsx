import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { Colors, Radii } from '@/constants/theme';
import { AppText } from '@/shared/ui';

const days = [
  ['Ср', '16'],
  ['Чт', '17'],
  ['Пт', '18'],
  ['Сб', '19'],
] as const;

function CalendarCard() {
  return (
    <View style={styles.calendar}>
      <AppText variant="sectionTitle" allowFontScaling={false} style={styles.month}>
        Декабрь
      </AppText>
      <View style={styles.days}>
        {days.map(([day, date]) => (
          <View key={date} style={[styles.day, date === '18' && styles.highlight]}>
            <AppText allowFontScaling={false} style={styles.weekday}>{day}</AppText>
            <AppText variant="cardTitle" allowFontScaling={false} style={styles.date}>
              {date}
            </AppText>
          </View>
        ))}
      </View>
    </View>
  );
}

function IdeaCard() {
  return (
    <View style={styles.idea}>
      <View style={styles.ideaHeader}>
        <Image source={require('../assets/lightbulb.svg')} style={styles.bulb} />
        <AppText variant="caption" color="plum" allowFontScaling={false} style={styles.ideaLabel}>
          Идея
        </AppText>
      </View>
      <AppText
        variant="cardTitle"
        allowFontScaling={false}
        adjustsFontSizeToFit
        numberOfLines={2}
        style={styles.ideaTitle}>
        Один день из{'\n'}жизни фотографа
      </AppText>
    </View>
  );
}

function TaskCard() {
  return (
    <View style={styles.task}>
      <View style={styles.badge}>
        <View style={styles.check} />
      </View>
      <View style={styles.taskContent}>
        <AppText variant="cardTitle" allowFontScaling={false} adjustsFontSizeToFit numberOfLines={1}>
          Отобрать фото для поста
        </AppText>
        <AppText variant="secondary" allowFontScaling={false} style={styles.author}>
          Анна / Фотограф
        </AppText>
      </View>
      <AppText variant="secondary" color="plum" allowFontScaling={false}>11:30</AppText>
    </View>
  );
}

export function WelcomePreview() {
  return (
    <View style={styles.preview} pointerEvents="none" aria-hidden>
      <View style={styles.row}>
        <View style={styles.column}>
          <CalendarCard />
          <IdeaCard />
        </View>
        <Image source={require('../assets/signin.png')} contentFit="cover" style={styles.photo} />
      </View>
      <TaskCard />
    </View>
  );
}

const styles = StyleSheet.create({
  preview: { gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  column: { flex: 179, gap: 10 },
  photo: { flex: 164, height: 218, borderRadius: 22 },
  calendar: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    padding: 12,
    gap: 10,
  },
  month: { fontSize: 19, lineHeight: 23 },
  days: { flexDirection: 'row', gap: 4 },
  day: {
    flex: 1,
    height: 50,
    borderRadius: Radii.pill,
    backgroundColor: Colors.lavenderSoft,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  highlight: { backgroundColor: Colors.accent },
  weekday: { fontSize: 11, lineHeight: 14 },
  date: { fontSize: 15, lineHeight: 18 },
  idea: {
    backgroundColor: Colors.accent,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 11,
  },
  ideaHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  bulb: { width: 18, height: 18 },
  ideaLabel: { fontWeight: '600' },
  ideaTitle: { lineHeight: 19 },
  task: {
    backgroundColor: Colors.surface,
    borderRadius: Radii.md,
    height: 67,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  badge: {
    backgroundColor: Colors.plum,
    borderRadius: Radii.pill,
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },
  check: {
    width: 11,
    height: 6,
    borderLeftWidth: 1.5,
    borderBottomWidth: 1.5,
    borderColor: Colors.surface,
    transform: [{ translateY: -1 }, { rotate: '-45deg' }],
  },
  taskContent: { flex: 1, gap: 4 },
  author: { fontSize: 13, lineHeight: 16 },
});

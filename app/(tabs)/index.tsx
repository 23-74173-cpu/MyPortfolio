import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Briefcase, MapPin } from 'lucide-react-native';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { skillCategories, skills } from '../../constants/skills';

export default function HomeScreen() {
  return (
    <View style={styles.root}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* Gradient hero block */}
        <LinearGradient
          colors={['#6366f1', '#4f46e5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          {/* Profile image with fallback */}
          <Image
            source={require('../../assets/images/icon.png')}
            style={styles.avatar}
            onError={() => {}}
          />

          {/* Name */}
          <Text style={styles.name}>Joed De Villa</Text>

          {/* Tagline row */}
          <View style={styles.taglineRow}>
            <Briefcase size={13} color="rgba(255,255,255,0.8)" />
            <Text style={styles.tagline}>Full Stack Web & Mobile Developer</Text>
          </View>

          {/* Motto */}
          <Text style={styles.motto}>"Can we build it? Yes we can!"</Text>

          {/* Location row */}
          <View style={styles.locationRow}>
            <MapPin size={12} color="rgba(255,255,255,0.65)" />
            <Text style={styles.location}>Batangas, Philippines</Text>
          </View>
        </LinearGradient>

        {/* Bio block below the header */}
        <View style={styles.aboutSection}>
          <View style={styles.sectionTitleContainer}>
            <Text style={styles.sectionTitle}>About Me</Text>
          </View>
          <Text style={styles.bio}>
            I'm a full-stack developer from Batangas, Philippines specializing in web
            and mobile applications. I build client projects and SaaS products with a
            focus on clean UI, practical features, and real-world usability.
          </Text>
        </View>

        {/* Thin line between sections */}
        <View style={styles.divider} />

        {/* Skills section */}
        <View style={styles.skillsSection}>
          <View style={styles.sectionTitleContainer}>
            <Text style={styles.sectionTitle}>Skills</Text>
          </View>
          {skillCategories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category);
            if (categorySkills.length === 0) return null;
            return (
              <View key={category} style={styles.categoryBlock}>
                <Text style={styles.categoryLabel}>{category}</Text>
                <View style={styles.chipContainer}>
                  {categorySkills.map((skill) => (
                    <View key={skill.name} style={styles.chip}>
                      <MaterialCommunityIcons
                        name={skill.icon}
                        size={14}
                        color={skill.color}
                        style={styles.chipIcon}
                      />
                      <Text style={styles.chipText}>{skill.name}</Text>
                    </View>
                  ))}
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 36,
    alignItems: 'center',
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  name: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '800',
    marginTop: 14,
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    marginLeft: 5,
  },
  tagline: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    marginLeft: 5,
  },
  motto: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginTop: 4,
    fontStyle: 'italic',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginLeft: 4,
  },
  location: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 12,
    marginLeft: 4,
  },
  aboutSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionTitleContainer: {
    borderLeftWidth: 3,
    borderLeftColor: '#6366f1',
    paddingLeft: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  bio: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 22,
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginHorizontal: 20,
    marginVertical: 20,
  },
  skillsSection: {
    paddingHorizontal: 20,
  },
  categoryBlock: {
    marginBottom: 12,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6366f1',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
    marginLeft: 2,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#eef2ff',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chipIcon: {
    marginRight: 6,
  },
  chipText: {
    color: '#4338ca',
    fontSize: 12,
    fontWeight: '500',
  },
});

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import {
  Stethoscope, BookOpen, UtensilsCrossed,
  Star, Camera, Scissors
} from 'lucide-react-native';

interface Project {
  id: number;
  name: string;
  description: string;
}

const projects: Project[] = [
  { id: 1, name: 'HILOM EHR', description: 'Clinic management SaaS for Philippine clinics with multi-tenancy and Data Privacy Act compliance.' },
  { id: 2, name: 'StudyMap', description: 'AI-powered semester study scheduler designed for Filipino university students.' },
  { id: 3, name: 'Flavors & Fiestas Catering', description: 'Online booking system for a catering business with calendar-based scheduling.' },
  { id: 4, name: 'LayRate', description: 'A rating and review platform for freelancers and service providers.' },
  { id: 5, name: 'J & R Studio Web Booking System', description: 'Appointment booking web app for a local photography studio.' },
  { id: 6, name: 'HairConnect', description: 'A booking and discovery platform connecting clients with local hair salons and stylists.' },
];

const projectIcons: Record<number, React.ReactElement> = {
  1: <Stethoscope size={18} color="#6366f1" />,
  2: <BookOpen size={18} color="#6366f1" />,
  3: <UtensilsCrossed size={18} color="#6366f1" />,
  4: <Star size={18} color="#6366f1" />,
  5: <Camera size={18} color="#6366f1" />,
  6: <Scissors size={18} color="#6366f1" />,
};

export default function ProjectsScreen() {
  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Section header */}
        <View style={styles.headerContainer}>
          <View style={styles.sectionTitleContainer}>
            <Text style={styles.sectionTitle}>Featured Projects</Text>
          </View>
          <Text style={styles.subtitle}>Things I've built</Text>
        </View>

        {/* Project cards */}
        {projects.map((project: Project, index: number) => (
          <View key={project.id.toString()} style={styles.card}>
            {/* Accent bar */}
            <View style={styles.accentBar} />

            {/* Title row */}
            <View style={styles.titleRow}>
              {projectIcons[project.id]}
              <Text style={styles.projectName}>{project.name}</Text>
            </View>

            {/* Description */}
            <Text style={styles.description}>{project.description}</Text>
          </View>
        ))}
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
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 40,
  },
  headerContainer: {
    marginBottom: 24,
  },
  sectionTitleContainer: {
    borderLeftWidth: 3,
    borderLeftColor: '#6366f1',
    paddingLeft: 10,
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 4,
  },
  card: {
    position: 'relative',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    paddingLeft: 20,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#6366f1',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#6366f1',
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  projectName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginLeft: 8,
  },
  description: {
    fontSize: 13,
    color: '#64748b',
    lineHeight: 20,
  },
});

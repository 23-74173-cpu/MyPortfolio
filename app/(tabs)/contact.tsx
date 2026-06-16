import {
  View, Text, ScrollView, StyleSheet,
  TouchableOpacity, Linking
} from 'react-native';
import { Send, Phone, Mail, MapPin, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ContactScreen() {
  return (
    <View style={styles.root}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* Small decorative header for the contact tab */}
        <LinearGradient
          colors={['#6366f1', '#4f46e5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <Text style={styles.bannerTitle}>Get In Touch</Text>
          <Text style={styles.bannerSubtitle}>
            I'm open to freelance, collaborations, and new projects.
          </Text>
        </LinearGradient>

        {/* Green availability indicator */}
        <View style={styles.statusRow}>
          <View style={styles.greenDot} />
          <Text style={styles.statusText}>Available for freelance work</Text>
        </View>

        {/* PRIMARY INTERACTIVE ACTION — Get In Touch Button */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => Linking.openURL('mailto:johneduarddevilla09@gmail.com?subject=Hello%20Joed&body=Hi%20Joed%2C%0A%0A')}
        >
          <View style={styles.buttonInner}>
            <Send size={18} color="white" />
            <Text style={styles.buttonText}>Send Me a Message</Text>
          </View>
        </TouchableOpacity>

        {/* Thin line between sections */}
        <View style={styles.divider} />

        {/* Contact info section title */}
        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>Contact Details</Text>
        </View>

        {/* Tappable phone card */}
        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.7}
          onPress={() => Linking.openURL('tel:09703003516')}
        >
          <Phone size={18} color="#6366f1" />
          <View style={styles.cardMiddle}>
            <Text style={styles.cardLabel}>Phone</Text>
            <Text style={styles.cardValue}>09703003516</Text>
          </View>
          <ChevronRight size={16} color="#94a3b8" />
        </TouchableOpacity>

        {/* Tappable email card */}
        <TouchableOpacity
          style={styles.card}
          activeOpacity={0.7}
          onPress={() => Linking.openURL('mailto:johneduarddevilla09@gmail.com')}
        >
          <Mail size={18} color="#6366f1" />
          <View style={styles.cardMiddle}>
            <Text style={styles.cardLabel}>Email</Text>
            <Text style={styles.cardValue}>johneduarddevilla09@gmail.com</Text>
          </View>
          <ChevronRight size={16} color="#94a3b8" />
        </TouchableOpacity>

        {/* Location row — not tappable */}
        <View style={styles.card}>
          <MapPin size={18} color="#6366f1" />
          <View style={styles.cardMiddle}>
            <Text style={styles.cardLabel}>Location</Text>
            <Text style={styles.cardValue}>Batangas, Philippines</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Built with React Native + Expo</Text>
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
  banner: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 24,
  },
  bannerTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '800',
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    marginTop: 6,
    lineHeight: 20,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 20,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22c55e',
    marginRight: 8,
  },
  statusText: {
    color: '#22c55e',
    fontSize: 13,
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#6366f1',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  buttonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitleContainer: {
    borderLeftWidth: 3,
    borderLeftColor: '#6366f1',
    paddingLeft: 30,
    paddingRight: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 14,
    marginHorizontal: 20,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  cardMiddle: {
    flex: 1,
    marginLeft: 12,
  },
  cardLabel: {
    fontSize: 11,
    color: '#94a3b8',
    fontWeight: '500',
  },
  cardValue: {
    fontSize: 14,
    color: '#0f172a',
    fontWeight: '600',
  },
  footer: {
    marginTop: 32,
    marginBottom: 8,
    alignItems: 'center',
  },
  footerText: {
    color: '#94a3b8',
    fontSize: 12,
    textAlign: 'center',
  },
});

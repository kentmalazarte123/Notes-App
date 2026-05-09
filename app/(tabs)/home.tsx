import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Notes App</Text>
          <Text style={styles.subtitle}>Manage your tasks and ideas</Text>
        </View>

        <View style={styles.feature}>
          <Text style={styles.featureIcon}>📝</Text>
          <Text style={styles.featureTitle}>Create Notes</Text>
          <Text style={styles.featureDescription}>
            Add new notes with title, description, and category
          </Text>
        </View>

        <View style={styles.feature}>
          <Text style={styles.featureIcon}>✅</Text>
          <Text style={styles.featureTitle}>Track Status</Text>
          <Text style={styles.featureDescription}>
            Mark notes as pending, ongoing, or finished
          </Text>
        </View>

        <View style={styles.feature}>
          <Text style={styles.featureIcon}>📋</Text>
          <Text style={styles.featureTitle}>Organize</Text>
          <Text style={styles.featureDescription}>
            Organize notes by category for easy access
          </Text>
        </View>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/notes')}
        >
          <Text style={styles.buttonText}>Open Notes</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
  },
  feature: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#4A90E2',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

import { useNotes, type Note } from '@/contexts/notes-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function ViewNoteScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { getNoteById } = useNotes();

  const [note, setNote] = useState<Note | null>(null);

  useEffect(() => {
    const noteId = params.noteId as string;
    const foundNote = getNoteById(noteId);
    if (foundNote) {
      setNote(foundNote);
    }
  }, [params.noteId, getNoteById]);

  if (!note) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Loading note...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Task Details</Text>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.title}>{note.title}</Text>

        <View style={styles.metaSection}>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Description</Text>
            <Text style={styles.metaValue}>{note.description}</Text>
          </View>
        </View>

        <View style={styles.descriptionSection}>
          <Text style={styles.label}>Category</Text>
          <Text style={styles.description}>{note.category}</Text>
        </View>

        <View style={styles.descriptionSection}>
          <Text style={styles.label}>Status</Text>
          <Text style={styles.statusValue}>{note.status}</Text>
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        <Pressable
          style={[styles.btn, styles.btnPrimary]}
          onPress={() => router.push({
            pathname: '/notes/edit',
            params: {
              id: note.id,
              title: note.title,
              description: note.description,
              category: note.category,
              status: note.status,
            },
          })}
        >
          <Text style={styles.btnText}>Edit</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, styles.btnSecondary]}
          onPress={() => router.back()}
        >
          <Text style={styles.btnSecondaryText}>Back</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#E8E8E8',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F0F0F0',
    marginBottom: 16,
  },
  metaSection: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },
  metaItem: {
    marginBottom: 12,
  },
  metaLabel: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 15,
    fontWeight: '400',
    color: '#000000',
  },
  statusValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  descriptionSection: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    color: '#B0B0B0',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    fontWeight: '400',
    color: '#000000',
    lineHeight: 22,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 10,
    padding: 12,
  },
  bottomContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
    gap: 10,
    flexDirection: 'row',
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  btnPrimary: {
    backgroundColor: '#7C3AED',
  },
  btnSecondary: {
    backgroundColor: '#2A2A2A',
    borderWidth: 1,
    borderColor: '#444',
  },
  btnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  btnSecondaryText: {
    color: '#E8E8E8',
    fontSize: 14,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: '#7C3AED',
    paddingVertical: 12,
    borderRadius: 0,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

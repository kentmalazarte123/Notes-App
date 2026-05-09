import { useNotes, type Note } from '@/contexts/notes-context';
import { getStatusColor } from '@/utils/status-colors';
import { useFocusEffect, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function NotesListScreen() {
  const router = useRouter();
  const { notes, deleteNote } = useNotes();
  const [refreshKey, setRefreshKey] = useState(0);

  useFocusEffect(() => {
    setRefreshKey((prev) => prev + 1);
  },);

  const handleDeleteNote = (noteId: string, noteTitle: string) => {
    Alert.alert(
      'Delete Note',
      `Are you sure you want to delete "${noteTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteNote(noteId);
            setRefreshKey((prev) => prev + 1);
          },
        },
      ]
    );
  };

  const handleViewDetails = (noteId: string) => {
    router.push({
      pathname: '/notes/view',
      params: { noteId },
    });
  };

  const renderNote = ({ item }: { item: Note }) => (
    <Pressable 
      style={styles.noteCard}
      onPress={() => handleViewDetails(item.id)}
    >
      <View style={styles.noteContent}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.noteDescription}>{item.description}</Text>
        <View style={styles.noteMeta}>
          <Text style={styles.noteCategory}>{item.category}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(item.status) },
            ]}
          >
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>
      </View>
      <Pressable
        style={styles.deleteButtonContainer}
        onPress={() => handleDeleteNote(item.id, item.title)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </Pressable>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Tasks</Text>
      </View>

      {notes.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Empty Tasks.</Text>
        </View>
      ) : (
        <FlatList
          key={refreshKey}
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={renderNote}
          contentContainerStyle={styles.listContent}
        />
      )}

      <View style={styles.bottomButtonContainer}>
        <Pressable
          style={styles.addButtonBig}
          onPress={() => router.push('/notes/add')}
        >
          <Text style={styles.addButtonBigText}>+ Add Note</Text>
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
  },
  headerTitle: {
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '700',
    color: '#E8E8E8',
  },
  bottomButtonContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  addButtonBig: {
    backgroundColor: '#6f49b1',
    paddingVertical: 16,
    borderRadius: 50,
    alignItems: 'center',
  },
  addButtonBigText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  listContent: {
    padding: 12,
  },
  noteCard: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#444',
  },
  noteContent: {
    flex: 1,
    marginRight: 12,
  },
  buttonGroup: {
    flexDirection: 'column',
    gap: 6,
    marginLeft: 8,
  },
  viewButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
  },
  viewButtonText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '600',
  },
  editButton: {
    backgroundColor: '#F39C12',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
  },
  editButtonText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '600',
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 6,
  },
  noteCategory: {
    fontSize: 12,
    color: '#000000',
  },
  noteDescription: {
    fontSize: 14,
    color: '#000000',
    lineHeight: 20,
    marginBottom: 10,
  },
  noteMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    color: '#FFF',
    fontWeight: '600',
  },
  deleteButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  deleteButtonContainer: {
    backgroundColor: '#dd0e0e',
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 10,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#666666',
  },
});

import { addTask } from '@/lib/database';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const STATUSES: Array<'pending' | 'ongoing' | 'finished'> = ['pending', 'ongoing', 'finished'];

export default function AddTaskScreen() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState<'pending' | 'ongoing' | 'finished'>('pending');

  const handleAddTask = () => {
    try {
      if (!title.trim()) {
        throw new Error('Title needed');
      }

      if (!description.trim()) {
        throw new Error('Description needed');
      }

      addTask(title, description, category, status);
      Alert.alert("Done", "Task added!");
      router.replace("/task/tasks");
    } catch (error) {
      Alert.alert(
        "Oops",
        error instanceof Error ? error.message : "Try again",
      );
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>New Task</Text>
      </View>

      <ScrollView style={styles.form}>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Title</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter title..."
            placeholderTextColor="#888"
            value={title}
            onChangeText={setTitle}
            maxLength={60}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Description</Text>
          <TextInput
            style={[styles.input, styles.multiInput]}
            placeholder="Enter description..."
            placeholderTextColor="#888"
            value={description}
            onChangeText={setDescription}
            multiline
            maxLength={500}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Category</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter category..."
            placeholderTextColor="#888"
            value={category}
            onChangeText={setCategory}
            maxLength={50}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Status</Text>
          <View style={styles.statusPicker}>
            {STATUSES.map((s) => (
              <Pressable
                key={s}
                style={[
                  styles.statusOption,
                  status === s && styles.statusOptionActive,
                ]}
                onPress={() => setStatus(s)}
              >
                <Text style={[
                  styles.statusOptionText,
                  status === s && styles.statusOptionTextActive,
                ]}>
                  {s}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={[styles.btn, styles.btnSecond]}
          onPress={() => router.back()}
        >
          <Text style={styles.btnSecondText}>Cancel</Text>
        </Pressable>
        <Pressable
          style={[styles.btn, styles.btnPrimary]}
          onPress={handleAddTask}
        >
          <Text style={styles.btnPrimaryText}>Create</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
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
  form: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  section: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#B0B0B0',
    marginBottom: 8,
  },
  input: {
    fontSize: 14,
    fontWeight: '400',
    color: '#000000',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#ffffff',
    borderRadius: 10,
  },
  multiInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  statusPicker: {
    flexDirection: 'row',
    gap: 8,
  },
  statusOption: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 50,
    backgroundColor: '#2A2A2A',
    borderWidth: 1,
    borderColor: '#444',
    alignItems: 'center',
  },
  statusOptionActive: {
    backgroundColor: '#ffffff',
    borderRadius: 50,
  },
  statusOptionText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#ffffff',
  },
  statusOptionTextActive: {
    color: '#000000',
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 50,
    alignItems: 'center',
  },
  btnPrimary: {
    backgroundColor: '#ffffff',
  },
  btnSecond: {
    backgroundColor: '#2A2A2A',
    borderWidth: 1,
    borderColor: '#444',
  },
  btnPrimaryText: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '600',
  },
  btnSecondText: {
    color: '#E8E8E8',
    fontSize: 14,
    fontWeight: '600',
  },
});

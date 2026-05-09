import { Stack } from 'expo-router';

export default function NotesLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Notes' }} />
      <Stack.Screen name="detail" options={{ title: 'Note Detail' }} />
      <Stack.Screen name="add" options={{ title: 'Add Note', presentation: 'modal' }} />
    </Stack>
  );
}

import { useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from 'react-native';

const FILTERS = ['all', 'active', 'done'];

export default function App() {
  const [text, setText] = useState('');      // what is typed in the box
  const [tasks, setTasks] = useState([]);    // the list of tasks
  const [filter, setFilter] = useState('all');

  function addTask() {
    const title = text.trim();
    if (title === '') return; // ignore empty tasks
    setTasks([{ id: Date.now().toString(), title: title, done: false }, ...tasks]);
    setText('');
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTasks(tasks.filter((t) => !t.done));
  }

  const remaining = tasks.filter((t) => !t.done).length;
  const visible = tasks.filter((t) => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>My tasks</Text>
        <Text style={styles.subtitle}>{remaining} left to do</Text>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="What needs doing?"
          value={text}
          onChangeText={setText}
          onSubmitEditing={addTask}
        />
        <Pressable style={styles.addButton} onPress={addTask}>
          <Text style={styles.addText}>Add</Text>
        </Pressable>
      </View>

      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <Pressable
            key={f}
            style={[styles.filter, filter === f && styles.filterOn]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextOn]}>{f}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Nothing here yet. Add a task above.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Pressable style={styles.rowMain} onPress={() => toggleTask(item.id)}>
              <View style={[styles.box, item.done && styles.boxOn]}>
                {item.done && <Text style={styles.tick}>✓</Text>}
              </View>
              <Text style={[styles.rowText, item.done && styles.rowTextDone]}>{item.title}</Text>
            </Pressable>
            <Pressable onPress={() => deleteTask(item.id)}>
              <Text style={styles.delete}>Delete</Text>
            </Pressable>
          </View>
        )}
      />

      {tasks.some((t) => t.done) && (
        <Pressable style={styles.clear} onPress={clearDone}>
          <Text style={styles.clearText}>Clear finished tasks</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F1F5F2' },
  header: { backgroundColor: '#1F4D3A', paddingTop: 64, paddingBottom: 24, paddingHorizontal: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#FFFFFF' },
  subtitle: { fontSize: 16, color: '#BFD8CA', marginTop: 4 },

  inputRow: { flexDirection: 'row', padding: 16 },
  input: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 12, paddingHorizontal: 14, fontSize: 16, height: 48 },
  addButton: { backgroundColor: '#E4572E', borderRadius: 12, marginLeft: 10, paddingHorizontal: 20, justifyContent: 'center' },
  addText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },

  filters: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 8 },
  filter: { paddingVertical: 6, paddingHorizontal: 16, borderRadius: 20, marginRight: 8, backgroundColor: '#DCE6DF' },
  filterOn: { backgroundColor: '#1F4D3A' },
  filterText: { color: '#1F4D3A', fontSize: 14 },
  filterTextOn: { color: '#FFFFFF' },

  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', marginHorizontal: 16, marginTop: 8, padding: 14, borderRadius: 12 },
  rowMain: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  box: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: '#1F4D3A', marginRight: 12, alignItems: 'center', justifyContent: 'center' },
  boxOn: { backgroundColor: '#1F4D3A' },
  tick: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
  rowText: { flex: 1, fontSize: 16, color: '#1B2B22' },
  rowTextDone: { textDecorationLine: 'line-through', color: '#8A9A90' },
  delete: { color: '#C0392B', fontSize: 14, marginLeft: 12 },

  empty: { textAlign: 'center', color: '#6B7C72', marginTop: 40, fontSize: 16 },
  clear: { alignItems: 'center', padding: 16 },
  clearText: { color: '#1F4D3A', fontSize: 15, fontWeight: '600' },
});
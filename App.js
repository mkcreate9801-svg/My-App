import React, { useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@todo_app_tasks';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all'); // all | active | done
  const [loaded, setLoaded] = useState(false);

  // Load saved tasks when the app starts
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) setTasks(JSON.parse(raw));
      } catch (e) {
        console.warn('Failed to load tasks', e);
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  // Save tasks any time they change (after initial load)
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)).catch((e) =>
      console.warn('Failed to save tasks', e)
    );
  }, [tasks, loaded]);

  const addTask = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: Date.now().toString(), text: trimmed, done: false },
    ]);
    setText('');
  }, [text]);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  const removeTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearDone = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.done));
  }, []);

  const visibleTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  const remaining = tasks.filter((t) => !t.done).length;

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <Text style={styles.date}>{today}</Text>
          <Text style={styles.title}>Today</Text>

          <View style={styles.addRow}>
            <TextInput
              style={styles.input}
              placeholder="Add a task"
              placeholderTextColor="#B3B6B0"
              value={text}
              onChangeText={setText}
              onSubmitEditing={addTask}
              returnKeyType="done"
            />
            <TouchableOpacity style={styles.addButton} onPress={addTask}>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.filters}>
            {['all', 'active', 'done'].map((f) => (
              <TouchableOpacity key={f} onPress={() => setFilter(f)}>
                <Text
                  style={[
                    styles.filterText,
                    filter === f && styles.filterTextActive,
                  ]}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <FlatList
            data={visibleTasks}
            keyExtractor={(item) => item.id}
            style={styles.list}
            ListEmptyComponent={
              <Text style={styles.empty}>
                Nothing here. Add your first task above.
              </Text>
            }
            renderItem={({ item }) => (
              <View style={styles.item}>
                <TouchableOpacity
                  style={[styles.check, item.done && styles.checkDone]}
                  onPress={() => toggleTask(item.id)}
                >
                  {item.done && <Text style={styles.checkMark}>✓</Text>}
                </TouchableOpacity>
                <Text
                  style={[styles.label, item.done && styles.labelDone]}
                  numberOfLines={3}
                >
                  {item.text}
                </Text>
                <TouchableOpacity onPress={() => removeTask(item.id)}>
                  <Text style={styles.remove}>×</Text>
                </TouchableOpacity>
              </View>
            )}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {remaining} {remaining === 1 ? 'task' : 'tasks'} left
            </Text>
            <TouchableOpacity onPress={clearDone}>
              <Text style={styles.footerLink}>Clear completed</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const ACCENT = '#3E5C4E';
const INK = '#1D1F1E';
const INK_SOFT = '#6B6F6C';
const BORDER = '#E3E5E0';
const DONE = '#A8ABA6';

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F7F8F5',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  date: {
    fontSize: 13,
    color: INK_SOFT,
    marginBottom: 2,
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    color: INK,
    marginBottom: 20,
  },
  addRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: INK,
  },
  addButton: {
    backgroundColor: ACCENT,
    borderRadius: 10,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  filters: {
    flexDirection: 'row',
    gap: 18,
    marginBottom: 12,
  },
  filterText: {
    fontSize: 13,
    color: INK_SOFT,
  },
  filterTextActive: {
    color: INK,
    fontWeight: '700',
  },
  list: {
    flex: 1,
    borderTopWidth: 1,
    borderTopColor: BORDER,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#C7CAC4',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkDone: {
    backgroundColor: ACCENT,
    borderColor: ACCENT,
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  label: {
    flex: 1,
    fontSize: 15,
    color: INK,
  },
  labelDone: {
    color: DONE,
    textDecorationLine: 'line-through',
  },
  remove: {
    fontSize: 20,
    color: '#C7CAC4',
    paddingHorizontal: 4,
  },
  empty: {
    textAlign: 'center',
    marginTop: 48,
    fontSize: 14,
    color: INK_SOFT,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  footerText: {
    fontSize: 13,
    color: INK_SOFT,
  },
  footerLink: {
    fontSize: 13,
    color: INK_SOFT,
    textDecorationLine: 'underline',
  },
});

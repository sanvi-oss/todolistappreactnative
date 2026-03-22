import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  useColorScheme,
  TouchableOpacity,
} from 'react-native';
import { useTheme } from './constants/theme';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';
import SplashScreen from './components/SplashScreen';
import { saveTodos, loadTodos } from './storage/storage';

export type TodoStatus = 'Pending' | 'In Progress' | 'Completed';
export type Todo = { id: string; text: string; status: TodoStatus };

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [showSplash, setShowSplash] = useState(true);

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        translucent
        backgroundColor="transparent"
      />
      <AppContent />
      {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
    </SafeAreaProvider>
  );
}

function AppContent() {
  const insets = useSafeAreaInsets();
  const theme  = useTheme();
  const [todos, setTodos] = useState<Todo[]>([]);

  const todayLabel = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      month:   'long',
      day:     'numeric',
    });
  }, []);

  useEffect(() => {
    const load = async () => {
      const data = await loadTodos();
      const migrated = data.map((t: any) => ({
        ...t,
        status:
          t.completed !== undefined
            ? t.completed ? 'Completed' : 'Pending'
            : t.status || 'Pending',
      })) as Todo[];
      setTodos(migrated);
    };
    load();
  }, []);

  useEffect(() => { saveTodos(todos); }, [todos]);

  const addTodo = (text: string) => {
    setTodos(prev => [{ id: Date.now().toString(), text, status: 'Pending' }, ...prev]);
  };

  const updateTodoStatus = (id: string, status: TodoStatus) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, status } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const pendingCount    = todos.filter(t => t.status === 'Pending').length;
  const inProgressCount = todos.filter(t => t.status === 'In Progress').length;
  const doneCount       = todos.filter(t => t.status === 'Completed').length;

  const c = theme.colors;
  const s = theme.spacing;

  return (
    <View style={[styles.root, { backgroundColor: c.background, paddingTop: insets.top }]}>

      {/* ── Header ── */}
      <View style={[styles.header, { paddingHorizontal: s.xl, paddingTop: s.lg, paddingBottom: s.lg }]}>
        <Text style={[styles.dateLabel, { color: c.muted }]}>{todayLabel}</Text>
        <Text style={[styles.pageTitle, { color: c.onBackground }]}>My Tasks</Text>

        {/* Stats pills */}
        <View style={styles.statsRow}>
          <View style={[styles.statPill, { backgroundColor: c.statusPendingBg }]}>
            <View style={[styles.statDot, { backgroundColor: c.statusPending }]} />
            <Text style={[styles.statText, { color: c.statusPending }]}>
              {pendingCount} Pending
            </Text>
          </View>
          <View style={[styles.statPill, { backgroundColor: c.statusInProgressBg }]}>
            <View style={[styles.statDot, { backgroundColor: c.statusInProgress }]} />
            <Text style={[styles.statText, { color: c.statusInProgress }]}>
              {inProgressCount} In Progress
            </Text>
          </View>
          <View style={[styles.statPill, { backgroundColor: c.statusCompletedBg }]}>
            <View style={[styles.statDot, { backgroundColor: c.statusCompleted }]} />
            <Text style={[styles.statText, { color: c.statusCompleted }]}>
              {doneCount} Done
            </Text>
          </View>
        </View>
      </View>

      {/* Divider */}
      <View style={[styles.divider, { backgroundColor: c.outline }]} />

      {/* ── Body ── */}
      <View style={[styles.body, { paddingHorizontal: s.xl }]}>
        <TodoInput addTodo={addTodo} />

        {todos.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={[styles.emptyIconWrap, { backgroundColor: c.surfaceVariant }]}>
              <Text style={styles.emptyIcon}>✓</Text>
            </View>
            <Text style={[styles.emptyTitle, { color: c.onBackground }]}>No tasks yet!</Text>
            <Text style={[styles.emptySubtitle, { color: c.muted }]}>
              Add your first task above to get started.
            </Text>
          </View>
        ) : (
          <FlatList
            data={todos}
            keyExtractor={item => item.id}
            renderItem={({ item, index }) => (
              <TodoItem
                item={item}
                index={index}
                updateTodoStatus={updateTodoStatus}
                deleteTodo={deleteTodo}
              />
            )}
            ItemSeparatorComponent={() => <View style={{ height: s.sm }} />}
            contentContainerStyle={{ paddingBottom: insets.bottom + s.xl }}
            showsVerticalScrollIndicator={false}
            removeClippedSubviews
            initialNumToRender={12}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root:       { flex: 1 },
  header:     {},
  dateLabel:  { fontSize: 13, fontWeight: '500', letterSpacing: 0.3, marginBottom: 4 },
  pageTitle:  { fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  statsRow:   { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  statPill:   { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  statDot:    { width: 7, height: 7, borderRadius: 4 },
  statText:   { fontSize: 12, fontWeight: '600', letterSpacing: 0.2 },
  divider:    { height: 1, marginTop: 4 },
  body:       { flex: 1, paddingTop: 16 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  emptyIconWrap: { width: 80, height: 80, borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  emptyIcon:  { fontSize: 36, color: '#4F46E5' },
  emptyTitle: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  emptySubtitle: { fontSize: 14, textAlign: 'center', lineHeight: 22 },
});

export default App;

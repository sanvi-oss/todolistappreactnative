import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  StatusBar,
  useColorScheme
} from 'react-native';
import { useTheme } from './constants/theme';

import {
  SafeAreaProvider,
  useSafeAreaInsets
} from 'react-native-safe-area-context';

import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';

import {
  saveTodos,
  loadTodos
} from './storage/storage';

type Todo = {
  id: string;
  text: string;
  completed: boolean;
};

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={
          isDarkMode
            ? 'light-content'
            : 'dark-content'
        }
      />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();

  const [todos, setTodos] =
    useState<Todo[]>([]);


  useEffect(() => {
    const getTodos = async () => {
      const data = await loadTodos();
      setTodos(data);
    };

    getTodos();
  }, []);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false
    };

    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id: string) => {
    const updated = todos.map(todo =>
      todo.id === id
        ? {
            ...todo,
            completed: !todo.completed
          }
        : todo
    );

    setTodos(updated);
  };

  const deleteTodo = (id: string) => {
    const filtered = todos.filter(
      todo => todo.id !== id
    );

    setTodos(filtered);
  };

  return (
    <View
      style={[
        { flex: 1 },
        {
          backgroundColor: theme.colors.background,
          paddingTop: safeAreaInsets.top + theme.spacing.xl,
          paddingHorizontal: theme.spacing.lg,
        }
      ]}
    >
      <Text style={{
          fontSize: 28,
          fontWeight: 'bold',
          color: theme.colors.onBackground,
          marginBottom: theme.spacing.sm,
        }} accessible accessibilityRole="header">
        Todo App
      </Text>
      <Text style={{
          fontSize: 14,
          color: theme.colors.outline,
          marginBottom: theme.spacing.lg,
        }}>
        {todos.filter(todo => !todo.completed).length} / {todos.length} todos
      </Text>

      <TodoInput addTodo={addTodo} />

      {todos.length === 0 ? (
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: theme.spacing.xl,
        }}>
          <Text style={{
            fontSize: 18,
            color: theme.colors.outline,
            textAlign: 'center',
            marginBottom: theme.spacing.md,
          }}>No todos yet</Text>
          <Text style={{
            fontSize: 14,
            color: theme.colors.outline,
          }}>Add one above to get started!</Text>
        </View>
      ) : (
        <FlatList
          data={todos}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TodoItem
              item={item}
              toggleTodo={toggleTodo}
              deleteTodo={deleteTodo}
            />
          )}
          ItemSeparatorComponent={() => (
            <View style={{ height: 1, backgroundColor: theme.colors.outline }} />
          )}
          removeClippedSubviews={true}
          initialNumToRender={10}
        />
      )}
    </View>
  );
}

// Theme-integrated styles moved inline for dynamic dark/light mode

export default App;
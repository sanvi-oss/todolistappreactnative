import AsyncStorage from '@react-native-async-storage/async-storage';

const TODO_KEY = 'TODOS';

export const saveTodos = async (todos: any) => {
  try {
    await AsyncStorage.setItem(TODO_KEY, JSON.stringify(todos));
  } catch (error) {
    console.log('Error saving todos');
  }
};

export const loadTodos = async () => {
  try {
    const data = await AsyncStorage.getItem(TODO_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Error loading todos');
    return [];
  }
};
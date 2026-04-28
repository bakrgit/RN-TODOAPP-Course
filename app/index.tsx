import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type ToDo = {
  id: string;
  title: string;
}
const initialTodos :ToDo[] = [
  {   id: '1',
    title: 'Buy groceries',
  },
  {
    id: '2',
    title: 'Walk the dog',
  },
  {
    id: '3',
    title: 'Finish React Native project',
  },
  {
    id: '4',
    title: 'Call mom',
  }
  
]

export default function TodoListScreen() {
  const [todos, setTodos] = useState<ToDo[]>(initialTodos);
  const [todoText, setTodoText] = useState('');
  const [editingTodoId, setEditingTodoId] = useState<string | null>(null);
  const isEditing = editingTodoId !== null;
const saveTodo = () => {
  if(todoText.trim() === '') {
    return;
  }
  if(isEditing) {
    // update existing todo
    setTodos((prevTodos) => prevTodos.map((todo) => todo.id === editingTodoId ? { ...todo, title: todoText.trim() } : todo));
    cancelEdit();
  } else {
    // add new todo
    setTodos((prevTodos) => [...prevTodos,{id:Date.now().toString(),title:todoText.trim()}]);
    setTodoText('');
  }

}
const deleteAllTodos = () => {
  setTodos([]);
  cancelEdit();
}
const cancelEdit = () => {
  setEditingTodoId(null);
  setTodoText('');

}
const startEdit = (todo: ToDo) => {

setEditingTodoId(todo.id);
setTodoText(todo.title);
}
const deleteTodo = (id: any) => {
  setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
}

  return (
    <View style={styles.screen}>
      {/* titles */}
      <View>
        <Text style={styles.title}>My List</Text>
        <Text style={styles.description}>A simple todo list app built with React Native.</Text>
      </View>
      {/* action Button */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="What needs to be done?"
          value={todoText}
          onChangeText={setTodoText}
        />
        <View style={styles.actionsRow}>
          <Pressable 
          onPress={saveTodo}
          style={[styles.button, styles.primaryButton]}>
            <Text style={styles.primaryButtonText}>{isEditing ? 'Save Changes' : 'Add To-Do'}
            </Text>
          </Pressable>

             {
              isEditing && ( <Pressable style={[styles.button, styles.secondaryButton]} onPress={cancelEdit}>
              <Text style={styles.secondaryButtonText}>Cancel</Text>
             </Pressable>)
             }
        </View>
      </View>
      {/* delete all button */}
      <View style={styles.headerRow}>
          <Text style={styles.countText}>{todos.length} {todos.length === 1 ? 'item' : 'items'}</Text>
          
          <Pressable style={[styles.clearButton, todos.length === 0 && styles.disabledButton]} disabled={todos.length === 0} onPress={deleteAllTodos}>
            <Text style={styles.clearButtonText}>Delete All</Text>
          </Pressable>
      </View>

      {/* list of to do */}
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.list}>

          {todos.length === 0 ? (
          
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>Your list is empty</Text>
              <Text style={styles.emptyText}>No items to display</Text>
            </View>
            ) : 
            (
               todos.map((todo) => (
                <View key={todo.id} style={styles.todoItem}>
                  <Text style={styles.todoTitle}>{todo.title}</Text>
                  <View style={styles.todoActions}>
                    <Pressable onPress={() => startEdit(todo)} style={[styles.smallButton, styles.editButton]}>
                      <Text style={styles.editButtonText}>Edit!</Text>
                     </Pressable>
                     <Pressable onPress={() => deleteTodo(todo.id)} style={[styles.smallButton, styles.deleteButton]}>
                      <Text style={styles.deleteButtonText}>Delete</Text> 
                    </Pressable>

                  </View>
                </View>
               ))
            ) }
        </View>
        </ScrollView>
      
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    gap: 16,
  },
  title: {
    color: '#18202f',
    fontSize: 28,
    fontWeight: '800',
  },
  description: {
    color: '#536173',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 4,
  },
  form: {
    backgroundColor: '#ffffff',
    borderColor: '#e1e6ef',
    borderRadius: 8,
    borderWidth: 1,
    gap: 12,
    padding: 14,
  },
  input: {
    backgroundColor: '#f7f8fb',
    borderColor: '#cfd8e6',
    borderRadius: 8,
    borderWidth: 1,
    color: '#18202f',
    fontSize: 16,
    minHeight: 46,
    paddingHorizontal: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  button: {
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    minHeight: 44,
    paddingHorizontal: 16,
  },
  primaryButton: {
    backgroundColor: '#1f6feb',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryButton: {
    backgroundColor: '#eef3f8',
  },
  secondaryButtonText: {
    color: '#273244',
    fontSize: 15,
    fontWeight: '800',
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  countText: {
    color: '#536173',
    fontSize: 15,
    fontWeight: '800',
  },
  clearButton: {
    alignItems: 'center',
    backgroundColor: '#d64045',
    borderRadius: 8,
    justifyContent: 'center',
    minHeight: 40,
    paddingHorizontal: 14,
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  disabledButton: {
    opacity: 0.45,
  },
  list: {
    gap: 10,
  },
  todoItem: {
    backgroundColor: '#ffffff',
    borderColor: '#e1e6ef',
    borderRadius: 8,
    borderWidth: 1,
    gap: 12,
    padding: 14,
  },
  todoTitle: {
    color: '#18202f',
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  todoActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  smallButton: {
    alignItems: 'center',
    borderRadius: 8,
    justifyContent: 'center',
    minHeight: 36,
    paddingHorizontal: 12,
  },
  editButton: {
    backgroundColor: '#eef3f8',
  },
  editButtonText: {
    color: '#273244',
    fontSize: 14,
    fontWeight: '800',
  },
  deleteButton: {
    backgroundColor: '#ffe8ea',
  },
  deleteButtonText: {
    color: '#b4232a',
    fontSize: 14,
    fontWeight: '800',
  },
  emptyBox: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#e1e6ef',
    borderRadius: 8,
    borderWidth: 1,
    padding: 24,
  },
  emptyTitle: {
    color: '#18202f',
    fontSize: 18,
    fontWeight: '800',
  },
  emptyText: {
    color: '#536173',
    fontSize: 15,
    marginTop: 4,
  },
});
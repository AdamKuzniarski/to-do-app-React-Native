import { ThemedText } from "@/components/ThemedText";
import { ButtonText, Page } from "@/components/ui/ui.js";
import { Row, SmallButton } from "@/style";

import { useEffect, useMemo, useState } from "react";
import { Alert, ListRenderItem } from "react-native";
type Todo = { id: string; text: string; completed: boolean };

const BASE = "https://to-do-app2-fawn.vercel.app/";

export default function HomeTab() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const openCount = useMemo(
    () => todos.reduce((acc, todo) => acc + (todo.completed ? 0 : 1), 0),
    [todos]
  );

  async function load() {
    const response = await fetch(`${BASE}/api/todos`);
    if (!response.ok) return;
    setTodos(await response.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function addTodo() {
    const clean = text.trim();
    if (!clean) return;
    const response = await fetch(`${BASE}/api/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: clean }),
    });
    if (!response.ok) {
      Alert.alert("Fehler", "Konnte nicht speichern");
      return;
    }
    setText("");
    load();
  }

  async function toggle(id: string) {
    const current = todos.find((todo) => todo.id === id);
    if (!current) return;
    await fetch(`${BASE}/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !current.completed }),
    });
    load()
  }

  async function remove(id: string) {
    await fetch(`${BASE}/api/todos/${id}`, {
      method: "DELETE",
    });
    load();
  }

  const renderItem: ListRenderItem<Todo> = ({ item }) => (
    <Row onPress={() => toggle(item.id)} $completed={item.completed}>
      <ThemedText
        style={{
          textDecorationLine: item.completed ? "line-through" : "none",
          opacity: item.completed ? 0.7 : 1,
        }}
      >
        {item.text}
      </ThemedText>
      <SmallButton onPress={() => remove(item.id)}>
        <ButtonText>x</ButtonText>
      </SmallButton>
    </Row>
  );

  return (
    <Page>
      <ThemedText></ThemedText>
    </Page>
  );
}

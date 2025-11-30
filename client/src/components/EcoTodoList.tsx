import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Circle, Plus, Trash2 } from "lucide-react";
import { FadeIn } from "./FadeIn";

interface TodoItem {
  id: string;
  task: string;
  completed: boolean;
  date: string;
}

const defaultTodos = [
  { task: "Use public transport instead of driving", completed: false },
  { task: "Reduce plastic waste - use a reusable bag", completed: false },
  { task: "Take a shorter shower", completed: false },
  { task: "Recycle today's waste properly", completed: false },
  { task: "Eat one vegetarian meal", completed: false },
  { task: "Turn off lights when leaving a room", completed: false },
  { task: "Walk or bike instead of driving", completed: false },
  { task: "Reduce water usage (fix leaks)", completed: false },
  { task: "Share eco-tips with a friend", completed: false },
  { task: "Plant a tree or water a plant", completed: false }
];

export function EcoTodoList({ language = "en" }: { language?: "en" | "az" }) {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const stored = localStorage.getItem(`ecoTodos_${today}`);
    
    if (stored) {
      setTodos(JSON.parse(stored));
    } else {
      const initialTodos = defaultTodos.map((t, i) => ({
        id: i.toString(),
        task: t.task,
        completed: false,
        date: today
      }));
      setTodos(initialTodos);
      localStorage.setItem(`ecoTodos_${today}`, JSON.stringify(initialTodos));
    }
  }, []);

  const toggleTodo = (id: string) => {
    const updated = todos.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTodos(updated);
    const today = new Date().toISOString().split("T")[0];
    localStorage.setItem(`ecoTodos_${today}`, JSON.stringify(updated));
  };

  const addTodo = () => {
    if (!newTodo.trim()) return;
    const today = new Date().toISOString().split("T")[0];
    const newItem: TodoItem = {
      id: Date.now().toString(),
      task: newTodo,
      completed: false,
      date: today
    };
    const updated = [...todos, newItem];
    setTodos(updated);
    localStorage.setItem(`ecoTodos_${today}`, JSON.stringify(updated));
    setNewTodo("");
  };

  const deleteTodo = (id: string) => {
    const updated = todos.filter(t => t.id !== id);
    setTodos(updated);
    const today = new Date().toISOString().split("T")[0];
    localStorage.setItem(`ecoTodos_${today}`, JSON.stringify(updated));
  };

  const completed = todos.filter(t => t.completed).length;

  return (
    <FadeIn>
      <Card className="bg-[#111] border-primary/40 p-6 max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">🌱 {language === "en" ? "Today's Eco Tasks" : "Bugünün Eco Tapşırıqları"}</h2>
          <div className="flex justify-between items-center">
            <p className="text-gray-400">{completed}/{todos.length} completed</p>
            <div className="w-32 bg-white/10 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${(completed / todos.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6 max-h-80 overflow-y-auto">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-primary/20 hover:border-primary/40 transition-all"
            >
              <button
                onClick={() => toggleTodo(todo.id)}
                className="flex-shrink-0"
                data-testid={`todo-toggle-${todo.id}`}
              >
                {todo.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-500 hover:text-primary" />
                )}
              </button>
              <span
                className={`flex-1 ${
                  todo.completed
                    ? "line-through text-gray-500"
                    : "text-white"
                }`}
              >
                {todo.task}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-gray-500 hover:text-red-500 transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTodo()}
            placeholder={language === "en" ? "Add an eco task..." : "Eco tapşırığı əlavə et..."}
            className="flex-1 bg-white/5 border border-primary/30 rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-primary"
          />
          <button
            onClick={addTodo}
            className="bg-primary text-black px-4 py-2 rounded hover:bg-primary/90 transition-all"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </Card>
    </FadeIn>
  );
}

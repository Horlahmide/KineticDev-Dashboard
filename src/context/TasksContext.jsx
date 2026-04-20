import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";

/**
 * 1. THE CONTEXT (The Master Container)
 * WHY: We need a unique object to hold our shared state.
 * WHERE: This container is exported and used by the useTasks hook below.
 */
const TasksContext = createContext(null);

const STORAGE_KEY = "devdash_tasks";

/**
 * 2. THE PROVIDER (The Logic Engine)
 * FUNCTION: This component manages all task data and exposes it to the rest of the app.
 * WHY: Instead of each page managing its own state, this provider acts as a single
 * source of truth.
 * WHERE: Wrapped around the entire application in App.jsx.
 */
export const TasksProvider = ({ children }) => {
  /*
   * TASK LIST STATE
   * FUNCTION: Stores the array of task objects.
   * WHY: Centralizing this here allows the Dashboard to see stats while the Task Manager adds items.
   * LAZY INITIALIZER: Reads from LocalStorage only once during the initial app load for performance.
   */
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  /**
   * PERSISTENCE SYNC
   * FUNCTION: Watches the 'tasks' state and automatically updates browser storage on any change.
   * WHY: Ensures that users don't lose their data when they refresh the page.
   */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  /**
   * ACTION: ADD TASK
   * FUNCTION: Creates a new task object and adds it to the list.
   * WHERE: Primarily shared with Tasks.jsx via the addTask function.
   * STABILITY: useCallback ensures this function identity stays the same, preventing
   * unnecessary re-renders in consumer components.
   */
  const addTask = useCallback((title) => {
    const task = {
      id: Date.now().toString(),
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [task, ...prev]);
  }, []);

  /**
   * ACTION: TOGGLE TASK
   * FUNCTION: Flips a task between 'Done' and 'In Progress'.
   * WHERE: Shared with Tasks.jsx.
   */
  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }, []);

  /**
   * ACTION: DELETE TASK
   * FUNCTION: Removes a task from the list permanently.
   * WHERE: Shared with Tasks.jsx.
   */
  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  /**
   * DERIVED DATA: STATS
   * FUNCTION: Calculates completion percentages and counts.
   * WHY: Since this is calculated once here, all pages get the same math without repeating the work.
   * WHERE: Shared with Dashboard.jsx to drive the productivity overview.
   */
  const stats = useMemo(() => {
    const total = tasks.length;
    const completedCount = tasks.filter((t) => t.completed).length;
    const pct = total === 0 ? 0 : Math.round((completedCount / total) * 100);
    return { total, completedCount, pct };
  }, [tasks]);

  /**
   * CONTEXT VALUE BUNDLE
   * FUNCTION: Combines the data and actions into a single object.
   * WHY: useMemo ensures this object only changes when the actual data changes,
   * saving on UI performance.
   */
  const value = useMemo(
    () => ({ tasks, stats, addTask, toggleTask, deleteTask }),
    [tasks, stats, addTask, toggleTask, deleteTask],
  );

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
};

/**
 * 3. CUSTOM HOOK (The Connector)
 * FUNCTION: A shortcut for any component to access the tasks context.
 * WHY: Makes the code much cleaner than writing useContext manually in every file.
 * WHERE: Used in Dashboard.jsx and Tasks.jsx.
 */
export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) {
    // Safety check to ensure the hook is used inside a TasksProvider
    throw new Error("useTasks must be used within a TasksProvider");
  }
  return context;
};

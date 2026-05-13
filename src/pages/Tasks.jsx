import React, { useState, useEffect } from 'react';
import { tasksApi } from '../services/tasksApi';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input'; 
import { Card } from '../components/ui/Card';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    tasksApi.getTasks().then(setTasks);
  }, []);

  // 1. Toggle функц: true байвал false, false байвал true болгоно
  const toggleDone = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError("Title must be at least 3 characters");
      return;
    }
    // Шинэ task нэмэхдээ id-г нь Date.now() буюу одоогийн цагаар өгч байна
    const newTask = { id: Date.now(), title, completed: false };
    setTasks([newTask, ...tasks]);
    setTitle('');
    setError('');
    await tasksApi.createTask(newTask);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'left', marginBottom: '20px' }}>Tasks</h1>
      <Card>
        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <Input 
            label="New Task" 
            name="taskTitle"
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            errorMessage={error}
            placeholder="Юу хийх вэ?"
          />
          <Button type="submit">Add Task</Button>
        </form>
      </Card>

      <div style={{ marginTop: '30px' }}>
        {tasks.map(task => (
          <Card key={task.id} className="task-item">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              
              {/* Текст дээр дарахад Toggle ажиллана */}
              <div 
                onClick={() => toggleDone(task.id)}
                style={{ 
                  flex: 1, 
                  textAlign: 'left', 
                  cursor: 'pointer',
                  userSelect: 'none' // Текст идэвхжихээс сэргийлнэ
                }}
              >
                <span style={{ 
                  fontSize: '18px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  // completed үед Ногоон + Зураастай болно
                  color: task.completed ? '#10b981' : 'inherit', 
                  textDecoration: task.completed ? 'line-through' : 'none',
                  opacity: task.completed ? 0.6 : 1
                }}>
                  {task.title}
                </span>
                
                {/* Үүссэн огноог харуулах (createdAt) */}
                <div style={{ fontSize: '11px', opacity: 0.4, marginTop: '4px' }}>
                  🕒 {new Date(task.id).toLocaleString()}
                </div>
              </div>

              <Button 
                variant="secondary" 
                onClick={() => setTasks(tasks.filter(t => t.id !== task.id))}
                style={{ color: '#ef4444' }}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
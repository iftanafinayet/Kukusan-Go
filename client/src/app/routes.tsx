import { Routes, Route } from 'react-router-dom';
import { HomeFeed } from './component/HomeFeed';
import { CreateTask } from './component/CreateTask';
import { TaskDetail } from './component/TaskDetail';
import { Login } from './component/Login';
import { Register } from './component/Register';
import { MyTasks } from './component/myTasks';
import { Profile } from './component/Profile';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomeFeed />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/create" element={<CreateTask />} />
      <Route path="/task/:id" element={<TaskDetail />} />
      <Route path="/my-tasks" element={<MyTasks />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
};
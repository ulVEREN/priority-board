import { Team, Task } from '@/types/priority';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class ApiService {
  // Teams API
  async getTeams(): Promise<Team[]> {
    const res = await fetch(`${API_URL}/teams`);
    if (!res.ok) throw new Error('Failed to fetch teams');
    const data = await res.json();
    return data.map((team: any) => ({
      ...team,
      createdAt: new Date(team.created_at),
    }));
  }

  async createTeam(team: Omit<Team, 'id' | 'createdAt'>): Promise<Team> {
    const res = await fetch(`${API_URL}/teams`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(team),
    });
    if (!res.ok) throw new Error('Failed to create team');
    const data = await res.json();
    return {
      ...data,
      createdAt: new Date(data.created_at),
    };
  }

  async updateTeam(id: string, team: Partial<Team>): Promise<Team> {
    const res = await fetch(`${API_URL}/teams/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(team),
    });
    if (!res.ok) throw new Error('Failed to update team');
    const data = await res.json();
    return {
      ...data,
      createdAt: new Date(data.created_at),
    };
  }

  async deleteTeam(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/teams/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete team');
  }

  // Tasks API
  async getTasks(): Promise<Task[]> {
    const res = await fetch(`${API_URL}/tasks`);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    const data = await res.json();
    return data.map((task: any) => ({
      ...task,
      teamId: task.teamId,
      estimatedWeeks: task.estimatedWeeks,
      createdAt: new Date(task.created_at),
      updatedAt: new Date(task.updated_at),
    }));
  }

  async createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    const res = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    });
    if (!res.ok) throw new Error('Failed to create task');
    const data = await res.json();
    return {
      ...data,
      teamId: data.teamId,
      estimatedWeeks: data.estimatedWeeks,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }

  async updateTask(id: string, task: Partial<Task>): Promise<Task> {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    });
    if (!res.ok) throw new Error('Failed to update task');
    const data = await res.json();
    return {
      ...data,
      teamId: data.teamId,
      estimatedWeeks: data.estimatedWeeks,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }

  async deleteTask(id: string): Promise<void> {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete task');
  }

  async updateTaskOrder(taskId: string, newOrder: number, newTeamId?: string | null): Promise<Task> {
    const updateData: any = { order: newOrder };
    if (newTeamId !== undefined) updateData.teamId = newTeamId;
    const res = await fetch(`${API_URL}/tasks/${taskId}/order`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData),
    });
    if (!res.ok) throw new Error('Failed to update task order');
    const data = await res.json();
    return {
      ...data,
      teamId: data.teamId,
      estimatedWeeks: data.estimatedWeeks,
      createdAt: new Date(data.created_at),
      updatedAt: new Date(data.updated_at),
    };
  }

  async updateTeamOrder(teamId: string, newOrder: number): Promise<Team> {
    const res = await fetch(`${API_URL}/teams/${teamId}/order`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ order: newOrder }),
    });
    if (!res.ok) throw new Error('Failed to update team order');
    const data = await res.json();
    return {
      ...data,
      createdAt: new Date(data.created_at),
    };
  }
}

export const apiService = new ApiService();
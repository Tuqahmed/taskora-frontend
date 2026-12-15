import api from './api'

export async function getTasks(params) {
    const response = await api.get('/api/tasks', {params})
    return response.data
}

export async function getTaskStats(workspaceId) {
    const response = await api.get('/api/tasks/stats', {
        params: {workspace: workspaceId || undefined}
    })
    return response.data
}

export async function getTask(id) {
    const response = await api.get(`/api/tasks/${id}`)
    return response.data
}

export async function createTask(taskData) {
    const response = await api.post('/api/tasks', taskData)
    return response.data
}

export async function updateTask(id, taskData) {
    const response = await api.put(`/api/tasks/${id}`, taskData)
    return response.data
}

export async function deleteTask(id) {
    const response = await api.delete(`/api/tasks/${id}`)
    return response.data
}
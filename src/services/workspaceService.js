import api from './api'

export async function getWorkspaces() {
    const response = await api.get('/api/workspaces')
    return response.data
}

export async function getWorkspace(id) {
    const response = await api.get(`/api/workspaces/${id}`)
    return response.data
}

export async function createWorkspace(name) {
    const response = await api.post('/api/workspaces', {name})
    return response.data
}

export async function updateWorkspace(id, name) {
    const response = await api.put(`/api/workspaces/${id}`, {name})
    return response.data
}

export async function deleteWorkspace(id) {
    const response = await api.delete(`/api/workspaces/${id}`)
    return response.data
}

export async function addMember(id, email) {
    const response = await api.post(`/api/workspaces/${id}/members`, {email})
    return response.data
}

export async function removeMember(id, userId) {
    const response = await api.delete(`/api/workspaces/${id}/members/${userId}`)
    return response.data
}
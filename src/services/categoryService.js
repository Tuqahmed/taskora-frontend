import api from './api'

export async function getCategories() {
    const response = await api.get('/api/categories')
    return response.data
}

export async function createCategory(categoryData) {
    const response = await api.post('/categories', categoryData)
    return response.data
}

export async function updateCategory(id, categoryData) {
    const response = await api.put(`/categories/${id}`, categoryData)
    return response.data
}

export async function deleteCategory(id) {
    const response = await api.delete(`/categories/${id}`)
    return response.data
}
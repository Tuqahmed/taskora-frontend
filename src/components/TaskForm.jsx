import { useState } from "react";
import '../styles/taskform.css'

function TaskForm({initialValues, categories, onSubmit, onCancel, submitLabel, showCategory = true, members = [], showAssignee = false}) {
    const [form, setForm] = useState(initialValues)
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)

    function handleChange(event){
        setForm({ ...form, [event.target.name]: event.target.value });
    }

    async function handleSubmit(event){
        event.preventDefault();
        setError('')
        setSubmitting(true)
        try {
            await onSubmit({
                ...form,
                title: form.title.trim(),
                dueDate: form.dueDate || null,
                category: form.category || null,
                assignedTo: form.assignedTo || null
            })
        } catch (err) {
            setError(err.response.data.message)
            setSubmitting(false)
        }
    }
  return (
    <form className="card task-form" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
                id="title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
            />
        </div>

        <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
            />
        </div>

        <div className="form-row">
            <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                    id="priority"
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                    id="status"
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In progress</option>
                    <option value="completed">Completed</option>
                </select>
            </div>
        </div>

        <div className="form-row">
            <div className="form-group">
                <label htmlFor="dueDate">Due date</label>
                <input
                    id="dueDate"
                    name="dueDate"
                    type="date"
                    value={form.dueDate}
                    onChange={handleChange}
                />
            </div>

            {showCategory && (
                <div className="form-group">
                    <label htmlFor="category">Category</label>
                    <select
                        id="category"
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                    >
                        <option value="">No category</option>
                        {categories.map((category) => (
                            <option key={category._id} value={category._id}>{category.name}</option>
                        ))}
                    </select>
                </div>
            )}

            {showAssignee && (
                <div className="form-group">
                    <label htmlFor="assignedTo">Assign to</label>
                    <select
                        id="assignedTo"
                        name="assignedTo"
                        value={form.assignedTo}
                        onChange={handleChange}
                    >
                        <option value="">Uassigned</option>
                        {members.map((member) => (
                            <option key={member.user._id} value={member.user._id}>{member.user.username}</option>
                        ))}
                    </select>
                </div>
            )}
        </div>

        <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Saving...' : submitLabel}
            </button>
        </div>
    </form>
  )
}

export default TaskForm
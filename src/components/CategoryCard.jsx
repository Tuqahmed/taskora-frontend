import { Pencil, Trash2 } from "lucide-react"

function CategoryCard({category, onEdit, onDelete}) {
  return (
    <div className="category-card">
        <div className="category-info">
            <span
                className="category-swatch"
                style={{background: category.color}}
            />
            <p className="category-name">{category.name}</p>
        </div>

        <div className="task-actions">
            <button className="icon-btn" aria-label="Edit" onClick={()=> onEdit(category)}>
                <Pencil size={16}/>
            </button>
            <button
                className="icon-btn danger"
                aria-label="Delete"
                onClick={()=> onDelete(category._id)}
            >
                <Trash2 size={16}/>
            </button>
        </div>
    </div>
  )
}

export default CategoryCard
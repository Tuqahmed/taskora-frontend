import { useEffect, useState } from "react"
import { 
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory
} from "../services/categoryService"
import CategoryCard from "../components/CategoryCard"
import '../styles/categories.css'
import toast from "react-hot-toast"
import { CategoriesSkeleton } from "../components/Skeletons"

const default_color ='#d9a6a0'

function Categories() {
    const [categories, setCategories] = useState([])
    const [name, setName] = useState('')
    const [color, setColor] = useState(default_color)
    const [editingId, setEditingId] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    async function load() {
        try{
            setCategories(await getCategories())
        }catch(err){
            setError(err.response?.data?.message || 'Could not load')
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        load()
    },[])

    function resetForm(){
        setName('')
        setColor(default_color)
        setEditingId(null)
    }

    async function handleSubmit(event){
        event.preventDefault()
        setError('')
        try{
            if(editingId){
                const updated = await updateCategory(editingId, {name, color})
                setCategories(categories.map((category)=>(category._id === editingId ? updated : category)))
                toast.success('Category updated')
            }else{
                const created = await createCategory({name, color})
                setCategories([created, ...categories])
                toast.success('Category created')
            }
            resetForm()
        }catch(err){
            toast.error(err.response?.data?.message || 'Could not save')
        }
    }

    function handleEdit(category){
        setEditingId(category._id)
        setName(category.name)
        setColor(category.color)
        window.scrollTo({top: 0, behavior: 'smooth'})
    }

    async function handleDelete(id) {
        if(!window.confirm('Delete this category? Tasks using it will become uncategorized.')) return
        try{
            await deleteCategory(id)
            setCategories(categories.filter((category)=> category._id !== id))
            if(editingId === id) resetForm()
            toast.success('Category deleted')
        }catch(err){
            toast.error(err.response?.data?.message || 'Could not delete')
        }
    }

  return (
    <div>
        <div className="page-header">
            <h2>Categories</h2>
        </div>

        {error && <div className="form-error">{error}</div>}

        <form className="card category-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="cat-name">
                    {editingId ? 'Edit category' : 'New category'}
                </label>
                <input
                    id="cat-name"
                    placeholder="e.g. Work, Study, Personal"
                    value={name}
                    onChange={(event)=> setName(event.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="cat-color">Color</label>
                <input
                    id="cat-color"
                    type="color"
                    className="color-input"
                    value={color}
                    onChange={(event)=> setColor(event.target.value)}
                />
            </div>

            <div className="category-form-actions">
                {editingId && (
                    <button type="button" className="btn-secondary" onClick={resetForm}>
                        Cancel
                    </button>
                )}
                <button type="submit" className="btn-primary">
                    {editingId ? 'Save' : 'Add'}
                </button>
            </div>
        </form>

        {loading ? (
            <CategoriesSkeleton/>
        ) : categories.length === 0 ? (
            <div className="card empty-state">
                <h3>No categories yet</h3>
                <p>Create your first one above to start organizing your tasks.</p>
            </div>
        ) : (
            <div className="category-grid">
                {categories.map((category)=>(
                    <CategoryCard
                        key={category._id}
                        category={category}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                ))}
            </div>
        )}
    </div>
  )
}

export default Categories
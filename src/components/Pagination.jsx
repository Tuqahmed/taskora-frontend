import { ChevronLeft, ChevronRight } from "lucide-react"

function getPageList(current, total){
    if(total <= 7){
        return Array.from({length: total}, (_,i)=> i + 1)
    }

    const wanted = new Set([1, total, current - 1, current, current + 1])
    const pages = [...wanted].filter((page)=> page >= 1 && page <= total).sort((a,b)=> a - b)

    const result = []
    pages.forEach((page, i)=>{
        if(i > 0 && page - pages[i - 1] > 1) result.push('...')
        result.push(page)
    })
    return result
}

function Pagination({page, totalPages, totalItems, pageSize, onPageChange}) {
    if(totalPages <= 1) return null

    const from = (page - 1) * pageSize + 1
    const to = Math.min(page * pageSize, totalItems)

  return (
    <nav className="pagination" aria-label="Pagination">
        <p className="pagination-info">
            Showing {from}-{to} of {totalItems}
        </p>

        <div className="pagination-controls">
            <button
                className="page-btn"
                onClick={()=> onPageChange(page - 1)}
                disabled={page === 1}
                aria-label="Previous page"
            >
                <ChevronLeft size={16}/>
            </button>

            {getPageList(page, totalPages).map((item, i)=>
            item === '...' ? (
                <span key={`gap-${i}`} className="page-gap" aria-hidden='true'>
                    ...
                </span>
            ) : (
                <button
                    key={item}
                    className={item === page ? 'page-btn number active' : 'page-btn number'}
                    onClick={()=> onPageChange(item)}
                    aria-label={`Page ${item}`}
                    aria-current={item === page ? 'page' : undefined}
                >
                    {item}
                </button>
            )    
            )}

            <button
                className="page-btn"
                onClick={()=> onPageChange(page + 1)}
                disabled={page === totalPages}
                aria-label="Next page"
            >
                <ChevronRight size={16}/>
            </button>
        </div>
    </nav>
  )
}

export default Pagination
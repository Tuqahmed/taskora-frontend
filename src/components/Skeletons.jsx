import { MarginBottom, MarginTop } from "lucide-react"

function Skeleton({width = '100%', height = 16, radius = 8, style}) {
  return (
    <span
        className="skeleton"
        style={{width, height, borderRadius: radius, ...style}}
        aria-hidden='true'
    />
  )
}

export function TaskListSkeleton(){
    return(
        <div className="task-list" role="status" aria-busy='true'>
            <span className="sr-only">Loading tasks</span>

            {[0,1,2,3,4].map((i)=>(
                <div className="task-card" key={i}>
                    <div className="task-main">
                        <Skeleton width="60%" height={16}/>
                        <Skeleton width="85%" height={12} style={{marginTop: 8}}/>
                    </div>
                    <Skeleton width="70%" height={14}/>
                    <Skeleton width={60} height={14}/>
                    <Skeleton width={64} height={24} radius={999}/>
                    <Skeleton width="100%" height={38} radius={999}/>
                    <div className="task-actions">
                        <Skeleton width={34} height={34} radius="50%"/>
                        <Skeleton width={34} height={34} radius="50%"/>
                    </div>
                </div>
            ))}
        </div>
    )
}

export function DashboardSkeleton(){
    return(
        <div className="dashboard" role="status" aria-busy='true'>
            <span className="sr-only">Loading dashboard</span>

            <div className="stat-grid">
                {[0,1,2,3].map((i)=>(
                    <div className="stat-card" key={i}>
                        <Skeleton width="50%" height={14}/>
                        <Skeleton width="40%" height={44} radius={12} style={{marginTop: 14}}/>
                    </div>
                ))}
            </div>

            <div className="dashboard-row">
                <div className="card progress-card">
                    <Skeleton width="45%" height={22} style={{marginBottom: 18}}/>
                    <Skeleton 
                        width={170} 
                        height={170}
                        radius="50%"
                        style={{margin: "0 auto 16px"}}
                    />
                    <Skeleton width="60%" height={14} style={{margin: "0 auto"}}/>
                </div>

                <div className="card upcoming-card">
                    <Skeleton width="50%" height={22} style={{marginBottom: 18}}/>
                    {[0,1,2].map((i)=>(
                        <div key={i} style={{padding: '14px 0'}}>
                            <Skeleton width="55%" height={16}/>
                            <Skeleton width="35%" height={12} style={{marginTop: 8}}/>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export function BoardSkeleton(){
    return(
        <div className="board" role="status" aria-busy='true'>
            <span className="sr-only">Loading board</span>

            {[0,1,2].map((col)=>(
                <div className="board-column" key={col}>
                    <div className="board-column-header">
                        <Skeleton width="40%" height={22}/>
                        <Skeleton width={24} height={24} radius={999}/>
                    </div>

                    <div className="board-cards">
                        {[0,1].map((card)=>(
                            <div className="board-card" key={card} style={{cursor: 'default'}}>
                                <Skeleton width={60} height={22} radius={999} style={{marginBottom: 12}}/>
                                <Skeleton width="80%" height={16} style={{marginBottom: 12}}/>
                                <Skeleton width="45%" height={12}/>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}

export function CalendarSkeleton(){
    return(
        <div className="cal-grid" role="status" aria-busy='true'>
            <span className="sr-only">Loading calendar</span>

            {Array.from({length: 35}, (_, i)=>(
                <div className="cal-cell" key={i}>
                    <Skeleton width={20} height={14}/>
                    {i % 3 === 0 && <Skeleton width="80%" height={18}/>}
                </div>
            ))}
        </div>
    )
}

export function CategoriesSkeleton(){
    return(
        <div className="category-grid" role="status" aria-busy='true'>
            <span className="sr-only">Loading categories</span>

            {[0,1,2,3,4,5].map((i)=>(
                <div className="category-card" key={i}>
                    <div className="category-info">
                        <Skeleton width={36} height={36} radius={12}/>
                        <Skeleton width={100} height={16}/>
                    </div>
                    <Skeleton width={70} height={34} radius={999}/>
                </div>
            ))}
        </div>
    )
}
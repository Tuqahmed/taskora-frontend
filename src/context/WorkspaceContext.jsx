import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getWorkspaces, createWorkspace as createWorkspaceRequest } from "../services/workspaceService";
import { useAuth } from "./AuthContext";

const WorkspaceContext = createContext(null)
const key = 'taskora'

export function WorkspaceProvider({children}){
    const {user} = useAuth()
    const [workspaces, setWorkspaces] = useState([])
    const [currentId, setCurrentId] = useState(
        localStorage.getItem(key)
    )
    const [loading, setLoading] = useState(true)

    const refresh = useCallback(async ()=>{
        const data = await getWorkspaces()
        setWorkspaces(data)
        return data
    }, [])

    useEffect(()=>{
        refresh().catch(()=>{}).finally(()=> setLoading(false))
    },[refresh])

    const current = workspaces.find((workspace)=> workspace._id === currentId) || null
    const isOwner = current ? current.owner === user._id : false

    function selectWorkspace(id){
        setCurrentId(id)
        if(id){
            localStorage.setItem(key, id)
        }else{
            localStorage.removeItem(key)
        }
    }

    async function createWorkspace(name) {
        const workspace = await createWorkspaceRequest(name)
        setWorkspaces([workspace, ...workspaces])
        selectWorkspace(workspace._id)
        return workspace
    }

    if(loading) return <p style={{padding: 40}}>Loading...</p>

    return(
        <WorkspaceContext.Provider
            value={{
                workspaces,
                current,
                isOwner,
                selectWorkspace,
                createWorkspace,
                refresh
            }}
        >
            {children}
        </WorkspaceContext.Provider>
    )
}

export const useWorkspace = () => useContext(WorkspaceContext)
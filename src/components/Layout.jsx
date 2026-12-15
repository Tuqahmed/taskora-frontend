import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import Navbar from './Navbar'
import { WorkspaceProvider } from "../context/WorkspaceContext";
import '../styles/layout.css'

function Layout(){
    return(
        <WorkspaceProvider>
            <div className="app-layout">
                <Sidebar/>
                <div className="main-area">
                    <Navbar/>
                    <main className="page-content">
                        <Outlet/>
                    </main>
                </div>
            </div>
        </WorkspaceProvider>
    )
}

export default Layout
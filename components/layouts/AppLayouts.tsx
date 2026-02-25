import { DesktopSidebar, MobileSidebar } from './sidebar'
import AppBar from './AppBar'
import Footer from './AppFooter'

export default function MainLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-screen overflow-hidden bg-background">
            {/* Desktop sidebar */}
            <DesktopSidebar />

            {/* Mobile sidebar (sheet) */}
            <MobileSidebar />

            {/* Main content area */}
            <div className="flex flex-1 flex-col overflow-hidden">
                <AppBar />

                <main className="flex-1 overflow-y-auto">
                    <div className="p-6">
                        {children}
                    </div>
                </main>

                <Footer />
            </div>
        </div>
    )
}
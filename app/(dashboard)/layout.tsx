import AppLayouts from '@/components/layouts/AppLayouts'

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <AppLayouts>{children}</AppLayouts>
}
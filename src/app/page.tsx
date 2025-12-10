import { MainLayout } from "@/components/layout/main-layout"
import { Mail } from "@/components/mail/mail"

export default function Home() {
  return (
    <MainLayout>
      <Mail
        defaultLayout={[20, 32, 48]}
        defaultCollapsed={false}
        navCollapsedSize={4}
      />
    </MainLayout>
  )
}


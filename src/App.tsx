import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

function App() {
  const { t, i18n } = useTranslation()

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-center mb-4">
            {t('app.title')}
          </h1>
          <p className="text-center text-muted-foreground">
            {t('app.description')}
          </p>
        </header>

        <div className="flex justify-center gap-2 mb-8">
          <Button
            variant={i18n.language === 'en' ? 'default' : 'outline'}
            onClick={() => changeLanguage('en')}
          >
            English
          </Button>
          <Button
            variant={i18n.language === 'es' ? 'default' : 'outline'}
            onClick={() => changeLanguage('es')}
          >
            Español
          </Button>
          <Button
            variant={i18n.language === 'ar' ? 'default' : 'outline'}
            onClick={() => changeLanguage('ar')}
          >
            العربية
          </Button>
        </div>

        <main className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>{t('app.welcome')}</CardTitle>
              <CardDescription>
                {t('app.description')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  This is a starter template with:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>React + TypeScript + Vite</li>
                  <li>Tailwind CSS for styling</li>
                  <li>shadcn/ui components</li>
                  <li>Internationalization (i18n) with English, Spanish, and Arabic</li>
                  <li>Jest for testing</li>
                  <li>Axios for API calls</li>
                </ul>
                <div className="flex gap-2 pt-4">
                  <Button>{t('buttons.login')}</Button>
                  <Button variant="outline">{t('buttons.signup')}</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}

export default App
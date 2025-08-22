import Calculator from '@/components/calculator';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
      <div className="w-full max-w-sm">
        <h1 className="text-4xl font-bold text-center mb-2 text-primary">SimpleCalc</h1>
        <p className="text-center text-muted-foreground mb-6">Your friendly neighborhood calculator.</p>
        <Calculator />
      </div>
    </main>
  );
}

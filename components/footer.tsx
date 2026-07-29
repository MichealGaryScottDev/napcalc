export function Footer() {
  return (
    <footer className="w-full py-8 px-4 sm:px-6 lg:px-8 border-t">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground max-w-md">
            NapCalc helps new parents, shift workers, and students time their naps to wake up refreshed. Based on 90-minute sleep cycle science.
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} NapCalc. No data stored. Pure client-side calculation.
          </p>
        </div>
      </div>
    </footer>
  );
}
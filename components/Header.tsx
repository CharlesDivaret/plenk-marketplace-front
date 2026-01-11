export default function Header() {
    return (
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Pleenk Marketplace</h1>
              <p className="text-indigo-100 text-sm mt-1">Paiement sécurisé et anonyme</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-indigo-200 text-sm">Powered by</span>
              <span className="font-semibold text-lg">Pleenk</span>
            </div>
          </div>
        </div>
      </header>
    );
  }
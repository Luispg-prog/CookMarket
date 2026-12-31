import React from 'react';
import { ChefHat, ShoppingCart, CalendarDays, Package, AlertTriangle, Plus, Share2, LogIn, User as UserIcon, Code2 } from 'lucide-react';
import { ActiveTab, StockAlert } from '../types';
import { useAuth } from '../context/AuthContext';
import { downloadSourceCodeZip } from '../utils/sourceCodeDownloader';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  plannedCount: number;
  shoppingItemsCount: number;
  stockAlerts: StockAlert[];
  onOpenUploadRecipe: () => void;
  onOpenExport: () => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  plannedCount,
  shoppingItemsCount,
  stockAlerts,
  onOpenUploadRecipe,
  onOpenExport,
  onOpenAuth,
}) => {
  const { user } = useAuth();
  const criticalCount = stockAlerts.length;
  const outOfStockCount = stockAlerts.filter(a => a.status === 'agotado').length;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-xs print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('recipes')}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-200">
              <ChefHat className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900">
                  Cook<span className="text-emerald-600">Market</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full hidden sm:inline-block">
                  Mes & Despensa
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Recetas comunitarias, despensa privada y planificación
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => downloadSourceCodeZip()}
              title="Descargar código fuente del proyecto (.zip)"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              <Code2 className="w-4 h-4 text-emerald-600" />
              <span className="hidden lg:inline">Descargar Código</span>
            </button>

            <button
              onClick={onOpenExport}
              title="Exportar y compartir lista"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              <Share2 className="w-4 h-4 text-slate-600" />
              <span className="hidden md:inline">Compartir Lista</span>
            </button>

            <button
              onClick={onOpenUploadRecipe}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 rounded-xl shadow-sm shadow-emerald-300 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Subir Receta</span>
            </button>

            {/* Auth / Profile button */}
            {user ? (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/70 transition-all active:scale-95 text-left"
                title={`Conectado como ${user.displayName || user.email}`}
              >
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Usuario'}
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-2 ring-emerald-500"
                  />
                ) : (
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
                    {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                  </div>
                )}
                <div className="hidden sm:block text-left leading-tight">
                  <span className="block text-xs font-bold text-slate-800 max-w-[100px] truncate">
                    {user.displayName?.split(' ')[0] || 'Mi Cuenta'}
                  </span>
                  <span className="text-[10px] text-emerald-700 font-semibold block">
                    Conectado
                  </span>
                </div>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-xl transition-all active:scale-95"
              >
                <LogIn className="w-4 h-4 text-emerald-600" />
                <span>Iniciar Sesión</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex space-x-1 sm:space-x-3 overflow-x-auto no-scrollbar py-2 border-t border-slate-100">
          <button
            onClick={() => setActiveTab('recipes')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'recipes'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span>Recetario</span>
          </button>

          <button
            onClick={() => setActiveTab('planner')}
            className={`relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'planner'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            <span>Plan del Mes</span>
            {plannedCount > 0 && (
              <span
                className={`ml-1 text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                  activeTab === 'planner'
                    ? 'bg-emerald-800 text-emerald-100'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {plannedCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('shopping')}
            className={`relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'shopping'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Lista de Compra</span>
            {shoppingItemsCount > 0 && (
              <span
                className={`ml-1 text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                  activeTab === 'shopping'
                    ? 'bg-emerald-800 text-emerald-100'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {shoppingItemsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('pantry')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'pantry'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Mi Despensa</span>
          </button>

          <button
            onClick={() => setActiveTab('alerts')}
            className={`relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'alerts'
                ? 'bg-rose-600 text-white shadow-sm'
                : criticalCount > 0
                ? 'text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <AlertTriangle className={`w-4 h-4 ${criticalCount > 0 && activeTab !== 'alerts' ? 'animate-bounce text-rose-600' : ''}`} />
            <span>Alertas de Stock</span>
            {criticalCount > 0 && (
              <span
                className={`ml-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                  activeTab === 'alerts'
                    ? 'bg-rose-900 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {outOfStockCount > 0 ? `${outOfStockCount} agotado${outOfStockCount > 1 ? 's' : ''}` : criticalCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};

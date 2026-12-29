import useI18n from "~/hooks/useI18n";

export default function StatusBadge({ status }) {
  const { t } = useI18n();

  // Mapowanie kolorów dla poszczególnych wartości enuma z Railsów
  const statusColors = {
    0: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',       // Nowy
    1: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300', // W analizie
    2: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300', // Wyceniony
    3: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',     // Zakończony
    new_project: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
    analyzing: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300',
    estimated: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
    completed: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  };

  // Pobieramy tłumaczenie z pliku YAML po kluczu enuma (np. projects.statuses.0)
  const label = t(`projects.statuses.${status}`) ?? status;
  const classes = statusColors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${classes}`}>
      {label}
    </span>
  );
}
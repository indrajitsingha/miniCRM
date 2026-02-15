interface Props {
  search: string;
  onSearchChange: (val: string) => void;
}

export function FilterBar({ search, onSearchChange }: Props) {
  return (
    <div className="flex gap-4 mb-4">
      <input
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search name or company..."
        className="border px-3 py-2 rounded w-full"
      />
    </div>
  );
}

import * as ReactWindow from "react-window";
import { type CSSProperties, useMemo } from "react";

const ReactWindowAny = ReactWindow as any;
const List = ReactWindowAny.FixedSizeList || ReactWindowAny.List || ReactWindowAny.default?.FixedSizeList || ReactWindowAny.default?.List || ReactWindow;


interface RowProps<T> {
  index: number;
  style: CSSProperties;
  data: T[];
  renderRow: (item: T) => React.ReactNode;
}

const Row = <T,>({ index, style, data, renderRow }: RowProps<T>) => (
  <div style={style}>
    {renderRow(data[index])}
  </div>
);

interface Props<T> {
  data: T[];
  rowHeight?: number;
  renderRow: (item: T) => React.ReactNode;
}

export function DataTable<T>({ data, rowHeight = 50, renderRow }: Props<T>) {
  const rowProps = useMemo(() => ({ data, renderRow }), [data, renderRow]);

  if (!data || data.length === 0) {
    return <div className="p-4 text-center text-gray-500">No data available</div>;
  }

  return (
    <List
      style={{ height: 600, width: "100%" }}
      rowCount={data.length}
      rowHeight={rowHeight}
      rowProps={rowProps}
      rowComponent={Row}
    />
  );
}

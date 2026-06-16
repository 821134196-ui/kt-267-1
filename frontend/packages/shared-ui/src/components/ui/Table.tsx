import React, { ReactNode, createContext, useContext, useState } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { cn, paginationRange } from '../../utils';

export interface TableColumn<T> {
  key: string;
  title: ReactNode;
  dataIndex?: keyof T;
  render?: (value: T[keyof T] | undefined, record: T, index: number) => ReactNode;
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  fixed?: 'left' | 'right';
  sorter?: (a: T, b: T) => number;
}

interface TableContextValue {
  selectedKeys: string[];
  setSelectedKeys: (keys: string[]) => void;
}

const TableContext = createContext<TableContextValue | null>(null);

const useTableContext = () => {
  const context = useContext(TableContext);
  if (!context) throw new Error('Table components must be used within <Table>');
  return context;
};

interface TableProps<T> {
  columns: TableColumn<T>[];
  dataSource: T[];
  rowKey?: keyof T | ((record: T) => string);
  loading?: boolean;
  emptyText?: ReactNode;
  bordered?: boolean;
  striped?: boolean;
  size?: 'sm' | 'md' | 'lg';
  selectable?: boolean;
  onSelectionChange?: (selectedKeys: string[], selectedRows: T[]) => void;
  pagination?: {
    current: number;
    pageSize: number;
    total: number;
    onChange: (page: number, pageSize: number) => void;
  };
  className?: string;
  children?: ReactNode;
}

const sizeClasses = {
  sm: 'text-xs py-2 px-3',
  md: 'text-sm py-3 px-4',
  lg: 'text-base py-4 px-5',
};

function TableInner<T extends Record<string, unknown>>(
  {
    columns,
    dataSource,
    rowKey = 'id' as keyof T,
    loading = false,
    emptyText = '暂无数据',
    bordered = false,
    striped = true,
    size = 'md',
    selectable = false,
    onSelectionChange,
    pagination,
    className,
  }: TableProps<T>,
  _ref: React.Ref<HTMLDivElement>
) {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [sortState, setSortState] = useState<{ key: string; order: 'asc' | 'desc' } | null>(null);

  const getRowKey = (record: T, index: number): string => {
    if (typeof rowKey === 'function') return rowKey(record);
    return String(record[rowKey] ?? index);
  };

  const handleSelectAll = () => {
    if (selectedKeys.length === dataSource.length) {
      setSelectedKeys([]);
      onSelectionChange?.([], []);
    } else {
      const keys = dataSource.map((r, i) => getRowKey(r, i));
      setSelectedKeys(keys);
      onSelectionChange?.(keys, dataSource);
    }
  };

  const handleSelectRow = (key: string, record: T) => {
    let newKeys: string[];
    if (selectedKeys.includes(key)) {
      newKeys = selectedKeys.filter((k) => k !== key);
    } else {
      newKeys = [...selectedKeys, key];
    }
    setSelectedKeys(newKeys);
    const selectedRows = dataSource.filter(
      (r, i) => newKeys.includes(getRowKey(r, i))
    );
    onSelectionChange?.(newKeys, selectedRows);
  };

  const handleSort = (col: TableColumn<T>) => {
    if (!col.sorter) return;
    if (sortState?.key === col.key) {
      if (sortState.order === 'asc') {
        setSortState({ key: col.key, order: 'desc' });
      } else {
        setSortState(null);
      }
    } else {
      setSortState({ key: col.key, order: 'asc' });
    }
  };

  let sortedData = [...dataSource];
  if (sortState) {
    const col = columns.find((c) => c.key === sortState.key);
    if (col?.sorter) {
      sortedData.sort(col.sorter);
      if (sortState.order === 'desc') sortedData.reverse();
    }
  }

  const displayData = pagination
    ? sortedData.slice(
        (pagination.current - 1) * pagination.pageSize,
        pagination.current * pagination.pageSize
      )
    : sortedData;

  return (
    <TableContext.Provider value={{ selectedKeys, setSelectedKeys }}>
      <div className={cn('w-full bg-white rounded-2xl overflow-hidden', className)} ref={_ref as React.Ref<HTMLDivElement>}>
        <div className="overflow-x-auto">
          <table className={cn('w-full', bordered && 'border-collapse')}>
            <thead>
              <tr className="bg-gray-50/80">
                {selectable && (
                  <th className={cn(sizeClasses[size], 'text-left font-medium text-gray-500 w-12')}>
                    <input
                      type="checkbox"
                      checked={selectedKeys.length === dataSource.length && dataSource.length > 0}
                      onChange={handleSelectAll}
                      className="w-4 h-4 rounded border-gray-300 text-[#4CAF82] focus:ring-[#4CAF82]"
                    />
                  </th>
                )}
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={cn(
                      sizeClasses[size],
                      'font-medium text-gray-500 whitespace-nowrap',
                      `text-${col.align ?? 'left'}`,
                      col.fixed && 'sticky z-10 bg-gray-50/80',
                      col.fixed === 'left' && 'left-0',
                      col.fixed === 'right' && 'right-0',
                      col.sorter && 'cursor-pointer select-none hover:bg-gray-100',
                      bordered && 'border-b border-gray-100'
                    )}
                    style={{ width: col.width }}
                    onClick={() => handleSort(col)}
                  >
                    <span className="inline-flex items-center gap-1">
                      {col.title}
                      {sortState?.key === col.key && (
                        <span className="text-[#4CAF82] text-xs">
                          {sortState.order === 'asc' ? '↑' : '↓'}
                        </span>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    className="py-16 text-center text-gray-400"
                  >
                    <div className="inline-flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-[#4CAF82]" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      加载中...
                    </div>
                  </td>
                </tr>
              ) : displayData.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length + (selectable ? 1 : 0)}
                    className="py-20 text-center text-gray-400"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <svg className="w-16 h-16 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                      </svg>
                      <span>{emptyText}</span>
                    </div>
                  </td>
                </tr>
              ) : (
                displayData.map((record, index) => {
                  const key = getRowKey(record, index);
                  const isSelected = selectedKeys.includes(key);
                  return (
                    <tr
                      key={key}
                      className={cn(
                        'transition-colors duration-150',
                        striped && index % 2 === 1 ? 'bg-gray-50/30' : '',
                        isSelected ? 'bg-[#4CAF82]/5' : 'hover:bg-gray-50/60',
                        bordered && 'border-b border-gray-50'
                      )}
                    >
                      {selectable && (
                        <td className={cn(sizeClasses[size], 'text-left')}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleSelectRow(key, record)}
                            className="w-4 h-4 rounded border-gray-300 text-[#4CAF82] focus:ring-[#4CAF82]"
                          />
                        </td>
                      )}
                      {columns.map((col) => {
                        const value = col.dataIndex ? record[col.dataIndex] : undefined;
                        return (
                          <td
                            key={col.key}
                            className={cn(
                              sizeClasses[size],
                              'text-gray-700',
                              `text-${col.align ?? 'left'}`,
                              col.fixed && `sticky ${col.fixed === 'left' ? 'left-0' : 'right-0'} z-10`,
                              isSelected && 'bg-[#4CAF82]/5'
                            )}
                            style={{ width: col.width }}
                          >
                            {col.render ? col.render(value, record, index) : (value as ReactNode)}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        {pagination && (
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              共 {pagination.total} 条，第 {pagination.current} /{' '}
              {Math.ceil(pagination.total / pagination.pageSize)} 页
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => pagination.onChange(1, pagination.pageSize)}
                disabled={pagination.current === 1}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => pagination.onChange(pagination.current - 1, pagination.pageSize)}
                disabled={pagination.current === 1}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {paginationRange(
                pagination.current,
                Math.ceil(pagination.total / pagination.pageSize)
              ).map((page, i) =>
                page === '...' ? (
                  <span key={`ellipsis-${i}`} className="px-3 py-2 text-gray-400">
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => pagination.onChange(page as number, pagination.pageSize)}
                    className={cn(
                      'min-w-[36px] h-9 px-3 rounded-lg text-sm font-medium transition-colors',
                      page === pagination.current
                        ? 'bg-[#4CAF82] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    )}
                  >
                    {page}
                  </button>
                )
              )}
              <button
                onClick={() => pagination.onChange(pagination.current + 1, pagination.pageSize)}
                disabled={
                  pagination.current >= Math.ceil(pagination.total / pagination.pageSize)
                }
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  pagination.onChange(
                    Math.ceil(pagination.total / pagination.pageSize),
                    pagination.pageSize
                  )
                }
                disabled={
                  pagination.current >= Math.ceil(pagination.total / pagination.pageSize)
                }
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronsRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </TableContext.Provider>
  );
}

const Table = React.forwardRef(TableInner) as <T extends Record<string, unknown>>(
  props: TableProps<T> & { ref?: React.Ref<HTMLDivElement> }
) => ReturnType<typeof TableInner>;

(Table as any).displayName = 'Table';

export default Table;

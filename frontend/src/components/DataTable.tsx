import { Table, Input, Select, Space } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { useState } from 'react'
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table'
import type { FilterValue, SorterResult } from 'antd/es/table/interface'

interface DataTableProps<T> {
  columns: ColumnsType<T>
  dataSource: T[]
  loading?: boolean
  searchPlaceholder?: string
  filterOptions?: { label: string; value: string }[]
  filterKey?: string
  onRow?: (record: T) => { onClick?: () => void }
  rowKey?: string
}

function DataTable<T extends Record<string, unknown>>({
  columns,
  dataSource,
  loading,
  searchPlaceholder = 'Search...',
  filterOptions,
  filterKey,
  onRow,
  rowKey = 'id',
}: DataTableProps<T>) {
  const [searchText, setSearchText] = useState('')
  const [filterValue, setFilterValue] = useState<string | undefined>()
  const [pagination, setPagination] = useState<TablePaginationConfig>({
    current: 1,
    pageSize: 10,
    showSizeChanger: true,
    pageSizeOptions: ['10', '20', '50'],
  })

  const filteredData = dataSource.filter((record) => {
    const matchesSearch = searchText
      ? Object.values(record).some((val) =>
          String(val).toLowerCase().includes(searchText.toLowerCase())
        )
      : true
    const matchesFilter = filterValue && filterKey
      ? String(record[filterKey]) === filterValue
      : true
    return matchesSearch && matchesFilter
  })

  const handleTableChange = (
    pag: TablePaginationConfig,
    _filters: Record<string, FilterValue | null>,
    _sorter: SorterResult<T> | SorterResult<T>[]
  ) => {
    setPagination(pag)
  }

  return (
    <Space direction="vertical" className="w-full">
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder={searchPlaceholder}
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="max-w-xs"
          allowClear
        />
        {filterOptions && filterKey && (
          <Select
            placeholder="Filter"
            value={filterValue}
            onChange={setFilterValue}
            options={[{ label: 'All', value: undefined }, ...filterOptions]}
            className="min-w-[140px]"
            allowClear
          />
        )}
      </div>

      <Table<T>
        columns={columns}
        dataSource={filteredData as T[]}
        rowKey={rowKey}
        loading={loading}
        pagination={pagination}
        onChange={handleTableChange}
        onRow={onRow}
        scroll={{ x: 'max-content' }}
        className="bg-white rounded-xl"
      />
    </Space>
  )
}

export default DataTable
